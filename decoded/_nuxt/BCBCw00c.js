import {
  d as z,
  o as n,
  b as f,
  c as i,
  p as $,
  n as s,
  f as r,
  e as h,
  t as y,
  i as v,
  k as M,
  w as c,
  a1 as A,
  g as t,
  r as I,
  m as S,
  N as m,
  W as L,
  aI as q,
  l as p,
  F as W,
  v as C,
  u as D,
  h as B,
  _ as N
} from "./DYg5hYBM.js";
import {
  T as j
} from "./CCijRdYA.js";
const F = z({
    __name: "TooltipInfoModal",
    props: {
      infoTooltip: {}
    },
    setup(a) {
      return (l, o) => {
        const u = $;
        return n(), f("div", {
          class: s(l.$style.TooltipInfoModal)
        }, [a.infoTooltip?.image ? (n(), i(u, {
          key: 0,
          class: s(l.$style.image),
          image: a.infoTooltip?.image,
          alt: a.infoTooltip?.label || "Изображение",
          sizes: "mobile:100vw tablet:100vw laptop:100vw desktop:300vw"
        }, null, 8, ["class", "image", "alt"])) : r("", !0), h("div", {
          class: s(l.$style.textWrapper)
        }, [a.infoTooltip?.label ? (n(), f("div", {
          key: 0,
          class: s(l.$style.title)
        }, y(a.infoTooltip?.label), 3)) : r("", !0), a.infoTooltip?.description ? (n(), f("div", {
          key: 1,
          class: s(l.$style.description)
        }, y(a.infoTooltip?.description), 3)) : r("", !0)], 2)], 2)
      }
    }
  }),
  H = "_image_1et2x_15",
  O = "_textWrapper_1et2x_22",
  P = "_title_1et2x_29",
  E = "_description_1et2x_37",
  R = {
    image: H,
    textWrapper: O,
    title: P,
    description: E
  },
  G = {
    $style: R
  },
  J = v(F, [
    ["__cssModules", G]
  ]),
  K = ["innerHTML"],
  Q = z({
    __name: "VTag",
    props: {
      theme: {},
      color: {
        default: "default"
      },
      borderColor: {
        default: "default"
      },
      size: {
        default: "medium"
      },
      link: {
        type: Boolean
      },
      href: {},
      target: {},
      rounded: {
        type: Boolean
      },
      disabled: {
        type: Boolean,
        default: !1
      },
      iconLeft: {},
      iconRight: {},
      close: {
        type: Boolean
      },
      name: {},
      to: {},
      iconBefore: {},
      iconAfter: {},
      iconSize: {
        default: "medium"
      },
      info: {
        type: Boolean
      },
      label: {
        default: "Label"
      },
      tag: {
        default: "span"
      },
      isChips: {
        type: Boolean,
        default: !1
      },
      round: {
        type: Boolean,
        default: !1
      },
      equal: {
        type: Boolean,
        default: !1
      },
      iconContent: {},
      iconImage: {},
      description: {},
      infoTooltip: {
        default: null
      }
    },
    emits: ["close"],
    setup(a, {
      emit: l
    }) {
      const o = a,
        u = l,
        b = C(!1),
        e = D(),
        g = C(!1),
        x = B(() => [{
          [e[`_${o.color}`]]: o.color,
          [e[`_border-${o.borderColor}`]]: o.borderColor,
          [e[`_${o.size}`]]: o.size,
          [e._chips]: o.isChips,
          [e._disabled]: o.disabled,
          [e._round]: o.round,
          [e._equal]: o.equal
        }]),
        T = B(() => !o.disabled && o.to ? {
          is: N,
          to: o.to
        } : {
          is: o.tag
        });

      function V() {
        o.isChips && (b.value = !0, u("close"))
      }
      return M(_ => {
        g.value = !_
      }, "isDesktop"), (_, Bo) => {
        const d = L,
          w = $,
          k = q;
        return n(), i(A, {
          name: "fade"
        }, {
          default: c(() => [t(b) ? r("", !0) : (n(), i(I(t(T).is), S({
            key: 0,
            to: t(T).to,
            class: [t(e).VTag, t(x)],
            href: o.tag === "a" ? o.href : void 0
          }, _.$attrs), {
            default: c(() => [m(_.$slots, "iconBefore", {}, () => [o.iconBefore ? (n(), i(d, {
              key: 0,
              name: o.iconBefore,
              size: o.iconSize,
              class: s(t(e).iconBefore)
            }, null, 8, ["name", "size", "class"])) : o.iconContent ? (n(), f("span", {
              key: 1,
              class: s([t(e).icon, t(e).iconBefore]),
              innerHTML: o.iconContent
            }, null, 10, K)) : o.iconImage ? (n(), i(w, {
              key: 2,
              class: s([t(e).icon, t(e).iconBefore]),
              contain: "",
              width: 30,
              image: o.iconImage,
              alt: o.label
            }, null, 8, ["class", "image", "alt"])) : r("", !0)]), m(_.$slots, "default", {}, () => [h("span", {
              class: s(t(e).label)
            }, y(o.label), 3)]), m(_.$slots, "iconAfter", {}, () => [o.info ? (n(), i(k, {
              key: 0,
              text: o.description
            }, {
              activator: c(() => [p(d, {
                name: "info",
                size: o.iconSize,
                class: s(t(e).iconAfter)
              }, null, 8, ["size", "class"])]),
              _: 1
            }, 8, ["text"])) : o.infoTooltip ? (n(), i(j, {
              key: 1,
              "tooltip-modal": "",
              "is-close-footer": ""
            }, {
              content: c(() => [h("div", {
                class: s(t(e).modalContent)
              }, [p(J, {
                "info-tooltip": o.infoTooltip
              }, null, 8, ["info-tooltip"])], 2)]),
              default: c(() => [p(k, {
                disabled: t(g),
                hoverable: "",
                "hint-props": {
                  image: o.infoTooltip?.image,
                  title: o.infoTooltip?.label,
                  text: o.infoTooltip?.description
                },
                "max-width": "22rem"
              }, {
                activator: c(() => [p(d, {
                  name: "info",
                  size: o.iconSize,
                  class: s([t(e).iconAfter, t(e)._desktop])
                }, null, 8, ["size", "class"])]),
                _: 1
              }, 8, ["disabled", "hint-props"]), p(d, {
                name: "info",
                size: o.iconSize,
                class: s([t(e).iconAfter, t(e)._mobile])
              }, null, 8, ["size", "class"])]),
              _: 1
            })) : (n(), f(W, {
              key: 2
            }, [o.iconAfter ? (n(), i(d, {
              key: 0,
              name: o.iconAfter,
              size: o.iconSize,
              class: s(t(e).iconAfter),
              onClick: V
            }, null, 8, ["name", "size", "class"])) : r("", !0)], 64))])]),
            _: 3
          }, 16, ["to", "class", "href"]))]),
          _: 3
        })
      }
    }
  }),
  U = "_VTag_12h9o_15",
  X = "__small_12h9o_27",
  Y = "_icon_12h9o_38",
  Z = "__medium_12h9o_42",
  oo = "__xs_12h9o_62",
  eo = "__default_12h9o_80",
  to = "_iconBefore_12h9o_84",
  so = "_iconAfter_12h9o_87",
  no = "__transparent_12h9o_90",
  ao = "__secondary_12h9o_108",
  io = "__opacity_12h9o_116",
  lo = "__grey_12h9o_125",
  _o = "__white_12h9o_135",
  co = "__success_12h9o_143",
  ro = "__error_12h9o_151",
  po = "__chips_12h9o_162",
  fo = "__disabled_12h9o_181",
  uo = "__round_12h9o_210",
  mo = "__equal_12h9o_213",
  ho = "_label_12h9o_219",
  yo = "__mobile_12h9o_239",
  bo = "__desktop_12h9o_248",
  go = "_modalContent_12h9o_258",
  To = {
    VTag: U,
    _small: X,
    icon: Y,
    _medium: Z,
    _xs: oo,
    _default: eo,
    iconBefore: to,
    iconAfter: so,
    _transparent: no,
    "_transparent-white": "__transparent-white_12h9o_100",
    _secondary: ao,
    _opacity: io,
    _grey: lo,
    _white: _o,
    _success: co,
    _error: ro,
    _chips: po,
    "_grey-stroke": "__grey-stroke_12h9o_165",
    _disabled: fo,
    "_border-default": "__border-default_12h9o_195",
    "_border-primary": "__border-primary_12h9o_198",
    "_border-secondary": "__border-secondary_12h9o_201",
    "_border-tertiary": "__border-tertiary_12h9o_204",
    _round: uo,
    _equal: mo,
    label: ho,
    _mobile: yo,
    _desktop: bo,
    modalContent: go
  },
  ko = {
    $style: To
  },
  Co = v(Q, [
    ["__cssModules", ko]
  ]),
  vo = Object.freeze(Object.defineProperty({
    __proto__: null,
    default: Co
  }, Symbol.toStringTag, {
    value: "Module"
  }));
export {
  J as T, vo as V, Co as _
};