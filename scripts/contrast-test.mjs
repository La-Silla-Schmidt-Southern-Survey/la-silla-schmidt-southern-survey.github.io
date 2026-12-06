// Parses src/styles/tokens.css and checks WCAG contrast for token pairs. Exits 1 on failure.
import { readFileSync } from "node:fs";
const css = readFileSync(
  new URL("../src/styles/tokens.css", import.meta.url),
  "utf8",
);
const t = Object.fromEntries(
  [...css.matchAll(/--([\w-]+):\s*(#[0-9a-fA-F]{6})/g)].map((m) => [
    m[1],
    m[2],
  ]),
);
import { ratio } from "./contrast-test-lib.mjs";
// [foreground, background, minimum]
const pairs = [
  ["brown-dark", "sand", 4.5],
  ["brown-dark", "paper", 4.5],
  ["brown-dark", "band", 4.5],
  ["crimson", "sand", 4.5],
  ["crimson", "paper", 4.5],
  ["crimson", "band", 4.5],
  ["crimson-deep", "sand", 4.5],
  ["crimson-deep", "paper", 4.5],
  ["crimson-deep", "band", 4.5],
  ["ink-muted", "sand", 4.5],
  ["ink-muted", "paper", 4.5],
  ["ink-muted", "band", 4.5],
  ["sand", "brown-dark", 4.5],
  ["paper", "crimson", 4.5],
  ["sand", "crimson", 4.5],
  ["filter-g", "sand", 3],
  ["filter-i", "sand", 3],
  ["filter-z", "sand", 3],
  ["filter-g", "paper", 3],
  ["filter-i", "paper", 3],
  ["filter-z", "paper", 3],
];
let bad = 0;
for (const [f, b, min] of pairs) {
  const r = ratio(t[f], t[b]);
  const ok = r >= min;
  if (!ok) bad++;
  console.log(
    `${ok ? "ok  " : "FAIL"} ${f} on ${b}: ${r.toFixed(2)}:1 (min ${min})`,
  );
}
process.exit(bad ? 1 : 0);
