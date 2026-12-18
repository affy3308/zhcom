import {
  d as $,
  A as r,
  b as u,
  e as k,
  N as m,
  F,
  G as L,
  g as s,
  n,
  h,
  o as c,
  l as P,
  w as W,
  c as w,
  f as b,
  s as A,
  t as y,
  u as E,
  Z as f,
  p as I,
  q as M,
  i as D
} from "./DYg5hYBM.js";
import {
  a as K,
  c as G
} from "./BDPKx9dD.js";
import {
  u as O
} from "./CdAr2hZX.js";
import "./05mxoqqU.js";
const R = $({
    __name: "VChips",
    props: {
      name: {
        default: ""
      },
      color: {
        default: "tertiary"
      },
      theme: {
        default: "light"
      },
      size: {
        default: "medium"
      },
      modelValue: {
        type: [String, Number, Boolean, null, Array],
        default: null
      },
      valueName: {
        default: G
      },
      labelName: {
        default: K
      },
      specs: {},
      facets: {
        default: void 0
      },
      resetLabel: {
        default: ""
      },
      disabled: {
        type: Boolean
      },
      noWrap: {
        type: Boolean,
        default: !1
      },
      multiple: {
        type: Boolean,
        default: !0
      },
      specPostfixValue: {
        default: ""
      },
      specPostfixFn: {
        type: Function,
        default: a => a
      },
      disabledPostfix: {
        type: Boolean,
        default: !0
      },
      equal: {
        type: Boolean,
        default: !1
      },
      noEqualFirst: {
        type: Boolean,
        default: !1
      },
      border: {
        type: Boolean
      },
      chipsSmall: {
        type: Boolean,
        default: !1
      }
    },
    emits: ["update:modelValue", "focus", "blur"],
    setup(a, {
      emit: V
    }) {
      const e = a,
        _ = V,
        o = E(),
        x = {
          [e.labelName]: e.resetLabel,
          [e.valueName]: null
        },
        N = h(() => {
          if (!e.facets) return e.facets;
          const l = [].concat(e.modelValue ?? []);
          return l.length ? [...new Set([...e.facets, ...l])] : e.facets
        }),
        {
          optionList: q,
          isDisabled: v,
          lazyValue: i,
          initLazyValue: z,
          onOptionSelect: B
        } = O(_, e.name, r(() => e.disabled), r(() => e.specs), N, e.valueName, e.labelName, r(() => e.modelValue), !1, !1, e.resetLabel, e.multiple, !1, "",
          !1, null, void 0, !1, !1),
        g = h(() => [{
          [o._noWrap]: e.noWrap
        }]);

      function d(l) {
        return Array.isArray(f(i)) ? f(i).includes(l) || !f(i)?.toString()?.length && l === null : l === f(i)
      }
      return z(), (l, ee) => {
        const C = I,
          S = M;
        return c(), u("div", {
          class: n([s(o).VChips, s(g)])
        }, [k("ul", {
          class: n(s(o).options)
        }, [m(l.$slots, "before"), (c(!0), u(F, null, L(s(q), (t, p) => (c(), u("li", {
          key: `${p}_${t[a.valueName]}`,
          class: n(s(o).option)
        }, [P(S, {
          class: n(s(o).button),
          size: a.size,
          color: a.color,
          theme: a.theme,
          disabled: s(v) || t.disabled,
          active: d(t[a.valueName]),
          "prefix-icon": t.prefixIcon,
          "postfix-icon": !a.disabledPostfix && e.multiple && d(t[a.valueName]) && t[a.valueName] !== null ? "close" : void 0,
          info: t.info,
          equal: a.noEqualFirst && !p ? !1 : a.equal,
          chips: "",
          "chips-small": a.chipsSmall,
          onClick: ae => s(B)(d(t[a.valueName]) && !e.multiple ? x : t)
        }, {
          default: W(() => [m(l.$slots, "chip", {
            option: t
          }, () => [t?.icon ? (c(), w(C, {
            key: 0,
            class: n(s(o).icon),
            image: t.icon,
            width: 50,
            alt: "Изображение",
            height: 50,
            contain: ""
          }, null, 8, ["class", "image"])) : b("", !0), A(" " + y(t[a.labelName]) + " ", 1), e.specPostfixValue && t[e
            .specPostfixValue] ? (c(), u("span", {
            key: 1,
            class: n(s(o).postfix)
          }, y(e.specPostfixFn(t[e.specPostfixValue])), 3)) : b("", !0)])]),
          _: 2
        }, 1032, ["class", "size", "color", "theme", "disabled", "active", "prefix-icon", "postfix-icon", "info", "equal",
          "chips-small", "onClick"
        ])], 2))), 128)), m(l.$slots, "default")], 2)], 2)
      }
    }
  }),
  T = "_VChips_zd1q1_15",
  Z = "__noWrap_zd1q1_15",
  j = "_options_zd1q1_18",
  H = "_option_zd1q1_18",
  J = "_button_zd1q1_34",
  Q = "_icon_zd1q1_42",
  U = "_postfix_zd1q1_52",
  X = {
    VChips: T,
    _noWrap: Z,
    options: j,
    option: H,
    button: J,
    icon: Q,
    postfix: U
  },
  Y = {
    $style: X
  },
  ne = D(R, [
    ["__cssModules", Y]
  ]);
export {
  ne as
  default
};