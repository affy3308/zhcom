import {
  d as L,
  b as n,
  e as b,
  aE as S,
  Q as T,
  n as l,
  g as o,
  t as g,
  f as _,
  N as z,
  F,
  l as i,
  w as u,
  a1 as I,
  bu as M,
  aI as A,
  v as h,
  o as s,
  W as E,
  c as K,
  s as H,
  u as R,
  h as y,
  i as D
} from "./DYg5hYBM.js";
import Q from "./CoCZ-Ffj.js";
import "./05mxoqqU.js";
const W = ["data-test-id"],
  j = ["checked", "disabled", "false-value", "name", "true-value", "value", "aria-label", "onKeydown"],
  q = ["aria-label"],
  G = ["aria-label"],
  J = L({
    __name: "VCheckbox",
    props: {
      name: {
        default: () => `checkbox-${M()}`
      },
      modelValue: {
        type: [Array, String, Boolean],
        default: !1
      },
      trueValue: {
        type: [String, Boolean],
        default: !0
      },
      falseValue: {
        type: [String, Boolean],
        default: !1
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
      radio: {
        type: Boolean
      },
      coloredLabel: {
        type: Boolean
      },
      disabled: {
        type: Boolean
      },
      label: {},
      ariaLabel: {},
      msg: {},
      msgTooltip: {
        type: Boolean,
        default: !0
      },
      msgHint: {
        type: Boolean,
        default: !1
      },
      info: {},
      error: {
        type: Boolean,
        default: !1
      }
    },
    emits: ["focus", "blur", "update:modelValue"],
    setup(d, {
      emit: k
    }) {
      const e = d,
        c = k,
        a = R(),
        p = h(null),
        r = h(!1),
        m = y(() => Array.isArray(e.modelValue) ? e.modelValue.includes(e.trueValue) : e.modelValue === e.trueValue),
        V = y(() => [{
          [a[`_${e.theme}`]]: e.theme,
          [a[`_${e.color}`]]: e.color,
          [a[`_${e.size}`]]: e.size,
          [a._radio]: e.radio,
          [a._checkbox]: !e.radio,
          [a._colored]: e.coloredLabel,
          [a._active]: m.value,
          [a._disabled]: e.disabled,
          [a._error]: e.error,
          [a._focused]: r.value
        }]),
        v = t => {
          r.value = !0, c("focus", t)
        },
        x = t => {
          r.value = !1, c("blur", t)
        };

      function B() {
        p.value?.click()
      }

      function C(t) {
        const f = t.target.checked;
        c("update:modelValue", f ? e.trueValue : e.falseValue)
      }
      return (t, f) => {
        const $ = E,
          N = A,
          w = Q;
        return s(), n("label", {
          ref_key: "labelRef",
          ref: p,
          class: l([o(a).VCheckbox, o(V)]),
          "data-test-id": d.name
        }, [b("span", {
          class: l([o(a).input, "checkbox-input"])
        }, [b("input", {
          checked: o(m),
          class: l(o(a).inputNative),
          disabled: e.disabled,
          "false-value": e.falseValue,
          name: e.name,
          "true-value": e.trueValue,
          value: e.trueValue,
          "aria-label": e.ariaLabel || void 0,
          type: "checkbox",
          onBlur: x,
          onFocus: v,
          onKeydown: S(T(B, ["stop", "prevent"]), ["enter"]),
          onChange: C
        }, null, 42, j)], 2), e?.label?.length ? (s(), n("span", {
          key: 0,
          class: l(o(a).label),
          "aria-label": e.label
        }, g(e.label), 11, q)) : _("", !0), t.$slots.default && t.$slots.default().length ? (s(), n("span", {
          key: 1,
          class: l(o(a).label),
          "aria-label": e.label
        }, [z(t.$slots, "default")], 10, G)) : _("", !0), e.msg ? (s(), n(F, {
          key: 2
        }, [e.msgTooltip ? (s(), n("span", {
          key: 0,
          class: l(o(a).info)
        }, [i(N, {
          text: e.msg,
          tag: "span"
        }, {
          activator: u(() => [i($, {
            name: "mock-information"
          })]),
          _: 1
        }, 8, ["text"])], 2)) : _("", !0), i(I, {
          name: "fade-fast"
        }, {
          default: u(() => [e.msgHint ? (s(), K(w, {
            key: 0,
            class: l(o(a).msg),
            absolute: ""
          }, {
            default: u(() => [H(g(e.msg), 1)]),
            _: 1
          }, 8, ["class"])) : _("", !0)]),
          _: 1
        })], 64)) : _("", !0)], 10, W)
      }
    }
  }),
  O = "_VCheckbox_1pgee_15",
  P = "__light_1pgee_24",
  U = "__primary_1pgee_24",
  X = "_label_1pgee_24",
  Y = "_input_1pgee_27",
  Z = "_info_1pgee_31",
  ee = "__active_1pgee_34",
  ae = "__colored_1pgee_34",
  te = "__radio_1pgee_40",
  oe = "__checkbox_1pgee_43",
  le = "__disabled_1pgee_55",
  se = "__error_1pgee_80",
  ne = "__accent_1pgee_83",
  _e = "__secondary_1pgee_83",
  ce = "__dark_1pgee_113",
  re = "__small_1pgee_181",
  ie = "_msg_1pgee_208",
  ue = "__medium_1pgee_211",
  de = "_inputNative_1pgee_292",
  pe = {
    VCheckbox: O,
    _light: P,
    _primary: U,
    label: X,
    input: Y,
    info: Z,
    _active: ee,
    _colored: ae,
    _radio: te,
    _checkbox: oe,
    _disabled: le,
    _error: se,
    _accent: ne,
    _secondary: _e,
    _dark: ce,
    _small: re,
    msg: ie,
    _medium: ue,
    inputNative: de
  },
  me = {
    $style: pe
  },
  he = D(J, [
    ["__cssModules", me]
  ]);
export {
  he as
  default
};