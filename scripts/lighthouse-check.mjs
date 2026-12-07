// Lighthouse (mobile) budgets from PLAN.md §9 on Home, Public Survey, a science page and News.
// Usage: npm run build && node scripts/lighthouse-check.mjs
import lighthouse from "lighthouse";
import { chromium } from "playwright";
import { launch } from "chrome-launcher";
import { serveDist } from "./serve-dist.mjs";

const budgets = {
  performance: 0.95,
  accessibility: 1,
  "best-practices": 0.95,
  seo: 1,
};
const urls = ["/", "/survey/public-survey/", "/science/cosmology/", "/news/"];
const server = await serveDist(4402);
const chrome = await launch({
  chromePath: chromium.executablePath(),
  chromeFlags: ["--headless=new", "--no-sandbox"],
});
let bad = 0;
for (const u of urls) {
  const { lhr } = await lighthouse(`http://localhost:4402${u}`, {
    port: chrome.port,
    output: "json",
    logLevel: "error",
  });
  const scores = Object.fromEntries(
    Object.keys(budgets).map((k) => [k, lhr.categories[k].score]),
  );
  const fails = Object.entries(budgets).filter(([k, min]) => scores[k] < min);
  if (fails.length) bad++;
  console.log(
    `${fails.length ? "FAIL" : "ok  "} ${u}  ` +
      Object.entries(scores)
        .map(([k, v]) => `${k} ${Math.round(v * 100)}`)
        .join(", "),
  );
  for (const [k] of fails) {
    for (const a of Object.values(lhr.audits)
      .filter(
        (a) =>
          lhr.categories[k].auditRefs.some((r) => r.id === a.id) &&
          a.score !== null &&
          a.score < 1 &&
          a.scoreDisplayMode !== "notApplicable" &&
          a.scoreDisplayMode !== "informative",
      )
      .slice(0, 5))
      console.log(
        `       [${k}] ${a.title}${a.displayValue ? " (" + a.displayValue + ")" : ""}`,
      );
  }
}
await chrome.kill();
server.close();
process.exit(bad ? 1 : 0);
