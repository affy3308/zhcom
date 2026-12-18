import {
  d as l,
  b as n,
  N as d,
  n as c,
  g as t,
  o as r,
  u,
  h as i,
  i as f
} from "./DYg5hYBM.js";
import "./05mxoqqU.js";
const h = l({
    __name: "VInfo",
    props: {
      theme: {
        default: "light"
      },
      absolute: {
        type: Boolean,
        default: !1
      },
      disabled: {
        type: Boolean,
        default: !1
      }
    },
    setup(o) {
      const s = o,
        e = u(),
        _ = i(() => [{
          [e[`_${s.theme}`]]: s.theme,
          [e._absolute]: s.absolute,
          [e._disabled]: s.disabled
        }]);
      return (a, B) => (r(), n("div", {
        class: c([t(e).VInfo, t(_)])
      }, [d(a.$slots, "default")], 2))
    }
  }),
  p = "_VInfo_g243h_15",
  b = "__absolute_g243h_26",
  m = "__light_g243h_34",
  g = "__dark_g243h_37",
  k = "__alert_g243h_40",
  y = "__disabled_g243h_43",
  I = {
    VInfo: p,
    _absolute: b,
    _light: m,
    _dark: g,
    _alert: k,
    _disabled: y
  },
  V = {
    $style: I
  },
  C = f(h, [
    ["__cssModules", V]
  ]);
export {
  C as
  default
};