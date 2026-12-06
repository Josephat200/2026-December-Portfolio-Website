'use strict';

const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');

const PORT = Number(process.env.PORT) || 3456;
const HOST = process.env.HOST || '127.0.0.1';
const ROOT_DIR = __dirname;

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.txt': 'text/plain; charset=utf-8',
};

function resolveStaticPath(requestUrl) {
  const urlObj = new URL(requestUrl, `http://${HOST}:${PORT}`);
  let pathname = decodeURIComponent(urlObj.pathname);

  if (pathname === '/') {
    pathname = '/index.html';
  }

  if (!path.extname(pathname)) {
    const htmlCandidate = `${pathname}.html`;
    if (fs.existsSync(path.join(ROOT_DIR, htmlCandidate))) {
      pathname = htmlCandidate;
    }
  }

  const normalized = path.normalize(pathname).replace(/^(\.\.[/\\])+/, '');
  const resolved = path.join(ROOT_DIR, normalized);

  if (!resolved.startsWith(ROOT_DIR) || resolved === path.join(ROOT_DIR, 'server.js')) {
    return null;
  }

  return resolved;
}

const server = http.createServer(async (req, res) => {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.writeHead(405, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Method Not Allowed');
    return;
  }

  const filePath = resolveStaticPath(req.url || '/');
  if (!filePath) {
    res.writeHead(403, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Forbidden');
    return;
  }

  try {
    const stat = await fs.promises.stat(filePath);
    if (!stat.isFile()) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('Not Found');
      return;
    }

    const ext = path.extname(filePath).toLowerCase();
    const contentType = MIME_TYPES[ext] || 'application/octet-stream';

    res.writeHead(200, {
      'Content-Type': contentType,
      'Content-Length': stat.size,
      'X-Content-Type-Options': 'nosniff',
    });

    if (req.method === 'HEAD') {
      res.end();
      return;
    }

    fs.createReadStream(filePath).pipe(res);
  } catch (err) {
    if (err.code === 'ENOENT') {
      const notFoundPage = path.join(ROOT_DIR, '404.html');
      if (fs.existsSync(notFoundPage)) {
        const content = await fs.promises.readFile(notFoundPage);
        res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
        res.end(content);
        return;
      }
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('404 Not Found');
      return;
    }

    console.error('[server] Static serve error:', err);
    res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Internal Server Error');
  }
});

server.listen(PORT, HOST, () => {
  console.log(`Josphat Omondi static portfolio running at http://${HOST}:${PORT}`);
});
