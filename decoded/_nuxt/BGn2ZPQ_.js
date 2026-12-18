import {
  p
} from "./Sa9WaGrU.js";
import {
  v as c
} from "./DYg5hYBM.js";
const u = 12,
  h = {
    order: "original_price",
    limit: u,
    area_max: null,
    area_min: null,
    floor_max: null,
    floor_min: null,
    price_max: null,
    price_min: null,
    rooms: [],
    custom_rooms: [],
    district_format: [],
    exclude_first_floor: "",
    exclude_last_floor: "",
    completion_year: null,
    completion_quarter: null,
    type: "",
    project: [],
    building: [],
    ceiling_height: [],
    tags: [],
    has_superdiscount: "",
    finishing: []
  },
  L = {
    propertyType: "",
    zone: "",
    rooms: [],
    custom_rooms: [],
    tags: [],
    complete: "",
    price_max: null,
    price_min: null,
    area_max: null,
    area_min: null,
    released: !1,
    discount: !1,
    has_superdiscount: !1
  },
  b = e => ({
    order: "original_price",
    limit: u,
    area_max: null,
    area_min: null,
    floor_max: null,
    floor_min: null,
    price_max: null,
    price_min: null,
    rooms: [],
    custom_rooms: [],
    district_format: [],
    exclude_first_floor: "",
    exclude_last_floor: "",
    completion_year: null,
    completion_quarter: null,
    type: "",
    project: [e],
    building: [],
    ceiling_height: [],
    tags: [],
    has_superdiscount: "",
    finishing: []
  }),
  S = {
    has_balcony: "Есть балкон",
    whitebox: "Предчистовая",
    has_dressing_room: "Гардеробная",
    has_terrace: "Терраса",
    is_two_level: "Два уровня",
    two_bathrooms: "Два санузла",
    two_windows_room: "Два окна в комнате",
    bathroom_window: "Окно в ванной",
    view_apartment: "Видовая квартира",
    master_bedroom: "Мастер-спальня",
    hightflat: "Высокая квартира",
    view_apartment_water: "Вид на воду",
    view_apartment_forest_park: "Вид на лес/парк",
    view_apartment_boulevard: "Вид на бульвар",
    view_apartment_courtyard: "Вид во двор",
    increased_ceiling_height: "Высокие потолки",
    has_free_design: "Свободная планировка",
    design: "Квартира с отделкой",
    patio: "Патио",
    mezzanine_apartment: "Мезонин"
  };
var g = (e => (e[e.SOLD = 0] = "SOLD", e[e.FREE_BOOKED = 2] = "FREE_BOOKED", e[e.FREE = 1] = "FREE", e[e.PAID_BOOKED = 3] = "PAID_BOOKED", e[e.SALE = 4] =
  "SALE", e[e.SALE_SOON = 5] = "SALE_SOON", e))(g || {});
const x = {
    hintProps: {
      title: "Шахматка",
      text: "Отобразим все доступные квартиры в проекте в виде наглядной схемы"
    }
  },
  F = [{
    value: "CARDS",
    label: "Карточками"
  }, {
    value: "LIST",
    label: "Списком"
  }, {
    value: "CHEES",
    label: "Шахматкой",
    info: {
      ...x,
      maxWidth: "22rem"
    }
  }],
  I = "Наши смыслы — в&nbsp;уникальных подходах",
  R = {
    title: "Не нашли квартир<br>по выбранным параметрам",
    description: "Вы можете сбросить введённые значения, изменить их или оставить заявку на консультацию, и наши специалисты вам помогут"
  },
  y = {
    defaultType: "properties",
    innerDefaultValues: h
  },
  C = {
    title: "Вы можете выбрать дом в проекте",
    text: " Дома отличаются между собой по сроку сдачи. Конкретизировать выбор можно в фильтрации по проекту",
    bottom: !0
  },
  T = "[data-favorite-flight-target]",
  m = 900,
  E = 700,
  s = 5,
  O = m + E,
  i = c([]),
  A = c([]);
let v = 1;

function _(e) {
  const t = e.getBoundingClientRect();
  return {
    x: t.left + t.width / 2,
    y: t.top + t.height / 2
  }
}

function U() {
  function e(t) {
    if (!t || typeof window > "u" || p()) return Promise.resolve();
    const r = document.querySelector(T);
    if (!r) return Promise.resolve();
    const o = _(t),
      n = _(r),
      l = n.x - o.x,
      a = Math.min(140, Math.abs(l) * .12 + 70),
      f = {
        id: v++,
        sx: o.x,
        sy: o.y,
        tx: n.x,
        ty: n.y,
        c1x: o.x + l * .3,
        c1y: o.y - a,
        c2x: n.x - l * .3,
        c2y: n.y - a,
        startedAt: performance.now(),
        duration: m,
        trail: [],
        burst: !1
      };
    return i.value.push(f), i.value.length > s && i.value.splice(0, i.value.length - s), new Promise(d => {
      setTimeout(d, O)
    })
  }
  return {
    fly: e,
    flights: i,
    sparks: A
  }
}
export {
  L as D, R as E, S as F, y as S, I as a, F as b, g as c, C as h, b as p, U as u
};