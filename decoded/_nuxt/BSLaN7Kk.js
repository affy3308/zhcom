import {
  d as w,
  b as m,
  e as C,
  F as B,
  G as M,
  n as i,
  l as p,
  w as V,
  a1 as x,
  o as d,
  aE as v,
  Q as y,
  g as a,
  c as R,
  s as N,
  t as E,
  f as H,
  v as $,
  h as K,
  W as F,
  i as I
} from "./DYg5hYBM.js";
import L from "./CoCZ-Ffj.js";
import "./05mxoqqU.js";
const T = ["aria-label", "aria-pressed", "onMouseenter", "onClick", "onKeydown"],
  D = w({
    __name: "VRating",
    props: {
      modelValue: {
        default: 0
      },
      max: {
        default: 5
      },
      disabled: {
        type: Boolean,
        default: !1
      },
      msg: {
        default: ""
      },
      error: {
        type: Boolean,
        default: !1
      },
      theme: {
        default: "light"
      }
    },
    emits: ["update:modelValue"],
    setup(c, {
      emit: g
    }) {
      const s = c,
        h = g,
        l = $(!1),
        n = $(0),
        o = K(() => s.modelValue);

      function b() {
        s.disabled || (l.value = !1, n.value = 0)
      }

      function f(e) {
        s.disabled || (l.value = !0, n.value = e)
      }

      function u(e) {
        if (s.disabled) return;
        let r = e;
        s.modelValue === e && (r = 0, f(r)), h("update:modelValue", r)
      }
      return (e, r) => {
        const z = F,
          k = L;
        return d(), m("div", {
          class: i([e.$style.VRating, {
            [e.$style._error]: s.error
          }])
        }, [C("div", {
          class: i(e.$style.stars),
          onMouseleave: b
        }, [(d(!0), m(B, null, M(c.max, t => (d(), m("span", {
          key: t,
          class: i([e.$style.star, {
            [e.$style._filled]: a(l) ? t <= a(n) : t <= a(o),
            [e.$style._dimmed]: a(l) && a(o) > 0 && a(n) < a(o) && t > a(n) && t <= a(o)
          }]),
          role: "button",
          tabindex: "0",
          "aria-label": `Оценка ${t} из ${c.max}`,
          "aria-pressed": t === a(o),
          onMouseenter: _ => f(t),
          onClick: _ => u(t),
          onKeydown: [v(y(_ => u(t), ["prevent"]), ["enter"]), v(y(_ => u(t), ["prevent"]), ["space"])]
        }, [p(z, {
          class: i(e.$style.icon),
          size: "custom",
          name: "star"
        }, null, 8, ["class"])], 42, T))), 128))], 34), p(x, {
          name: "fade-fast"
        }, {
          default: V(() => [s.msg ? (d(), R(k, {
            key: 0,
            theme: s.error ? "alert" : s.theme
          }, {
            default: V(() => [N(E(s.msg), 1)]),
            _: 1
          }, 8, ["theme"])) : H("", !0)]),
          _: 1
        })], 2)
      }
    }
  }),
  G = "_VRating_ztnl7_15",
  Q = "__error_ztnl7_15",
  S = "_star_ztnl7_15",
  W = "_stars_ztnl7_18",
  j = "__filled_ztnl7_34",
  q = "__dimmed_ztnl7_37",
  A = "_icon_ztnl7_41",
  J = {
    VRating: G,
    _error: Q,
    star: S,
    stars: W,
    _filled: j,
    _dimmed: q,
    icon: A
  },
  O = {
    $style: J
  },
  Y = I(D, [
    ["__cssModules", O]
  ]);
export {
  Y as
  default
};