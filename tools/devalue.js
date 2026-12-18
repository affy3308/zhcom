// Декодер devalue-пейлоада Nuxt 3 (формат <script type="application/json" data-nuxt-data="nuxt-app">).
// Пейлоад — плоский массив, где словари и массивы содержат целочисленные ссылки на элементы массива.
'use strict';

function decode(raw) {
  const arr = typeof raw === 'string' ? JSON.parse(raw) : raw;
  const cache = new Map();

  function resolve(i, stack) {
    if (typeof i !== 'number') return i; // литерал (строка/булево/null вне ссылок)
    if (cache.has(i)) return cache.get(i);
    if (stack.has(i)) return undefined; // циклическая ссылка
    stack.add(i);
    const node = arr[i];
    let out;
    if (Array.isArray(node)) {
      // служебные обёртки: ["ShallowReactive", idx], ["Reactive", idx] и т.п.
      if (node.length === 2 && typeof node[0] === 'string' && typeof node[1] === 'number'
          && /^(Shallow)?(Reactive|Ref)$/.test(node[0])) {
        out = resolve(node[1], stack);
      } else {
        out = node.map((v) => resolve(v, stack));
      }
    } else if (node && typeof node === 'object') {
      out = {};
      for (const [k, v] of Object.entries(node)) out[k] = resolve(v, stack);
    } else {
      out = node;
    }
    stack.delete(i);
    cache.set(i, out);
    return out;
  }

  const root = {};
  for (const [k, v] of Object.entries(arr[1])) root[k] = resolve(v, new Set());
  return root;
}

/** Извлечь и декодировать пейлоад из HTML-страницы */
function decodePage(html) {
  const m = html.match(/<script type="application\/json" data-nuxt-data="nuxt-app"[^>]*>([\s\S]*?)<\/script>/);
  if (!m) return null;
  return decode(m[1]);
}

/** Ключи вида getLotDetail-<id> из раздела data пейлоада */
function extractLots(decoded) {
  const data = decoded && decoded.data;
  if (!data || typeof data !== 'object') return {};
  const lots = {};
  for (const [key, value] of Object.entries(data)) {
    const mm = key.match(/^getLotDetail-(\d+)$/);
    if (mm) lots[mm[1]] = value;
  }
  return lots;
}

module.exports = { decode, decodePage, extractLots };
