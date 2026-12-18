import {
  d as L,
  R as V,
  a as E,
  E as D,
  I as q,
  b as l,
  n as r,
  c as m,
  w as t,
  l as a,
  an as A,
  aI as M,
  o,
  e as h,
  F as N,
  G as I,
  t as u,
  g as C,
  W,
  f as d,
  bv as F,
  v as R,
  h as f,
  q as U,
  bz as G,
  i as P
} from "./DYg5hYBM.js";
import X from "./EtK0ZoPd.js";
import {
  S as j
} from "./CbqNsXiQ.js";
import "./05mxoqqU.js";
const H = {
    class: "share-links"
  },
  J = ["href", "onClick"],
  v = "Ссылка скопирована",
  K = L({
    __name: "ShareButton",
    props: {
      text: {
        default: "Поделиться"
      },
      isDropdown: {
        type: Boolean,
        default: !1
      },
      size: {
        default: D.Large
      },
      color: {
        default: E.Tertiary
      },
      theme: {
        default: V.Light
      }
    },
    setup(c) {
      const e = c,
        _ = R(!1),
        i = f(() => typeof window < "u" ? window.location.href : ""),
        T = f(() => typeof document < "u" ? document.title : "Поделиться"),
        {
          copyTextToClipboard: k
        } = G(),
        {
          $device: $
        } = q(),
        g = f(() => [{
          label: "Скопировать ссылку",
          shortLabel: "Буфер обмена",
          icon: "mock-link-m",
          onClick: () => {
            k(i.value)
          }
        }, {
          label: "Отправить в Telegram",
          shortLabel: "Telegram",
          link: `https://telegram.me/share/url?text=${T.value}&url=${i.value}`,
          icon: "Telegram"
        }, {
          label: "Отправить в WhatsApp",
          shortLabel: "WhatsApp",
          link: `https://wa.me/?text=${i.value}`,
          icon: "mock-whatsapp"
        }, {
          label: "Отправить на почту",
          shortLabel: "Почта",
          icon: "mock-mail"
        }]);

      function x(n) {
        k(i.value), !$.isDesktop && (n.stopPropagation(), _.value = !0)
      }
      return (n, b) => {
        const p = W,
          y = U,
          S = X,
          w = M,
          B = F,
          z = A;
        return o(), l("div", {
          class: r(n.$style.ShareButton)
        }, [c.isDropdown ? (o(), m(S, {
          key: 0,
          "close-on-click": "",
          position: "right",
          class: r(n.$style.dropdown)
        }, {
          trigger: t(() => [a(y, {
            equal: !c.text,
            size: e.size,
            color: e.color,
            theme: e.theme,
            onClick: x
          }, {
            default: t(() => [a(p, {
              name: "share"
            }), e.text ? (o(), l("span", {
              key: 0,
              class: r(n.$style.btnText)
            }, u(e.text), 3)) : d("", !0)]),
            _: 1
          }, 8, ["equal", "size", "color", "theme"])]),
          content: t(() => [h("div", H, [(o(!0), l(N, null, I(C(g), s => (o(), l("a", {
            key: s.label,
            class: r([n.$style.link, "share-link"]),
            href: s.link,
            target: "_blank",
            rel: "noopener noreferrer",
            onClick: oe => s?.onClick?.()
          }, [a(p, {
            name: s.icon
          }, null, 8, ["name"]), h("span", null, u(s.label), 1)], 10, J))), 128))])]),
          _: 1
        }, 8, ["class"])) : (o(), m(w, {
          key: 1,
          "is-popover": ""
        }, {
          activator: t(() => [a(y, {
            equal: !c.text,
            size: e.size,
            color: e.color,
            theme: e.theme,
            onClick: x
          }, {
            default: t(() => [a(p, {
              name: "share"
            }), e.text ? (o(), l("span", {
              key: 0,
              class: r(n.$style.btnText)
            }, u(e.text), 3)) : d("", !0)]),
            _: 1
          }, 8, ["equal", "size", "color", "theme"])]),
          hintContent: t(() => [h("span", null, u(v))]),
          _: 1
        })), a(z, null, {
          default: t(() => [a(B, {
            to: "#app"
          }, {
            default: t(() => [C(_) ? (o(), m(j, {
              key: 0,
              text: v,
              "icon-name": "checkbox",
              onClose: b[0] || (b[0] = s => _.value = !1)
            })) : d("", !0)]),
            _: 1
          })]),
          _: 1
        })], 2)
      }
    }
  }),
  O = "_ShareButton_1707a_15",
  Q = "_link_1707a_20",
  Y = "_btnText_1707a_40",
  Z = "_content_1707a_48",
  ee = {
    ShareButton: O,
    link: Q,
    btnText: Y,
    content: Z
  },
  te = {
    $style: ee
  },
  re = P(K, [
    ["__cssModules", te]
  ]);
export {
  re as
  default
};