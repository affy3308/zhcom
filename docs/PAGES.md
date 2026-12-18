# Инвентаризация страниц

Источник: `https://zhcom.ru/sitemap.xml` → 2 746 URL (см. `inventory/urls.txt`).
Количество страниц по типам:

| Тип | Кол-во | Пример |
|---|---|---|
| Главная города (`/{city}/`) | 6 | `/kirov/` |
| Разделы городов (contacts, favorites, projects, flats, commercial, storage, parking, promos, progress) | 54 | `/perm/flats/` |
| Карточки квартир (`/{city}/flats/{id}/`) | 2 254 | `/izhevsk/flats/32368/` |
| Карточки коммерческих помещений (`/{city}/commercial/{id}/`) | 297 | `/kirov/commercial/…` |
| Акции (`/{city}/promos/{id}/`) | 66 | `/ulyanovsk/promos/128/` |
| Проекты (`/{city}/projects/{slug}/`) | 18 | `/kirov/projects/innograd/` |
| Ход строительства (`/{city}/progress/{slug}/`) | 15 | `/perm/progress/kamapolis/` |
| Новости (`/publications/news/{id}/`) | 33 | `/publications/news/…` |
| СМИ о нас (`/publications/media/`) | 1 | — |
| О компании (`/about/`) | 1 | — |
| Корневая главная (`/`) | 1 | — |

4 URL мертвы на самом сайте: `/izhevsk/flats/9788170/`, `/izhevsk/flats/9787948/` (HTTP 500),
`/ulyanovsk/flats/123679/`, `/kirov/flats/33826/` (HTTP 404).

## Проекты (ЖК в 6 городах)

| ЖК | Город | slug |
|---|---|---|
| Дом «Булычев» | Киров | bulychev |
| Инноград | Киров | innograd |
| Зарядное | Киров | zaryadnoe |
| Знак | Киров | znak_kirov |
| Икигай | Ижевск | ikigai |
| Миры | Ижевск | miry |
| Знак | Ижевск | znak_izh |
| Знак 2 | Ижевск | znak2_izh |
| Центрополис | Ульяновск | centropolis |
| Центрополис 2 | Ульяновск | cntrp2 |
| Город новаторов | Ульяновск | gorod_novatorov |
| Светлые кварталы | Ульяновск | svetlye_kvartaly |
| ULLA | Ульяновск | ulla |
| Ультраград | Ульяновск | ultragrad |
| Элемент | Пермь | element |
| Камаполис | Пермь | kamapolis |
| ЖК «ЛЕС» | Екатеринбург | zkles |
| Сити-парк | Волгоград | cpark |

## Типовая структура карточки квартиры

Цена и характеристики, планировка (SVG-полигон выбора на плане этажа/дома),
паспорт дома (секции: общие данные, конструктив, отделка), ипотечные программы,
похожие планировки, похожие лоты, ипотечный калькулятор, форма заявки, SEO-блок.

Все эти данные декодируются из SSR-пейлоада — см. `DECODED.md` и `data/by-city/*.csv`.
