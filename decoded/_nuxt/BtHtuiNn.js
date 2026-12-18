import {
  v as _,
  h as X,
  Z as e,
  d as T,
  b as Q,
  aE as B,
  Q as F,
  g as t,
  M as Z,
  n as P,
  e as j,
  aK as q,
  o as A,
  u as G,
  i as H
} from "./DYg5hYBM.js";
import "./05mxoqqU.js";

function I(c, Y, u, l, s, p, i, b, K, v) {
  const f = _(!1),
    d = _(!1),
    w = _(0),
    h = _(0),
    D = _(0),
    E = _(0),
    L = _(0),
    m = X(() => `${(e(Y)-e(u))/(e(l)-e(u))*100}%`),
    r = X(() => e(s) ? {
      bottom: m.value,
      transition: e(p) ? "bottom 0s ease" : "bottom .5s ease"
    } : {
      left: m.value,
      transition: e(p) ? "left 0s ease" : "left .5s ease"
    });

  function o() {
    f.value = !0
  }

  function n() {
    f.value = !1
  }

  function S() {
    e(v) || (x(parseFloat(m.value) - e(i) / (e(l) - e(u)) * 100), c("emit-change"))
  }

  function $() {
    e(v) || (x(parseFloat(m.value) + e(i) / e(i) / (e(l) - e(u)) * 100), c("emit-change"))
  }

  function k(a) {
    e(v) || (z(a), C())
  }

  function z(a) {
    c("dragstart"), d.value = !0;
    const g = a.clientY || a.touches?.[0]?.clientY || 0,
      R = a.clientX || a.touches?.[0]?.clientX || 0;
    e(s) ? D.value = g : w.value = R, L.value = parseFloat(m.value)
  }

  function V(a) {
    if (e(p)) {
      let g = 0;
      d.value = !1;
      const R = a.clientY || a.touches?.[0]?.clientY || 0,
        M = a.clientX || a.touches?.[0]?.clientX || 0;
      e(s) ? (E.value = R, g = (D.value - E.value) / e(b) * 100) : (h.value = M, g = (h.value - w.value) / e(b) * 100), x(L.value + g)
    }
  }

  function y() {
    e(p) && (setTimeout(() => {
      c("dragend"), d.value ? d.value = !1 : c("emit-change")
    }, 0), N())
  }

  function x(a) {
    if (a === null || isNaN(a)) return;
    a < 0 && (a = 0), a > 100 && (a = 100);
    const g = 100 / ((e(l) - e(u)) / e(i));
    let M = Math.round(a / g) * g * (e(l) - e(u)) * .01 + e(u);
    M = parseFloat(M.toFixed(e(K))), c("update:modelValue", M)
  }

  function C() {
    window.addEventListener("mousemove", V), window.addEventListener("touchmove", V), window.addEventListener("mouseup", y), window.addEventListener("touchend",
      y), window.addEventListener("contextmenu", y)
  }

  function N() {
    window.removeEventListener("mousemove", V), window.removeEventListener("touchmove", V), window.removeEventListener("mouseup", y), window
      .removeEventListener("touchend", y), window.removeEventListener("contextmenu", y)
  }
  return {
    styles: r,
    hovering: f,
    onMouseEnter: o,
    onMouseLeave: n,
    onLeftKeyDown: S,
    onRightKeyDown: $,
    onMouseDown: k,
    setPosition: x
  }
}
const J = ["aria-valuemin", "aria-valuemax", "aria-valuenow", "aria-orientation", "aria-disabled"],
  O = T({
    __name: "VRangeSliderDot",
    props: {
      modelValue: {
        default: 0
      },
      vertical: {
        type: Boolean
      },
      dragging: {
        type: Boolean
      },
      focus: {
        type: Boolean
      },
      sliderSize: {},
      precision: {},
      min: {},
      max: {},
      step: {},
      disabled: {
        type: Boolean
      },
      error: {
        type: Boolean
      }
    },
    emits: ["dragstart", "dragend", "update:modelValue", "emit-change", "manual-drag-start", "manual-drag-move"],
    setup(c, {
      expose: Y,
      emit: u
    }) {
      const l = c,
        s = q(l),
        p = u,
        i = G(),
        {
          styles: b,
          hovering: K,
          onMouseEnter: v,
          onMouseLeave: f,
          onLeftKeyDown: d,
          onRightKeyDown: w,
          onMouseDown: h,
          setPosition: D
        } = I(p, s.modelValue, s.min, s.max, s.vertical, s.dragging, s.step, s.sliderSize, s.precision, s.disabled),
        E = X(() => [{
          [i._hover]: K.value,
          [i._dragging]: s.dragging.value,
          [i._disabled]: s.disabled.value,
          [i._error]: s.error.value
        }]),
        L = X(() => {
          const r = b.value,
            o = r.left !== void 0 ? "left" : "bottom",
            n = parseFloat(r[o]);
          if (!Number.isFinite(n)) return r;
          const S = Math.min(Math.max(n, 0), 100);
          return S === n ? r : {
            ...r,
            [o]: `${S}%`
          }
        });

      function m(r) {
        s.disabled.value || (p("manual-drag-start"), h(r))
      }
      return Y({
        setPosition: D
      }), (r, o) => (A(), Q("div", {
        class: P([t(i).VRangeSliderDot, t(E)]),
        style: Z(t(L)),
        tabindex: "0",
        role: "slider",
        "aria-valuemin": l.min,
        "aria-valuemax": l.max,
        "aria-valuenow": l.modelValue,
        "aria-orientation": l.vertical ? "vertical" : "horizontal",
        "aria-disabled": l.disabled,
        onFocus: o[0] || (o[0] = (...n) => t(v) && t(v)(...n)),
        onBlur: o[1] || (o[1] = (...n) => t(f) && t(f)(...n)),
        onMouseenter: o[2] || (o[2] = (...n) => t(v) && t(v)(...n)),
        onMouseleave: o[3] || (o[3] = (...n) => t(f) && t(f)(...n)),
        onMousedown: F(m, ["prevent"]),
        onTouchstart: F(m, ["prevent"]),
        onKeydown: [o[4] || (o[4] = B((...n) => t(d) && t(d)(...n), ["left"])), o[5] || (o[5] = B((...n) => t(w) && t(w)(...n), ["right"])), o[6] || (o[
          6] = B(F((...n) => t(d) && t(d)(...n), ["prevent"]), ["down"])), o[7] || (o[7] = B(F((...n) => t(w) && t(w)(...n), ["prevent"]), ["up"]))]
      }, [j("div", {
        class: P([t(i).handle])
      }, null, 2)], 46, J))
    }
  }),
  U = "_VRangeSliderDot_1ldpl_15",
  W = "_handle_1ldpl_35",
  ee = "__disabled_1ldpl_68",
  oe = "__error_1ldpl_71",
  ne = "__dragging_1ldpl_74",
  te = {
    VRangeSliderDot: U,
    handle: W,
    _disabled: ee,
    _error: oe,
    _dragging: ne
  },
  ae = {
    $style: te
  },
  ie = H(O, [
    ["__cssModules", ae]
  ]);
export {
  ie as
  default
};