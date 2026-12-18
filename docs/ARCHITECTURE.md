# Архитектура zhcom.ru

## Общая схема

```
┌─────────┐   HTTP    ┌────────────────────────────────────────────┐
│ Клиент  │ ─────────▶│ Nuxt 3 SSR (zhcom.ru)                      │
│ браузер │ ◀──────── │  Vue 3 + Pinia + Swiper + GSAP             │
└─────────┘  HTML+JS  └──────┬─────────────────────┬────────────────┘
                             │ SSR: $fetch server-  │ клиентский роутинг
                             ▼ side к своему же API │
                     ┌───────────────┐             │
                     │ /api/* — REST │             │
                     │ (Django REST  │             │
                     │ Framework)    │             │
                     └──────┬────────┘             │
                            │ синхронизация/обмен   │
                            ▼                       │
                     ┌───────────────┐              │
                     │      1С       │ (учёт квартир,│
                     │  (обмен данными,│  цен, остатков)│
                     └───────────────┘              │
```

## Технологии (по следам в бандле)

| Компонент | Следы |
|---|---|
| Nuxt 3 + Vue 3 | `data-nuxt-data="nuxt-app"`, devalue-пейлоад, чанки `/_nuxt/*.js` |
| Pinia | ключ `pinia` в пейлоаде |
| Swiper | `swiper.CIJjmgSP.css`, классы swiper |
| GSAP | `https://gsap.com` в sourcemap-комментариях |
| Yandex Maps | `api-maps.yandex.ru`, ключ `93f1cd82-4550-11ed-8292-00155dfe0e11` |
| imgproxy | `IMGPROXY_SITE_HOST=https://zhcom.ru/proxy`, `baseURL:"https://zhcom.ru/proxy"` |
| Yandex Cloud Storage | `storage.yandexcloud.net/zhelezno-media` — исходники изображений |
| Sentry | `dsn: ...@sentry.idacloud.ru/37` (сборщик ошибок, idacloud) |
| Яндекс.Метрика / Вебвизор | `mc.yandex.ru`, `webvisor.com` |
| Calltouch | `mod.calltouch.ru` (коллтрекинг) |
| Разработчик | `idaproject.com` — студия IDA Project |

## Публичный runtime-конфиг (из `window.__NUXT__.config`)

```js
{
  public: {
    sentry: { dsn: "https://a7d3...@sentry.idacloud.ru/37", environment: "main" },
    DOMAIN: "https://zhcom.ru",
    IS_DEV: false,
    IS_METRICS_ENABLED: true,
    IMGPROXY_SITE_HOST: "https://zhcom.ru/proxy",
    SERVER_API_URL: "https://zhcom.ru",   // бэкенд API на том же домене
    // ...
  }
}
```

## Маршруты (из бандла)

Шаблоны: `/:citySlug`, `/:citySlug/flats`, `/:citySlug/flats/:id`, `/:citySlug/commercial`,
`/:citySlug/projects`, `/:citySlug/projects/:slug`, `/:citySlug/promos`, `/:citySlug/progress`,
`/:citySlug/contacts`, `/:citySlug/favorites`, `/about`, `/publications/news`, `/publications/media`,
печатные версии `/*/print` и др. Города: kirov, izhevsk, ulyanovsk, ekaterinburg, perm, volgograd.

## Как отдаётся страница

1. Nuxt на сервере резолвит маршрут, ходит в `/api/*` (сервер-сайд).
2. Результат кладётся в devalue-пейлоад: `<script type="application/json" data-nuxt-data="nuxt-app">`.
3. Ключи пейлоада — это ключи `useAsyncData`: `getLotDetail-32368`, `getMortgageData:/izhevsk/flats/32368/` и т.п.
4. Гидратация на клиенте; дальнейшая навигация — клиентская, с догрузкой чанков.

См. `DECODED.md` — формат пейлоада и декодер.
