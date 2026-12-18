import {
  I as lt,
  ao as st,
  aH as at,
  v as x,
  C as ct,
  d as ut,
  u as pt,
  o as j,
  c as rt,
  a1 as ft,
  w as mt,
  b as dt,
  M as ht,
  g as P,
  n as I,
  e as gt,
  N as vt,
  f as Tt,
  h as N,
  E as _t,
  i as bt
} from "./DYg5hYBM.js";

function zt(T) {
  const {
    $device: _
  } = lt(), {
    parentRef: s,
    tooltipRef: c,
    offset: o = 8,
    preferredPlacement: f = "top",
    hideDelay: b = 150,
    containerPadding: y = [0, 0, 0, 0],
    isClipParentBounds: h = !1
  } = T, [M, S, k, V] = y, W = x({
    x: 0,
    y: 0,
    placement: f
  }), B = x(!1), H = x(null), v = x(null);

  function L() {
    const t = c?.value?.$el || c?.value || c;
    return t instanceof HTMLElement ? t : null
  }

  function O(t) {
    const e = L();
    if (!e) return {
      width: 350,
      height: 350
    };
    const u = e.getBoundingClientRect();
    let i = u.width,
      n = u.height;
    if (!i || !n) {
      const p = e.offsetWidth || e.scrollWidth || 0,
        r = e.offsetHeight || e.scrollHeight || 0;
      p > 0 && (i = p), r > 0 && (n = r)
    }
    return i || (i = 350), n || (n = 350), {
      width: i,
      height: n
    }
  }

  function D(t) {
    const a = {
      left: 0,
      top: 0,
      right: t.width,
      bottom: t.height
    };
    if (!h) return a;
    let l = L()?.parentElement ?? null;
    for (; l && getComputedStyle(l).overflow === "visible";) l = l.parentElement;
    if (!l) return a;
    const e = l.getBoundingClientRect();
    return {
      left: e.left - t.left,
      top: e.top - t.top,
      right: e.right - t.left,
      bottom: e.bottom - t.top
    }
  }

  function F(t) {
    const a = s?.value?.$el || s?.value || s;
    if (!(a instanceof HTMLElement) || !t) return;
    const l = a.getBoundingClientRect(),
      e = t.getBoundingClientRect(),
      u = e.left - l.left + e.width / 2,
      i = e.top - l.top + e.height / 2,
      n = D(l),
      {
        width: p,
        height: r
      } = O(),
      $ = u - n.left - V,
      w = n.right - S - u,
      z = i - n.top - M,
      E = n.bottom - k - i,
      Q = $ >= p + o,
      tt = w >= p + o,
      et = z >= r + o,
      ot = E >= r + o;
    let g = f;
    if (!(f === "left" && Q || f === "right" && tt || f === "top" && et || f === "bottom" && ot)) {
      const nt = Math.max($, w),
        it = Math.max(z, E);
      nt >= it ? g = $ >= w ? "left" : "right" : g = z >= E ? "top" : "bottom"
    }
    let m, d;
    g === "top" ? (m = u - p / 2, d = i - r - o) : g === "bottom" ? (m = u - p / 2, d = i + o) : g === "left" ? (m = u - p - o, d = i - r / 2) : (m = u + o, d =
      i - r / 2), m = Math.max(n.left + V, Math.min(m, n.right - S - p)), d = Math.max(n.top + M, Math.min(d, n.bottom - k - r)), W.value = {
      x: m,
      y: d,
      placement: g
    }
  }

  function A(t) {
    ct(() => {
      F(t)
    })
  }

  function U(t, a) {
    H.value = t, B.value = !0, A(a)
  }

  function R() {
    B.value = !1, H.value = null
  }

  function X() {
    const t = c?.value?.$el || c?.value || c;
    try {
      return !!(t && typeof t.matches == "function" && t.matches(":hover"))
    } catch {
      return !1
    }
  }

  function C() {
    v.value && (clearTimeout(v.value), v.value = null)
  }

  function Y(t, a) {
    _.isDesktop && (C(), U(t, a))
  }

  function Z() {
    v.value = setTimeout(() => {
      X() || R()
    }, b)
  }

  function q() {
    C()
  }

  function G() {
    v.value = setTimeout(() => {
      R()
    }, b)
  }

  function J(t) {
    _.isDesktop || (H.value = t, B.value = !0)
  }

  function K() {
    C()
  }
  return st(() => {
    K()
  }), {
    position: at(W),
    visible: B,
    hoveredObject: H,
    handleObjectMouseEnter: Y,
    handleObjectMouseLeave: Z,
    handleTooltipMouseEnter: q,
    handleTooltipMouseLeave: G,
    handleObjectTap: J
  }
}
const Mt = ut({
    __name: "VisualTooltipTemplate",
    props: {
      position: {},
      visible: {
        type: Boolean
      },
      zIndex: {
        default: 1e3
      },
      size: {},
      autoHeight: {
        type: Boolean
      }
    },
    emits: ["mouseenter", "mouseleave"],
    setup(T, {
      emit: _
    }) {
      const s = T,
        c = _,
        o = pt(),
        f = N(() => ({
          position: "absolute",
          left: `${s.position.x}px`,
          top: `${s.position.y}px`,
          zIndex: s.zIndex,
          transform: "translateZ(0)",
          size: _t.Medium,
          autoHeight: !1
        })),
        b = N(() => [o.VisualTooltipTemplate, o[`_placement-${s.position.placement}`], o[`_${s.size}`], {
          [o._autoHeight]: s.autoHeight
        }]);
      return (y, h) => (j(), rt(ft, {
        name: "fade",
        appear: ""
      }, {
        default: mt(() => [T.visible ? (j(), dt("div", {
          key: 0,
          class: I(P(b)),
          style: ht(P(f)),
          onMouseenter: h[0] || (h[0] = M => c("mouseenter")),
          onMouseleave: h[1] || (h[1] = M => c("mouseleave"))
        }, [gt("div", {
          class: I(P(o).content)
        }, [vt(y.$slots, "default")], 2)], 38)) : Tt("", !0)]),
        _: 3
      }))
    }
  }),
  Bt = "_VisualTooltipTemplate_844e1_15",
  Ht = "__autoHeight_844e1_31",
  xt = "_content_844e1_31",
  yt = {
    VisualTooltipTemplate: Bt,
    "_placement-top": "__placement-top_844e1_19",
    "_placement-bottom": "__placement-bottom_844e1_22",
    "_placement-left": "__placement-left_844e1_25",
    "_placement-right": "__placement-right_844e1_28",
    _autoHeight: Ht,
    content: xt
  },
  Ct = {
    $style: yt
  },
  Et = bt(Mt, [
    ["__cssModules", Ct]
  ]);
export {
  Et as V, zt as u
};