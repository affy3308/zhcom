import {
  d as y,
  v as r,
  E as l,
  k,
  b as d,
  n as a,
  g as i,
  c as m,
  p as M,
  f as n,
  e as b,
  q as C,
  w as z,
  o,
  s as _,
  t as L,
  a as f,
  i as w
} from "./DYg5hYBM.js";
const P = ["innerHTML"],
  T = ["innerHTML"],
  $ = y({
    __name: "PromoCardMediaWide",
    props: {
      data: {},
      noLazy: {
        type: Boolean
      }
    },
    setup(e) {
      const c = r(l.Large),
        s = r(),
        u = {
          mobile: e.data.imageMobile ?? e.data.image,
          tablet: e.data.imageTablet ?? e.data.image,
          desktop: e.data.image
        };
      return k(t => {
        c.value = t === "desktop" ? l.Large : l.Medium, s.value = u[t] ?? e.data.image
      }, "device"), (t, x) => {
        const g = M,
          v = C;
        return o(), d("article", {
          class: a(t.$style.PromoCardMediaWide)
        }, [i(s) ? (o(), m(g, {
          key: 0,
          image: i(s),
          alt: e.data?.title || "Изображение",
          sizes: "mobile:100vw tablet:100vw laptop:100vw desktop:100vw",
          class: a(t.$style.image),
          "no-lazy": e.noLazy,
          "no-preview": e.noLazy
        }, null, 8, ["image", "alt", "class", "no-lazy", "no-preview"])) : n("", !0), b("div", {
          class: a(t.$style.top)
        }, [e.data.title ? (o(), d("div", {
          key: 0,
          class: a(t.$style.title),
          innerHTML: e.data.title
        }, null, 10, P)) : n("", !0), e.data.description ? (o(), d("div", {
          key: 1,
          class: a(t.$style.description),
          innerHTML: e.data.description
        }, null, 10, T)) : n("", !0)], 2), e.data.link ? (o(), m(v, {
          key: 1,
          size: i(c),
          color: i(f).Secondary,
          to: e.data.link,
          target: "_blank"
        }, {
          default: z(() => [_(L(e.data.btnText), 1)]),
          _: 1
        }, 8, ["size", "color", "to"])) : n("", !0)], 2)
      }
    }
  }),
  B = "_PromoCardMediaWide_1vc73_15",
  W = "_title_1vc73_38",
  V = "_description_1vc73_42",
  h = "_button_1vc73_72",
  E = "_image_1vc73_84",
  H = "_top_1vc73_93",
  S = {
    PromoCardMediaWide: B,
    title: W,
    description: V,
    button: h,
    image: E,
    top: H
  },
  p = {
    $style: S
  },
  D = w($, [
    ["__cssModules", p]
  ]);
export {
  D as P
};