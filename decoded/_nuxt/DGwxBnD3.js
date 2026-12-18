import {
  d as k,
  B,
  ao as C,
  b as M,
  e as i,
  N as d,
  g as e,
  aE as m,
  Q as v,
  n as c,
  v as f,
  aR as R,
  z as l,
  o as W,
  l as h,
  w as b,
  W as N,
  u as O,
  h as S,
  q as U,
  i as q
} from "./DYg5hYBM.js";
import {
  u as z
} from "./CcqFabbn.js";
import "./05mxoqqU.js";
const E = ["aria-expanded"],
  K = k({
    __name: "VAccordionItem",
    props: {
      theme: {
        default: "light"
      },
      color: {
        default: "primary"
      },
      shadow: {
        type: Boolean
      }
    },
    setup(g, {
      expose: w
    }) {
      const a = g,
        n = O(),
        o = f(!1),
        _ = R(),
        p = f(void 0),
        A = l("vAccordionRegister"),
        x = l("vAccordionUnregister"),
        y = l("vAccordionSetOpen"),
        $ = S(() => [{
          [n._expanded]: o.value,
          [n[`_${a.theme}`]]: a.theme,
          [n[`_${a.color}`]]: a.color,
          [n._shadow]: a.shadow
        }]);
      B(() => {
        A(_)
      }), C(() => {
        x(_)
      }), w({
        toggle: r
      });

      function r(s) {
        s !== o.value && (o.value = s, y(_, o.value));
        const {
          animate: t
        } = z({
          element: p.value,
          isActive: o.value
        });
        t()
      }
      return (s, t) => {
        const V = N,
          I = U;
        return W(), M("div", {
          class: c([e(n).VAccordionItem, e($)])
        }, [i("div", {
          class: c(e(n).header),
          role: "button",
          tabindex: "0",
          "aria-expanded": e(o),
          onClick: t[0] || (t[0] = u => r(!e(o))),
          onKeydown: [t[1] || (t[1] = m(v(u => r(!e(o)), ["prevent"]), ["enter"])), t[2] || (t[2] = m(v(u => r(!e(o)), ["prevent"]), ["space"]))]
        }, [d(s.$slots, "header-content", {
          open: e(o)
        }), d(s.$slots, "header-icon", {
          open: e(o)
        }, () => [h(I, {
          color: "tertiary",
          tag: "span",
          "aria-hidden": "true",
          border: "",
          equal: "",
          rounded: ""
        }, {
          default: b(() => [h(V, {
            class: c(e(n).icon),
            name: "arrow-down-fill"
          }, null, 8, ["class"])]),
          _: 1
        })])], 42, E), i("div", {
          ref_key: "contentRef",
          ref: p,
          class: c(e(n).contentWrap)
        }, [i("div", {
          class: c([e(n).content, "accordionItem_content"])
        }, [d(s.$slots, "default")], 2)], 2)], 2)
      }
    }
  }),
  j = "_VAccordionItem_op6i0_15",
  H = "__expanded_op6i0_37",
  L = "_icon_op6i0_37",
  Q = "__shadow_op6i0_40",
  D = "__light_op6i0_48",
  F = "__primary_op6i0_48",
  G = "__dark_op6i0_55",
  J = "__clear_op6i0_65",
  P = "_header_op6i0_71",
  T = "_content_op6i0_78",
  X = "__menu_op6i0_84",
  Y = "_contentWrap_op6i0_114",
  Z = {
    VAccordionItem: j,
    _expanded: H,
    icon: L,
    _shadow: Q,
    _light: D,
    _primary: F,
    _dark: G,
    _clear: J,
    header: P,
    content: T,
    _menu: X,
    contentWrap: Y
  },
  ee = {
    $style: Z
  },
  se = q(K, [
    ["__cssModules", ee]
  ]);
export {
  se as
  default
};