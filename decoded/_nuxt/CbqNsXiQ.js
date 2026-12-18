import {
  d as M,
  B as b,
  D as w,
  o as n,
  b as S,
  n as o,
  e as a,
  c as i,
  W as k,
  f as m,
  t as f,
  q as B,
  g as _,
  E as $,
  a as x,
  w as N,
  s as V,
  l as g,
  y as v,
  bn as D,
  i as I
} from "./DYg5hYBM.js";
const T = M({
    __name: "ShareModal",
    props: {
      url: {
        default: ""
      },
      text: {
        default: ""
      },
      textButton: {
        default: ""
      },
      iconName: {
        default: ""
      },
      autoCloseDelay: {
        default: 5e3
      }
    },
    emits: ["close"],
    setup(e, {
      emit: p
    }) {
      const c = e,
        y = p,
        r = v("modalRef");
      let s = null;

      function h() {
        c.autoCloseDelay > 0 && (s = setTimeout(() => {
          l()
        }, c.autoCloseDelay))
      }

      function u() {
        s && (clearTimeout(s), s = null)
      }

      function l() {
        u(), y("close")
      }
      return b(() => {
        h(), D(r, () => {
          l()
        }, {
          ignore: ["[data-tooltip]", "[data-ignore-outside]"]
        })
      }), w(() => {
        u()
      }), (t, F) => {
        const d = k,
          C = B;
        return n(), S("div", {
          ref_key: "modalRef",
          ref: r,
          class: o(t.$style.ShareModal)
        }, [a("div", {
          class: o(t.$style.wrapperModal)
        }, [a("div", {
          class: o(t.$style.wrapper)
        }, [a("div", {
          class: o(t.$style.left)
        }, [e.iconName ? (n(), i(d, {
          key: 0,
          name: e.iconName
        }, null, 8, ["name"])) : m("", !0), a("p", {
          class: o(t.$style.text)
        }, f(e.text), 3)], 2), a("div", {
          class: o(t.$style.buttons)
        }, [e.url && e.textButton ? (n(), i(C, {
          key: 0,
          color: _(x).Secondary,
          class: o(t.$style.button),
          "full-width": "",
          size: _($).Small,
          to: e.url,
          target: "_blank",
          onClick: l
        }, {
          default: N(() => [V(f(e.textButton), 1)]),
          _: 1
        }, 8, ["color", "class", "size", "to"])) : m("", !0), a("button", {
          type: "button",
          class: o(t.$style.closeIcon),
          "aria-label": "Закрыть",
          onClick: l
        }, [g(d, {
          name: "close"
        })], 2)], 2)], 2)], 2)], 2)
      }
    }
  }),
  z = "_ShareModal_6dhtt_15",
  E = "_wrapperModal_6dhtt_26",
  R = "_wrapper_6dhtt_26",
  A = "_buttons_6dhtt_52",
  q = "_text_6dhtt_58",
  O = "_closeIcon_6dhtt_67",
  U = "_left_6dhtt_78",
  W = {
    ShareModal: z,
    wrapperModal: E,
    wrapper: R,
    buttons: A,
    text: q,
    closeIcon: O,
    left: U
  },
  j = {
    $style: W
  },
  H = I(T, [
    ["__cssModules", j]
  ]);
export {
  H as S
};