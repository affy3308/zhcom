import {
  d as b,
  E as r,
  o as z,
  b as C,
  l as a,
  w as d,
  W as B,
  g as n,
  a as u,
  n as i,
  u as g,
  y as f,
  q as N,
  i as h
} from "./DYg5hYBM.js";
import "./05mxoqqU.js";
const w = b({
    __name: "NavigationCircle",
    props: {
      min: {
        default: 0
      },
      max: {
        default: 0
      },
      index: {
        default: 0
      },
      loop: {
        type: Boolean,
        default: !1
      },
      disabled: {
        type: Boolean,
        default: !1
      },
      showCount: {
        type: Boolean
      },
      size: {
        default: r.Medium
      },
      isAdaptiveSmall: {
        type: Boolean
      },
      color: {},
      isAddLeadingZero: {
        type: Boolean
      },
      sizeIcon: {
        default: r.Medium
      },
      isCountBackground: {
        type: Boolean
      },
      progress: {},
      border: {
        type: Boolean
      },
      shadow: {
        type: Boolean
      },
      hitArea: {
        type: Boolean
      }
    },
    emits: ["prev", "next"],
    setup(e, {
      expose: m,
      emit: x
    }) {
      const t = g(),
        o = e,
        v = f("next"),
        _ = f("prev");
      m({
        nextRef: v,
        prevRef: _
      });
      const l = x;

      function y() {
        o.index >= o.max || l("next")
      }

      function p() {
        o.index <= o.min || l("prev")
      }
      return (R, T) => {
        const s = B,
          c = N;
        return z(), C("div", {
          class: i(n(t).NavigationCircle)
        }, [a(c, {
          ref: "prev",
          class: i(["nav-prev", n(t).btn, n(t)._prev]),
          color: n(u).Tertiary,
          size: e.size,
          equal: "",
          rounded: "",
          disabled: e.disabled || !e.loop && e.index === e.min,
          "aria-label": "Предыдущий слайд",
          onClick: p
        }, {
          default: d(() => [a(s, {
            name: "arrow-left-fill",
            size: e.sizeIcon
          }, null, 8, ["size"])]),
          _: 1
        }, 8, ["class", "color", "size", "disabled"]), a(c, {
          ref: "next",
          class: i(["nav-next", n(t).btn, n(t)._next]),
          color: n(u).Tertiary,
          size: e.size,
          equal: "",
          rounded: "",
          disabled: e.disabled || !e.loop && e.index === e.max,
          "aria-label": "Следующий слайд",
          onClick: y
        }, {
          default: d(() => [a(s, {
            name: "arrow-right-fill",
            size: e.sizeIcon
          }, null, 8, ["size"])]),
          _: 1
        }, 8, ["class", "color", "size", "disabled"])], 2)
      }
    }
  }),
  k = "_NavigationCircle_6y0u7_15",
  M = "_btn_6y0u7_23",
  E = "__prev_6y0u7_34",
  I = "__next_6y0u7_37",
  q = {
    NavigationCircle: k,
    btn: M,
    _prev: E,
    _next: I
  },
  A = {
    $style: q
  },
  S = h(w, [
    ["__cssModules", A]
  ]);
export {
  S as
  default
};