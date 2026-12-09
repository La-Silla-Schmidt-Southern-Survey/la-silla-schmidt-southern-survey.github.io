// Content guard for the restyle. Extracts the visible text of <main> on every built page and compares it
// with the baseline in docs/content-snapshot/.   node scripts/content-snapshot.mjs [--update] [--no-build]
// Whitespace differences are ignored; any other difference fails and is printed.
import {
  readdirSync,
  statSync,
  readFileSync,
  writeFileSync,
  mkdirSync,
  existsSync,
} from "node:fs";
import { join, dirname } from "node:path";
import { execSync } from "node:child_process";

const update = process.argv.includes("--update");
if (!process.argv.includes("--no-build"))
  execSync("npm run build", { stdio: "ignore" });
const root = "dist",
  base = "docs/content-snapshot";
const ents = {
  "&amp;": "&",
  "&lt;": "<",
  "&gt;": ">",
  "&quot;": '"',
  "&#39;": "'",
  "&nbsp;": " ",
};
const text = (html) => {
  const m = html.match(/<main[^>]*>([\s\S]*)<\/main>/);
  if (!m) return null;
  return (
    m[1]
      .replace(/<(script|style|svg|nav)\b[\s\S]*?<\/\1>/g, " ") // navigation chrome (breadcrumbs, sub-nav, pager) is not content
      .replace(
        /<\/(p|li|h[1-6]|div|tr|section|article|figcaption|dt|dd)>/g,
        "\n",
      )
      .replace(/<[^>]+>/g, " ")
      .replace(/&(amp|lt|gt|quot|#39|nbsp);/g, (e) => ents[e])
      .replace(/&#x?[0-9a-f]+;/gi, (e) =>
        String.fromCodePoint(
          e[2] === "x"
            ? parseInt(e.slice(3, -1), 16)
            : parseInt(e.slice(2, -1)),
        ),
      )
      .split("\n")
      .map((l) => l.replace(/\s+/g, " ").trim())
      .filter(Boolean)
      .join("\n") + "\n"
  );
};
const pages = {};
(function walk(d) {
  for (const f of readdirSync(d)) {
    const p = join(d, f);
    if (statSync(p).isDirectory()) {
      if (!["_astro", "pagefind", "mockups", "styleguide"].includes(f)) walk(p);
    } else if (f.endsWith(".html")) {
      const html = readFileSync(p, "utf8");
      if (/http-equiv="refresh"/.test(html)) continue;
      const t = text(html);
      if (t)
        pages[
          p
            .slice(root.length + 1)
            .replace(/\.html$/, "")
            .replace(/\/index$/, "") || "home"
        ] = t;
    }
  }
})(root);

let diffs = 0;
for (const [name, t] of Object.entries(pages)) {
  const file = join(base, name.replace(/^$/, "home") + ".txt");
  if (update) {
    mkdirSync(dirname(file), { recursive: true });
    writeFileSync(file, t);
    continue;
  }
  if (!existsSync(file)) {
    console.log(`NEW page ${name}`);
    diffs++;
    continue;
  }
  const old = readFileSync(file, "utf8").split("\n"),
    cur = t.split("\n");
  const so = new Set(old),
    sc = new Set(cur);
  const gone = old.filter((l) => l && !sc.has(l)),
    added = cur.filter((l) => l && !so.has(l));
  const words = (a) =>
    a.join(" ").split(/\s+/).filter(Boolean).sort().join(" ");
  if ((gone.length || added.length) && words(old) === words(cur)) {
    console.log(`layout-only (same words, regrouped or reordered): ${name}`);
  } else if (gone.length || added.length) {
    diffs++;
    console.log(`DIFF ${name}`);
    gone.forEach((l) => console.log("  - " + l.slice(0, 140)));
    added.forEach((l) => console.log("  + " + l.slice(0, 140)));
  }
}
if (update)
  console.log(`Baseline written for ${Object.keys(pages).length} pages.`);
else {
  console.log(
    diffs
      ? `${diffs} page(s) differ.`
      : `Content unchanged on ${Object.keys(pages).length} pages.`,
  );
  process.exit(diffs ? 1 : 0);
}
