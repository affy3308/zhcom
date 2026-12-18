import {
  d as b,
  O as $,
  B as V,
  D as k,
  o as r,
  b as c,
  n as o,
  e as a,
  t as v,
  F as C,
  G as g,
  l as x,
  aI as B,
  g as m,
  S as I,
  w as E,
  v as u,
  h as N,
  i as P
} from "./DYg5hYBM.js"; /* empty css        */
import {
  S as K
} from "./S6Jkq2uJ.js";
import {
  E as f,
  P as L
} from "./DjZMmgTU.js";
const M = {
    class: "swiper-wrapper"
  },
  T = ["onClickCapture"],
  A = "Этаж",
  D = b({
    __name: "VisualFloorsSwitch",
    props: {
      floors: {},
      activeFloor: {
        type: [String, Number, Boolean, null, Array]
      },
      postFixKey: {
        default: () => f.commercial
      }
    },
    emits: ["on-floor-click"],
    setup(s, {
      emit: _
    }) {
      const p = _,
        d = u(0),
        n = u(null),
        l = u(null),
        h = N(() => L[s.postFixKey ?? f.commercial]);
      $(() => s.activeFloor, () => {
        const e = s.floors.findIndex(i => i.value === s.activeFloor);
        l.value && l.value.slideTo(e)
      }), V(() => {
        w()
      }), k(() => {
        l.value && l.value.destroy(!0, !1)
      });

      function w() {
        const e = {
          slidesPerView: "auto",
          speed: 500,
          direction: "vertical",
          centeredSlides: s.floors.length > 10,
          initialSlide: s.floors.findIndex(i => i.value === s.activeFloor)
        };
        n.value && (l.value = new K(n.value, e), d.value = l.value.realIndex, l.value.on("slideChange", () => {
          d.value = l.value?.realIndex || 0
        }))
      }

      function y(e) {
        p("on-floor-click", s.floors[e].value)
      }
      return (e, i) => {
        const F = B;
        return r(), c("div", {
          class: o(e.$style.VisualFloorsSwitch)
        }, [a("p", {
          class: o(e.$style.label)
        }, v(A), 2), a("div", {
          ref_key: "sliderRef",
          ref: n,
          class: o([e.$style.slider, "swiper swiper-vertical"])
        }, [a("div", M, [(r(!0), c(C, null, g(s.floors, (t, S) => (r(), c("div", {
          key: `key-floor-${t.value}`,
          class: o([
            [e.$style.slide, {
              [e.$style._active]: Number(t.value) === s.activeFloor
            }], "swiper-slide"
          ]),
          onClickCapture: Q => y(S)
        }, [x(F, {
          "right-to-activator": "",
          right: "",
          "hint-props": {
            title: `${t.count} ${m(I)(t.count,m(h))} в продаже`
          }
        }, {
          activator: E(() => [a("div", {
            class: o(e.$style.number)
          }, v(t.label), 3)]),
          _: 2
        }, 1032, ["hint-props"])], 42, T))), 128))])], 2)], 2)
      }
    }
  }),
  O = "_VisualFloorsSwitch_6suu5_15",
  R = "_label_6suu5_22",
  z = "_slider_6suu5_29",
  G = "_slide_6suu5_29",
  U = "__active_6suu5_44",
  X = "_number_6suu5_44",
  j = "_title_6suu5_53",
  q = "__disabled_6suu5_57",
  H = {
    VisualFloorsSwitch: O,
    label: R,
    slider: z,
    slide: G,
    _active: U,
    number: X,
    title: j,
    _disabled: q
  },
  J = {
    $style: H
  },
  se = P(D, [
    ["__cssModules", J]
  ]);
export {
  se as V
};