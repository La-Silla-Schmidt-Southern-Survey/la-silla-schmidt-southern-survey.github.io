// Run after `npm run build`. Every URL on the old ls4.org site must resolve in dist/
// (either a real page or a redirect page).
import { existsSync, readFileSync } from "node:fs";
const paths = [
  "/",
  "/about/",
  "/about/timeline/",
  "/about/technical-specifications/",
  "/about/partners/",
  "/about/partners/team/",
  "/about/acknowledgements/",
  "/science/",
  "/science/multi-messenger-astronomy/",
  "/science/cosmology/",
  "/science/massive-black-holes/",
  "/science/galactic-variables-and-transients/",
  "/science/physics-of-supernovae-and-extragalactic-transients/",
  "/survey/",
  "/survey/public-survey/",
  "/survey/partnership-survey/",
  "/survey/pipeline-and-alerts/",
  "/news/",
];
let bad = 0;
for (const p of paths) {
  const f = `dist${p}index.html`;
  const ok = existsSync(f);
  const redirect = ok && /http-equiv="refresh"/i.test(readFileSync(f, "utf8"));
  if (!ok) bad++;
  console.log(`${ok ? "ok  " : "FAIL"} ${p}${redirect ? "  (redirect)" : ""}`);
}
process.exit(bad ? 1 : 0);
