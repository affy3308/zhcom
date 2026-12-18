import {
  d as m,
  o as l,
  b as o,
  n as a,
  t as u,
  f as p,
  i as _,
  l as d,
  a2 as f,
  w as c,
  ab as b
} from "./DYg5hYBM.js";
const y = m({
    __name: "CardContentDescription",
    props: {
      title: {
        default: ""
      },
      subtitle: {
        default: ""
      }
    },
    setup(n) {
      const e = n;
      return (t, i) => (l(), o("div", {
        class: a(t.$style.CardContentDescription)
      }, [e.title ? (l(), o("p", {
        key: 0,
        class: a(t.$style.title)
      }, u(e.title), 3)) : p("", !0), e.subtitle ? (l(), o("p", {
        key: 1,
        class: a(t.$style.subtitle)
      }, u(e.subtitle), 3)) : p("", !0)], 2))
    }
  }),
  $ = "_CardContentDescription_aathv_15",
  v = "_title_aathv_29",
  M = "_subtitle_aathv_40",
  V = {
    CardContentDescription: $,
    title: v,
    subtitle: M
  },
  D = {
    $style: V
  },
  k = _(y, [
    ["__cssModules", D]
  ]),
  S = m({
    __name: "CardModalSteps",
    props: {
      modelValue: {
        type: Boolean,
        default: !1
      },
      title: {
        default: ""
      },
      subtitle: {
        default: ""
      }
    },
    emits: ["update:modelValue"],
    setup(n, {
      emit: e
    }) {
      const t = n,
        i = e;
      return (C, s) => (l(), o("div", {
        class: a(C.$style.CardModalSteps)
      }, [d(f, {
        "model-value": t.modelValue,
        "overlay-color": "#13131433",
        animation: "slide_bottom",
        align: "bottom",
        "onUpdate:modelValue": s[1] || (s[1] = r => i("update:modelValue", r))
      }, {
        default: c(() => [d(b, {
          "swipe-close": "",
          "is-close": !1,
          "is-close-footer": "",
          title: "Ход строительства",
          onClose: s[0] || (s[0] = r => i("update:modelValue", !1))
        }, {
          default: c(() => [d(k, {
            title: t.title,
            subtitle: t.subtitle
          }, null, 8, ["title", "subtitle"])]),
          _: 1
        })]),
        _: 1
      }, 8, ["model-value"])], 2))
    }
  }),
  w = {},
  B = {
    $style: w
  },
  h = _(S, [
    ["__cssModules", B]
  ]);
export {
  k as C, h as a
};