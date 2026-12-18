import {
  d as r,
  c as n,
  w as y,
  n as l,
  g as s,
  r as u,
  o as c,
  N as x,
  W as b,
  f as g,
  u as v,
  h as p,
  i as $
} from "./DYg5hYBM.js";
import "./05mxoqqU.js";
const B = r({
    __name: "VTab",
    props: {
      tab: {},
      active: {
        type: Boolean
      },
      disabled: {
        type: Boolean
      },
      tag: {
        default: "li"
      },
      slider: {
        type: Boolean,
        default: !1
      },
      size: {
        default: "medium"
      },
      theme: {
        default: "light"
      },
      color: {
        default: "primary"
      },
      close: {
        type: Boolean,
        default: !1
      },
      extraPad: {
        type: Boolean
      },
      type: {
        default: "segment"
      },
      postfixIcon: {}
    },
    emits: ["tab-enter", "tab-leave", "tab-info-enter", "tab-info-leave"],
    setup(e, {
      emit: i
    }) {
      const o = i,
        t = v(),
        d = p(() => [{
          [t._active]: e.active,
          [t._disabled]: e.disabled,
          [t._close]: e.close,
          [t[`_${e.size}`]]: e.size,
          [t[`_${e.theme}`]]: e.theme,
          [t[`_${e.color}`]]: e.color,
          [t[`_${e.type}`]]: e.type,
          [t._slider]: e.slider,
          [t._extraPad]: e.extraPad
        }]);
      return (f, a) => {
        const m = b;
        return c(), n(u(e.tag), {
          class: l([s(t).VTab, s(d), "tabs-wrapper"]),
          onMouseenter: a[0] || (a[0] = _ => o("tab-enter", _)),
          onMouseleave: a[1] || (a[1] = _ => o("tab-leave", _))
        }, {
          default: y(() => [x(f.$slots, "default"), e.postfixIcon ? (c(), n(m, {
            key: 0,
            class: l([s(t).icon, s(t)._post]),
            name: e.postfixIcon,
            size: "custom"
          }, null, 8, ["class", "name"])) : g("", !0)]),
          _: 3
        }, 40, ["class"])
      }
    }
  }),
  V = "_VTab_xya5f_15",
  h = "__small_xya5f_42",
  C = "__close_xya5f_59",
  P = "__extraPad_xya5f_64",
  z = "__segment_xya5f_67",
  M = "__secondary_xya5f_67",
  T = "_icon_xya5f_73",
  I = "__medium_xya5f_77",
  k = "__light_xya5f_112",
  w = "__primary_xya5f_112",
  N = "__disabled_xya5f_116",
  D = "__active_xya5f_123",
  L = "__slider_xya5f_157",
  S = "__fused_xya5f_211",
  W = "__grey_xya5f_255",
  j = "__pre_xya5f_435",
  q = "__post_xya5f_438",
  A = {
    VTab: V,
    _small: h,
    _close: C,
    _extraPad: P,
    _segment: z,
    _secondary: M,
    icon: T,
    _medium: I,
    _light: k,
    _primary: w,
    _disabled: N,
    _active: D,
    _slider: L,
    _fused: S,
    _grey: W,
    _pre: j,
    _post: q
  },
  E = {
    $style: A
  },
  H = $(B, [
    ["__cssModules", E]
  ]);
export {
  H as
  default
};