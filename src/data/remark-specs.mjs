// Replaces {{path.in.specs}} in Markdown text with the value from specs.yaml.
import { visit } from "unist-util-visit";
import { fmt } from "./specs.mjs";

export default function remarkSpecs() {
  return (tree) => {
    visit(tree, "text", (node) => {
      node.value = node.value.replace(/\{\{\s*([\w.]+)\s*\}\}/g, (_, p) =>
        fmt(p),
      );
    });
  };
}
