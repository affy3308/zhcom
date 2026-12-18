import le from "./C0yMeL26.js";
import ae from "./CIiAKVbW.js";
import {
  v as S,
  Z as n,
  O as U,
  h,
  C as j,
  ae as E,
  aj as te,
  B as se,
  D as ie,
  d as oe,
  A as H,
  b as g,
  n as v,
  g as a,
  f as _,
  e as A,
  M as Q,
  t as B,
  c as X,
  F as Y,
  s as ee,
  l as ue,
  o as b,
  u as re,
  x as ce,
  i as de
} from "./DYg5hYBM.js";
import "./B499eCia.js";
import "./C3zEoqvr.js";
import "./Sa9WaGrU.js";
import "./BtHtuiNn.js";
import "./05mxoqqU.js";

function me(l, V, e, d, t, i, p, $, M, m, L) {
  const o = S(n(e) || n(t)?.min || n(i)?.min),
    r = S(n(d) || n(t)?.max || n(i)?.max),
    k = S(o.value),
    T = S(r.value),
    z = h(() => m ? m(o?.value?.toString() || "") : o?.value?.toString() || ""),
    W = h(() => m ? m(r?.value?.toString() || "") : r?.value?.toString() || ""),
    Z = h(() => ({
      maxlength: E(n(i)?.max).length + (n(p) ? n(p) + 1 : 0),
      minlength: E(n(i)?.min).length + n(p ? n(p) + 1 : 0)
    })),
    O = h(() => `${n(e)}|${n(d)}`),
    R = h(() => $ ? o.value : [o.value, r.value]),
    q = h(() => `${o.value}|${r.value}`),
    P = h(() => Math.round(o.value / n(i)?.max * 100));
  U(() => n(t), () => {
    const s = n(t),
      u = n(e),
      y = n(d);
    if (!$ && !u && !y) {
      w();
      return
    }
    s && (u && u < s.min || y && y > s.max) ? w() : s && (u || y) && D()
  }), U(() => n(i), () => {
    !n(e) && !n(d) && G()
  }), U(O, () => {
    D()
  });

  function D() {
    const s = n(e) || n(t)?.min,
      u = n(d) || n(t)?.max;
    o.value = s, r.value = u, k.value = s, T.value = u
  }

  function w() {
    const s = n(t);
    if (!s) return;
    const u = n(e),
      y = n(d);
    if (!$ && !u && !y) {
      o.value = s.min, r.value = s.max, k.value = s.min, T.value = s.max;
      return
    }
    const x = Math.max(u ?? s.min, s.min),
      N = Math.min(y ?? s.max, s.max);
    (x !== o.value || N !== r.value) && (o.value = x, r.value = N, k.value = x, T.value = N)
  }

  function G() {
    o.value = n(i)?.min, r.value = n(i)?.max, k.value = n(i)?.min, T.value = n(i)?.max
  }

  function J(s, u) {
    const y = {
        first: z.value,
        second: W.value
      },
      x = Number(M ? M(s) : s);
    y[u] === s || isNaN(x) || (u === "first" && x !== o.value && (o.value = x > r.value ? r.value : x, r.value = x > r.value ? x : r.value, j(() => {
      I()
    })), u === "second" && x !== r.value && (o.value = x < o.value ? x : o.value, r.value = x < o.value ? o.value : x, j(() => {
      I()
    })))
  }

  function I() {
    let s = isNaN(o.value) ? n(t)?.min : o.value,
      u = isNaN(r.value) ? n(t)?.max : r.value;
    if (s <= n(t)?.min && (s = n(t)?.min), s >= n(t)?.max && (s = n(t)?.max), !$ && u >= n(t)?.max && (u = n(t)?.max), (o.value !== s || r.value !== u) && (o
        .value = s, r.value = u), o.value !== k.value || r.value !== T.value) {
      k.value = s, T.value = u;
      let y;
      $ ? y = s : (L && (u === n(t)?.max && (u = null), s === n(t)?.min && (s = null)), y = {
        min: s,
        max: u
      }), l("change", V ? {
        [V]: y
      } : y)
    }
  }

  function K(s) {
    if ($) o.value = s;
    else {
      const [u, y] = s;
      o.value = u, r.value = y
    }
  }
  return {
    percent: P,
    firstInputValue: z,
    secondInputValue: W,
    inputsLength: Z,
    sliderModel: R,
    isLazyChange: q,
    onInputChange: J,
    emitChange: I,
    onSliderUpdate: K
  }
}

function fe(l, V, e, d, t) {
  const i = te({
      first: "",
      second: ""
    }),
    p = h(() => {
      const m = i.first.split(n(d));
      return `${E(m[0]??"")}${i.first.includes(n(d))?n(d):""}${m[1]?`${m[1]}`:""}`
    }),
    $ = h(() => {
      const m = i.second.split(n(d));
      return `${E(m[0]??"")}${i.second.includes(n(d))?n(d):""}${m[1]?`${m[1]}`:""}`
    });
  U(l, () => {
    i.first !== V.value && (i.first = V.value), !t && i.second !== e.value && (i.second = e.value)
  }, {
    immediate: !0
  });

  function M(m, L) {
    i[L] !== m && (i[L] = m)
  }
  return {
    placeholderFirstValue: p,
    placeholderSecondValue: $,
    onInput: M
  }
}

function ve(l, V, e, d, t) {
  const i = te({
      first: 0,
      second: 0
    }),
    p = S(null),
    $ = h(() => !l || l && i.first ? {
      visibility: "visible",
      opacity: 1
    } : {
      visibility: "hidden"
    }),
    M = h(() => {
      if (!(!l || !i.first)) return {
        width: `${i.first}px`
      }
    }),
    m = h(() => {
      if (!(t || !l || !i.second)) return {
        width: `${i.second}px`
      }
    });
  se(async () => {
    await j(), l && d.value && (p.value = new ResizeObserver(L), p.value.observe(d.value), await j(), L())
  }), ie(() => {
    l && p.value && d.value && (p.value.disconnect(), p.value.unobserve(d.value), p.value = null)
  });

  function L() {
    i.first = V.value.offsetWidth + 1, t || (i.second = e.value.offsetWidth + 1)
  }
  return {
    inputsStyle: $,
    getStylesMin: M,
    getStylesMax: m
  }
}
const ye = ["innerHTML"],
  pe = ["innerHTML"],
  xe = ["innerHTML"],
  be = ["innerHTML"],
  ge = ["innerHTML"],
  he = oe({
    __name: "VRange",
    props: {
      name: {
        default: ""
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
      label: {
        default: ""
      },
      postfix: {
        default: ""
      },
      prefixes: {
        default: () => []
      },
      bottomLabels: {
        default: () => []
      },
      specs: {
        default: () => ({})
      },
      facets: {
        default: () => ({})
      },
      step: {
        default: 1
      },
      valueMin: {
        default: 0
      },
      valueMax: {
        default: 1 / 0
      },
      single: {
        type: Boolean
      },
      disabled: {
        type: Boolean
      },
      positiveOnly: {
        type: Boolean,
        default: !0
      },
      showPercent: {
        type: Boolean
      },
      valueFilter: {},
      valueParser: {},
      dynamicInputWidth: {
        type: Boolean
      },
      decimalCount: {
        default: 0
      },
      decimalMark: {
        default: "."
      },
      error: {
        type: Boolean,
        default: !1
      },
      excludeFacetBounds: {
        type: Boolean,
        default: !0
      },
      rightText: {}
    },
    emits: ["change", "lazy-change"],
    setup(l, {
      emit: V
    }) {
      const e = l,
        d = V,
        t = re(),
        i = S(!1),
        p = S(!1),
        $ = S(null),
        M = S(null),
        m = S(null),
        L = S(0),
        {
          percent: o,
          firstInputValue: r,
          secondInputValue: k,
          inputsLength: T,
          sliderModel: z,
          isLazyChange: W,
          onInputChange: Z,
          emitChange: O,
          onSliderUpdate: R
        } = me(d, e.name, H(() => e.valueMin), H(() => e.valueMax), H(() => e.facets), H(() => e.specs), H(() => e.decimalCount), e.single, e.valueParser, e
          .valueFilter, e.excludeFacetBounds);
      U(z, f => {
        d("lazy-change", f)
      });

      function q(f) {
        const c = e.valueParser ? e.valueParser(f) : Number(f);
        return f === "" || isNaN(Number(c))
      }

      function P(f) {
        return e.facets?.[f] ?? e.specs?.[f] ?? 0
      }

      function D(f) {
        if (e.single) R(P("min"));
        else {
          const c = z.value,
            C = f === "first" ? [P("min"), c[1]] : [c[0], P("max")];
          R(C)
        }
        O(), L.value++
      }

      function w(f, c) {
        if (q(f)) {
          D(c);
          return
        }
        Z(f, c)
      }
      const {
        placeholderFirstValue: G,
        placeholderSecondValue: J,
        onInput: I
      } = fe(W, r, k, e.decimalMark, e.single), {
        inputsStyle: K,
        getStylesMin: s,
        getStylesMax: u
      } = ve(e.dynamicInputWidth, M, m, $, e.single), y = h(() => [{
        [t[`_${e.theme}`]]: e.theme,
        [t[`_${e.color}`]]: e.color,
        [t[`_${e.size}`]]: e.size,
        [t._disabled]: e.disabled,
        [t._hasLabel]: e.label,
        [t._error]: e.error,
        [t._isFirstInputFocused]: i.value,
        [t._isSecondInputFocused]: p.value
      }]), x = h(() => e.name ? e.single ? e.name : e.name + "Min" : ""), N = h(() => {
        const f = typeof e.label == "string" ? ce(e.label) : "";
        if (e.single) return [f || "Значение", ""];
        const c = e.prefixes[0] || "от",
          C = e.prefixes[1] || "до";
        return f ? [`${f}, ${c}`, `${f}, ${C}`] : ["Минимальное значение", "Максимальное значение"]
      });
      return (f, c) => {
        const C = le,
          ne = ae;
        return b(), g("div", {
          class: v([a(t).VRange, a(y)])
        }, [l.label ? (b(), g("div", {
          key: 0,
          class: v(a(t).label),
          innerHTML: l.label
        }, null, 10, ye)) : _("", !0), A("div", {
          style: Q(a(K)),
          class: v(a(t).inputs)
        }, [A("div", {
          class: v(a(t).inputWrapper)
        }, [A("div", {
          class: v([a(t).inputArea, a(t)._first])
        }, [l.prefixes[0] ? (b(), g("div", {
          key: 0,
          class: v(a(t).prefix)
        }, B(l.prefixes[0]), 3)) : _("", !0), (b(), X(C, {
          key: `min-${a(L)}`,
          color: l.color,
          size: l.size,
          "model-value": a(r),
          style: Q(a(s)),
          class: v(a(t).input),
          "positive-only": l.positiveOnly,
          length: a(T),
          "decimal-count": l.decimalCount,
          disabled: l.disabled,
          name: a(x),
          "aria-label": a(N)[0],
          "onUpdate:modelValue": c[0] || (c[0] = F => a(I)(F, "first")),
          onChange: c[1] || (c[1] = F => w(F, "first")),
          onFocus: c[2] || (c[2] = F => i.value = !0),
          onBlur: c[3] || (c[3] = F => i.value = !1)
        }, null, 8, ["color", "size", "model-value", "style", "class", "positive-only", "length", "decimal-count", "disabled", "name",
          "aria-label"
        ])), l.postfix ? (b(), g("div", {
          key: 1,
          class: v(a(t).postfix),
          innerHTML: l.postfix
        }, null, 10, pe)) : _("", !0)], 2)], 2), l.showPercent || l.rightText ? (b(), g("div", {
          key: 0,
          class: v(a(t).percent)
        }, [l.showPercent ? (b(), g(Y, {
          key: 0
        }, [ee(B(a(o)) + "%", 1)], 64)) : _("", !0), l.rightText ? (b(), g(Y, {
          key: 1
        }, [ee(B(l.rightText), 1)], 64)) : _("", !0)], 2)) : _("", !0), l.single ? _("", !0) : (b(), g("div", {
          key: 1,
          class: v([a(t).inputWrapper, a(t)._second])
        }, [A("div", {
          class: v([a(t).inputArea, a(t)._second])
        }, [l.prefixes[1] ? (b(), g("div", {
            key: 0,
            class: v(a(t).prefix)
          }, B(l.prefixes[1]), 3)) : _("", !0), (b(), X(C, {
            key: `max-${a(L)}`,
            "model-value": a(k),
            color: l.color,
            size: l.size,
            style: Q(a(u)),
            class: v(a(t).input),
            "positive-only": l.positiveOnly,
            length: a(T),
            disabled: l.disabled,
            name: l.name ? l.name + "Max" : "",
            "aria-label": a(N)[1],
            "onUpdate:modelValue": c[4] || (c[4] = F => a(I)(F, "second")),
            onChange: c[5] || (c[5] = F => w(F, "second")),
            onFocus: c[6] || (c[6] = F => p.value = !0),
            onBlur: c[7] || (c[7] = F => p.value = !1)
          }, null, 8, ["model-value", "color", "size", "style", "class", "positive-only", "length", "disabled", "name", "aria-label"])), l
          .postfix ? (b(), g("div", {
            key: 1,
            class: v(a(t).postfix),
            innerHTML: l.postfix
          }, null, 10, xe)) : _("", !0)
        ], 2)], 2))], 6), ue(ne, {
          "model-value": a(z),
          theme: e.theme,
          color: e.color,
          min: Number(e.specs?.min) ?? 0,
          max: Number(e.specs?.max) ?? 100,
          step: e.step,
          range: !e.single,
          class: v(a(t).slider),
          disabled: l.disabled,
          error: l.error,
          onChange: a(O),
          "onUpdate:modelValue": a(R)
        }, null, 8, ["model-value", "theme", "color", "min", "max", "step", "range", "class", "disabled", "error", "onChange",
          "onUpdate:modelValue"]), l.bottomLabels.length ? (b(), g("div", {
          key: 1,
          class: v(a(t).bottomLabels)
        }, [l.bottomLabels[0] ? (b(), g("div", {
          key: 0,
          class: v(a(t).bottomLabel)
        }, B(l.bottomLabels[0]), 3)) : _("", !0), l.bottomLabels[1] ? (b(), g("div", {
          key: 1,
          class: v(a(t).bottomLabel)
        }, B(l.bottomLabels[1]), 3)) : _("", !0)], 2)) : _("", !0), l.dynamicInputWidth ? (b(), g("div", {
          key: 2,
          ref_key: "placeholderRef",
          ref: $,
          class: v(a(t).placeholder)
        }, [A("span", {
          ref_key: "minPlaceholderRef",
          ref: M,
          innerHTML: a(G)
        }, null, 8, be), l.single ? _("", !0) : (b(), g("span", {
          key: 0,
          ref_key: "maxPlaceholderRef",
          ref: m,
          innerHTML: a(J)
        }, null, 8, ge))], 2)) : _("", !0)], 2)
      }
    }
  }),
  _e = "_VRange_y76cy_15",
  $e = "__medium_y76cy_28",
  Le = "_label_y76cy_31",
  Fe = "_prefix_y76cy_32",
  Se = "_postfix_y76cy_33",
  Ve = "_inputArea_y76cy_50",
  Me = "__second_y76cy_53",
  ke = "_native_y76cy_66",
  Te = "__light_y76cy_72",
  ze = "__primary_y76cy_72",
  Ie = "_inputs_y76cy_75",
  Ne = "__disabled_y76cy_82",
  Ce = "_percent_y76cy_85",
  Be = "_input_y76cy_50",
  Re = "__error_y76cy_93",
  Pe = "__isFirstInputFocused_y76cy_101",
  we = "__isSecondInputFocused_y76cy_101",
  He = "_nativeSelect_y76cy_111",
  Ae = "_inputWrapper_y76cy_140",
  Ue = "_slider_y76cy_173",
  We = "_bottomLabels_y76cy_181",
  Oe = "_placeholder_y76cy_189",
  De = {
    VRange: _e,
    _medium: $e,
    label: Le,
    prefix: Fe,
    postfix: Se,
    inputArea: Ve,
    _second: Me,
    native: ke,
    _light: Te,
    _primary: ze,
    inputs: Ie,
    _disabled: Ne,
    percent: Ce,
    input: Be,
    _error: Re,
    _isFirstInputFocused: Pe,
    _isSecondInputFocused: we,
    nativeSelect: He,
    inputWrapper: Ae,
    slider: Ue,
    bottomLabels: We,
    placeholder: Oe
  },
  je = {
    $style: De
  },
  Ye = de(he, [
    ["__cssModules", je]
  ]);
export {
  Ye as
  default
};