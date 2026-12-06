// Usage: node scripts/extract-palette.mjs reference/ls4-logo-300.jpg
// Quantises the image to 4 bits/channel, ignores near-white/near-black pixels, prints dominant colours.
import sharp from "sharp";
const file = process.argv[2] ?? "reference/ls4-logo-300.jpg";
const { data, info } = await sharp(file)
  .removeAlpha()
  .raw()
  .toBuffer({ resolveWithObject: true });
const bins = new Map();
for (let i = 0; i < data.length; i += info.channels) {
  const [r, g, b] = [data[i], data[i + 1], data[i + 2]];
  const max = Math.max(r, g, b),
    min = Math.min(r, g, b);
  if (min > 235 || max < 25) continue;
  const key = [r >> 4, g >> 4, b >> 4].join(",");
  const e = bins.get(key) ?? { n: 0, r: 0, g: 0, b: 0 };
  e.n++;
  e.r += r;
  e.g += g;
  e.b += b;
  bins.set(key, e);
}
const hex = (v) => Math.round(v).toString(16).padStart(2, "0");
const total = [...bins.values()].reduce((s, e) => s + e.n, 0);
[...bins.values()]
  .sort((a, b) => b.n - a.n)
  .slice(0, 12)
  .forEach((e) =>
    console.log(
      `#${hex(e.r / e.n)}${hex(e.g / e.n)}${hex(e.b / e.n)}  ${((100 * e.n) / total).toFixed(1)}%`,
    ),
  );
