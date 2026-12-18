import {
  d as T,
  v as b,
  bt as z,
  O as N,
  b as A,
  e as V,
  m as j,
  aE as D,
  g as r,
  n as y,
  o as F,
  u as K,
  h as f,
  C as M,
  i as P
} from "./DYg5hYBM.js";
import {
  s as L
} from "./B499eCia.js";
import "./05mxoqqU.js";
const Z = ["value", "inputmode", "name", "data-test-id"],
  q = T({
    __name: "VInputThousands",
    props: {
      size: {
        default: "medium"
      },
      theme: {
        default: "light"
      },
      color: {
        default: "primary"
      },
      modelValue: {
        default: ""
      },
      disabled: {
        type: Boolean
      },
      delimiter: {
        default: " "
      },
      decimalMark: {
        default: "."
      },
      decimalRegex: {
        default: () => /[.,]/
      },
      decimalCount: {
        default: 2
      },
      positiveOnly: {
        type: Boolean,
        default: !1
      },
      length: {
        default: () => ({
          maxlength: 524288,
          minlength: 0
        })
      },
      name: {
        default: ""
      }
    },
    emits: ["change", "focus", "blur", "update:modelValue"],
    setup(g, {
      emit: x
    }) {
      const t = g,
        d = x,
        u = K(),
        m = b(!1),
        s = b(_(t.modelValue)),
        k = z(),
        $ = f(() => {
          let e = {
            ...k,
            disabled: t.disabled,
            maxlength: 524288,
            minlength: 0
          };
          return t.length && Object.values(t.length).length && (e = {
            ...e,
            ...t.length
          }), e
        }),
        c = f(() => s.value.split(t.delimiter).join("")),
        C = f(() => !!(c.value && c.value !== "")),
        w = f(() => [{
          [u[`_${t.theme}`]]: t.theme,
          [u[`_${t.color}`]]: t.color,
          [u[`_${t.size}`]]: t.size,
          [u._focused]: m.value,
          [u._disabled]: t.disabled,
          [u._hasValue]: C.value && !m.value
        }]);
      N(() => t.modelValue, e => {
        e !== c.value && (s.value = _(e))
      });

      function h() {
        s.value.length > 1 && s.value[0] === "0" && (s.value = _(c.value.toString().replace(/^(-)?0+(?=\d)/, "$1"))), (!s.value || s.value === "0") && (s
          .value = ""), M(() => {
          d("change", c.value)
        })
      }

      function B(e) {
        m.value = !0, d("focus", e)
      }

      function I(e) {
        m.value = !1, h(), d("blur", e)
      }

      function S(e) {
        let a = e.target.selectionEnd || 0;
        const n = e.target,
          l = n.value,
          o = _(n.value);
        n.value = o, s.value = o, M(() => {
          a = O(a, l, o, t.delimiter), L(n, a), d("update:modelValue", c.value)
        })
      }

      function E(e) {
        e.target.blur()
      }

      function _(e) {
        if (!e) return "";
        let a = "",
          n, l = e.toString();
        l = l.replace(/[A-Za-z]/g, "").replace(t.decimalMark, "M").replace(t.decimalRegex, "M").replace(/[^\dM-]/g, "").replace(/^-/, "N").replace(/-/g, "")
          .replace("N", t.positiveOnly ? "" : "-").replace("M", t.decimalMark);
        const o = l.slice(0, 1) === "-" ? "-" : "",
          p = o;
        let i = l;
        return l.includes(t.decimalMark) && (n = l.split(t.decimalMark), i = n[0], a = `${t.decimalMark}${n[1].slice(0,t.decimalCount)}`), o === "-" && (i = i
          .slice(1)), i = i.replace(/(\d)(?=(\d{3})+$)/g, "$1" + t.delimiter), p + i + (t.decimalCount > 0 ? a : "")
      }

      function O(e, a, n, l) {
        return a.length === e ? n.length : e + R(e, a, n, l)
      }

      function R(e, a, n, l) {
        const o = v(a.slice(0, e), l),
          p = v(n.slice(0, e), l),
          i = o.length - p.length;
        return i !== 0 ? i / Math.abs(i) : 0
      }

      function v(e, a) {
        const n = a ? new RegExp(a.replace(/([.?*+^$[\]\\(){}|-])/g, "\\$1"), "g") : "";
        return e.replace(n, "")
      }
      return (e, a) => (F(), A("div", {
        class: y(["v-input", r(u).VInputThousands, r(w)])
      }, [V("div", {
        class: y(["v-input__inner", r(u).inner])
      }, [V("input", j({
        ref: "input",
        class: [r(u).native]
      }, r($), {
        value: r(s),
        type: "text",
        inputmode: g.decimalCount ? "decimal" : "numeric",
        name: t.name,
        "data-test-id": t.name,
        onKeydown: D(E, ["enter"]),
        onInput: S,
        onChange: h,
        onFocus: B,
        onBlur: I
      }), null, 16, Z)], 2)], 2))
    }
  }),
  G = "_VInputThousands_3rfmb_15",
  H = "__medium_3rfmb_20",
  J = "_native_3rfmb_20",
  Q = "__light_3rfmb_35",
  U = "__primary_3rfmb_35",
  W = "__focused_3rfmb_38",
  X = "__hasValue_3rfmb_41",
  Y = "__dark_3rfmb_44",
  ee = "__disabled_3rfmb_50",
  te = "_nativeSelect_3rfmb_57",
  ae = "_inner_3rfmb_65",
  ne = {
    VInputThousands: G,
    _medium: H,
    native: J,
    _light: Q,
    _primary: U,
    _focused: W,
    _hasValue: X,
    _dark: Y,
    _disabled: ee,
    nativeSelect: te,
    inner: ae
  },
  le = {
    $style: ne
  },
  oe = P(q, [
    ["__cssModules", le]
  ]);
export {
  oe as
  default
};