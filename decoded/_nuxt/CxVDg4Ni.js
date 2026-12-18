import {
  B as T,
  D,
  aH as S,
  h as k,
  C as E,
  v as N,
  Z as O,
  d as P,
  E as V,
  b as B,
  n as l,
  g as o,
  e as R,
  l as g,
  w as M,
  t as L,
  f as H,
  y as v,
  q as F,
  o as z,
  W as I,
  u as j,
  i as U
} from "./DYg5hYBM.js";
import {
  t as Z
} from "./C2cQi9n_.js";
const q = 150,
  K = 20;

function W(a) {
  const {
    svgRef: c,
    borderRectRef: f,
    progress: s,
    throttleMs: e = q,
    fallbackRx: m = K
  } = a, u = N(0), h = N("");
  let d = null;
  const x = k(() => u.value ? u.value * O(s) : 0);

  function b(r, i, t) {
    t = Math.min(t, r / 2, i / 2);
    const n = r / 2;
    return [`M ${n} 0`, `H ${r-t}`, `A ${t} ${t} 0 0 1 ${r} ${t}`, `V ${i-t}`, `A ${t} ${t} 0 0 1 ${r-t} ${i}`, `H ${t}`, `A ${t} ${t} 0 0 1 0 ${i-t}`,
      `V ${t}`, `A ${t} ${t} 0 0 1 ${t} 0`, `H ${n}`
    ].join(" ")
  }

  function w() {
    return f.value && parseFloat(getComputedStyle(f.value).rx) || m
  }

  function _() {
    if (!c.value) return;
    const {
      width: r,
      height: i
    } = c.value.getBoundingClientRect();
    if (!r || !i) return;
    const t = w();
    h.value = b(r, i, t), E(() => {
      const n = c.value?.querySelector("[data-progress-path]");
      n && (u.value = n.getTotalLength())
    })
  }

  function y() {
    if (!c.value) return;
    const r = Z(_, e);
    d = new ResizeObserver(r), d.observe(c.value)
  }

  function p() {
    d && (d.disconnect(), d = null)
  }
  return T(() => {
    _(), y()
  }), D(() => {
    p()
  }), {
    pathD: S(h),
    perimeter: S(u),
    dashOffset: x
  }
}
const X = ["d", "stroke-dashoffset", "stroke-dasharray"],
  G = P({
    __name: "Navigation",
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
        type: Boolean,
        default: !0
      },
      size: {
        default: V.Medium
      },
      isAdaptiveSmall: {
        type: Boolean
      },
      color: {
        default: "primary"
      },
      isAddLeadingZero: {
        type: Boolean,
        default: !1
      },
      sizeIcon: {
        default: V.Medium
      },
      isCountBackground: {
        type: Boolean,
        default: !1
      },
      progress: {
        default: 0
      },
      border: {
        type: Boolean
      },
      shadow: {
        type: Boolean
      },
      hitArea: {
        type: Boolean,
        default: !1
      }
    },
    emits: ["prev", "next"],
    setup(a, {
      expose: c,
      emit: f
    }) {
      const s = j(),
        e = a,
        m = v("next"),
        u = v("prev"),
        h = v("svg"),
        d = v("borderRect"),
        {
          pathD: x,
          perimeter: b,
          dashOffset: w
        } = W({
          svgRef: h,
          borderRectRef: d,
          progress: () => e.progress
        });
      c({
        nextRef: m,
        prevRef: u
      });
      const _ = f,
        y = k(() => [{
          [s[`_${e.size}`]]: e.size,
          [s._adaptiveSmall]: e.isAdaptiveSmall,
          [s[`_${e.color}`]]: e.color,
          [s._count]: e.showCount,
          [s._border]: e.border,
          [s._shadow]: e.shadow,
          [s._hasProgress]: typeof e.progress == "number" && e.progress > 0
        }]),
        p = k(() => {
          const n = e.index + 1,
            $ = e.max + 1;
          return e.isAddLeadingZero ? {
            index: r(n),
            max: r($)
          } : {
            index: n,
            max: $
          }
        });

      function r(n) {
        return n >= 1 && n <= 9 ? `0${n}` : n.toString()
      }

      function i() {
        e.index >= e.max || _("next")
      }

      function t() {
        e.index <= e.min || _("prev")
      }
      return (n, $) => {
        const A = I,
          C = F;
        return z(), B("div", {
          class: l([o(s).Navigation, o(y)])
        }, [(z(), B("svg", {
          ref: "svg",
          class: l(o(s).progressBorder),
          xmlns: "http://www.w3.org/2000/svg"
        }, [R("rect", {
          ref: "borderRect",
          class: l([o(s).progress, o(s)._border]),
          x: "0",
          y: "0",
          "vector-effect": "non-scaling-stroke",
          "stroke-linejoin": "round"
        }, null, 2), R("path", {
          "data-progress-path": "",
          class: l(o(s).progress),
          d: o(x),
          "vector-effect": "non-scaling-stroke",
          "stroke-linejoin": "round",
          "stroke-dashoffset": o(w),
          "stroke-dasharray": o(b)
        }, null, 10, X)], 2)), g(C, {
          ref: "prev",
          class: l(["nav-prev", o(s).btn]),
          color: "custom",
          size: "custom",
          disabled: a.disabled || !a.loop && a.index === a.min,
          "aria-label": "Предыдущий слайд",
          "hit-area": e.hitArea,
          onClick: t
        }, {
          default: M(() => [g(A, {
            name: "arrow-left-fill",
            size: a.sizeIcon
          }, null, 8, ["size"])]),
          _: 1
        }, 8, ["class", "disabled", "hit-area"]), a.showCount ? (z(), B("div", {
          key: 0,
          class: l(["navigation-count", o(s).count])
        }, [R("span", {
          class: l(o(s).val)
        }, L(o(p).index) + " из " + L(o(p).max), 3)], 2)) : H("", !0), g(C, {
          ref: "next",
          class: l(["nav-next", o(s).btn]),
          color: "custom",
          size: "custom",
          disabled: a.disabled || !a.loop && a.index === a.max,
          "aria-label": "Следующий слайд",
          "hit-area": e.hitArea,
          onClick: i
        }, {
          default: M(() => [g(A, {
            name: "arrow-right-fill",
            size: a.sizeIcon
          }, null, 8, ["size"])]),
          _: 1
        }, 8, ["class", "disabled", "hit-area"])], 2)
      }
    }
  }),
  J = "_Navigation_13whi_15",
  Q = "__count_13whi_22",
  Y = "_btn_13whi_22",
  ee = "__medium_13whi_25",
  te = "_count_13whi_31",
  se = "_val_13whi_37",
  oe = "_progress_13whi_40",
  ae = "__small_13whi_44",
  ne = "__adaptiveSmall_13whi_61",
  re = "__primary_13whi_81",
  ie = "__hasProgress_13whi_87",
  le = "__border_13whi_90",
  ce = "__secondary_13whi_93",
  de = "__shadow_13whi_105",
  ue = "_progressBorder_13whi_121",
  _e = {
    Navigation: J,
    _count: Q,
    btn: Y,
    _medium: ee,
    count: te,
    val: se,
    progress: oe,
    _small: ae,
    _adaptiveSmall: ne,
    _primary: re,
    _hasProgress: ie,
    _border: le,
    _secondary: ce,
    _shadow: de,
    progressBorder: ue
  },
  fe = {
    $style: _e
  },
  pe = U(G, [
    ["__cssModules", fe]
  ]);
export {
  pe as N
};