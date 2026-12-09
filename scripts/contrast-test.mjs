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
t["label-cream"] = "#fff8e8";
// [foreground, background, minimum]
const pairs = [
  // text on the light backgrounds
  ["ink", "sand", 4.5],
  ["ink", "paper", 4.5],
  ["ink", "sand-deep", 4.5],
  ["ink-soft", "sand", 4.5],
  ["ink-soft", "paper", 4.5],
  ["ink-soft", "sand-deep", 4.5],
  ["red", "sand", 4.5],
  ["red", "paper", 4.5],
  ["red", "sand-deep", 4.5],
  ["rust-dark", "sand", 4.5],
  ["rust-dark", "paper", 4.5],
  ["rust-dark", "sand-deep", 4.5],
  // text on dark backgrounds and filled buttons
  ["sand", "ink", 4.5],
  ["paper", "red", 4.5],
  ["sand", "red", 4.5],
  ["night-ink", "night", 4.5],
  ["night-soft", "night", 4.5],
  ["night-ink", "night-2", 4.5],
  ["amber", "night", 4.5],
  ["amber-light", "night", 4.5],
  // graphics (marks, filter colours on the dark focal-plane panel, stripes)
  // Focal-plane CCD labels are large (28 px) cream text on each band colour, so 3:1 applies.
  // The label, not the colour, carries the filter name.
  ["label-cream", "band-g", 3],
  ["label-cream", "band-i", 3],
  ["label-cream", "band-z", 3],
  ["rust", "sand", 3],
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
