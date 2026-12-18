const __vite__mapDeps = (i, m = __vite__mapDeps, d = (m.f || (m.f = ["./C8qg5meo.js", "./DYg5hYBM.js", "./05mxoqqU.js", "./entry.Dqy4xDL9.css",
  "./LotCardSold.BxLYaj5w.css"
]))) => i.map(i => d[i]);
import {
  d as z,
  E as O,
  j as D,
  o as n,
  b as r,
  n as s,
  g as e,
  c as $,
  p as R,
  m as E,
  az as A,
  f as _,
  e as y,
  l as v,
  w as B,
  s as P,
  t as C,
  a as W,
  u as T,
  h as d,
  q as Y,
  _ as U,
  i as w,
  a3 as j,
  F as M,
  ae as V,
  y as q,
  A as J,
  B as K,
  C as Q,
  D as Z,
  G as F,
  N as I,
  a1 as ee,
  P as N,
  r as te,
  U as ae,
  V as oe
} from "./DYg5hYBM.js";
import {
  g as X
} from "./CGr6UNLw.js";
import {
  u as x,
  L as se,
  a as ne,
  F as le
} from "./CcBGes6l.js";
import {
  _ as ie
} from "./CpkD8FxF.js";
import re from "./ByLlojrO.js";
import {
  u as ce
} from "./ohxVmN6G.js";
import {
  V as de
} from "./Dac8SJv4.js";
const _e = ["innerHTML"],
  pe = z({
    __name: "SimilarCard",
    props: {
      item: {},
      sizeButton: {
        default: O.Medium
      },
      sizeTitle: {
        default: O.Medium
      },
      type: {
        default: "card"
      }
    },
    setup(o) {
      const t = o,
        a = T(),
        {
          withCityLink: l
        } = D(),
        c = d(() => [{
          [a[`_${t.sizeTitle}`]]: t.sizeTitle,
          [a[`_${t.type}`]]: t.type
        }]),
        i = d(() => t.item.preview),
        g = d(() => t.type === "card" ? 460 : 1360);
      return (p, L) => {
        const S = R,
          f = Y,
          u = U;
        return n(), r("article", {
          class: s([e(a).SimilarCard, e(c)])
        }, [e(i) ? (n(), $(S, E({
          key: e(i),
          image: e(i),
          alt: o.item?.title || e(A).IMAGE,
          width: e(g),
          class: e(a).image
        }, e(X)(!1)), null, 16, ["image", "alt", "width", "class"])) : _("", !0), y("div", {
          class: s(e(a).body)
        }, [o.item.title ? (n(), r("div", {
          key: 0,
          class: s(e(a).title),
          innerHTML: o.item.title
        }, null, 10, _e)) : _("", !0), o.item.link && o.item.textBtn ? (n(), r("div", {
          key: 1,
          class: s(e(a).bottom)
        }, [v(f, {
          to: e(l)(o.item.link),
          class: s(e(a).button),
          size: o.sizeButton,
          color: e(W).Secondary,
          target: "_blank"
        }, {
          default: B(() => [P(C(o.item.textBtn), 1)]),
          _: 1
        }, 8, ["to", "class", "size", "color"])], 2)) : _("", !0)], 2), v(u, {
          class: s(e(a).link),
          "aria-label": e(A).MORE,
          to: e(l)(o.item.link),
          target: "_blank"
        }, null, 8, ["class", "aria-label", "to"])], 2)
      }
    }
  }),
  ue = "_SimilarCard_4yv10_15",
  me = "__medium_4yv10_25",
  ye = "_title_4yv10_25",
  ge = "__large_4yv10_31",
  ve = "__small_4yv10_45",
  fe = "__list_4yv10_51",
  he = "_body_4yv10_51",
  $e = "_image_4yv10_57",
  Ce = "_bottom_4yv10_85",
  Le = {
    SimilarCard: ue,
    _medium: me,
    title: ye,
    _large: ge,
    _small: ve,
    _list: fe,
    body: he,
    image: $e,
    bottom: Ce
  },
  Se = {
    $style: Le
  },
  Nt = w(pe, [
    ["__cssModules", Se]
  ]),
  ke = "Информация по данной квартире дополняется.",
  ze = "В ипотеку",
  we = "Цена за м²",
  Me = z({
    __name: "LotCardMortgage",
    props: {
      data: {},
      withTitle: {
        type: Boolean,
        default: !0
      },
      color: {
        default: "primary"
      }
    },
    setup(o) {
      const t = o,
        a = T(),
        l = d(() => [{
          [a[`_${t.color}`]]: t.color
        }]),
        c = d(() => `от ${V(t.data.mortgage_payment)}  ₽/мес.`),
        i = d(() => `от ${V(t.data.price_per_meter)} ₽`);
      return (g, p) => (n(), r("div", {
        class: s([e(a).LotCardMortgage, e(l)])
      }, [t.data?.mortgage_payment && t.data.type === e(j).Flat ? (n(), r("p", {
          key: 0,
          class: s(e(a).item)
        }, [t.withTitle ? (n(), r(M, {
          key: 0
        }, [P(C(ze) + ": ")], 64)) : _("", !0), y("span", null, C(e(c)), 1)], 2)) : _("", !0), t.data?.price_per_meter && t.data.type === e(j)
        .Commercial ? (n(), r("p", {
          key: 1,
          class: s(e(a).item)
        }, [t.withTitle ? (n(), r(M, {
          key: 0
        }, [P(C(we) + ": ")], 64)) : _("", !0), y("span", {
          class: s(e(a).price)
        }, C(e(i)), 3)], 2)) : _("", !0)
      ], 2))
    }
  }),
  Te = "_LotCardMortgage_upb8c_15",
  be = "__primary_upb8c_23",
  Be = "__secondary_upb8c_26",
  je = "_price_upb8c_32",
  Ee = {
    LotCardMortgage: Te,
    _primary: be,
    _secondary: Be,
    price: je
  },
  Ie = {
    $style: Ee
  },
  Pe = w(Me, [
    ["__cssModules", Ie]
  ]),
  Re = z({
    __name: "LotCardHeader",
    props: {
      data: {}
    },
    setup(o) {
      const t = o,
        {
          title: a,
          area: l,
          isSaleSoon: c
        } = x(t.data);
      return (i, g) => (n(), r("div", {
        class: s(i.$style.LotCardHeader)
      }, [y("div", {
        class: s(i.$style.content)
      }, [y("p", {
        class: s(i.$style.title)
      }, C(e(a)) + " " + C(e(l)), 3), y("div", {
        class: s(i.$style.price)
      }, [e(c) ? _("", !0) : (n(), $(se, {
        key: 0,
        data: t.data
      }, null, 8, ["data"])), v(Pe, {
        class: s(i.$style.mortgage),
        data: t.data
      }, null, 8, ["class", "data"])], 2)], 2), e(c) ? _("", !0) : (n(), r("div", {
        key: 0,
        class: s(i.$style.favorite)
      }, [v(ie, {
        data: o.data
      }, null, 8, ["data"])], 2))], 2))
    }
  }),
  xe = "_LotCardHeader_lsaky_15",
  He = "_content_lsaky_20",
  Oe = "_title_lsaky_25",
  Ae = "_price_lsaky_34",
  Ve = "_favorite_lsaky_40",
  Fe = {
    LotCardHeader: xe,
    content: He,
    title: Oe,
    price: Ae,
    favorite: Ve
  },
  Ne = {
    $style: Fe
  },
  Ge = w(Re, [
    ["__cssModules", Ne]
  ]),
  De = {
    class: "swiper-wrapper"
  },
  Ue = ["onMouseenter"],
  qe = z({
    __name: "HoverSlider",
    props: {
      slides: {},
      slideEffect: {
        default: "fade"
      },
      paginationTheme: {
        default: "light"
      },
      paginationSize: {
        default: "medium"
      },
      paginationType: {
        default: "dotted"
      },
      bottomPagination: {
        type: Boolean,
        default: !1
      },
      resetOnLeave: {
        type: Boolean,
        default: !1
      },
      havePagination: {
        type: Boolean,
        default: !0
      }
    },
    setup(o, {
      expose: t
    }) {
      const a = o,
        l = q("sliderRef"),
        c = T(),
        i = {
          effect: a.slideEffect,
          speed: 400,
          slidesPerView: 1,
          observer: !0,
          nested: !0
        },
        {
          activeIndex: g,
          handleInitSlider: p,
          destroySlider: L,
          changeSlideByIndex: S
        } = ce(J(() => a.slides), {
          sliderRef: l
        }, i);
      t({
        activeIndex: g
      });

      function f(u) {
        S(u)
      }
      return K(async () => {
        await Q(), p()
      }), Z(() => {
        L()
      }), (u, h) => {
        const b = re;
        return n(), r("div", {
          class: s([e(c).HoverSlider, {
            [e(c)._bottomPagination]: o.bottomPagination
          }, "hover-slider"])
        }, [y("div", {
          ref_key: "sliderRef",
          ref: l,
          class: s(["swiper", e(c).slider])
        }, [y("div", De, [(n(!0), r(M, null, F(o.slides, (m, k) => (n(), r("div", {
          key: m?.id || `slide_${k}`,
          class: "swiper-slide"
        }, [I(u.$slots, "default", E({
          ref_for: !0
        }, {
          slide: m,
          index: k
        }))]))), 128))])], 2), o.havePagination ? I(u.$slots, "pagination", {}, () => [y("div", {
          class: s([e(c).pagination, "HoverSlider_pagination", [e(c)[`_${o.paginationSize}`]]])
        }, [o.slides?.length > 1 ? (n(), $(b, {
          key: 0,
          active: e(g),
          count: o.slides.length,
          theme: o.paginationTheme,
          size: o.paginationSize,
          type: o.paginationType,
          clickable: "",
          onChange: f
        }, null, 8, ["active", "count", "theme", "size", "type"])) : _("", !0)], 2)], void 0, 0) : _("", !0), o.slides.length > 1 ? (n(), r("div", {
          key: 1,
          class: s(e(c).hoverControl),
          onMouseleave: h[0] || (h[0] = m => o.resetOnLeave && f(0))
        }, [(n(!0), r(M, null, F(o.slides.length, m => (n(), r("div", {
          key: `hover_${m}`,
          class: s([e(c).hoverItem, `${m}`]),
          onMouseenter: k => f(m - 1)
        }, null, 42, Ue))), 128))], 34)) : _("", !0), I(u.$slots, "controls")], 2)
      }
    }
  }),
  Xe = "_HoverSlider_18s20_15",
  We = "__bottomPagination_18s20_18",
  Ye = "_pagination_18s20_18",
  Je = "__medium_18s20_21",
  Ke = "_slider_18s20_41",
  Qe = "_hoverControl_18s20_47",
  Ze = "_hoverItem_18s20_59",
  et = {
    HoverSlider: Xe,
    _bottomPagination: We,
    pagination: Ye,
    _medium: Je,
    slider: Ke,
    hoverControl: Qe,
    hoverItem: Ze
  },
  tt = {
    $style: et
  },
  at = w(qe, [
    ["__cssModules", tt]
  ]),
  ot = ["viewBox"],
  st = "Планировка квартиры в работе,<br> скоро мы её сюда добавим",
  G = 2,
  nt = "/images/plan/plan-sale-default.png",
  lt = z({
    __name: "LotCardSlider",
    props: {
      data: {},
      isBooked: {
        type: Boolean,
        default: !1
      },
      noLazy: {
        type: Boolean,
        default: !1
      },
      isLcp: {
        type: Boolean,
        default: !1
      },
      type: {
        default: "card"
      }
    },
    setup(o) {
      const t = o,
        a = T(),
        l = q("sliderRef"),
        {
          isSaleSoon: c
        } = x(t.data),
        i = d(() => [{
          id: 1,
          image: t.data?.plan_png
        }, {
          id: G,
          image: t.type === "card" || t.type === "group" ? t.data?.type === j.Commercial ? t.data?.floor?.plan : t.data?.floor_plan_png : null
        }].filter(h => !!h.image)),
        g = d(() => !!(t.data?.floor?.plan_height && t.data?.floor?.plan_width)),
        p = d(() => !!t.data?.floor?.plan_hover),
        L = d(() => !!t.data?.plan),
        S = d(() => {
          const h = l.value?.activeIndex || 0;
          return i.value?.[h]?.id === G
        }),
        f = d(() => g.value && p.value && L.value && S.value),
        u = d(() => [{
          [a[`_${t.type}`]]: t.type,
          [a._empty]: t.data?.type === j.Commercial ? !t.data?.floor?.plan : !t.data?.floor_plan_png,
          [a._isSaleSoon]: c.value
        }]);
      return (h, b) => {
        const m = R;
        return n(), r("div", {
          class: s([e(a).LotCardSlider, e(u)])
        }, [t.data?.plan_png || t.data?.floor_plan_png ? (n(), $(at, {
          key: 0,
          ref_key: "sliderRef",
          ref: l,
          class: s([e(a).slider, {
            [e(a)._booked]: o.isBooked
          }]),
          slides: e(i),
          "reset-on-leave": "",
          "bottom-pagination": ""
        }, {
          default: B(({
            slide: k,
            index: H
          }) => [v(m, E({
            sizes: "mobile:100vw tablet:100vw laptop:500px desktop:500px",
            class: e(a).image,
            image: k.image,
            alt: "Планировка"
          }, e(X)(t.noLazy && H === 0, t.isLcp && H === 0), {
            contain: ""
          }), null, 16, ["class", "image"])]),
          _: 1
        }, 8, ["class", "slides"])) : (n(), r("div", {
          key: 1,
          class: s([e(a).empty, "swiper-slide"])
        }, [v(m, {
          image: nt,
          class: s(e(a).imageIcon),
          width: 680,
          "no-lazy": "",
          alt: "Планировка",
          contain: "",
          "no-preview": ""
        }, null, 8, ["class"]), y("div", {
          class: s(e(a).text),
          innerHTML: st
        }, null, 2)], 2)), v(ee, {
          name: "fade"
        }, {
          default: B(() => [e(f) ? (n(), r("svg", {
            key: 0,
            class: s(e(a).hover),
            viewBox: `0 0 ${t.data.floor.plan_width} ${t.data.floor.plan_height}`
          }, [v(de, {
            item: {},
            color: "green",
            fill: "",
            "is-tiny-stroke": "",
            "is-simple": "",
            highlighting: `<polygon points='${t.data.floor.plan_hover}'></polygon>`
          }, null, 8, ["highlighting"])], 10, ot)) : _("", !0)]),
          _: 1
        })], 2)
      }
    }
  }),
  it = "_LotCardSlider_1w3zr_15",
  rt = "__list_1w3zr_18",
  ct = "_image_1w3zr_18",
  dt = "_slider_1w3zr_21",
  _t = "__group_1w3zr_34",
  pt = "__empty_1w3zr_68",
  ut = "_empty_1w3zr_82",
  mt = "_hover_1w3zr_102",
  yt = "_imageIcon_1w3zr_122",
  gt = "_text_1w3zr_127",
  vt = {
    LotCardSlider: it,
    _list: rt,
    image: ct,
    slider: dt,
    _group: _t,
    _empty: pt,
    empty: ut,
    hover: mt,
    imageIcon: yt,
    text: gt
  },
  ft = {
    $style: vt
  },
  ht = w(lt, [
    ["__cssModules", ft]
  ]),
  $t = "/images/plan/plan-sale-default.png",
  Ct = z({
    __name: "LotCard",
    props: {
      data: {},
      loading: {
        type: Boolean
      },
      isCompare: {
        type: Boolean
      },
      row: {
        type: Boolean
      },
      noLazy: {
        type: Boolean
      },
      isLcp: {
        type: Boolean
      },
      type: {},
      isTooltip: {
        type: Boolean
      }
    },
    setup(o) {
      const t = ae(() => oe(() => import("./C8qg5meo.js"), __vite__mapDeps([0, 1, 2, 3, 4]), import.meta.url)),
        a = o,
        l = T(),
        c = {
          flat: N.FLATS.url,
          commercial: N.COMMERCIAL.url
        },
        {
          isSold: i,
          isRemovedFromFavorites: g,
          isSaleSoon: p
        } = x(a.data),
        {
          withCitySlug: L
        } = D(),
        S = d(() => i.value ? null : a.data.type ? L(`${c[a.data.type]}${a.data.id}/`) : L(`${c[a.type]}${a.data.id}/`)),
        f = d(() => ({
          [l._removed]: g.value,
          [l._sold]: i.value,
          [l._saleSoon]: p.value,
          [l._isTooltip]: a.isTooltip
        })),
        u = d(() => p.value ? "div" : U),
        h = d(() => p.value ? {} : {
          to: S.value,
          target: "_blank"
        });
      return (b, m) => {
        const k = R;
        return n(), $(te(e(u)), E(e(h), {
          class: [e(l).LotCard, e(f)]
        }), {
          default: B(() => [y("div", {
            class: s(e(l).wrapper)
          }, [e(i) ? (n(), $(e(t), {
            key: 1,
            class: s(e(l).sold),
            plan: a.data?.plan
          }, null, 8, ["class", "plan"])) : (n(), r(M, {
            key: 0
          }, [v(Ge, {
            class: s(e(l).header),
            data: a.data
          }, null, 8, ["class", "data"]), e(p) ? (n(), $(k, {
            key: 1,
            image: $t,
            class: s(e(l).image),
            width: 220,
            height: 220,
            quality: 100,
            alt: "Изображение",
            "no-lazy": "",
            contain: ""
          }, null, 8, ["class"])) : (n(), $(ht, {
            key: 0,
            class: s(e(l).slider),
            data: a.data,
            "no-lazy": a.noLazy,
            "is-lcp": a.isLcp
          }, null, 8, ["class", "data", "no-lazy", "is-lcp"])), e(p) ? (n(), r("div", {
            key: 3,
            class: s([e(l).project, e(l).description])
          }, C(e(ke)), 3)) : (n(), $(ne, {
            key: 2,
            class: s(e(l).project),
            data: a.data
          }, null, 8, ["class", "data"]))], 64))], 2), v(le, {
            data: a.data
          }, null, 8, ["data"])]),
          _: 1
        }, 16, ["class"])
      }
    }
  }),
  Lt = "_LotCard_jjuoz_15",
  St = "__saleSoon_jjuoz_28",
  kt = "__isTooltip_jjuoz_32",
  zt = "_wrapper_jjuoz_40",
  wt = "__sold_jjuoz_43",
  Mt = "_sold_jjuoz_47",
  Tt = "__removed_jjuoz_50",
  bt = "_header_jjuoz_64",
  Bt = "_project_jjuoz_67",
  jt = "_description_jjuoz_93",
  Et = "_image_jjuoz_100",
  It = {
    LotCard: Lt,
    _saleSoon: St,
    _isTooltip: kt,
    wrapper: zt,
    _sold: wt,
    sold: Mt,
    _removed: Tt,
    header: bt,
    project: Bt,
    description: jt,
    image: Et
  },
  Pt = {
    $style: It
  },
  Gt = w(Ct, [
    ["__cssModules", Pt]
  ]);
export {
  Gt as L, Nt as S, Pe as a, ht as b
};