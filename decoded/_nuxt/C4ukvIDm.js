import B from "./CoCZ-Ffj.js";
import {
  d as T,
  bt as k,
  b as A,
  g as s,
  n as _,
  f as c,
  e as d,
  m as L,
  l as w,
  w as i,
  a1 as C,
  o as u,
  c as $,
  s as z,
  t as M,
  u as N,
  h as l,
  v as S,
  x as q,
  i as E
} from "./DYg5hYBM.js";
import "./05mxoqqU.js";
const F = ["aria-label", "value", "placeholder", "data-test-id"],
  H = T({
    __name: "VTextArea",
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
      autocomplete: {
        type: Boolean,
        default: !0
      },
      label: {
        default: ""
      },
      placeholder: {
        default: ""
      },
      msg: {
        default: ""
      },
      disabled: {
        type: Boolean
      },
      error: {
        type: Boolean
      },
      required: {
        type: Boolean
      },
      name: {}
    },
    emits: ["focus", "blur", "update:modelValue"],
    setup(m, {
      emit: p
    }) {
      const e = m,
        o = p,
        t = N(),
        r = S(!1),
        n = k(),
        b = l(() => e.modelValue),
        f = l(() => {
          const a = {
            ...n,
            disabled: e.disabled,
            ariaLabel: "",
            maxlength: 524288,
            autocomplete: "on"
          };
          return e.label && (a.ariaLabel = e.label), e.autocomplete || (a.autocomplete = "off"), a
        }),
        g = l(() => {
          const a = typeof n["aria-label"] == "string" ? n["aria-label"] : "";
          return q(e.label || "") || a || e.placeholder || void 0
        }),
        h = l(() => [{
          [t[`_${e.theme}`]]: e.theme,
          [t[`_${e.color}`]]: e.color,
          [t[`_${e.size}`]]: e.size,
          [t._focused]: r.value,
          [t._disabled]: e.disabled,
          [t._error]: e.error
        }]),
        ee = l(() => e.required ? e.label + "<span> *</span>" : e.label),
        y = a => {
          r.value = !0, o("focus", a)
        },
        x = a => {
          r.value = !1, o("blur", a)
        },
        V = a => {
          o("update:modelValue", a.target.value)
        };
      return (a, ae) => {
        const v = B;
        return u(), A("div", {
          class: _([s(t).VTextArea, s(h)])
        }, [(e.label, c("", !0)), d("div", {
          class: _(s(t).wrapper)
        }, [d("textarea", L(s(f), {
          "aria-label": s(g),
          class: s(t).native,
          tabindex: 0,
          value: s(b),
          placeholder: e.placeholder,
          "data-test-id": e.name,
          onBlur: x,
          onFocus: y,
          onInput: V
        }), null, 16, F)], 2), w(C, {
          name: "fade-fast"
        }, {
          default: i(() => [e.msg ? (u(), $(v, {
            key: 0,
            theme: e.error ? "alert" : e.theme,
            disabled: e.disabled
          }, {
            default: i(() => [z(M(e.msg), 1)]),
            _: 1
          }, 8, ["theme", "disabled"])) : c("", !0)]),
          _: 1
        })], 2)
      }
    }
  }),
  I = "_VTextArea_1g1e8_15",
  D = "__medium_1g1e8_22",
  P = "_label_1g1e8_22",
  j = "_wrapper_1g1e8_29",
  G = "_native_1g1e8_38",
  J = "__light_1g1e8_50",
  K = "__primary_1g1e8_50",
  O = "__error_1g1e8_50",
  Q = "__disabled_1g1e8_50",
  R = "__success_1g1e8_50",
  U = "__focused_1g1e8_50",
  W = "__secondary_1g1e8_74",
  X = "__tertiary_1g1e8_92",
  Y = {
    VTextArea: I,
    _medium: D,
    label: P,
    wrapper: j,
    native: G,
    _light: J,
    _primary: K,
    _error: O,
    _disabled: Q,
    _success: R,
    _focused: U,
    _secondary: W,
    _tertiary: X
  },
  Z = {
    $style: Y
  },
  oe = E(H, [
    ["__cssModules", Z]
  ]);
export {
  oe as
  default
};