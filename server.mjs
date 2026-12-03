import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
const dir = dirname(fileURLToPath(import.meta.url));
const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8' };
const allowed = new Set(['/','/index.html','/style.css','/app.mjs','/engine.mjs']);
const port = Number(process.env.PORT || 4173);
createServer(async (req, res) => {
  const pathname = new URL(req.url, 'http://localhost').pathname;
  if (!allowed.has(pathname)) { res.writeHead(404).end('Not found'); return; }
  const file = join(dir, pathname === '/' ? 'index.html' : pathname.slice(1));
  try {
    const data = await readFile(file);
    res.writeHead(200, { 'Content-Type': types[file.slice(file.lastIndexOf('.'))], 'X-Content-Type-Options': 'nosniff', 'Cache-Control': 'no-store' }).end(data);
  } catch { res.writeHead(500).end('Server error'); }
}).listen(port, '127.0.0.1', () => console.log(`Code-based demo: http://127.0.0.1:${port}`));
