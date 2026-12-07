// Loads src/data/specs.yaml. Usable from Astro pages and from the Markdown remark plugin.
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { parse } from "yaml";

export const specs = parse(
  readFileSync(join(process.cwd(), "src/data/specs.yaml"), "utf8"),
);

/** fmt('camera.fov') -> "~20 deg²". Throws on unknown paths so typos fail the build. */
export function fmt(path) {
  const leaf = path.split(".").reduce((o, k) => (o == null ? o : o[k]), specs);
  if (leaf == null || leaf.value == null)
    throw new Error(`specs.yaml has no value at "${path}"`);
  return leaf.value;
}

/** fill("{{programs.leg.share}} of public time") -> "~50% of public time" (for frontmatter strings). */
export const fill = (s) =>
  (s ?? "").replace(/\{\{\s*([\w.]+)\s*\}\}/g, (_, p) => fmt(p));
