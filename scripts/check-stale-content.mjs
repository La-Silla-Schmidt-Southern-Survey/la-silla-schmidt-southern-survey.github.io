// Run after `npm run build`. Fails if numbers or wording that PLAN.md §6 replaced reappear in dist/.
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

const banned = [
  [/>\s*10,000 sq/i, 'nightly area ">10,000 sq. deg." (plan §6 row 4)'],
  [/~?9000 sq/i, 'nightly area "~9000 sq. deg." (row 4)'],
  [/>\s*5000 sq/i, 'nightly area ">5000 sq. deg." (row 4)'],
  [/800 unbiased/i, 'cosmology "800 unbiased SNe Ia" (row 5)'],
  [/5000 SNe Ia/i, 'cosmology "5000 SNe Ia" (row 5)'],
  [/20,000 sq\. ?deg/i, 'cosmology "20,000 sq. deg." footprint (row 5)'],
  [/sq\. deg/i, 'old unit "sq. deg." (use deg²)'],
  [/La Silla Southern Sky/i, "wrong survey name (row 7)"],
  [/Millenium/i, 'misspelling "Millenium" (row 7)'],
  [/initial proprietary period/i, "old partnership wording (row 8)"],
  [/Oct 2024/i, "old camera-shipping date"],
  [
    /Galactic Variables and Transients|Cosmology with Supernovae|Physics of Supernovae and Extragalactic|Multi-Messenger Astronomy/,
    "old science working-group name (row 6)",
  ],
];
const skip = /\/(styleguide|mockups)\//;
const files = [];
(function walk(d) {
  for (const n of readdirSync(d)) {
    const p = join(d, n);
    if (statSync(p).isDirectory()) walk(p);
    else if (p.endsWith(".html") && !skip.test(p)) files.push(p);
  }
})("dist");
let bad = 0;
for (const f of files) {
  const text = readFileSync(f, "utf8").replace(/<[^>]+>/g, " ");
  for (const [re, why] of banned) {
    if (re.test(text)) {
      bad++;
      console.log(`FAIL ${f}: ${why}`);
    }
  }
}
console.log(bad ? `${bad} problem(s)` : `ok (${files.length} pages checked)`);
process.exit(bad ? 1 : 0);
