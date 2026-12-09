// Runs axe-core (WCAG 2.2 AA rules) on every built page at desktop and mobile widths.
// Usage: npm run build && node scripts/a11y-check.mjs
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";
import { chromium } from "playwright";
import AxeBuilder from "@axe-core/playwright";
import { serveDist } from "./serve-dist.mjs";

const pages = [];
(function walk(d) {
  for (const n of readdirSync(d)) {
    const p = join(d, n);
    if (statSync(p).isDirectory()) walk(p);
    else if (n === "index.html" || n === "404.html")
      pages.push("/" + relative("dist", p).replace(/index\.html$/, ""));
  }
})("dist");
const skip = /^\/(styleguide|mockups)\//;
const isRedirect = (p) =>
  /http-equiv="refresh"/i.test(
    readFileSync(join("dist", p.endsWith("/") ? p + "index.html" : p), "utf8"),
  );
const targets = pages.filter((p) => !skip.test(p) && !isRedirect(p));

const server = await serveDist(4401);
const browser = await chromium.launch();
let bad = 0;
for (const [label, width] of [
  ["desktop", 1280],
  ["mobile", 390],
]) {
  // reduced motion: axe samples colours mid-animation otherwise (title fade-ins), which gives false contrast failures
  const ctx = await browser.newContext({
    viewport: { width, height: 900 },
    reducedMotion: "reduce",
  });
  const page = await ctx.newPage();
  for (const path of targets) {
    await page.goto(`http://localhost:4401${path}`);
    const { violations } = await new AxeBuilder({ page })
      .withTags([
        "wcag2a",
        "wcag2aa",
        "wcag21a",
        "wcag21aa",
        "wcag22aa",
        "best-practice",
      ])
      .analyze();
    for (const v of violations) {
      bad++;
      console.log(`FAIL [${label}] ${path} ${v.id} (${v.impact}): ${v.help}`);
      for (const n of v.nodes.slice(0, 3))
        console.log(`       ${n.target.join(" ")}`);
    }
  }
  await ctx.close();
}
await browser.close();
server.close();
console.log(
  bad
    ? `${bad} accessibility problem(s) across ${targets.length} pages`
    : `ok: no axe violations on ${targets.length} pages (desktop + mobile)`,
);
process.exit(bad ? 1 : 0);
