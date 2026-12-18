import {
  d as y,
  by as n,
  E as m,
  c as C,
  aI as x,
  n as a,
  g as t,
  w as f,
  o as v,
  e as b,
  l as H,
  bz as h,
  u as T,
  h as l,
  W as B,
  i as z
} from "./DYg5hYBM.js";
const M = ["aria-label"],
  g = y({
    __name: "CopyButton",
    props: {
      icon: {
        default: "copy-empty"
      },
      size: {
        default: m.Medium
      },
      hoverText: {
        default: n.COPY
      },
      btnTextDone: {
        default: n.COPIED
      },
      isModal: {
        type: Boolean,
        default: !1
      },
      isHoverHint: {
        type: Boolean,
        default: !0
      },
      textCopy: {}
    },
    setup(o) {
      const e = o,
        {
          isCopied: c,
          copyTextToClipboard: p
        } = h(),
        s = T(),
        u = l(() => e.isModal ? "#my-modal-content" : "#app"),
        _ = l(() => c.value || !e.isHoverHint ? e.btnTextDone : e.hoverText);
      return (P, i) => {
        const d = B,
          r = x;
        return v(), C(r, {
          text: t(_),
          attach: t(u),
          "hide-on-click": !1,
          disabled: !e.isHoverHint,
          active: !e.isHoverHint && t(c),
          "single-line": !e.isHoverHint,
          class: a(t(s).CopyBtn)
        }, {
          activator: f(() => [b("button", {
            class: a(t(s).copy),
            type: "button",
            "aria-label": t(n).COPY,
            onClick: i[0] || (i[0] = S => t(p)(o.textCopy))
          }, [H(d, {
            name: o.icon,
            class: a(t(s).icon),
            size: "custom"
          }, null, 8, ["name", "class"])], 10, M)]),
          _: 1
        }, 8, ["text", "attach", "disabled", "active", "single-line", "class"])
      }
    }
  }),
  D = "_icon_13zgh_15",
  E = "_copy_13zgh_29",
  k = {
    icon: D,
    copy: E
  },
  O = {
    $style: k
  },
  I = z(g, [
    ["__cssModules", O]
  ]);
export {
  I as C
};