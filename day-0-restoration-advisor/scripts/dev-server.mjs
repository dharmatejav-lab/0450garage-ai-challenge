// Local dev server. On Vercel, files in api/ run as serverless functions and
// public/ is served as static files. Locally, this server does the same thing:
// it routes /api/<name> to the same api/<name>.js handlers and serves public/.

import http from "node:http";
import { readFile } from "node:fs/promises";
import { extname, join, normalize } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = fileURLToPath(new URL("..", import.meta.url));
const PUBLIC_DIR = join(ROOT, "public");
const PORT = Number(process.env.PORT) || 4500;
const ROUTES = { "/api/chat": "../api/chat.mjs", "/api/tokens": "../api/tokens.mjs", "/api/config": "../api/config.mjs", "/api/health": "../api/health.mjs" };
const MIME = { ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".css": "text/css", ".png": "image/png", ".svg": "image/svg+xml" };

async function toWebRequest(req) {
  let body;
  if (req.method !== "GET" && req.method !== "HEAD") {
    const chunks = [];
    for await (const c of req) chunks.push(c);
    body = Buffer.concat(chunks);
  }
  return new Request(`http://localhost:${PORT}${req.url}`, { method: req.method, headers: req.headers, body });
}

const server = http.createServer(async (req, res) => {
  const path = req.url.split("?")[0];
  if (ROUTES[path]) {
    const mod = await import(ROUTES[path]);
    const fn = mod[req.method];
    if (!fn) { res.writeHead(405); return res.end(); }
    const response = await fn(await toWebRequest(req));
    res.writeHead(response.status, Object.fromEntries(response.headers));
    return res.end(Buffer.from(await response.arrayBuffer()));
  }
  const file = join(PUBLIC_DIR, normalize(path === "/" ? "/index.html" : path));
  const data = file.startsWith(PUBLIC_DIR) ? await readFile(file).catch(() => null) : null;
  if (!data) { res.writeHead(404); return res.end("Not found"); }
  res.writeHead(200, { "content-type": MIME[extname(file)] || "application/octet-stream" });
  res.end(data);
});

server.listen(PORT, () => {
  console.log(`0450 Restoration Advisor running at http://localhost:${PORT}`);
  if (!process.env.ANTHROPIC_API_KEY) console.warn("Warning: ANTHROPIC_API_KEY is not set. Copy .env.example to .env and add your key.");
});
