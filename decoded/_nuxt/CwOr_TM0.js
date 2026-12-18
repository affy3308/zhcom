import {
  d as B,
  v,
  E as o,
  k as S,
  b as k,
  n as a,
  g as e,
  c as r,
  p as A,
  m as L,
  f as n,
  e as b,
  N as x,
  o as l,
  bC as M,
  w as E,
  s as D,
  t as V,
  W as I,
  R as P,
  a as j,
  u as N,
  h as d,
  q as $,
  i as R
} from "./DYg5hYBM.js";
import {
  _ as G
} from "./Buiez19i.js";
import {
  I as H
} from "./B6WKjoCW.js";
import "./05mxoqqU.js";
import "./BCBCw00c.js";
import "./CCijRdYA.js";
import "./C2cQi9n_.js";
const q = ["innerHTML"],
  W = ["innerHTML"],
  O = B({
    __name: "ProjectServiceCard",
    props: {
      title: {
        default: ""
      },
      description: {
        default: ""
      },
      image: {
        default: ""
      },
      image_adaptive: {
        default: null
      },
      link: {
        default: ""
      },
      tags: {},
      isReverse: {
        type: Boolean,
        default: !1
      },
      isWideDescription: {
        type: Boolean,
        default: !1
      },
      isTallAdaptive: {
        type: Boolean,
        default: !1
      },
      isLargeMobileTitle: {
        type: Boolean,
        default: !1
      },
      widthTextBtn: {
        type: Boolean,
        default: !1
      },
      colorTags: {
        default: "opacity"
      }
    },
    setup(m) {
      const t = m,
        s = N(),
        f = v(o.Large),
        z = v(o.Medium),
        p = v(null),
        y = d(() => [{
          [s._reverse]: t.isReverse,
          [s._wideDescription]: t.isWideDescription,
          [s._tallAdaptive]: t.isTallAdaptive,
          [s._largeMobileTitle]: t.isLargeMobileTitle
        }]),
        c = d(() => {
          const i = t.tags ?? [];
          if (!i?.length) return [];
          const g = [];
          return i.forEach(_ => {
            g.push({
              label: _.title ?? _
            })
          }), g
        }),
        w = d(() => t.isTallAdaptive ? `mobile:${t.image_adaptive?"100vw":"500vw"} tablet:250vw laptop:100vw desktop:100vw` :
          "mobile:100vw tablet:100vw laptop:100vw desktop:100vw"),
        u = d(() => t.widthTextBtn ? M.BUTTON : "");
      return S(i => {
        f.value = i === "desktop" ? o.Large : o.Medium, p.value = i === "mobile" ? t.image_adaptive ?? t.image : t.image, z.value = i === "mobile" ? o
          .Small : o.Medium
      }, "device"), (i, g) => {
        const _ = A,
          T = G,
          C = I,
          h = $;
        return l(), k("article", {
          class: a([e(s).ProjectServiceCard, e(y)])
        }, [e(p) ? (l(), r(_, L({
          key: 0
        }, e(H).lazy, {
          image: e(p),
          alt: t?.title || e(M).IMAGE_ALT,
          sizes: e(w),
          class: e(s).image
        }), null, 16, ["image", "alt", "sizes", "class"])) : n("", !0), b("div", {
          class: a(e(s).top)
        }, [e(c)?.length ? (l(), r(T, {
          key: 0,
          class: a(e(s).tagsMobile),
          items: e(c),
          color: m.colorTags,
          size: e(z)
        }, null, 8, ["class", "items", "color", "size"])) : n("", !0), t.title ? (l(), k("div", {
          key: 1,
          class: a(e(s).title),
          innerHTML: t.title
        }, null, 10, q)) : n("", !0), t.description ? (l(), k("div", {
          key: 2,
          class: a(e(s).description),
          innerHTML: t.description
        }, null, 10, W)) : n("", !0)], 2), b("div", {
          class: a(e(s).bottom)
        }, [e(c)?.length ? (l(), r(T, {
          key: 0,
          class: a(e(s).tags),
          items: e(c),
          color: m.colorTags,
          size: e(o).Medium
        }, null, 8, ["class", "items", "color", "size"])) : n("", !0), b("div", {
          class: a(e(s).btn)
        }, [x(i.$slots, "actions", {}, () => [t.link ? (l(), r(h, {
          key: 0,
          color: e(j).Tertiary,
          theme: e(P).Grey,
          size: e(f),
          to: t.link,
          target: "_blank",
          equal: !e(u)
        }, {
          default: E(() => [D(V(e(u)) + " ", 1), e(u) ? n("", !0) : (l(), r(C, {
            key: 0,
            name: "arrow-right-fill",
            size: e(o).LMedium
          }, null, 8, ["size"]))]),
          _: 1
        }, 8, ["color", "theme", "size", "to", "equal"])) : n("", !0)])], 2)], 2)], 2)
      }
    }
  }),
  U = "_ProjectServiceCard_kiz0t_15",
  X = "__tallAdaptive_kiz0t_46",
  F = "__reverse_kiz0t_50",
  J = "_bottom_kiz0t_50",
  K = "_tags_kiz0t_54",
  Q = "_tagsMobile_kiz0t_57",
  Y = "_btn_kiz0t_61",
  Z = "_title_kiz0t_71",
  ee = "__largeMobileTitle_kiz0t_94",
  te = "_description_kiz0t_110",
  se = "__wideDescription_kiz0t_125",
  ie = "_image_kiz0t_135",
  oe = "_top_kiz0t_144",
  ae = {
    ProjectServiceCard: U,
    _tallAdaptive: X,
    _reverse: F,
    bottom: J,
    tags: K,
    tagsMobile: Q,
    btn: Y,
    title: Z,
    _largeMobileTitle: ee,
    description: te,
    _wideDescription: se,
    image: ie,
    top: oe
  },
  le = {
    $style: ae
  },
  ue = R(O, [
    ["__cssModules", le]
  ]);
export {
  ue as
  default
};