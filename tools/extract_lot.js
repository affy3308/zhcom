// Извлечь полные данные квартиры из сохранённой HTML-страницы зеркала
// Использование: node tools/extract_lot.js mirror/izhevsk/flats/32368/index.html
'use strict';
const fs = require('fs');
const { decodePage, extractLots } = require('./devalue');

const f = process.argv[2];
if (!f) { console.error('укажите путь к HTML файлу'); process.exit(1); }
const html = fs.readFileSync(f, 'utf-8');
const payload = decodePage(html);
const lots = extractLots(payload);
console.log(JSON.stringify(lots, null, 2));
