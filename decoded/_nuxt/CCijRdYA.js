import {
  d as b,
  k as _,
  b as h,
  n as d,
  e as r,
  aE as y,
  Q as C,
  g as e,
  N as c,
  l as f,
  a2 as g,
  w as u,
  v,
  o as $,
  ab as k,
  h as m,
  az as B,
  x as W,
  i as w
} from "./DYg5hYBM.js";
const z = ["role", "tabindex", "aria-label"],
  N = b({
    __name: "TooltipWithModal",
    props: {
      modal: {
        type: Boolean,
        default: !0
      },
      modalTitle: {
        default: ""
      },
      tooltipModal: {
        type: Boolean,
        default: !1
      },
      isCloseFooter: {
        type: Boolean,
        default: !1
      },
      paddingFooterSize: {
        default: "large"
      }
    },
    setup(p) {
      const t = p,
        s = v(!1),
        a = v(!1),
        i = m(() => t.modal && s.value),
        M = m(() => W(t.modalTitle || "") || B.HINT),
        n = o => {
          t.modal && s.value && (o.preventDefault(), o.stopPropagation(), a.value = !0)
        };
      return _(o => {
        s.value = !o
      }, "isDesktop"), (o, l) => ($(), h("div", {
        class: d(o.$style.TooltipWithModal)
      }, [r("div", {
        class: d(o.$style.tooltip),
        role: e(i) ? "button" : void 0,
        tabindex: e(i) ? 0 : void 0,
        "aria-label": e(i) ? e(M) : void 0,
        onClick: C(n, ["stop", "prevent"]),
        onTouchstart: n,
        onKeydown: y(n, ["enter"])
      }, [c(o.$slots, "default")], 42, z), f(g, {
        "tooltip-modal": p.tooltipModal,
        "model-value": e(a),
        animation: "slide_bottom",
        align: "bottom",
        "onUpdate:modelValue": l[1] || (l[1] = T => a.value = !1)
      }, {
        default: u(() => [f(k, {
          ref: "contentRef",
          "data-tooltip-modal": "",
          "swipe-close": "",
          "is-close-footer": t.isCloseFooter,
          "padding-footer-size": t.paddingFooterSize,
          "is-center-title": !1,
          "is-close": !1,
          title: t.modalTitle,
          onClose: l[0] || (l[0] = T => a.value = !1)
        }, {
          default: u(() => [r("div", {
            class: d(o.$style.content)
          }, [c(o.$slots, "content")], 2)]),
          _: 3
        }, 8, ["is-close-footer", "padding-footer-size", "title"])]),
        _: 3
      }, 8, ["tooltip-modal", "model-value"])], 2))
    }
  }),
  F = "_TooltipWithModal_1h9bp_15",
  S = "_tooltip_1h9bp_19",
  V = "_content_1h9bp_23",
  A = {
    TooltipWithModal: F,
    tooltip: S,
    content: V
  },
  D = {
    $style: A
  },
  O = w(N, [
    ["__cssModules", D]
  ]);
export {
  O as T
};