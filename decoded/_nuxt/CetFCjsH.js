import {
  B as I,
  D as K,
  v as a,
  aj as q,
  h as M,
  Z as X,
  C as D,
  d as R,
  b as Y,
  e as H,
  n as m,
  g as l,
  N as Z,
  M as N,
  f as j,
  o as U,
  u as J,
  A as Q,
  i as ee
} from "./DYg5hYBM.js";
import "./05mxoqqU.js";

function te() {
  const g = window.document.documentElement,
    k = window.getComputedStyle(g, null).getPropertyValue("font-size");
  return parseFloat(k)
}

function le(g, k, n, f, r, _, T, W, b, A) {
  const d = a(!1),
    S = a(!1),
    x = a(!1),
    v = a(!1),
    y = a(null),
    c = a("y"),
    e = q({
      x: {
        clientAttr: "clientX",
        offsetAttr: "left",
        offsetSizeAttr: "offsetWidth",
        scrollSizeAttr: "scrollWidth",
        scrollOffsetAttr: "scrollLeft",
        scrollbarSize: 0,
        scrollLeft: 0,
        click: 0
      },
      y: {
        clientAttr: "clientY",
        offsetAttr: "top",
        offsetSizeAttr: "offsetHeight",
        scrollSizeAttr: "scrollHeight",
        scrollOffsetAttr: "scrollTop",
        scrollbarSize: 0,
        scrollTop: 0,
        click: 0
      }
    }),
    o = q({
      boxHeight: 0,
      boxWidth: 0,
      contentHeight: 0,
      contentWidth: 0,
      yRailHeight: 0,
      yThumbHeight: 0,
      xRailWidth: 0,
      xThumbWidth: 0
    }),
    L = M(() => {
      if (!d.value) return 0;
      const t = e.y.scrollTop / (o.contentHeight - o.boxHeight);
      return `translate3d(0, ${~~((o.yRailHeight-o.yThumbHeight)*t)}px, 0)`
    }),
    $ = M(() => {
      if (!v.value) return 0;
      const t = e.x.scrollLeft / (o.contentWidth - o.boxWidth);
      return `translate3d(${~~((o.xRailWidth-o.xThumbWidth)*t)}px, 0, 0)`
    }),
    O = M(() => e.y.scrollTop / (o.contentHeight - o.boxHeight) <= .02),
    C = M(() => e.y.scrollTop / (o.contentHeight - o.boxHeight) >= .98);
  I(() => {
    X(k) && n.value ? (y.value = new ResizeObserver(w), y.value.observe(n.value)) : D(() => {
      w()
    })
  }), K(() => {
    X(k) && y.value && n.value && (y.value.disconnect(), y.value.unobserve(n.value), y.value = null)
  });
  async function w() {
    const t = n.value?.scrollHeight || 0,
      s = n.value?.scrollWidth || 0,
      h = A.value;
    if (X(k)) {
      const B = 5.6 * te();
      h.style.width = `${Math.round(s+B)}px`
    }
    h.style.height = `${t}px`;
    const p = r.value?.offsetWidth || 0,
      z = r.value?.offsetHeight || 0;
    v.value = s > p, d.value = t > z, D(() => {
      o.boxHeight = z, o.boxWidth = p, o.contentHeight = t, o.contentWidth = s, z >= t ? g("scroll-end", !0) : g("scroll-end", !1), d.value && _.value &&
        (o.yRailHeight = _.value.offsetHeight, o.yThumbHeight = P("y")), v.value && b.value && (o.xRailWidth = b.value.offsetWidth, o.xThumbWidth = P(
          "x"))
    })
  }

  function P(t) {
    if (n.value && (t === "y" && d || t === "x" && v)) {
      const s = n.value[e[t].scrollSizeAttr],
        h = (t === "y" ? _.value?.offsetHeight : b.value?.offsetWidth) || 0,
        p = h / s;
      return Math.max(~~(p * h), 20)
    } else return 0
  }

  function V() {
    !S.value && v.value && (requestAnimationFrame(() => {
      e.x.scrollLeft = f?.value?.scrollLeft || 0, S.value = !1
    }), S.value = !0), !x.value && d.value && (requestAnimationFrame(() => {
      e.y.scrollTop = f?.value?.scrollTop || 0, x.value = !1
    }), x.value = !0), g("on-scroll")
  }

  function F(t, s) {
    t.ctrlKey || t.button === 2 || (t.stopImmediatePropagation(), e[s].click = t.currentTarget[e[s].offsetSizeAttr] - (t[e[s].clientAttr] - t.currentTarget
        .getBoundingClientRect()[e[s].offsetAttr]), c.value = s, document.addEventListener("mousemove", i), document.addEventListener("mouseup", u), document
      .onselectstart = () => !1)
  }

  function i(t) {
    const s = e[c.value].click;
    if (!s || !f.value) return;
    const h = c.value === "y" ? _.value : b.value,
      p = c.value === "y" ? W.value : T.value,
      z = (h.getBoundingClientRect()[e[c.value].offsetAttr] - t[e[c.value].clientAttr]) * -1,
      B = p[e[c.value].offsetSizeAttr] - s,
      E = (z - B) * 100 / h[e[c.value].offsetSizeAttr];
    f.value[e[c.value].scrollOffsetAttr] = E * f.value[e[c.value].scrollSizeAttr] / 100
  }

  function u(t) {
    t.preventDefault(), e[c.value].click = 0, document.removeEventListener("mousemove", i), document.removeEventListener("mouseup", u), document.onselectstart =
      null
  }

  function G(t, s) {
    if (!f.value) return;
    const h = Math.abs(t.target.getBoundingClientRect()[e[s].offsetAttr] - t[e[s].clientAttr]),
      p = s === "y" ? _.value : b.value,
      B = (s === "y" ? W.value : T.value)[e[s].offsetSizeAttr] / 2,
      E = (h - B) * 100 / p[e[s].offsetSizeAttr];
    f.value[e[s].scrollOffsetAttr] = E * f.value[e[s].scrollSizeAttr] / 100
  }
  return {
    dimensions: o,
    yScrollPosition: L,
    xScrollPosition: $,
    isXOverflowing: v,
    isYOverflowing: d,
    isFadeMaskTop: O,
    isFadeMaskBottom: C,
    onScroll: V,
    onThumbClick: F,
    onRailClick: G
  }
}
const oe = R({
    __name: "VScrollBox",
    props: {
      width: {},
      height: {},
      resizable: {
        type: Boolean,
        default: !1
      },
      skipOffset: {
        type: Boolean,
        default: !1
      },
      hasMargin: {
        type: Boolean,
        default: !1
      },
      fade: {
        type: Boolean,
        default: !1
      },
      theme: {
        default: "light"
      },
      color: {
        default: "primary"
      }
    },
    emits: ["on-scroll", "scroll-end"],
    setup(g, {
      emit: k
    }) {
      const n = g,
        f = k,
        r = J(),
        _ = a(null),
        T = a(null),
        W = a(null),
        b = a(null),
        A = a(null),
        d = a(null),
        S = a(null),
        x = a(null),
        {
          dimensions: v,
          yScrollPosition: y,
          xScrollPosition: c,
          isXOverflowing: e,
          isYOverflowing: o,
          isFadeMaskTop: L,
          isFadeMaskBottom: $,
          onScroll: O,
          onThumbClick: C,
          onRailClick: w
        } = le(f, Q(n, "resizable"), _, T, W, b, A, d, S, x),
        P = M(() => [{
          _top: L.value,
          _bottom: $.value,
          _show: n.fade && o.value
        }]),
        V = M(() => [{
          [r[`_${n.theme}`]]: n.theme,
          [r[`_${n.color}`]]: n.color,
          [r._margin]: n.hasMargin
        }]);
      return (F, i) => (U(), Y("div", {
        ref_key: "boxRef",
        ref: W,
        class: m(["c-scrollbox", l(r).VScrollBox, l(V)]),
        style: N({
          width: n.width ? n.width : void 0,
          height: n.height ? n.height : void 0
        })
      }, [H("div", {
        ref_key: "placeholderRef",
        ref: x,
        class: m(l(r).placeholder)
      }, null, 2), H("div", {
        class: m([l(r).fadeMask, l(P)])
      }, [H("div", {
        ref_key: "wrapperRef",
        ref: T,
        class: m(["scrollbox-wrapper", l(r).wrapper, {
          [l(r)._offset]: l(o) && !n.skipOffset
        }]),
        "data-scroll-lock-scrollable": "",
        onScroll: i[0] || (i[0] = (...u) => l(O) && l(O)(...u))
      }, [H("div", {
        ref_key: "contentRef",
        ref: _,
        class: m(l(r).content)
      }, [Z(F.$slots, "default")], 2)], 34)], 2), l(o) ? (U(), Y("div", {
        key: 0,
        ref_key: "yRailRef",
        ref: b,
        class: m([l(r).scrollbar, l(r)._vertical]),
        onMousedown: i[2] || (i[2] = u => l(w)(u, "y"))
      }, [H("div", {
        ref_key: "yThumbRef",
        ref: d,
        class: m(l(r).thumb),
        style: N({
          height: `${l(v).yThumbHeight}px`,
          transform: l(y)
        }),
        onMousedown: i[1] || (i[1] = u => l(C)(u, "y"))
      }, null, 38)], 34)) : j("", !0), l(e) ? (U(), Y("div", {
        key: 1,
        ref_key: "xRailRef",
        ref: S,
        class: m([l(r).scrollbar, l(r)._horizontal]),
        onMousedown: i[4] || (i[4] = u => l(w)(u, "x"))
      }, [H("div", {
        ref_key: "xThumbRef",
        ref: A,
        class: m(l(r).thumb),
        style: N({
          width: `${l(v).xThumbWidth}px`,
          transform: l(c)
        }),
        onMousedown: i[3] || (i[3] = u => l(C)(u, "x"))
      }, null, 38)], 34)) : j("", !0)], 6))
    }
  }),
  se = "_VScrollBox_hbl9y_15",
  ne = "__dark_hbl9y_21",
  re = "__primary_hbl9y_21",
  ae = "_scrollbar_hbl9y_21",
  ce = "_thumb_hbl9y_24",
  ie = "_fadeMask_hbl9y_27",
  ue = "__light_hbl9y_33",
  fe = "__margin_hbl9y_45",
  he = "_wrapper_hbl9y_45",
  de = "__offset_hbl9y_45",
  ve = "__horizontal_hbl9y_52",
  me = "__vertical_hbl9y_55",
  _e = "_placeholder_hbl9y_78",
  be = {
    VScrollBox: se,
    _dark: ne,
    _primary: re,
    scrollbar: ae,
    thumb: ce,
    fadeMask: ie,
    _light: ue,
    _margin: fe,
    wrapper: he,
    _offset: de,
    _horizontal: ve,
    _vertical: me,
    placeholder: _e
  },
  ye = {
    $style: be
  },
  ke = ee(oe, [
    ["__cssModules", ye]
  ]);
export {
  ke as
  default
};