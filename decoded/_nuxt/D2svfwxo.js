import {
  d as M,
  j,
  v as p,
  E as n,
  a as d,
  k as w,
  o as a,
  c as g,
  w as f,
  p as C,
  n as o,
  f as i,
  l as r,
  q as E,
  g as s,
  R as T,
  W as H,
  e as y,
  b as _,
  h as k,
  _ as S,
  P as V,
  i as z
} from "./DYg5hYBM.js";
import {
  _ as N
} from "./Buiez19i.js";
import "./05mxoqqU.js";
import "./BCBCw00c.js";
import "./CCijRdYA.js";
import "./C2cQi9n_.js";
const A = ["innerHTML"],
  G = ["innerHTML"],
  q = "Интерактивный фильм",
  R = "Смотреть интерактивный фильм",
  D = M({
    __name: "ProjectInteractiveTourBanner",
    props: {
      slug: {},
      film: {}
    },
    setup(m) {
      const t = m,
        {
          withCitySlug: l
        } = j(),
        c = p(n.Large),
        b = p(n.Medium),
        u = p(d.Tertiary),
        B = k(() => l(`${V.PROJECTS.url}${t.slug}/tour/`)),
        h = k(() => (t.film.tags ?? []).map(e => ({
          label: e.title || e.name || ""
        })).filter(e => e.label));
      return w(e => {
        u.value = e === "desktop" ? d.Tertiary : d.Primary, c.value = e === "desktop" ? n.Large : n.Medium, b.value = e === "desktop" ? n.Medium : n.Small
      }, "device"), (e, le) => {
        const L = C,
          v = H,
          $ = E,
          P = N,
          I = S;
        return a(), g(I, {
          to: s(B),
          class: o(e.$style.ProjectInteractiveTourBanner),
          "aria-label": t.film.cta_label || R,
          target: "_blank"
        }, {
          default: f(() => [t.film.preview ? (a(), g(L, {
            key: 0,
            image: t.film.preview,
            alt: t.film.title || q,
            sizes: "mobile:100vw tablet:100vw laptop:100vw desktop:100vw",
            class: o(e.$style.image)
          }, null, 8, ["image", "alt", "class"])) : i("", !0), r($, {
            tag: "span",
            class: o([e.$style.btn, e.$style._mobile]),
            color: s(u),
            theme: s(T).Grey,
            size: s(c),
            "aria-hidden": "true",
            equal: ""
          }, {
            default: f(() => [r(v, {
              name: "arrow-right-fill",
              size: s(n).LMedium
            }, null, 8, ["size"])]),
            _: 1
          }, 8, ["class", "color", "theme", "size"]), y("div", {
            class: o(e.$style.top)
          }, [t.film.subtitle ? (a(), _("div", {
            key: 0,
            class: o(e.$style.title),
            innerHTML: t.film.subtitle
          }, null, 10, A)) : i("", !0), t.film.text ? (a(), _("div", {
            key: 1,
            class: o(e.$style.description),
            innerHTML: t.film.text
          }, null, 10, G)) : i("", !0)], 2), y("div", {
            class: o(e.$style.bottom)
          }, [s(h).length ? (a(), g(P, {
            key: 0,
            items: s(h),
            color: "grey",
            size: s(b),
            class: o(e.$style.tags)
          }, null, 8, ["items", "size", "class"])) : i("", !0), r($, {
            tag: "span",
            class: o([e.$style.btn, e.$style._desktop]),
            color: s(u),
            theme: s(T).Grey,
            size: s(c),
            "aria-hidden": "true",
            equal: ""
          }, {
            default: f(() => [r(v, {
              name: "arrow-right-fill",
              size: s(n).LMedium
            }, null, 8, ["size"])]),
            _: 1
          }, 8, ["class", "color", "theme", "size"])], 2)]),
          _: 1
        }, 8, ["to", "class", "aria-label"])
      }
    }
  }),
  J = "_ProjectInteractiveTourBanner_st06i_15",
  O = "_image_st06i_37",
  W = "_top_st06i_62",
  F = "_title_st06i_75",
  K = "_description_st06i_90",
  Q = "_bottom_st06i_105",
  U = "_tags_st06i_113",
  X = "_btn_st06i_118",
  Y = "__mobile_st06i_128",
  Z = {
    ProjectInteractiveTourBanner: J,
    image: O,
    top: W,
    title: F,
    description: K,
    bottom: Q,
    tags: U,
    btn: X,
    _mobile: Y
  },
  x = {
    $style: Z
  },
  ee = z(D, [
    ["__cssModules", x]
  ]),
  te = ["innerHTML"],
  se = M({
    __name: "ProjectInteractiveTour",
    props: {
      slug: {},
      film: {}
    },
    setup(m) {
      const t = m;
      return (l, c) => (a(), _("section", {
        class: o(l.$style.ProjectInteractiveTour)
      }, [t.film.heading ? (a(), _("h2", {
        key: 0,
        class: o([l.$style.heading, "container", "containerHeaderMobile"]),
        innerHTML: t.film.heading
      }, null, 10, te)) : i("", !0), y("div", {
        class: o([l.$style.image, "container"])
      }, [r(ee, {
        slug: t.slug,
        film: t.film
      }, null, 8, ["slug", "film"])], 2)], 2))
    }
  }),
  oe = "_heading_1iju9_15",
  ne = {
    heading: oe
  },
  ae = {
    $style: ne
  },
  pe = z(se, [
    ["__cssModules", ae]
  ]);
export {
  pe as
  default
};