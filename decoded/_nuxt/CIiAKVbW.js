import {
  O as F,
  Z as e,
  v as m,
  h as D,
  C as ne,
  B as oe,
  D as re,
  d as ue,
  ae as ie,
  A as g,
  k as de,
  b as B,
  n as S,
  g as a,
  e as I,
  t as te,
  f as W,
  M as j,
  l as ce,
  T as le,
  c as ve,
  F as J,
  G as ae,
  o as V,
  u as fe,
  i as pe
} from "./DYg5hYBM.js";
import {
  u as ge
} from "./C3zEoqvr.js";
import se from "./BtHtuiNn.js";
import "./05mxoqqU.js";
import "./Sa9WaGrU.js";

function he(i, l, t, y, r, b, p, $, M, h, u, A, x, T, H, Q, G) {
  const z = m(!1),
    _ = m(null),
    d = m(0),
    v = m(0),
    E = m(null),
    P = m(null),
    w = D(() => Math.min(d.value, v.value)),
    C = D(() => Math.max(d.value, v.value)),
    X = D(() => {
      const c = [e(l), e(t), e(y)].map(s => {
        const f = String(s).split(".")[1];
        return f ? f.length : 0
      });
      return Math.max.apply(null, c)
    }),
    Y = D(() => {
      if (!e(r) || e(l) > e(t) || e(y) === 0) return [];
      const c = (e(t) - e(l)) / e(y),
        s = Number(100 * e(y) / (e(t) - e(l))),
        f = [];
      for (let R = 1; R < c; R++) f.push(R * s);
      return e(p) ? f.filter(R => R < 100 * (w.value - e(l)) / (e(t) - e(l)) || R > 100 * (C.value - e(l)) / (e(t) - e(l))) : f.filter(R => R > 100 * ((d
        .value || 0) - e(l)) / (e(t) - e(l)))
    }),
    ee = D(() => Object.keys(e($)).map(parseFloat).sort((s, f) => s - f).filter(s => s <= e(t) && s >= e(l)).map(s => ({
      point: s,
      position: (s - e(l)) * 100 / (e(t) - e(l)),
      mark: e($)?.[s]
    }))),
    Z = D(() => e(b) ? {
      height: e(M)
    } : {}),
    q = D(() => e(p) ? h ? [h(e(u)[0]), h(e(u)[1])] : e(u) : h ? h(e(u)) : e(u));
  F(() => e(u), (c, s) => {
    z.value || Array.isArray(c) && Array.isArray(s) && c.every((f, R) => f === s[R]) || K()
  }), F(() => e(l), () => {
    K()
  }), F(() => e(t), () => {
    K()
  }), F(d, () => {
    e(p) && e(G) && z.value && E.value === 0 && d.value > v.value && (d.value = v.value), e(p) ? i("update:modelValue", [w.value, C.value]) : i(
      "update:modelValue", d.value)
  }), F(v, () => {
    e(p) && e(G) && z.value && E.value === 1 && v.value < d.value && (v.value = d.value), e(p) && i("update:modelValue", [w.value, C.value])
  });
  const N = e(u);
  if (e(p)) {
    if (Array.isArray(N)) {
      const [c, s] = N;
      d.value = Math.max(e(l), c), v.value = Math.min(e(t), s)
    } else d.value = e(l), v.value = e(t);
    _.value = [d.value, v.value]
  } else typeof e(u) != "number" || isNaN(e(u)) ? d.value = e(l) : d.value = Math.min(e(t), Math.max(e(l), N)), _.value = d.value;

  function K() {
    if (e(l) > e(t)) {
      console.error("[Slider Error] min should not be greater than max.");
      return
    }
    const c = e(u);
    if (e(p) && Array.isArray(c)) {
      const [s, f] = c;
      f < e(l) ? i("update:modelValue", [e(l), e(l)]) : s > e(t) ? i("update:modelValue", [e(t), e(t)]) : s < e(l) ? i("update:modelValue", [l, f]) : f > e(t) ?
        i("update:modelValue", [s, e(t)]) : (d.value = s, v.value = f, k() && (_.value = e(u)?.slice()))
    } else !e(p) && typeof e(u) == "number" && !isNaN(e(u)) && (e(u) < e(l) ? i("update:modelValue", e(l)) : e(u) > e(t) ? i("update:modelValue", e(t)) : (d
      .value = e(u), k() && (_.value = e(u))))
  }

  function k() {
    return e(p) ? _.value ? ![w.value, C.value].every((c, s) => c === _.value[s]) : !1 : e(u) !== _.value
  }

  function n(c) {
    let s = "dot1";
    if (e(p)) {
      const f = e(l) + c * (e(t) - e(l)) / 100;
      Math.abs(w.value - f) < Math.abs(C.value - f) ? s = d.value < v.value ? "dot1" : "dot2" : s = d.value > v.value ? "dot1" : "dot2"
    }
    P.value = s === "dot1" ? 0 : 1, (s === "dot1" ? x.value : T.value)?.setPosition(c)
  }

  function o(c) {
    if (!(e(Q) || z.value)) {
      if (e(b)) {
        const s = H.value.getBoundingClientRect().bottom;
        n((s - c.clientY) / A.value * 100)
      } else {
        const s = H.value.getBoundingClientRect().left;
        n((c.clientX - s) / A.value * 100)
      }
      U()
    }
  }

  function L(c) {
    z.value = !0, E.value = c, P.value = c, i("dragstart")
  }

  function O() {
    z.value = !1, E.value = null, i("dragend")
  }
  async function U() {
    await ne(), i("change", e(p) ? [w.value, C.value] : d.value)
  }
  return {
    firstValue: d,
    secondValue: v,
    minValue: w,
    maxValue: C,
    precision: X,
    stops: Y,
    markList: ee,
    railStyle: Z,
    formattedValue: q,
    dragging: z,
    focusDotIndex: E,
    lastActiveDotIndex: P,
    onDragStart: L,
    onDragEnd: O,
    onRailClick: o,
    emitChange: U
  }
}

function ye(i, l, t, y, r, b, p, $, M) {
  const h = D(() => e(b) ? `${100*(e(y)-e(t))/(e(l)-e(i))}%` : `${100*((e(r)||0)-e(i))/(e(l)-e(i))}%`),
    u = D(() => e(b) ? `${100*(e(t)-e(i))/(e(l)-e(i))}%` : "0%"),
    A = D(() => e(p) ? {
      height: h.value,
      bottom: u.value,
      transition: e($) || e(M) ? "bottom 0s ease, height 0s ease" : "bottom .5s ease, height  .5s ease"
    } : {
      width: h.value,
      left: u.value,
      transition: e($) || e(M) ? "left 0s ease, width 0s ease" : "left .5s ease, width  .5s ease"
    });
  return {
    progressSize: h,
    progressStart: u,
    progressStyle: A
  }
}

function _e(i, l) {
  const t = m(1),
    y = m(null);
  oe(() => {
    r(), y.value = new ResizeObserver(() => r()), y.value.observe(i?.value)
  }), re(() => {
    y.value?.disconnect()
  });

  function r() {
    i?.value && (t.value = i.value[`client${l?"Height":"Width"}`])
  }
  return {
    sliderSize: t
  }
}
const ke = ue({
    __name: "VRangeSlider",
    props: {
      min: {
        default: 0
      },
      max: {
        default: 100
      },
      step: {
        default: 1
      },
      modelValue: {
        default: 0
      },
      range: {
        type: Boolean,
        default: !1
      },
      vertical: {
        type: Boolean,
        default: !1
      },
      height: {
        default: ""
      },
      disabled: {
        type: Boolean,
        default: !1
      },
      showStops: {
        type: Boolean,
        default: !1
      },
      showValue: {
        type: Boolean,
        default: !1
      },
      valueFormat: {
        type: Function,
        default: ie
      },
      marks: {
        default: () => ({})
      },
      noTransition: {
        type: Boolean,
        default: !1
      },
      error: {
        type: Boolean,
        default: !1
      },
      theme: {
        default: "light"
      },
      color: {
        default: "primary"
      },
      lockCross: {
        type: Boolean,
        default: !1
      }
    },
    emits: ["dragstart", "dragend", "update:modelValue", "change"],
    setup(i, {
      emit: l
    }) {
      const t = i,
        y = l,
        r = fe(),
        b = m(null),
        p = m(null),
        $ = m(null),
        M = m(null);
      let h = !1;
      const {
        spawnAt: u
      } = ge(), {
        sliderSize: A
      } = _e(b, t.vertical), {
        firstValue: x,
        secondValue: T,
        minValue: H,
        maxValue: Q,
        precision: G,
        stops: z,
        markList: _,
        railStyle: d,
        formattedValue: v,
        dragging: E,
        focusDotIndex: P,
        onDragStart: w,
        onDragEnd: C,
        onRailClick: X,
        emitChange: Y
      } = he(y, g(() => t.min), g(() => t.max), g(() => t.step), g(() => t.showStops), g(() => t.vertical), g(() => t.range), g(() => t.marks), g(() => t
        .height), t.valueFormat, g(() => t.modelValue), A, p, $, b, g(() => t.disabled), g(() => t.lockCross)), {
        progressStyle: ee
      } = ye(g(() => t.min), g(() => t.max), H, Q, x, g(() => t.range), g(() => t.vertical), E, g(() => t.noTransition));

      function Z(k) {
        if (!b.value) return null;
        const n = t.max - t.min;
        if (n <= 0) return null;
        const o = Number(k === 0 ? x.value : T.value),
          L = Math.min(Math.max((o - t.min) / n, 0), 1),
          O = b.value.getBoundingClientRect();
        return {
          x: O.left + L * O.width,
          y: O.top + O.height / 2
        }
      }

      function q(k) {
        if (!h) return;
        M.value = k;
        const n = Z(k);
        n && u(n.x, n.y, 24)
      }

      function N() {
        M.value = null
      }
      const K = D(() => [{
        [r[`_${t.theme}`]]: t.theme,
        [r[`_${t.color}`]]: t.color,
        [r._disabled]: t.disabled,
        [r._error]: t.error,
        [r._vertical]: t.vertical,
        [r._single]: !t.range
      }]);
      return de(k => {
        h = !!k
      }, "isDesktop"), F(() => [x.value, T.value], ([k, n], [o, L]) => {
        if (M.value === null || !h || !(M.value === 0 ? k !== o : n !== L)) return;
        const U = Z(M.value);
        U && u(U.x, U.y, 21)
      }), oe(() => {
        window.addEventListener("mouseup", N), window.addEventListener("touchend", N)
      }), re(() => {
        window.removeEventListener("mouseup", N), window.removeEventListener("touchend", N)
      }), (k, n) => (V(), B("div", {
        class: S([a(r).VRangeSlider, a(K)])
      }, [t.showValue ? (V(), B("div", {
        key: 0,
        class: S(a(r).values)
      }, [I("div", {
        class: S([a(r).val, a(r).subtitle])
      }, te(t.range ? a(v)[0] : a(v)), 3), t.range ? (V(), B("div", {
        key: 0,
        class: S([a(r).val, a(r).subtitle])
      }, te(a(v)[1]), 3)) : W("", !0)], 2)) : W("", !0), I("div", {
        ref_key: "railRef",
        ref: b,
        class: S(a(r).rail),
        style: j(a(d)),
        onClick: n[6] || (n[6] = (...o) => a(X) && a(X)(...o))
      }, [I("div", {
        class: S(a(r).track)
      }, [I("div", {
        class: S(a(r).progress),
        style: j(a(ee))
      }, null, 6), ce(se, {
        ref_key: "dot1Ref",
        ref: p,
        modelValue: a(x),
        "onUpdate:modelValue": n[0] || (n[0] = o => le(x) ? x.value = o : null),
        vertical: t.vertical,
        dragging: a(E) || t.noTransition,
        focus: a(P) === 0,
        "slider-size": a(A),
        precision: a(G),
        min: t.min,
        max: t.max,
        step: t.step,
        disabled: t.disabled,
        error: t.error,
        "aria-label": t.range ? "Минимальное значение" : "Значение",
        onDragstart: n[1] || (n[1] = o => a(w)(0)),
        onDragend: a(C),
        onEmitChange: a(Y),
        onManualDragStart: n[2] || (n[2] = o => q(0))
      }, null, 8, ["modelValue", "vertical", "dragging", "focus", "slider-size", "precision", "min", "max", "step", "disabled", "error",
        "aria-label", "onDragend", "onEmitChange"
      ]), t.range ? (V(), ve(se, {
        key: 0,
        ref_key: "dot2Ref",
        ref: $,
        modelValue: a(T),
        "onUpdate:modelValue": n[3] || (n[3] = o => le(T) ? T.value = o : null),
        vertical: t.vertical,
        dragging: a(E) || t.noTransition,
        focus: a(P) === 1,
        "slider-size": a(A),
        precision: a(G),
        min: t.min,
        max: t.max,
        step: t.step,
        disabled: t.disabled,
        error: t.error,
        "aria-label": "Максимальное значение",
        onDragstart: n[4] || (n[4] = o => a(w)(1)),
        onDragend: a(C),
        onEmitChange: a(Y),
        onManualDragStart: n[5] || (n[5] = o => q(1))
      }, null, 8, ["modelValue", "vertical", "dragging", "focus", "slider-size", "precision", "min", "max", "step", "disabled", "error",
        "onDragend", "onEmitChange"
      ])) : W("", !0), t.showStops && !a(_).length ? (V(!0), B(J, {
        key: 1
      }, ae(a(z), (o, L) => (V(), B("div", {
        key: L,
        class: S(a(r).stop),
        style: j([t.vertical ? {
          bottom: o + "%"
        } : {
          left: o + "%"
        }])
      }, null, 6))), 128)) : W("", !0), a(_).length ? (V(), B(J, {
        key: 2
      }, [I("div", null, [(V(!0), B(J, null, ae(a(_), o => (V(), B("div", {
        key: o.point,
        class: S(a(r).stop),
        style: j([t.vertical ? {
          bottom: o.position + "%"
        } : {
          left: o.position + "%"
        }])
      }, null, 6))), 128))]), I("div", {
        class: S(a(r).marks)
      }, [(V(!0), B(J, null, ae(a(_), o => (V(), B("div", {
        key: o.point,
        class: S(a(r).marksText),
        style: j([t.vertical ? {
          bottom: o.position + "%"
        } : {
          left: o.position + "%"
        }, o.mark?.style ? o.mark.style : ""])
      }, te(o.mark?.label ? o.mark.label : o.mark), 7))), 128))], 2)], 64)) : W("", !0)], 2)], 6)], 2))
    }
  }),
  me = "_VRangeSlider_1ench_15",
  be = "__light_1ench_19",
  Se = "__primary_1ench_19",
  Ve = "_rail_1ench_19",
  De = "_track_1ench_22",
  Me = "__disabled_1ench_28",
  we = "_progress_1ench_29",
  Ce = "_stop_1ench_64",
  Re = "_marks_1ench_72",
  Be = "_marksText_1ench_78",
  ze = "_values_1ench_85",
  Ee = "_val_1ench_85",
  $e = {
    VRangeSlider: me,
    _light: be,
    _primary: Se,
    rail: Ve,
    track: De,
    _disabled: Me,
    progress: we,
    stop: Ce,
    marks: Re,
    marksText: Be,
    values: ze,
    val: Ee
  },
  Ae = {
    $style: $e
  },
  Pe = pe(ke, [
    ["__cssModules", Ae]
  ]);
export {
  Pe as
  default
};