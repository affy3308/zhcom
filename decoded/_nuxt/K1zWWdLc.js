import {
  d as S,
  o as s,
  b as c,
  n as o,
  F as M,
  G as F,
  e as p,
  t as m,
  i as D,
  k as z,
  g as e,
  f as r,
  c as h,
  w as n,
  l as i,
  E as d,
  aI as Y,
  a as I,
  R as k,
  W as j,
  s as H,
  a3 as O,
  v as B,
  z as v,
  h as L
} from "./DYg5hYBM.js";
import {
  _ as W
} from "./BCBCw00c.js";
import {
  _ as G
} from "./CpkD8FxF.js";
import {
  T as E
} from "./CCijRdYA.js";
import {
  E as U
} from "./C_kF9PTb.js";
import {
  _ as q
} from "./BMM3Vo6i.js";
const X = S({
    __name: "LotPriceBreakdownList",
    props: {
      items: {
        default: () => []
      }
    },
    setup(w) {
      const l = w;
      return (u, $) => (s(), c("div", {
        class: o(u.$style.list)
      }, [(s(!0), c(M, null, F(l.items, (y, a) => (s(), c("div", {
        key: a,
        class: o(u.$style.item)
      }, [p("div", {
        class: o(u.$style.label)
      }, m(y.label), 3), p("div", {
        class: o(u.$style.value)
      }, m(y.value), 3)], 2))), 128))], 2))
    }
  }),
  J = "_list_5pcxp_15",
  Q = "_item_5pcxp_35",
  Z = "_label_5pcxp_43",
  x = "_value_5pcxp_44",
  ee = {
    list: J,
    item: Q,
    label: Z,
    value: x
  },
  te = {
    $style: ee
  },
  f = D(X, [
    ["__cssModules", te]
  ]),
  oe = Symbol("LotPrice"),
  se = Symbol("LotName"),
  le = Symbol("LotPriceBreakdown"),
  Ce = Symbol("FinishingName"),
  Se = Symbol("KitchenName"),
  ne = ["innerHTML"],
  C = "Что входит",
  P = "Что входит в стоимость",
  ie = "Консультация",
  ae = S({
    __name: "LotTitle",
    props: {
      lot: {},
      discount: {
        type: Boolean,
        default: !1
      },
      type: {
        default: "full"
      },
      hideName: {
        type: Boolean
      },
      withInformer: {
        type: Boolean,
        default: !1
      }
    },
    setup(w) {
      const l = w,
        u = {
          desktop: "Скидка действует при оплате наличными<br> и в ипотеку по базовым ставкам. Не суммируется<br> с другими акциями",
          tablet: "Скидка действует при оплате наличными и в ипотеку по базовым ставкам.<br> Не суммируется с другими акциями",
          mobile: "Скидка действует при оплате наличными<br> и в ипотеку по базовым ставкам.<br> Не суммируется с другими акциями"
        },
        $ = B(!1),
        y = B("desktop"),
        a = v(oe),
        T = v(se),
        _ = v(le, null),
        R = L(() => $.value ? k.Accent : k.Light),
        A = L(() => (T?.value ?? "").replace(/(\d+)-комнатная(\s*)/, "$1-комн.$2")),
        K = L(() => u[y.value] || u.desktop);
      return z(t => {
        $.value = !t
      }, "isDesktop"), z(t => {
        y.value = String(t)
      }, "device"), (t, Pe) => {
        const b = j,
          N = Y,
          g = W,
          V = G;
        return s(), c("div", {
          class: o([t.$style.LotTitle, {
            [t.$style._menu]: l.type === "menu"
          }])
        }, [l.type === "full" ? (s(), c("p", {
          key: 0,
          class: o(t.$style.title)
        }, m(e(T)), 3)) : r("", !0), l.type === "menu" && e(T) ? (s(), c("p", {
          key: 1,
          class: o(t.$style.menuTitle)
        }, [p("span", {
          class: o(t.$style._nameDesktop)
        }, m(e(T)), 3), p("span", {
          class: o(t.$style._nameMobile)
        }, m(e(A)), 3)], 2)) : r("", !0), p("div", {
          class: o(t.$style.content)
        }, [l.type === "menu" ? (s(), c(M, {
          key: 0
        }, [p("div", {
          class: o(t.$style.menuPriceRow)
        }, [p("p", {
          class: o([t.$style.price, {
            [t.$style._new]: e(a).oldPrice
          }])
        }, m(e(a).price), 3), e(_)?.length ? (s(), h(E, {
          key: 0,
          class: o(t.$style.mobileTooltip),
          "modal-title": P
        }, {
          content: n(() => [i(f, {
            items: e(_)
          }, null, 8, ["items"])]),
          default: n(() => [i(b, {
            name: "mock-information",
            size: e(d).SMedium,
            class: o(t.$style.icon)
          }, null, 8, ["size", "class"])]),
          _: 1
        }, 8, ["class"])) : r("", !0)], 2), e(a).oldPrice ? (s(), c("p", {
          key: 0,
          class: o(t.$style.oldPrice)
        }, m(e(a).oldPrice), 3)) : r("", !0), e(_)?.length ? (s(), h(E, {
          key: 1,
          class: o(t.$style.desktopTooltip),
          "modal-title": P
        }, {
          content: n(() => [i(f, {
            items: e(_)
          }, null, 8, ["items"])]),
          default: n(() => [i(g, {
            size: e(d).Small,
            color: "grey",
            label: C
          }, {
            iconAfter: n(() => [i(N, {
              theme: e(k).Light,
              color: e(I).Primary,
              nudge: 14,
              "offset-x": 32,
              "min-width": "26.8rem",
              "max-width": "100%",
              hoverable: ""
            }, {
              activator: n(() => [i(b, {
                name: "mock-information",
                size: e(d).SMedium,
                class: o(t.$style.icon)
              }, null, 8, ["size", "class"])]),
              hintContent: n(() => [i(f, {
                items: e(_)
              }, null, 8, ["items"])]),
              _: 1
            }, 8, ["theme", "color"])]),
            _: 1
          }, 8, ["size"])]),
          _: 1
        }, 8, ["class"])) : r("", !0)], 64)) : (s(), c(M, {
          key: 1
        }, [p("p", {
          class: o([t.$style.price, {
            [t.$style._new]: e(a).oldPrice
          }])
        }, m(e(a).price), 3), e(a).oldPrice ? (s(), c("p", {
          key: 0,
          class: o(t.$style.oldPrice)
        }, m(e(a).oldPrice), 3)) : r("", !0), e(_)?.length && l.type === "full" ? (s(), h(E, {
          key: 1,
          "modal-title": P
        }, {
          content: n(() => [i(f, {
            items: e(_)
          }, null, 8, ["items"])]),
          default: n(() => [i(g, {
            size: e(d).Small,
            color: "grey",
            label: C
          }, {
            iconAfter: n(() => [i(N, {
              theme: e(k).Light,
              color: e(I).Primary,
              nudge: 14,
              "offset-x": 32,
              "min-width": "26.8rem",
              "max-width": "100%",
              hoverable: ""
            }, {
              activator: n(() => [i(b, {
                name: "mock-information",
                size: e(d).SMedium,
                class: o(t.$style.icon)
              }, null, 8, ["size", "class"])]),
              hintContent: n(() => [i(f, {
                items: e(_)
              }, null, 8, ["items"])]),
              _: 1
            }, 8, ["theme", "color"])]),
            _: 1
          }, 8, ["size"])]),
          _: 1
        })) : r("", !0)], 64))], 2), l.type === "header" ? (s(), h(q, {
          key: 2,
          "form-type": e(U).callback,
          size: e(d).Medium,
          "project-slug": l.lot.project.slug,
          lot: l.lot
        }, {
          default: n(() => [H(m(ie))]),
          _: 1
        }, 8, ["form-type", "size", "project-slug", "lot"])) : r("", !0), l.type !== "short" && l.type !== "menu" ? (s(), h(V, {
          key: 3,
          class: o(t.$style.favorite),
          data: l.lot,
          theme: e(R),
          "size-icon": e(d).Medium,
          type: "button"
        }, null, 8, ["class", "data", "theme", "size-icon"])) : r("", !0), l.withInformer && l.lot.type === e(O).Flat && e(a).oldPrice ? (s(), c(
          "div", {
            key: 4,
            class: o(t.$style.informer),
            innerHTML: e(K)
          }, null, 10, ne)) : r("", !0)], 2)
      }
    }
  }),
  ce = "_LotTitle_1wh5e_15",
  re = "_title_1wh5e_23",
  me = "_content_1wh5e_47",
  _e = "_favorite_1wh5e_58",
  pe = "_price_1wh5e_70",
  ue = "__new_1wh5e_77",
  de = "_oldPrice_1wh5e_97",
  ye = "_icon_1wh5e_108",
  he = "_menuTitle_1wh5e_112",
  fe = "__nameDesktop_1wh5e_116",
  Te = "__nameMobile_1wh5e_120",
  ke = "__menu_1wh5e_129",
  we = "_menuPriceRow_1wh5e_142",
  $e = "_mobileTooltip_1wh5e_147",
  be = "_desktopTooltip_1wh5e_156",
  ve = "_informer_1wh5e_229",
  Le = {
    LotTitle: ce,
    title: re,
    content: me,
    favorite: _e,
    price: pe,
    _new: ue,
    oldPrice: de,
    icon: ye,
    menuTitle: he,
    _nameDesktop: fe,
    _nameMobile: Te,
    _menu: ke,
    menuPriceRow: we,
    mobileTooltip: $e,
    desktopTooltip: be,
    informer: ve
  },
  Ee = {
    $style: Le
  },
  De = D(ae, [
    ["__cssModules", Ee]
  ]);
export {
  Ce as F, Se as K, De as L, se as N, oe as P, le as a
};