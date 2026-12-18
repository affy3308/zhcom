import {
  d as h,
  bn as k,
  b as c,
  e as D,
  N as i,
  Q as M,
  n as a,
  g as n,
  l as y,
  w as V,
  a1 as B,
  o as u,
  f as E,
  u as N,
  y as T,
  v as d,
  h as $,
  i as R
} from "./DYg5hYBM.js";
import "./05mxoqqU.js";
const S = h({
    __name: "VDropDown",
    props: {
      propName: {
        default: ""
      },
      position: {
        default: "left"
      },
      closeOnClick: {
        type: Boolean,
        default: !1
      },
      isMouseEnterStop: {
        type: Boolean,
        default: !1
      }
    },
    setup(f) {
      const t = f,
        s = N(),
        l = T("dropdownRef"),
        e = d(!1),
        o = d(null),
        _ = $(() => [s.VDropDown, s[`_${t.position}`]]);
      k(l, () => e.value = !1);

      function p() {
        t.isMouseEnterStop || g()
      }

      function m() {
        t.isMouseEnterStop || (e.value = !e.value)
      }

      function v() {
        C()
      }

      function w() {
        t.closeOnClick && (e.value = !1)
      }
      async function g() {
        o.value && e.value ? (clearTimeout(o.value), o.value = null) : e.value = !0
      }

      function C() {
        o.value = window.setTimeout(() => {
          e.value = !1, clearTimeout(o.value), o.value = null
        }, 100)
      }
      return (r, q) => (u(), c("div", {
        ref_key: "dropdownRef",
        ref: l,
        class: a(n(_)),
        onMouseenter: p,
        onMouseleave: v
      }, [D("div", {
        class: a(n(s).trigger),
        onClick: M(m, ["stop"])
      }, [i(r.$slots, "trigger")], 2), y(B, {
        name: "fade-fast"
      }, {
        default: V(() => [n(e) ? (u(), c("div", {
          key: 0,
          class: a(n(s).dropdown),
          onClick: w
        }, [i(r.$slots, "content")], 2)) : E("", !0)]),
        _: 3
      })], 34))
    }
  }),
  b = "_VDropDown_1cmc5_15",
  x = "__left_1cmc5_18",
  O = "_dropdown_1cmc5_18",
  L = "__right_1cmc5_21",
  z = "__center_1cmc5_24",
  I = "_trigger_1cmc5_29",
  Q = {
    VDropDown: b,
    _left: x,
    dropdown: O,
    _right: L,
    _center: z,
    trigger: I
  },
  j = {
    $style: Q
  },
  G = R(S, [
    ["__cssModules", j]
  ]);
export {
  G as
  default
};