// Minimal static server for dist/, used by the accessibility and Lighthouse checks.
import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import { extname, join, normalize } from "node:path";

const types = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css",
  ".js": "text/javascript",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".avif": "image/avif",
  ".xml": "application/xml",
  ".txt": "text/plain",
  ".woff2": "font/woff2",
  ".woff": "font/woff",
};

export function serveDist(port = 4400, root = "dist") {
  const server = createServer(async (req, res) => {
    let p = normalize(
      decodeURIComponent(new URL(req.url, "http://x").pathname),
    ).replace(/^(\.\.[/\\])+/, "");
    let file = join(root, p);
    try {
      if ((await stat(file)).isDirectory()) file = join(file, "index.html");
    } catch {
      res.writeHead(404, { "content-type": "text/html" });
      return res.end(
        await readFile(join(root, "404.html")).catch(() => "Not found"),
      );
    }
    try {
      res.writeHead(200, {
        "content-type": types[extname(file)] ?? "application/octet-stream",
      });
      res.end(await readFile(file));
    } catch {
      res.writeHead(404);
      res.end("Not found");
    }
  });
  return new Promise((resolve) => server.listen(port, () => resolve(server)));
}
