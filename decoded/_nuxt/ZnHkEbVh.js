import {
  d as p,
  o as s,
  b as a,
  n,
  f as o,
  g as i,
  F as u,
  G as y,
  c as v,
  p as x,
  x as z,
  h as c,
  i as $
} from "./DYg5hYBM.js";
const k = ["innerHTML"],
  C = ["innerHTML"],
  f = p({
    __name: "AdvantageCard",
    props: {
      title: {},
      description: {},
      images: {}
    },
    setup(d) {
      const t = d,
        m = c(() => t.images?.length > 1 ? "mobile:100vw tablet:50vw laptop:50vw desktop:50vw" : "mobile:100vw tablet:100vw laptop:100vw desktop:100vw"),
        r = c(() => t.images?.map(e => typeof e == "string" ? {
          image: e
        } : e));
      return (e, B) => {
        const _ = x;
        return s(), a("div", {
          class: n(e.$style.AdvantageCard)
        }, [t?.title ? (s(), a("div", {
          key: 0,
          class: n([e.$style.title, e.$style.text]),
          innerHTML: t.title
        }, null, 10, k)) : o("", !0), t?.description ? (s(), a("div", {
          key: 1,
          class: n([e.$style.description, e.$style.text]),
          innerHTML: t.description
        }, null, 10, C)) : o("", !0), i(r)?.length ? (s(), a("div", {
          key: 2,
          class: n(e.$style.images)
        }, [(s(!0), a(u, null, y(i(r), (l, g) => (s(), v(_, {
          key: `index-${g}`,
          image: l.image ?? l,
          class: n(e.$style.image),
          sizes: i(m),
          alt: i(z)(t?.title) || "Изображение"
        }, null, 8, ["image", "class", "sizes", "alt"]))), 128))], 2)) : o("", !0)], 2)
      }
    }
  }),
  w = "_AdvantageCard_z0xyx_15",
  A = "_title_z0xyx_19",
  h = "_description_z0xyx_44",
  M = "_text_z0xyx_77",
  b = "_images_z0xyx_87",
  L = "_image_z0xyx_87",
  T = {
    AdvantageCard: w,
    title: A,
    description: h,
    text: M,
    images: b,
    image: L
  },
  H = {
    $style: T
  },
  V = $(f, [
    ["__cssModules", H]
  ]);
export {
  V as A
};