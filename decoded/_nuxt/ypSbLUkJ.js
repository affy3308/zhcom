import {
  d as b,
  o as _,
  b as r,
  n as i,
  g as t,
  t as y,
  f as m,
  c as F,
  W as k,
  u as v,
  h as n,
  i as L,
  F as h,
  G as E,
  l as B,
  e as $
} from "./DYg5hYBM.js";
import {
  c as l
} from "./BGn2ZPQ_.js";
const x = {
    key: 0
  },
  D = b({
    __name: "ChessboardSectionVisual",
    props: {
      status: {
        default: l.FREE
      },
      rooms: {
        default: null
      },
      isDiscount: {
        type: Boolean,
        default: !1
      },
      negativeIndex: {
        type: Boolean,
        default: !0
      },
      countFilter: {
        default: 0
      },
      isFilter: {
        type: Boolean,
        default: !0
      },
      isLegend: {
        type: Boolean,
        default: !1
      },
      empty: {
        type: Boolean,
        default: !1
      }
    },
    setup(c) {
      const e = c,
        d = n(() => e.isFilter),
        o = n(() => e.status === l.SALE || e.status === l.SOLD),
        g = n(() => {
          if (!e.empty) return l[e.status]?.toLowerCase()
        }),
        s = v(),
        a = n(() => [{
          [s[`_${g.value}`]]: g.value,
          [s._discount]: e.isDiscount,
          [s._negativeIndex]: e.negativeIndex,
          [s._isNotFilter]: !e.empty && e.countFilter && !d.value && !o.value,
          [s._isLegend]: e.isLegend,
          [s._empty]: e.empty
        }]),
        u = n(() => e.empty || !e.rooms && e.rooms !== 0 ? "" : e.rooms === 0 ? "C" : e.rooms),
        p = n(() => {
          if (e.status) return e.status === l.FREE_BOOKED || e.status === l.PAID_BOOKED
        });
      return (Z, ee) => {
        const C = k;
        return _(), r("div", {
          class: i([t(s).ChessboardSectionVisual, t(a)])
        }, [t(u) && !t(p) ? (_(), r("span", x, y(t(u)), 1)) : m("", !0), t(p) ? (_(), F(C, {
          key: 1,
          name: "lock",
          size: "sMedium",
          class: i(t(s).icon)
        }, null, 8, ["class"])) : m("", !0)], 2)
      }
    }
  }),
  I = "_ChessboardSectionVisual_g110a_15",
  S = "__negativeIndex_g110a_32",
  V = "__isLegend_g110a_35",
  N = "__free_g110a_38",
  M = "__sold_g110a_42",
  z = "_icon_g110a_46",
  O = "__sale_soon_g110a_49",
  A = "__discount_g110a_52",
  G = "__sale_g110a_49",
  q = "__free_booked_g110a_63",
  K = "__paid_booked_g110a_63",
  R = "__isNotFilter_g110a_71",
  P = "__empty_g110a_79",
  w = {
    ChessboardSectionVisual: I,
    _negativeIndex: S,
    _isLegend: V,
    _free: N,
    _sold: M,
    icon: z,
    _sale_soon: O,
    _discount: A,
    _sale: G,
    _free_booked: q,
    _paid_booked: K,
    _isNotFilter: R,
    _empty: P
  },
  T = {
    $style: w
  },
  W = L(D, [
    ["__cssModules", T]
  ]),
  X = [{
    label: "Свободные",
    value: 1,
    status: 1,
    isFilter: !0
  }, {
    label: "Со скидкой",
    value: 1,
    status: 1,
    isFilter: !0,
    isDiscount: !0
  }, {
    label: "Купленные",
    value: null,
    status: 4,
    isFilter: !0
  }, {
    label: "Скоро в продаже",
    value: null,
    status: 5,
    isFilter: !0
  }],
  f = {
    label: "Не вошедшие в параметры фильтра",
    value: null,
    status: 4,
    isFilter: !1
  },
  j = b({
    __name: "ChessboardLegend",
    props: {
      baseLegend: {
        default: () => X
      },
      countFiltersCheckerboard: {
        default: 0
      },
      extraLegend: {
        default: () => f
      }
    },
    setup(c) {
      const e = c,
        d = n(() => {
          const o = e.countFiltersCheckerboard > 0 ? [f] : [];
          return [...e.baseLegend, ...o]
        });
      return (o, g) => {
        const s = W;
        return _(), r("div", {
          class: i(o.$style.ChessboardLegend)
        }, [(_(!0), r(h, null, E(t(d), (a, u) => (_(), r("div", {
          key: `key-${u}`,
          class: i(o.$style.legendItem)
        }, [B(s, {
          rooms: a?.value,
          "is-filter": a?.isFilter,
          "count-filter": 1,
          "negative-index": !1,
          "is-legend": "",
          status: a.status,
          "is-discount": a?.isDiscount
        }, null, 8, ["rooms", "is-filter", "status", "is-discount"]), $("span", {
          class: i(o.$style.label)
        }, y(a.label), 3)], 2))), 128))], 2)
      }
    }
  }),
  H = "_ChessboardLegend_9qskz_15",
  J = "_label_9qskz_22",
  Q = "_legendItem_9qskz_32",
  U = {
    ChessboardLegend: H,
    label: J,
    legendItem: Q
  },
  Y = {
    $style: U
  },
  oe = L(j, [
    ["__cssModules", Y]
  ]);
export {
  oe as C, W as _
};