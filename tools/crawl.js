// Краулер зеркала zhcom.ru
// Использование: node tools/crawl.js [--media]
//   по умолчанию скачивает HTML всех страниц из inventory/urls.txt в mirror/,
//   извлекает данные квартир в data/flats.jsonl и собирает список ассетов в inventory/assets.txt
//   --media: дополнительно скачивает /_nuxt/* чанки и /proxy/* изображения в mirror/
'use strict';
const fs = require('fs');
const path = require('path');
const { decodePage, extractLots } = require('./devalue');

const ROOT = path.join(__dirname, '..');
const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Safari/537.36';
const CONCURRENCY = 6;
const TIMEOUT = 45000;
const RETRIES = 3;

const args = process.argv.slice(2);
const WITH_MEDIA = args.includes('--media');

function urlToPath(u) {
  const p = new URL(u).pathname;
  if (p === '/' || p === '') return path.join(ROOT, 'mirror', 'index.html');
  const clean = p.replace(/\/+$/, '');
  return path.join(ROOT, 'mirror', clean, 'index.html');
}

async function fetchBuf(u, attempt = 0) {
  const ctrl = new AbortController();
  const t = setTimeout(() => ctrl.abort(), TIMEOUT);
  try {
    const r = await fetch(u, { headers: { 'User-Agent': UA, 'Accept': '*/*' }, redirect: 'follow', signal: ctrl.signal });
    if (!r.ok) throw new Error('HTTP ' + r.status);
    return Buffer.from(await r.arrayBuffer());
  } catch (e) {
    if (attempt < RETRIES) { await new Promise((r) => setTimeout(r, 1000 * (attempt + 1))); return fetchBuf(u, attempt + 1); }
    throw e;
  } finally { clearTimeout(t); }
}

const assets = new Set();
if (fs.existsSync(path.join(ROOT, 'inventory', 'assets.txt'))) {
  fs.readFileSync(path.join(ROOT, 'inventory', 'assets.txt'), 'utf-8').split('\n').forEach((l) => l && assets.add(l));
}
function collectAssets(html) {
  const re = /(?:\/_nuxt\/|\/proxy\/)[A-Za-z0-9\-._~:/?#[\]@!$&'()*+,;=%]+/g;
  let m; let n = 0;
  while ((m = re.exec(html))) { const a = m[0].replace(/&amp;/g, '&'); if (!assets.has(a)) { assets.add(a); n++; } }
  return n;
}

function saveAssetsList() {
  fs.writeFileSync(path.join(ROOT, 'inventory', 'assets.txt'), [...assets].sort().join('\n') + '\n');
}

const flatsStream = fs.createWriteStream(path.join(ROOT, 'data', 'flats.jsonl'), { flags: 'a' });

async function crawlPage(u) {
  const f = urlToPath(u);
  if (fs.existsSync(f)) return 'skip';
  fs.mkdirSync(path.dirname(f), { recursive: true });
  const buf = await fetchBuf(u);
  const html = buf.toString('utf-8');
  fs.writeFileSync(f, buf);
  collectAssets(html);
  const flatMatch = u.match(/\/([a-z]+)\/flats\/(\d+)\/$/);
  if (flatMatch) {
    try {
      const d = decodePage(html);
      const lots = d ? extractLots(d) : {};
      for (const [id, lot] of Object.entries(lots)) {
        flatsStream.write(JSON.stringify({ city: flatMatch[1], id: Number(id), url: u, fetchedAt: new Date().toISOString(), lot }) + '\n');
      }
    } catch (e) { console.error('decode fail', u, e.message); }
  }
  return 'ok';
}

async function crawlMedia() {
  const list = [...assets];
  let done = 0, fail = 0, bytes = 0;
  const queue = list.filter((a) => {
    const local = path.join(ROOT, 'mirror', a.split('?')[0]);
    return !fs.existsSync(local);
  });
  console.log('media to download:', queue.length);
  async function worker() {
    while (queue.length) {
      const a = queue.pop();
      const local = path.join(ROOT, 'mirror', a.split('?')[0]);
      try {
        fs.mkdirSync(path.dirname(local), { recursive: true });
        const buf = await fetchBuf('https://zhcom.ru' + a);
        fs.writeFileSync(local, buf);
        bytes += buf.length; done++;
      } catch (e) { fail++; }
      if ((done + fail) % 200 === 0) { console.log(`media: ${done} ok / ${fail} fail / ${(bytes / 1e6).toFixed(0)} MB`); saveAssetsList(); }
    }
  }
  await Promise.all(Array.from({ length: CONCURRENCY }, worker));
  console.log(`media done: ${done} ok, ${fail} fail, ${(bytes / 1e6).toFixed(1)} MB`);
}

(async () => {
  const urls = fs.readFileSync(path.join(ROOT, 'inventory', 'urls.txt'), 'utf-8').split('\n').filter(Boolean);
  console.log('total urls:', urls.length);
  const queue = [...urls];
  let done = 0, fail = 0, skipped = 0;
  const t0 = Date.now();
  async function worker() {
    while (queue.length) {
      const u = queue.pop();
      try { const r = await crawlPage(u); if (r === 'skip') skipped++; else done++; }
      catch (e) { fail++; console.error('FAIL', u, e.message); }
      const total = done + fail + skipped;
      if (total % 100 === 0) {
        const rate = total / ((Date.now() - t0) / 1000);
        console.log(`${total}/${urls.length} (ok=${done} skip=${skipped} fail=${fail}) ${rate.toFixed(1)} p/s, assets=${assets.size}`);
        saveAssetsList();
      }
    }
  }
  await Promise.all(Array.from({ length: CONCURRENCY }, worker));
  saveAssetsList();
  console.log(`pages done: ok=${done} skip=${skipped} fail=${fail}, assets=${assets.size}`);
  if (WITH_MEDIA) await crawlMedia();
  flatsStream.end();
})();
