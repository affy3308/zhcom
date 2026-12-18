import {
  d as r,
  c as d,
  a1 as _,
  w as c,
  o as n,
  b as u,
  e as f,
  M as g,
  g as e,
  n as p,
  m,
  N as k,
  u as y,
  h as l,
  i as w
} from "./DYg5hYBM.js";
import "./05mxoqqU.js";
const B = r({
    __name: "VSkeleton",
    props: {
      width: {
        default: "100%"
      },
      height: {
        default: "40px"
      },
      background: {
        default: "#f7f7f7"
      },
      highlight: {
        default: "#fff"
      },
      isLoading: {
        type: Boolean,
        default: !0
      },
      sharp: {
        type: Boolean
      },
      round: {
        type: Boolean
      }
    },
    setup(h) {
      const t = h,
        s = y(),
        i = l(() => [{
          [s._sharp]: t.sharp,
          [s._round]: t.round
        }]),
        o = l(() => ({
          main: {
            width: t.width,
            height: t.height,
            background: t.background
          },
          highlight: {
            background: t.highlight
          }
        }));
      return (a, L) => (n(), d(_, {
        name: "fade",
        mode: "out-in"
      }, {
        default: c(() => [t.isLoading ? (n(), u("div", m({
          key: 0,
          class: [e(s).VSkeleton, e(i)]
        }, a.$attrs, {
          style: e(o).main
        }), [f("div", {
          class: p(e(s).highlight),
          style: g(e(o).highlight)
        }, null, 6)], 16)) : k(a.$slots, "default", {}, void 0, void 0, 1)]),
        _: 3
      }))
    }
  }),
  S = "_VSkeleton_fh15w_15",
  V = "_highlight_fh15w_20",
  b = "__sharp_fh15w_47",
  v = "__round_fh15w_50",
  x = {
    VSkeleton: S,
    highlight: V,
    "translate-left": "_translate-left_fh15w_1",
    _sharp: b,
    _round: v
  },
  C = {
    $style: x
  },
  z = w(B, [
    ["__cssModules", C]
  ]);
export {
  z as
  default
};