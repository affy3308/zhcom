import {
  d as $,
  k as z,
  b as d,
  g as a,
  n as s,
  e as f,
  N as V,
  c as g,
  w as r,
  f as i,
  m as S,
  l as u,
  a2 as L,
  T as M,
  v as y,
  C as N,
  aI as P,
  o as n,
  Q as T,
  ab as D,
  t as k,
  u as A,
  h as q,
  W as O,
  i as W
} from "./DYg5hYBM.js";
import "./05mxoqqU.js";
const E = ["aria-checked", "aria-disabled", "data-test-id", "tabindex"],
  Q = ["checked", "name", "disabled", "true-value", "false-value"],
  R = $({
    __name: "VSwitch",
    props: {
      name: {
        default: ""
      },
      size: {
        default: "medium"
      },
      color: {
        default: "primary"
      },
      theme: {
        default: "light"
      },
      trueValue: {
        type: [Boolean, String, Number],
        default: !0
      },
      falseValue: {
        type: [Boolean, String, Number],
        default: !1
      },
      falseInfo: {
        default: ""
      },
      trueInfo: {
        default: null
      },
      disabled: {
        type: Boolean
      },
      modelValue: {},
      bordered: {
        type: Boolean,
        default: !1
      },
      shadow: {
        type: Boolean,
        default: !1
      },
      padding: {
        type: Boolean
      },
      fit: {
        type: Boolean,
        default: !1
      }
    },
    emits: ["change", "update:modelValue"],
    setup(w, {
      emit: x
    }) {
      const e = w,
        m = x,
        t = A(),
        _ = y(!1),
        p = y(!1),
        c = q(() => Array.isArray(e.modelValue) ? e.modelValue.includes(e.trueValue) : e.modelValue === e.trueValue),
        B = q(() => [{
          [t[`_${e.theme}`]]: e.theme,
          [t[`_${e.color}`]]: e.color,
          [t[`_${e.size}`]]: e.size,
          [t._disabled]: e.disabled,
          [t._bordered]: e.bordered,
          [t._shadow]: e.shadow,
          [t._padding]: e.padding,
          [t._active]: c.value,
          [t._notChecked]: !c.value,
          [t._fit]: e.fit
        }]);

      function I(l) {
        const o = l.target.checked ? e.trueValue : e.falseValue;
        N(() => {
          m("update:modelValue", !!o), m("change", e.name ? {
            [e.name]: !!o
          } : !!o)
        })
      }

      function C() {
        p.value && (_.value = !0)
      }
      return z(l => {
        p.value = !l
      }, "isDesktop"), (l, o) => {
        const v = O,
          b = P;
        return n(), d("label", {
          class: s([a(t).VSwitch, a(B)]),
          role: "switch",
          "aria-checked": a(c),
          "aria-disabled": e.disabled,
          "data-test-id": e.name,
          tabindex: e.disabled ? -1 : 0
        }, [f("input", {
          checked: a(c),
          class: s(a(t).input),
          name: e.name,
          disabled: e.disabled,
          "true-value": e.trueValue,
          "false-value": e.falseValue,
          "aria-hidden": "true",
          type: "checkbox",
          tabindex: "-1",
          onChange: I
        }, null, 42, Q), l.$slots.falseLabel ? (n(), d("span", {
          key: 0,
          class: s([a(t).label, a(t)._left])
        }, [V(l.$slots, "falseLabel"), e.falseInfo ? (n(), g(b, {
          key: 0,
          text: e.falseInfo,
          class: s(a(t).icon)
        }, {
          activator: r(() => [u(v, {
            name: "info",
            size: e.size === "large" ? "sLarge" : "medium"
          }, null, 8, ["size"])]),
          _: 1
        }, 8, ["text", "class"])) : i("", !0)], 2)) : i("", !0), f("span", {
          class: s(a(t).core)
        }, null, 2), l.$slots.trueLabel ? (n(), d("span", {
          key: 1,
          class: s([a(t).label, a(t)._right])
        }, [V(l.$slots, "trueLabel"), e.trueInfo ? (n(), g(b, S({
          key: 0
        }, e.trueInfo, {
          disabled: a(p),
          class: a(t).icon
        }), {
          activator: r(() => [u(v, {
            name: "info",
            size: e.size === "large" ? "sLarge" : "medium",
            onClick: T(C, ["stop", "prevent"])
          }, null, 8, ["size"])]),
          _: 1
        }, 16, ["disabled", "class"])) : i("", !0)], 2)) : i("", !0), u(L, {
          modelValue: a(_),
          "onUpdate:modelValue": o[1] || (o[1] = h => M(_) ? _.value = h : null),
          animation: "slide_bottom"
        }, {
          default: r(() => [u(D, {
            "swipe-close": "",
            "is-close": !1,
            onClose: o[0] || (o[0] = h => _.value = !1)
          }, {
            default: r(() => [f("div", {
              class: s(a(t).content)
            }, [e?.trueInfo?.hintProps?.title ? (n(), d("div", {
              key: 0,
              class: s(a(t).title)
            }, k(e.trueInfo.hintProps.title), 3)) : i("", !0), e?.trueInfo?.hintProps?.text ? (n(), d("div", {
              key: 1,
              class: s(a(t).description)
            }, k(e.trueInfo.hintProps.text), 3)) : i("", !0)], 2)]),
            _: 1
          })]),
          _: 1
        }, 8, ["modelValue"])], 10, E)
      }
    }
  }),
  U = "_VSwitch_v3epq_15",
  j = "__light_v3epq_26",
  F = "__primary_v3epq_26",
  G = "__disabled_v3epq_26",
  H = "_core_v3epq_26",
  J = "_label_v3epq_33",
  K = "_icon_v3epq_36",
  X = "__active_v3epq_39",
  Y = "__left_v3epq_53",
  Z = "__right_v3epq_53",
  ee = "__bordered_v3epq_59",
  te = "__shadow_v3epq_67",
  ae = "__medium_v3epq_73",
  se = "__fit_v3epq_98",
  le = "__padding_v3epq_104",
  oe = "__small_v3epq_107",
  ne = "__xs_v3epq_139",
  ie = "_input_v3epq_186",
  _e = "_content_v3epq_220",
  de = "_title_v3epq_226",
  ce = "_description_v3epq_233",
  re = {
    VSwitch: U,
    _light: j,
    _primary: F,
    _disabled: G,
    core: H,
    label: J,
    icon: K,
    _active: X,
    _left: Y,
    _right: Z,
    _bordered: ee,
    _shadow: te,
    _medium: ae,
    _fit: se,
    _padding: le,
    _small: oe,
    _xs: ne,
    input: ie,
    content: _e,
    title: de,
    description: ce
  },
  ue = {
    $style: re
  },
  me = W(R, [
    ["__cssModules", ue]
  ]);
export {
  me as
  default
};