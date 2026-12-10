// A tiny static server for out/, aware of the base path and of extensionless
// URLs. Used by the scripts that open the built site in Chrome (CV PDFs, Intro.mov).
import { createServer } from "node:http";
import { existsSync, readFileSync, statSync } from "node:fs";
import { extname, join, normalize } from "node:path";

const TYPES = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript",
  ".css": "text/css",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".webp": "image/webp",
  ".woff2": "font/woff2",
  ".json": "application/json",
};

export async function serveStatic(root, basePath = "") {
  const server = createServer((request, response) => {
    let path = decodeURIComponent(new URL(request.url ?? "/", "http://x").pathname);
    if (basePath && path.startsWith(basePath)) path = path.slice(basePath.length) || "/";
    const candidates = [path, `${path}.html`, join(path, "index.html")];
    for (const candidate of candidates) {
      const file = normalize(join(root, candidate));
      if (!file.startsWith(normalize(root))) break;
      if (existsSync(file) && statSync(file).isFile()) {
        response.writeHead(200, { "content-type": TYPES[extname(file)] ?? "application/octet-stream" });
        response.end(readFileSync(file));
        return;
      }
    }
    response.writeHead(404);
    response.end();
  });
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  return { origin: `http://127.0.0.1:${server.address().port}`, close: () => server.close() };
}
