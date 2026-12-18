import {
  d as p,
  c as i,
  r as y,
  g as a,
  n,
  w as f,
  o as l,
  b as g,
  e as b,
  N as k,
  W as v,
  f as r,
  u as I,
  h as c,
  _ as h,
  i as $
} from "./DYg5hYBM.js";
import "./05mxoqqU.js";
const x = p({
    __name: "VLink",
    props: {
      tag: {
        default: "div"
      },
      to: {
        default: ""
      },
      target: {},
      size: {
        default: "medium"
      },
      theme: {
        default: "light"
      },
      color: {
        default: "primary"
      },
      type: {},
      active: {
        type: Boolean,
        default: !1
      },
      disabled: {
        type: Boolean,
        default: !1
      },
      icon: {},
      alwaysInteracting: {
        type: Boolean,
        default: !1
      },
      typeAttribute: {}
    },
    setup(_) {
      const t = _,
        e = I(),
        u = c(() => [{
          [e[`_${t.theme}`]]: t.theme,
          [e[`_${t.size}`]]: t.size,
          [e[`_${t.type}`]]: t.type,
          [e[`_${t.color}`]]: t.color,
          [e._active]: t.active,
          [e._disabled]: t.disabled,
          [e._alwaysInteracting]: t.alwaysInteracting
        }]),
        o = c(() => {
          const s = !t.disabled && t.to;
          return t.tag === "button" ? {
            is: t.tag,
            to: null
          } : {
            is: s ? h : "div",
            to: s ? t.to : null
          }
        }),
        m = c(() => t.typeAttribute ? t.typeAttribute : o.value.is === "button" ? "button" : void 0);
      return (s, K) => {
        const d = v;
        return l(), i(y(a(o).is), {
          to: a(o)?.to,
          class: n([a(e).VLink, a(u)]),
          target: _.target,
          type: a(m)
        }, {
          default: f(() => [s.$slots.default && s.$slots.default().length ? (l(), g("span", {
            key: 0,
            class: n([a(e).label, "v-link__label"])
          }, [b("span", {
            class: n([a(e).text, "v-link__text"])
          }, [k(s.$slots, "default")], 2), _.icon ? (l(), i(d, {
            key: 0,
            class: n([a(e).icon, "v-link-icon"]),
            name: _.icon,
            size: "custom"
          }, null, 8, ["class", "name"])) : r("", !0)], 2)) : r("", !0)]),
          _: 3
        }, 8, ["to", "class", "target", "type"])
      }
    }
  }),
  w = "_VLink_1p86a_16",
  V = "__small_1p86a_24",
  B = "_icon_1p86a_30",
  C = "__medium_1p86a_34",
  L = "__large_1p86a_44",
  z = "__menuFlats_1p86a_54",
  j = "__menuProject_1p86a_60",
  A = "__light_1p86a_77",
  F = "__primary_1p86a_77",
  M = "_label_1p86a_77",
  N = "__dark_1p86a_77",
  P = "__active_1p86a_80",
  D = "__disabled_1p86a_83",
  E = "__secondary_1p86a_97",
  S = "__menuItem_1p86a_117",
  W = "__footerItem_1p86a_121",
  q = "__alwaysInteracting_1p86a_167",
  G = "_text_1p86a_180",
  H = {
    VLink: w,
    _small: V,
    icon: B,
    _medium: C,
    _large: L,
    _menuFlats: z,
    _menuProject: j,
    _light: A,
    _primary: F,
    label: M,
    _dark: N,
    _active: P,
    _disabled: D,
    _secondary: E,
    _menuItem: S,
    _footerItem: W,
    _alwaysInteracting: q,
    text: G
  },
  J = {
    $style: H
  },
  R = $(x, [
    ["__cssModules", J]
  ]);
export {
  R as
  default
};