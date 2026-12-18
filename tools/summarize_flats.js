// Сводка по всем квартирам: data/flats.jsonl (полные данные) -> data/flats.json (компактная сводка)
'use strict';
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const inFile = path.join(ROOT, 'data', 'flats.jsonl');
const outFile = path.join(ROOT, 'data', 'flats.json');

const rows = [];
for (const line of fs.readFileSync(inFile, 'utf-8').split('\n')) {
  if (!line.trim()) continue;
  try {
    const { city, id, url, lot } = JSON.parse(line);
    const d = lot.detail || {};
    const fin = lot.lotFin || {};
    const proj = lot.proj || {};
    rows.push({
      id,
      city,
      url,
      project: proj.name || proj.title || null,
      project_slug: proj.slug || null,
      building: d.building ? { id: d.building.id, number: d.building.number, completion_year: d.building.completion_year, completion_quarter: d.building.completion_quarter } : null,
      number: d.number ?? null,
      rooms: d.rooms ?? null,
      custom_rooms: d.custom_rooms ?? null,
      area: d.area ?? null,
      floor: d.floor && typeof d.floor === 'object' ? d.floor.number ?? null : d.floor ?? null,
      price: d.price ?? fin.price ?? null,
      price_per_meter: d.price_per_meter ?? null,
      finishing: lot.finishing ? (Array.isArray(lot.finishing) ? lot.finishing.length : true) : null,
      type: d.type ?? null,
    });
  } catch (e) { console.error('skip line:', e.message); }
}
rows.sort((a, b) => a.city.localeCompare(b.city) || a.id - b.id);
fs.writeFileSync(outFile, JSON.stringify({ count: rows.length, generatedAt: new Date().toISOString(), flats: rows }, null, 1));
console.log('flats.json written:', rows.length, 'rows,', (fs.statSync(outFile).size / 1e6).toFixed(2), 'MB');
