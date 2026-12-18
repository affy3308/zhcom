import k from "./FFb1ww2e.js";
import {
  d as C,
  E as s,
  R as M,
  a as f,
  v as b,
  k as T,
  b as d,
  n as o,
  g as t,
  e as g,
  t as u,
  c as B,
  f as H,
  o as a,
  u as O,
  h as i,
  i as V
} from "./DYg5hYBM.js";
const D = C({
    __name: "HeaderSelect",
    props: {
      modalTitle: {
        default: ""
      },
      label: {
        default: ""
      },
      value: {
        default: ""
      },
      specs: {},
      withTooltip: {
        type: Boolean,
        default: !0
      },
      mobileModal: {
        type: Boolean,
        default: !1
      },
      modalOption: {
        default: () => ({})
      },
      buttonOption: {
        default: () => ({
          size: "custom",
          color: f.Tertiary,
          border: !1,
          theme: M.Dark
        })
      },
      iconRightOption: {
        default: () => ({
          name: "arrow-down-fill",
          size: s.Large
        })
      },
      title: {},
      titleMobile: {},
      titleMobileTwo: {
        default: ""
      },
      size: {
        default: "large"
      },
      hasPadding: {
        type: Boolean,
        default: !0
      },
      isFlex: {
        type: Boolean,
        default: !1
      }
    },
    emits: ["update:model-value"],
    setup(n, {
      emit: h
    }) {
      const e = n,
        v = h,
        l = O(),
        r = b(s.Large),
        p = b(!1),
        w = i(() => [{
          [l[`_${e.size}`]]: e.size,
          [l._flex]: e.isFlex
        }]),
        z = i(() => p.value ? e.titleMobile : e.title),
        y = i(() => ({
          title: e.modalTitle,
          autoHeight: !0,
          swipeClose: !0,
          isClose: !1,
          animation: "slide_bottom",
          align: "bottom",
          sizeOption: r
        })),
        _ = i(() => e.specs?.length === 1);
      return T(c => {
        r.value = c ? s.Small : s.Large, p.value = c
      }, "isMobile"), (c, m) => {
        const x = k;
        return a(), d("div", {
          class: o([t(l).HeaderSelect, t(w)])
        }, [g("div", {
          class: o(t(l).title)
        }, u(t(z)), 3), g("div", {
          class: o(t(l).row)
        }, [n.titleMobileTwo ? (a(), d("span", {
          key: 0,
          class: o([t(l).title, t(l)._mobile])
        }, u(n.titleMobileTwo), 3)) : t(_) ? (a(), d("span", {
          key: 1,
          class: o([t(l).singleValue, t(l)[`_${e.size}`]])
        }, u(e.label), 3)) : t(_) ? H("", !0) : (a(), B(x, {
          key: 2,
          class: o(t(l).dropdown),
          value: e.value,
          specs: e.specs,
          color: t(f).Primary,
          "button-option": e.buttonOption,
          "size-label": e.size,
          "icon-right-option": e.iconRightOption,
          "modal-option": t(y),
          position: "right",
          label: e.label,
          "additional-label-filter": () => "",
          "dropdown-width": "24.4rem",
          "is-close-footer": "",
          size: t(r),
          "has-padding": e.hasPadding,
          "onUpdate:modelValue": m[0] || (m[0] = S => v("update:model-value", S))
        }, null, 8, ["class", "value", "specs", "color", "button-option", "size-label", "icon-right-option", "modal-option", "label", "size",
          "has-padding"
        ]))], 2)], 2)
      }
    }
  }),
  E = "_HeaderSelect_7sphr_15",
  $ = "__medium_7sphr_19",
  L = "_title_7sphr_19",
  P = "_singleValue_7sphr_20",
  R = "__large_7sphr_44",
  F = "__small_7sphr_60",
  N = "__flex_7sphr_77",
  A = "__mobile_7sphr_86",
  U = "_row_7sphr_98",
  j = {
    HeaderSelect: E,
    _medium: $,
    title: L,
    singleValue: P,
    _large: R,
    _small: F,
    _flex: N,
    _mobile: A,
    row: U
  },
  q = {
    $style: j
  },
  J = V(D, [
    ["__cssModules", q]
  ]);
export {
  J as H
};