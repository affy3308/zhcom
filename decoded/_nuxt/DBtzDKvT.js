import {
  d as B,
  b as m,
  a7 as L,
  n as _,
  g as o,
  M as R,
  f as w,
  v as f,
  h as i,
  o as h,
  u as V,
  a8 as $,
  C as E,
  i as z
} from "./DYg5hYBM.js";
import "./05mxoqqU.js";
const X = B({
    __name: "VScrollBar",
    props: {
      scrollLeft: {},
      scrollWidth: {},
      offsetWidth: {},
      theme: {
        default: "light"
      },
      color: {
        default: "primary"
      }
    },
    emits: ["customScroll"],
    setup(b, {
      emit: S
    }) {
      const v = S,
        t = b,
        s = V(),
        l = f(null),
        c = f(0),
        a = f(0),
        p = i(() => t.scrollWidth > t.offsetWidth),
        u = i(() => t.offsetWidth * c.value / t.scrollWidth),
        W = i(() => ~~(t.scrollLeft / (t.scrollWidth - t.offsetWidth) * (c.value - u.value))),
        k = i(() => [{
          [s[`_${t.theme}`]]: t.theme,
          [s[`_${t.color}`]]: t.color
        }]);
      async function C() {
        await E(), l?.value && (c.value = l?.value?.offsetWidth)
      }

      function M(e) {
        const n = Math.abs(e.target.getBoundingClientRect().left - e.clientX),
          r = u.value / 2,
          d = (n - r) * 100 / c.value * t.scrollWidth / 100;
        v("customScroll", d)
      }

      function g(e) {
        if (!a.value || !l?.value) return;
        const n = Math.abs(l?.value.getBoundingClientRect().left - e.clientX),
          r = a.value,
          d = (n - r) * 100 / c.value * t.scrollWidth / 100;
        v("customScroll", d)
      }

      function x(e) {
        e.preventDefault(), a.value = 0, document.removeEventListener("mousemove", g), document.removeEventListener("mouseup", x), document.onselectstart =
          null
      }

      function T(e) {
        if (e.ctrlKey || e.button === 2) return;
        e.stopImmediatePropagation();
        const n = e.currentTarget;
        a.value = e.clientX - n.getBoundingClientRect().left, document.addEventListener("mousemove", g), document.addEventListener("mouseup", x), document
          .onselectstart = () => !1
      }
      return (e, n) => {
        const r = $("resize");
        return h(), m("div", {
          class: _([o(s).VScrollBar, o(k)])
        }, [L((h(), m("div", {
          ref_key: "xRail",
          ref: l,
          class: _([o(s).xScrollbar, {
            [o(s)._hidden]: !o(p)
          }]),
          onMousedown: M
        }, [o(p) ? (h(), m("div", {
          key: 0,
          ref: "xThumb",
          class: _(o(s).xThumb),
          style: R({
            width: `${o(u)}px`,
            transform: `translate3d(${o(W)}px, 0, 0)`
          }),
          onMousedown: T
        }, null, 38)) : w("", !0)], 34)), [
          [r, C]
        ])], 2)
      }
    }
  }),
  D = "_VScrollBar_r3mdc_15",
  P = "__light_r3mdc_15",
  O = "_xScrollbar_r3mdc_15",
  U = "_xThumb_r3mdc_18",
  I = "__dark_r3mdc_21",
  K = "__hidden_r3mdc_35",
  N = {
    VScrollBar: D,
    _light: P,
    xScrollbar: O,
    xThumb: U,
    _dark: I,
    _hidden: K
  },
  j = {
    $style: N
  },
  F = z(X, [
    ["__cssModules", j]
  ]);
export {
  F as
  default
};