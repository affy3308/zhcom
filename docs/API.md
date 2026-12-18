# REST API сайта (`/api/*`)

Бэкенд — Django REST Framework (пагинация `count/next/previous/results`), отдаёт JSON.
Хост тот же: `SERVER_API_URL = https://zhcom.ru`. Публичный доступ без авторизации.

## Как пользоваться фильтрами

- Город передаётся **GUID из 1С** (`ref_id` из `/api/city/`), не slug и не числовой id:

```bash
curl "https://zhcom.ru/api/properties/?city=0c032551-bcef-11e9-aeaf-00155d058100&limit=12"
```

Машиночитаемый каталог эндпоинтов: `data/api-endpoints.json` (111 шт., извлечены грепом по бандлу).

## Полный список обнаруженных эндпоинтов (из JS-бандла)

### Каталог недвижимости
- `/api/properties` — квартиры/лоты (пагинация, фильтры rooms, area, price, project и т.д.)
- `/api/properties/facets`, `/api/properties/specs`, `/api/properties/filtered_specs`
- `/api/properties/get_error_page_property_info/`
- `/api/properties/get_special_promo_properties`
- `/api/property_page/` — страница лота
- `/api/property-scheme/`, `/api/property-finishing/`, `/api/finishing/`, `/api/floors/`, `/api/sections/`
- `/api/layouts/`, `/api/layouts/facets/`, `/api/layouts/specs/`, `/api/layouts/layouts_for_projects/`
- `/api/commercial`, `/api/commercial/facets`, `/api/commercial/specs`, `/api/commercial/filtered_specs/`
- `/api/storage_and_parking/` (+ `/facets/`, `/specs/`, `/filtered_specs/`, `/property_on_floor/`)
- `/api/buildings/?…`, `/api/buildings/{id}/chessboard_initial`, `/api/buildings/{id}/chessboard_filter`
- `/api/buildings/building_genplan/`

### Проекты и города
- `/api/projects`, `/api/projects-page`, `/api/projects/projects_on_progress/`
- `/api/projects/projects_for_nonresidential_realty/`
- `/api/city/`, `/api/city/get_default_city/`, `/api/city/get_city_about_projects/`
- `/api/main_page/`, `/api/progress/` (+ `/facets/`, `/filtered_specs/`)
- `/api/promo/` (+ `/facets/`, `/specs/`)

### Ипотека и услуги
- `/api/mortgage/programs/` (+ `/facets/`, `/specs/`, `/special_offer/`)
- `/api/purchase_methods/`, `/api/subsidies/`, `/api/broker/`
- `/api/office-appointment/`, `/api/office-appointment/slots/`, `/api/offices/`
- `/api/corporate-managers`, `/api/partner-managers`, `/api/corporate-program/`
- `/api/service-company/`, `/api/majordom-page/`, `/api/helps/`, `/api/helps/facets/`, `/api/helps/specs/`

### Контент и страницы
- `/api/header/` (+ `/specs/`, `/for-pdf/`), `/api/footer/`
- `/api/about-company/`, `/api/news/` (+ `/facets/`, `/specs/`), `/api/smi_about_us/` (+ facets/specs)
- `/api/zhelezno-media/`, `/api/journal-issues`, `/api/stories/`
- `/api/career/`, `/api/ethics-page/`, `/api/investors/`, `/api/investors/cfa-decisions/`, `/api/investors/reports/`
- `/api/interactive-film/`, `/api/smart-house/`, `/api/smart-flat-page/`, `/api/kitchens/`, `/api/kitchen-page/`, `/api/kitchen-color/`
- `/api/furnishing-page/`, `/api/finishings-page/`, `/api/together-page/`, `/api/referral-page/`
- `/api/universe-page/`, `/api/living-standards`, `/api/tours/`, `/api/tours-page/`
- `/api/excursion-page/`, `/api/excursion-albums/` (+ `/specs/`)
- `/api/land-plots-page/`, `/api/seo-pages/`, `/api/site-content/`
- `/api/cameras/` — камеры хода строительства
- `/api/documents`, `/api/personal_data/`, `/api/privacy_policy/`

### Формы и заявки
- `/api/requests/`, `/api/requests/specs/` — отправка заявок (обратная связь)
- `/api/questionnaire/`, `/api/user-answer/`
- `/api/promotion_mailing/`, `/api/promotion_settings/`
- `/api/favorites/` — избранное
- `/api/project-pdf` — PDF-презентации проектов

## Пример ответа

```bash
$ curl "https://zhcom.ru/api/properties/?limit=1"
{"count":474,
 "next":"https://zhcom.ru/api/properties/?limit=1&offset=1",
 "previous":null,
 "results":[{"id":33826,"name":"2+ комнаты, 81 м2","type":"flat","number":"87",
   "area":"80.85","price":"12488737.00","price_per_meter":"167900.00",
   "rooms":3,"custom_rooms":"3e", ...}]}
```
