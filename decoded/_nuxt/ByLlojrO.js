import {
  d as p,
  b as a,
  F as f,
  G as b,
  n as c,
  g as s,
  o,
  Q as k,
  M as y,
  t as i,
  f as g,
  u as h,
  h as q,
  i as v
} from "./DYg5hYBM.js";
import "./05mxoqqU.js";
const P = ["onClick"],
  $ = p({
    __name: "VSliderPagination",
    props: {
      size: {
        default: "medium"
      },
      theme: {
        default: "light"
      },
      color: {
        default: "primary"
      },
      type: {
        default: "default"
      },
      clickable: {
        type: Boolean,
        default: !1
      },
      dynamicBulletsWidth: {
        type: Boolean,
        default: !1
      },
      active: {},
      count: {},
      withProgress: {
        type: Boolean,
        default: !1
      },
      progress: {
        default: 0
      }
    },
    emits: ["change"],
    setup(_, {
      emit: r
    }) {
      const e = _,
        d = r,
        t = h(),
        m = q(() => [{
          [t[`_${e.theme}`]]: e.theme,
          [t[`_${e.color}`]]: e.color,
          [t[`_${e.size}`]]: e.size,
          [t[`_${e.type}`]]: e.type,
          [t._progress]: e.withProgress,
          [t._clickable]: e.clickable,
          [t._dynamic]: e.dynamicBulletsWidth
        }]);

      function u(l) {
        e.clickable && d("change", l)
      }
      return (l, H) => (o(), a("div", {
        class: c([s(t).VSliderPagination, s(m)]),
        "aria-hidden": "true"
      }, [(o(!0), a(f, null, b(e.count, (I, n) => (o(), a("span", {
        key: `bullet_${n}`,
        class: c(["v-pagination-bullet", s(t).bullet, {
          [s(t)._active]: n === e.active,
          [s(t)._completed]: e.withProgress && n < e.active
        }]),
        style: y({
          "--progress": _.progress
        }),
        onClick: k(J => u(n), ["stop"])
      }, [e.type === "fraction" ? (o(), a("span", {
        key: 0,
        class: c(s(t).fraction)
      }, i(_.active + 1) + " / " + i(_.count), 3)) : g("", !0)], 14, P))), 128))], 2))
    }
  }),
  B = "_VSliderPagination_kbnq7_15",
  C = "__light_kbnq7_21",
  S = "__primary_kbnq7_24",
  V = "_bullet_kbnq7_24",
  z = "_fraction_kbnq7_30",
  M = "__clickable_kbnq7_34",
  w = "__active_kbnq7_34",
  F = "__secondary_kbnq7_38",
  L = "__medium_kbnq7_52",
  W = "__default_kbnq7_55",
  x = "__dotted_kbnq7_63",
  D = "__fraction_kbnq7_74",
  E = "__small_kbnq7_96",
  G = "__progress_kbnq7_129",
  N = "__completed_kbnq7_135",
  Q = "__dynamic_kbnq7_142",
  j = {
    VSliderPagination: B,
    _light: C,
    _primary: S,
    bullet: V,
    fraction: z,
    _clickable: M,
    _active: w,
    _secondary: F,
    _medium: L,
    _default: W,
    _dotted: x,
    _fraction: D,
    _small: E,
    _progress: G,
    _completed: N,
    _dynamic: Q
  },
  A = {
    $style: j
  },
  R = v($, [
    ["__cssModules", A]
  ]);
export {
  R as
  default
};