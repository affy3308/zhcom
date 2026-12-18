import {
  d as B,
  R as S,
  a as h,
  v,
  E as l,
  k as z,
  o,
  b as u,
  n,
  g as e,
  l as C,
  p as x,
  f as a,
  e as L,
  c as r,
  q as M,
  w as m,
  s as d,
  t as _,
  u as N,
  h as O,
  i as j
} from "./DYg5hYBM.js";
import {
  _ as V
} from "./BMM3Vo6i.js";
const $ = ["innerHTML"],
  w = ["innerHTML"],
  H = "Сбросить фильтры",
  R = "Заказать консультацию",
  D = B({
    __name: "EmptySection",
    props: {
      title: {},
      description: {
        default: ""
      },
      isReset: {
        type: Boolean,
        default: !0
      },
      image: {
        default: "/images/empty/empty.png"
      },
      isForm: {
        type: Boolean,
        default: !0
      },
      isBack: {
        type: Boolean,
        default: !1
      },
      buttonBackText: {
        default: ""
      },
      background: {
        type: Boolean,
        default: !0
      },
      buttonOption: {
        default: () => ({
          color: h.Tertiary,
          theme: S.Grey
        })
      }
    },
    emits: ["reset", "consultation", "back"],
    setup(t, {
      emit: f
    }) {
      const g = t,
        b = f,
        s = N(),
        i = v(l.Large),
        p = O(() => [{
          [s._background]: g.background
        }]);
      return z(k => {
        i.value = k ? l.Large : l.Medium
      }, "isDesktop"), (k, c) => {
        const T = x,
          y = M;
        return o(), u("div", {
          class: n([e(s).EmptySection, e(p)])
        }, [C(T, {
          class: n(e(s).image),
          width: 400,
          "no-lazy": "",
          "no-preview": "",
          alt: "Изображение",
          image: t.image
        }, null, 8, ["class", "image"]), t.title ? (o(), u("div", {
          key: 0,
          class: n(e(s).title),
          innerHTML: t.title
        }, null, 10, $)) : a("", !0), t.description ? (o(), u("div", {
          key: 1,
          class: n(e(s).description),
          innerHTML: t.description
        }, null, 10, w)) : a("", !0), L("div", {
          class: n([e(s).btns, "empty-section-buttons"])
        }, [t.isBack ? (o(), r(y, {
          key: 0,
          class: n(e(s).btn),
          size: e(i),
          theme: t.buttonOption.theme,
          color: t.buttonOption.color,
          onClick: c[0] || (c[0] = E => b("back"))
        }, {
          default: m(() => [d(_(t.buttonBackText), 1)]),
          _: 1
        }, 8, ["class", "size", "theme", "color"])) : a("", !0), t.isReset ? (o(), r(y, {
          key: 1,
          class: n(e(s).btn),
          size: e(i),
          theme: t.buttonOption.theme,
          color: t.buttonOption.color,
          onClick: c[1] || (c[1] = E => b("reset"))
        }, {
          default: m(() => [d(_(H))]),
          _: 1
        }, 8, ["class", "size", "theme", "color"])) : a("", !0), t.isForm ? (o(), r(V, {
          key: 2,
          class: n(e(s).btn),
          size: e(i)
        }, {
          default: m(() => [d(_(R))]),
          _: 1
        }, 8, ["class", "size"])) : a("", !0)], 2)], 2)
      }
    }
  }),
  F = "_EmptySection_12jl7_15",
  I = "__background_12jl7_33",
  X = "_title_12jl7_38",
  q = "_description_12jl7_64",
  A = "_btns_12jl7_89",
  G = "_image_12jl7_107",
  U = {
    EmptySection: F,
    _background: I,
    title: X,
    description: q,
    btns: A,
    image: G
  },
  J = {
    $style: U
  },
  Q = j(D, [
    ["__cssModules", J]
  ]);
export {
  Q as E
};