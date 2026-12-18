# Формат SSR-пейлоада Nuxt и декодирование

Каждая страница zhcom.ru — серверный рендер Nuxt 3. Данные лежат прямо в HTML:

```html
<script type="application/json" data-nuxt-data="nuxt-app" data-ssr="true" id="__NUXT_DATA__">
  [["ShallowReactive",1],{"data":2,...}, ...]
</script>
```

Это сериализованный **devalue**: плоский массив, где объекты и массивы содержат
целочисленные индексы-ссылки на элементы того же массива. Обёртки вида
`["ShallowReactive",N]`, `["Reactive",N]`, `["Ref",N]` — реактивные обёртки Vue.

## Ключи пейлоада = ключи useAsyncData

Корневой объект (индекс 1) ссылается на разделы `data`, `state`, `once`, `_errors`,
`serverRendered`, `path`, `pinia`. Раздел `data` — словарь асинхронных данных:

| Ключ | Что это |
|---|---|
| `getLotDetail-{id}` | полная карточка квартиры (лот + дом + проект + отделки + похожие) |
| `getMortgageData:{path}` | ипотечные программы для страницы |
| `i-icons:{name}` | инлайн-SVG иконки |
| `Mortgage`, `Navigation`, … | общие блоки (меню, футер, ипотека) |

## Структура объекта квартиры (getLotDetail)

```jsonc
{
  "detail":  { "id": 32368, "number": "…", "rooms": 3, "area": "…", "price": "…",
               "building": { "id": 116, "number": "1", "completion_year": 2026,
                             "passport": [ { "category": "…", "items": [ … ] } ],
                             "plan_hover": "<polygon …>" } },
  "lotFin":  { /* цены по типам отделки */ },
  "propAdv": [ /* преимущества */ ],
  "smartHouse": {…}, "kitchens": […],
  "simLots": [ /* похожие лоты */ ],
  "similarPlans": [ /* похожие планировки */ ],
  "proj":    { /* проект ЖК */ },
  "projAbout": {…}, "st": {…}, "finishing": […]
}
```

## Декодирование

Готовый декодер — `tools/devalue.js` (без зависимостей, чистый Node):

```js
const { decodePage, extractLots } = require('./tools/devalue');
const fs = require('fs');

const html = fs.readFileSync('mirror/izhevsk/flats/32368/index.html', 'utf-8');
const payload = decodePage(html);          // весь пейлоад
const lots = extractLots(payload);         // только квартиры { "32368": {…} }
console.log(lots['32368'].detail.price);
```

Краулер (`tools/crawl.js`) делает это автоматически для всех 2 254 карточек квартир
и складывает результаты построчно в `data/flats.jsonl` (одна строка = одна квартира,
полный объект). Компактная сводка — `data/by-city/*.csv` (`tools/summarize_flats.js`).

## Восстановление из бандла

JS-бандл — это сборка Vite/Rollup: каждый файл `/_nuxt/*.js` — чанк
(страница, компонент или общий модуль). Декодированные чанки (js-beautify)
содержат полную логику, все строковые константы (URL API, тексты, конфиги) и
структуру компонентов; имена переменных сокращены минификатором.
Список файлов бандла — `inventory/assets-nuxt.txt`.
