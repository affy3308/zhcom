import {
  g as M
} from "./B_FrSr8r.js";
import {
  a0 as A,
  x as a,
  ae as D,
  aC as F
} from "./DYg5hYBM.js";
import {
  g as R
} from "./DrhyrGKP.js";
const k = {
    tabs_block: "tours",
    gallery_block: "gallery"
  },
  N = "ЖелезноТуры",
  w = "Записаться на тур",
  x = {
    CITY_PREPOSITION: "в",
    MORE: "Подробнее",
    PROGRAM: "Смотреть программу",
    DAY: "День",
    GALLERY: "Смотреть галерею",
    PHOTO: "Фото",
    VIDEO: "Видео",
    VIDEO_ERROR: "Видео недоступно",
    CONSULTATION: "Заказать консультацию",
    GALLERY_ERROR: "Не удалось загрузить галерею. Попробуйте открыть её позже",
    GALLERY_EMPTY: "Фото и видео этого тура появятся позже",
    CLOSE: "Закрыть"
  },
  O = "/images/plan/plan-sale-default.png",
  c = "Железно",
  P = "ЖК",
  h = [P, "Дом"],
  Y = "Кирове",
  T = {
    0: ["студия", "студию"],
    1: ["1-комнатная квартира", "1-комнатную квартиру"],
    "2e": ["1+ комнатная квартира", "1+ комнатную квартиру"],
    2: ["2-комнатная квартира", "2-комнатную квартиру"],
    "3e": ["2+ комнатная квартира", "2+ комнатную квартиру"],
    3: ["3-комнатная квартира", "3-комнатную квартиру"],
    "4e": ["3+ комнатная квартира", "3+ комнатную квартиру"],
    4: ["4-комнатная квартира", "4-комнатную квартиру"]
  },
  V = {
    "flats-id": S,
    "commercial-id": b,
    "citySlug-flats-id": S,
    "citySlug-commercial-id": b,
    "promos-id": E,
    "citySlug-promos-id": E,
    "publications-news-id": X,
    "journal-id": j
  };

function l() {
  return A().location?.prepositional || Y
}

function $(t) {
  if (t?.seo_title) return a(t.seo_title);
  const n = a(t?.name || "");
  return n ? h.some(e => n.startsWith(e)) ? n : `${P} «${n}»` : ""
}

function g(t) {
  return t && t > 0 ? `${D(t)} ₽` : ""
}

function f(t, n, e = !1) {
  return e || !t ? "" : `${F(Number(n)||4)} квартал ${t}`
}

function _(t, n, e) {
  const i = n.filter(Boolean);
  return `${t}${i.length?`: ${i.join(", ")}`:""}. ${e}`
}

function o(t, n) {
  return n || n === 0 ? `${t}${n}` : ""
}

function U(t) {
  return (t ?? []).map(n => a(n).trim()).filter(Boolean).map(n => n.charAt(0).toLowerCase() + n.slice(1)).join(", ")
}

function G(t) {
  const n = T[String(t.custom_rooms ?? "")];
  return n || (t.rooms ? [`${t.rooms}-комнатная квартира`, `${t.rooms}-комнатную квартиру`] : T[0])
}

function u(t, n, e) {
  return {
    title: t,
    description: n,
    ogTitle: t,
    ogDescription: n,
    ...e ? {
      ogImage: e
    } : {}
  }
}

function S(t) {
  const [n, e] = G(t), i = t.number || t.id, s = $(t.project), r = l(), m = o("дом ", t.building?.number), d = o("секция ", t.section?.number), L =
    `Купить ${e} №${i}, ${t.area} м² от застройщика` + o(" в ", s) + [m, d].filter(Boolean).map(I => `, ${I}`).join("") + ` в ${r} | ${c}`, C = _(
      `В продаже ${n} №${i} площадью ${t.area} м²${o(" в ",s)} в ${r}`, [m, d, o("этаж ", t.floor?.number), o("цена — ", g(R(t).price)), o("сдача — ", f(t
        .building?.completion_year, t.building?.completion_quarter, t.building?.is_ready))], "Посмотрите планировку и оставьте заявку");
  return u(L, C, t.plan_png || O)
}

function B(t, n, e, i) {
  return `Купить помещение ${[`${t.area} м²`,`№${n}`,o("дом ",t.building?.number),o("секция ",t.section?.number),e].filter(Boolean).join(", ")} в ${i} | ${c}`
}

function b(t) {
  const n = t.number || t.id,
    e = $(t.project),
    i = l(),
    s = t.has_same_number_and_area ? B(t, n, e, i) : `Купить коммерческое помещение №${n}, ${t.area} м²${o(" в ",e)} в ${i} | ${c}`,
    r = _(`Коммерческое помещение площадью ${t.area} м²${o(" в ",e)} в ${i}`, [U(t.purpose), o("этаж ", t.floor?.number), o("цена — ", g(R(t).price)), o(
      "сдача — ", f(t.building?.completion_year, t.building?.completion_quarter, t.building?.is_ready))], "Уточните условия покупки и оставьте заявку");
  return u(s, r, t.plan_png || O)
}

function X(t) {
  const n = `${a(t.title)} | ${c}`,
    e = t.description || "",
    i = e.match(/<p[^>]*>([\s\S]*?)<\/p>/i)?.[1] ?? e,
    s = a(i, !0).replace(/\s+/g, " ").trim().replace(/[.!?…\s]+$/, ""),
    r = "Читайте подробности и следите за новостями компании «Железно»",
    m = s ? `Главное из новости: ${s}. ${r}` : r;
  return u(n, m, t.image)
}

function j(t) {
  const n = M(t.number),
    e = t.seo_title?.trim() || `${a(t.title)} — Журнал со смыслом, ${n.toLowerCase()} | ${c}`,
    i = a(t.description || "", !0).replace(/\s+/g, " ").trim().replace(/[.!?…\s]+$/, ""),
    s = t.seo_description?.trim() || i || `${n} журнала «Журнал со смыслом» от компании «${c}»`;
  return u(e, s, t.cover)
}

function W() {
  const t = l();
  return u(`Купить квартиру от застройщика в ${t} | ${c}`,
    `Выберите квартиру в новостройке от застройщика «${c}» в ${t}. Актуальные цены, планировки и сроки сдачи. Сравните варианты и оставьте заявку на консультацию`
    )
}

function z() {
  const t = `Новостройки и жилые комплексы в ${l()} | ${c}`;
  return {
    title: t,
    ogTitle: t
  }
}

function K(t) {
  const n = t?.seo_title?.trim() || `${N} в ${l()} | ${c}`,
    e = t?.seo_description?.trim();
  return {
    title: n,
    ogTitle: n,
    ...e ? {
      description: e,
      ogDescription: e
    } : {}
  }
}

function Q(t) {
  const n = $(t),
    e = l(),
    i = `Купить квартиру в ${n} от застройщика в ${e} | ${c}`,
    s = _(`${n} в ${e}`, [a(t.address || ""), o("квартиры от ", g(t.flat_min_price)), o("сдача — ", f(t.completion_year, t.completion_quarter, t.released))],
      "Изучите планировки и преимущества проекта, выберите квартиру и оставьте заявку");
  return u(i, s, t.slides?.[0]?.image)
}

function E(t) {
  const n = t.seo_title?.trim(),
    e = t.seo_description?.trim();
  return {
    ...n ? {
      title: n,
      ogTitle: n
    } : {},
    ...e ? {
      description: e,
      ogDescription: e
    } : {},
    ...t.image ? {
      ogImage: t.image
    } : {}
  }
}
export {
  V as S, x as T, l as a, W as b, N as c, w as d, k as e, K as f, z as g, $ as h, Q as i
};