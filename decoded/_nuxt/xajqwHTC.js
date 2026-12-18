const __vite__mapDeps = (i, m = __vite__mapDeps, d = (m.f || (m.f = ["./BkaYJT2R.js", "./DYg5hYBM.js", "./05mxoqqU.js", "./entry.Dqy4xDL9.css", "./CoCZ-Ffj.js",
  "./VInfo.dLzQBk-2.css", "./VCheckbox.BB78zCeb.css"
]))) => i.map(i => d[i]);
import {
  v as I,
  Z as t,
  O as N,
  h as f,
  d as P,
  bs as $,
  b as g,
  e as A,
  n as u,
  g as l,
  N as M,
  f as k,
  c as R,
  Q as C,
  l as z,
  w as D,
  o as b,
  s as K,
  t as w,
  U as E,
  V as W,
  u as F,
  A as p,
  x as U,
  i as j
} from "./DYg5hYBM.js";
import Q from "./BCMz2uo3.js";
import {
  _ as Z
} from "./CkhpGIdL.js";
import {
  a as q,
  c as G
} from "./BDPKx9dD.js";
import "./05mxoqqU.js";
import "./CdAr2hZX.js";

function J(_, V, v, e, d, r, s, m) {
  const n = I(t(r) ? [] : null),
    S = f(() => {
      const o = t(e);
      if (t(V)) {
        const c = t(v),
          a = t(d),
          i = o?.[a];
        return c.includes(i) || i === null && c.length === 0
      } else {
        const c = t(d),
          a = o?.[c];
        return t(v) === a
      }
    }),
    y = f(() => {
      const o = t(e),
        c = t(d);
      return !o || !Array.isArray(o.inner_specs) ? t(r) ? [] : null : t(r) ? Array.isArray(o.inner_specs) ? n.value.filter(a => o.inner_specs?.some(i => i[
        c] === a)) : [] : Array.isArray(o.inner_specs) && o.inner_specs.some(a => a[c] === n.value) ? n.value : null
    }),
    h = f(() => {
      const o = t(e),
        c = t(d);
      return t(r) ? Array.isArray(o?.inner_specs) ? n.value.filter(a => !o.inner_specs?.some(i => i[c] === a)) : [] : Array.isArray(o?.inner_specs) && o
        .inner_specs.some(a => a[c] === n.value) ? null : n.value || null
    });
  N(() => t(s), () => {
    t(r) && !t(s) ? n.value = [] : n.value = t(s)
  });

  function B() {
    if (t(m))
      if (t(r)) {
        const o = t(s);
        Array.isArray(o) ? n.value = [...o] : o != null && (typeof o != "string" || o !== "") ? n.value = [o] : n.value = []
      } else n.value = t(s)
  }
  return {
    isSelected: S,
    innerValueFiltered: y,
    initLazyInnerValue: B,
    onOptionClick: () => {
      if (t(m) && (t(r) && y.value.length || !t(r) && y.value)) {
        _("click", t(e), h.value);
        return
      }
      _("click", t(e), null)
    },
    onInnerClick: o => {
      t(r) ? _("set-inner", t(e), [...h.value, ...o]) : _("set-inner", t(e), o)
    }
  }
}
const X = ["innerHTML"],
  Y = ["innerHTML"],
  ee = P({
    __name: "VSelectOption",
    props: {
      option: {},
      value: {
        type: [String, Number, Boolean, null, Array, Object]
      },
      valueName: {
        default: G
      },
      labelName: {
        default: q
      },
      size: {
        default: "medium"
      },
      isHighlighted: {
        type: Boolean
      },
      multiple: {
        type: Boolean,
        default: !1
      },
      theme: {
        default: "light"
      },
      color: {
        default: "primary"
      },
      hasInner: {
        type: Boolean
      },
      innerValue: {
        type: [String, Number, Boolean, null, Array],
        default: null
      },
      innerMultiple: {
        type: Boolean,
        default: !1
      },
      innerResetLabel: {},
      hasRadio: {
        type: Boolean
      },
      nextSelected: {
        type: Boolean,
        default: !1
      },
      disabled: {
        type: Boolean
      },
      noPadding: {
        type: Boolean
      },
      bordered: {
        type: Boolean
      },
      noDescription: {
        type: Boolean,
        default: !1
      },
      hasSubtitle: {
        type: Boolean,
        default: !1
      },
      chipsSmall: {
        type: Boolean
      }
    },
    emits: ["click", "set-inner", "mouseenter", "mouseleave"],
    setup(_, {
      emit: V
    }) {
      const v = E(() => W(() => import("./BkaYJT2R.js"), __vite__mapDeps([0, 1, 2, 3, 4, 5, 6]), import.meta.url)),
        e = _,
        d = V,
        r = $(),
        s = F(),
        {
          isSelected: m,
          innerValueFiltered: n,
          onInnerClick: S,
          initLazyInnerValue: y,
          onOptionClick: h
        } = J(d, p(() => e.multiple), p(() => e.value), p(() => e.option), p(() => e.valueName), p(() => e.innerMultiple), p(() => e.innerValue), p(() => e
          .hasInner)),
        B = f(() => e.option?.disabled || e?.disabled),
        L = f(() => [{
          [s[`_${e.size}`]]: e.size,
          [s[`_${e.theme}`]]: e.theme,
          [s[`_${e.color}`]]: e.color,
          [s._highlighted]: e.isHighlighted,
          [s._selected]: m.value,
          [s._disabled]: B.value,
          [s._bordered]: e.bordered,
          [s._multiple]: e.multiple,
          [s._noPadding]: e.noPadding,
          [s._nextSelected]: e.nextSelected
        }]),
        O = f(() => U(String(e.option?.[e.labelName] ?? ""))),
        o = () => {
          r.isTouch || d("mouseenter")
        },
        c = () => {
          r.isTouch || d("mouseleave")
        };
      return y(), (a, i) => {
        const H = Q,
          T = Z;
        return b(), g("div", {
          class: u([l(s).VSelectOption, l(L)]),
          onMouseenter: o,
          onMouseleave: c,
          onClick: i[3] || (i[3] = C((...x) => l(h) && l(h)(...x), ["stop"]))
        }, [A("div", {
          class: u(l(s).itemWrapper)
        }, [A("div", {
          class: u(l(s).itemHead)
        }, [A("div", {
          class: u(l(s).label)
        }, [M(a.$slots, "default", {}, () => [K(w(e.option[e.labelName]), 1)]), _.hasSubtitle ? (b(), g("div", {
          key: 0,
          class: u(l(s).subtitle),
          innerHTML: _.option?.subtitle
        }, null, 10, X)) : k("", !0), e.option?.description && !e?.noDescription ? (b(), g("div", {
          key: 1,
          class: u(l(s).description),
          innerHTML: e.option.description
        }, null, 10, Y)) : k("", !0)], 2), e?.multiple || e?.hasRadio ? (b(), R(l(v), {
          key: 0,
          "model-value": l(m),
          radio: e.hasRadio,
          size: "small",
          class: u(l(s).checkbox),
          "aria-label": l(O),
          onClick: i[0] || (i[0] = C(() => {}, ["prevent"]))
        }, null, 8, ["model-value", "radio", "class", "aria-label"])) : k("", !0)], 2), z(T, {
          param: "height",
          appear: "",
          disappear: ""
        }, {
          default: D(() => [e?.hasInner && e?.option?.inner_specs && e?.option?.inner_specs.length > 1 && l(m) ? (b(), g("div", {
            key: 0,
            class: u(l(s).itemBottom),
            onClick: i[2] || (i[2] = C(() => {}, ["stop"]))
          }, [z(H, {
            specs: e.option.inner_specs,
            facets: e.option.inner_facets,
            "model-value": l(n),
            size: "small",
            multiple: e.innerMultiple,
            "flex-wrap": "",
            "chips-small": e.chipsSmall,
            theme: "light",
            color: "primary",
            "reset-label": e.innerResetLabel,
            "onUpdate:modelValue": i[1] || (i[1] = x => l(S)(x))
          }, null, 8, ["specs", "facets", "model-value", "multiple", "chips-small", "reset-label"])], 2)) : k("", !0)]),
          _: 1
        })], 2)], 34)
      }
    }
  }),
  te = "_VSelectOption_15doe_15",
  oe = "__light_15doe_23",
  se = "__primary_15doe_23",
  le = "__grey_15doe_23",
  ne = "_description_15doe_26",
  ie = "__highlighted_15doe_29",
  ae = "__multiple_15doe_32",
  re = "__selected_15doe_32",
  ce = "__disabled_15doe_42",
  _e = "__small_15doe_57",
  de = "__noPadding_15doe_64",
  ue = "_checkbox_15doe_67",
  pe = "_itemBottom_15doe_70",
  me = "__medium_15doe_79",
  fe = "__large_15doe_79",
  ye = "__xs_15doe_102",
  he = "__hidden_15doe_125",
  be = "_itemWrapper_15doe_128",
  ve = "_itemHead_15doe_133",
  ge = "_label_15doe_139",
  ke = "_subtitle_15doe_147",
  Ve = {
    VSelectOption: te,
    _light: oe,
    _primary: se,
    _grey: le,
    description: ne,
    _highlighted: ie,
    _multiple: ae,
    _selected: re,
    _disabled: ce,
    _small: _e,
    _noPadding: de,
    checkbox: ue,
    itemBottom: pe,
    _medium: me,
    _large: fe,
    _xs: ye,
    _hidden: he,
    itemWrapper: be,
    itemHead: ve,
    label: ge,
    subtitle: ke
  },
  Se = {
    $style: Ve
  },
  ze = j(ee, [
    ["__cssModules", Se]
  ]);
export {
  ze as
  default
};