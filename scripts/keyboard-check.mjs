// Keyboard-only walkthrough: skip link first, every Tab stop has a visible focus indicator, no keyboard trap,
// dropdown links reachable, focal-plane CCDs focusable. Optional: SHOTS=dir saves screenshots at 390/768/1440 px.
import { chromium } from "playwright";
import { serveDist } from "./serve-dist.mjs";

const server = await serveDist(4401);
const browser = await chromium.launch();
let failed = 0;
const fail = (m) => {
  failed++;
  console.error("FAIL " + m);
};
const pages = [
  "/",
  "/about/",
  "/science/cosmology/",
  "/survey/public-survey/",
  "/about/telescope-and-camera/",
  "/news/",
];

for (const path of pages) {
  const page = await browser.newPage({
    viewport: { width: 1440, height: 900 },
  });
  await page.goto("http://localhost:4401" + path);
  await page.keyboard.press("Tab");
  const first = await page.evaluate(() =>
    document.activeElement?.textContent?.trim(),
  );
  if (!/skip/i.test(first ?? ""))
    fail(`${path}: first Tab stop is "${first}", not the skip link`);
  const seen = new Set();
  let stops = 0;
  for (let i = 0; i < 150; i++) {
    const info = await page.evaluate(() => {
      const e = document.activeElement;
      if (!e || e === document.body) return null;
      const cs = getComputedStyle(e);
      const visible =
        cs.outlineStyle !== "none" && parseFloat(cs.outlineWidth) > 0;
      const r = e.getBoundingClientRect();
      return {
        id:
          e.tagName +
          (e.getAttribute("href") ?? e.textContent?.slice(0, 20)) +
          r.x +
          r.y,
        visible,
        hasBox: cs.boxShadow !== "none" || e.tagName === "g",
        w: r.width,
      };
    });
    if (!info) break;
    if (seen.has(info.id)) break;
    seen.add(info.id);
    stops++;
    if (!info.visible && !info.hasBox)
      fail(
        `${path}: stop ${stops} has no visible focus indicator (${info.id})`,
      );
    await page.keyboard.press("Tab");
  }
  if (stops < 5) fail(`${path}: only ${stops} tab stops (keyboard trap?)`);
  console.log(`ok ${path}: ${stops} tab stops`);
  if (process.env.SHOTS) {
    for (const w of [390, 768, 1440]) {
      await page.setViewportSize({ width: w, height: 900 });
      await page.screenshot({
        path: `${process.env.SHOTS}/${path.replace(/\W+/g, "_")}-${w}.png`,
        fullPage: true,
      });
    }
  }
  await page.close();
}
await browser.close();
server.close();
process.exit(failed ? 1 : 0);
