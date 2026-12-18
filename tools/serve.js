#!/usr/bin/env node
/**
 * serve.js — локальный просмотр зеркала zhcom.ru
 *
 *   node tools/serve.js [порт]        (по умолчанию 8080)
 *
 * Отдаёт статику из mirror/: путь URL → mirror/<путь>/index.html.
 * Чего нет в зеркале (медиа через /proxy/..., favicon и т.п.) —
 * прозрачно подтягивает с живого сайта, так что страницы выглядят целыми.
 */
const http = require('http');
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..', 'mirror');
const UPSTREAM = 'https://zhcom.ru';
const PORT = Number(process.argv[2]) || 8080;

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.gif': 'image/gif',
  '.ico': 'image/x-icon',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.pdf': 'application/pdf',
};

function localFile(urlPath) {
  // раскодированный путь, защита от выхода за пределы mirror/
  const p = path.normalize(decodeURIComponent(urlPath)).replace(/^([/\\])+/, '');
  const base = path.join(ROOT, p);
  if (!base.startsWith(ROOT)) return null;
  for (const cand of [path.join(base, 'index.html'), base]) {
    if (fs.existsSync(cand) && fs.statSync(cand).isFile()) return cand;
  }
  return null;
}

const server = http.createServer((req, res) => {
  const url = new URL(req.url, 'http://localhost');
  const file = localFile(url.pathname);
  if (file) {
    res.writeHead(200, { 'Content-Type': MIME[path.extname(file).toLowerCase()] || 'application/octet-stream' });
    fs.createReadStream(file).pipe(res);
    return;
  }
  // fallback: проксируем с живого сайта (медиа, API, favicon…)
  const target = UPSTREAM + url.pathname + url.search;
  fetch(target, { headers: { 'User-Agent': 'zhcom-mirror/1.0', Accept: req.headers.accept || '*/*' } })
    .then(up => {
      if (!up.ok && up.status !== 404) console.log('upstream', up.status, url.pathname);
      res.writeHead(up.status, { 'Content-Type': up.headers.get('content-type') || 'application/octet-stream' });
      return require('stream').Readable.fromWeb(up.body).pipe(res);
    })
    .catch(err => {
      res.writeHead(502, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('502 upstream error: ' + err.message);
    });
});

server.listen(PORT, () => {
  console.log(`Зеркало zhcom.ru: http://localhost:${PORT}/`);
  console.log(`Страниц в зеркале: ищется в ${ROOT}`);
});
