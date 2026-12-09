// Full-page screenshots of every page in a built site, at 1440 and 390 px.
//   node scripts/screenshots.mjs <site-root> <out-dir>      e.g. dist docs/restyle/before
import { chromium } from "playwright";
import { readdirSync, statSync, mkdirSync } from "node:fs";
import { join } from "node:path";
import { serveDist } from "./serve-dist.mjs";

const [root = "dist", out = "docs/restyle/after"] = process.argv.slice(2);
mkdirSync(out, { recursive: true });
const pages = [];
(function walk(d) {
  for (const f of readdirSync(d)) {
    const p = join(d, f);
    if (statSync(p).isDirectory()) {
      if (!["_astro", "pagefind", "assets"].includes(f)) walk(p);
    } else if (f === "index.html" || f === "404.html")
      pages.push(
        "/" +
          p
            .slice(root.length + 1)
            .replace(/index\.html$/, "")
            .replace(/404\.html$/, "404.html"),
      );
  }
})(root);
const server = await serveDist(4410, root);
const browser = await chromium.launch();
for (const w of [1440, 390]) {
  const ctx = await browser.newContext({
    viewport: { width: w, height: 900 },
    reducedMotion: "reduce",
  });
  const page = await ctx.newPage();
  for (const path of pages) {
    await page.goto("http://localhost:4410" + path, { waitUntil: "load" });
    await page.waitForTimeout(150);
    const name =
      (path.replace(/^\/|\/$/g, "").replace(/\//g, "_") || "home") +
      `-${w}.jpg`;
    await page.screenshot({
      path: join(out, name),
      fullPage: true,
      type: "jpeg",
      quality: 55,
    });
  }
  await ctx.close();
}
await browser.close();
server.close();
console.log(`${pages.length} pages x 2 widths -> ${out}`);
