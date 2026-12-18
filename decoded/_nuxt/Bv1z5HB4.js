import {
  d as C,
  B as F,
  D as x,
  b as n,
  n as i,
  f,
  e as c,
  F as B,
  G as T,
  l as g,
  w as V,
  g as m,
  a2 as h,
  v,
  y as I,
  A as R,
  o as a,
  aE as y,
  Q as w,
  m as N,
  c as z,
  x as A,
  p as E,
  C as G,
  i as K
} from "./DYg5hYBM.js";
import {
  u as D
} from "./ohxVmN6G.js";
import {
  a as H
} from "./DXaGXnlD.js";
import {
  I as O
} from "./B6WKjoCW.js";
const P = ["innerHTML"],
  U = {
    class: "swiper-wrapper"
  },
  Q = ["aria-label", "onClick", "onKeydown"],
  j = C({
    __name: "FlatsStoriesList",
    props: {
      list: {
        default: () => []
      },
      title: {
        default: ""
      },
      isTitle: {
        type: Boolean,
        default: !1
      }
    },
    setup($) {
      const s = $,
        M = {
          spaceBetween: 12,
          slidesPerView: "auto"
        },
        o = v(!1),
        u = v(0),
        p = I("sliderRef"),
        {
          handleInitSlider: b,
          destroySlider: k
        } = D(R(() => s.list), {
          sliderRef: p
        }, {
          ...M
        });

      function r(e) {
        s.list.length && (u.value = e, o.value = !0)
      }

      function S(e) {
        const t = A(e || "");
        return t ? `Открыть историю «${t}»` : "Открыть историю"
      }
      return F(async () => {
        await G(), b()
      }), x(() => {
        k()
      }), (e, t) => {
        const L = E;
        return a(), n("div", {
          class: i(e.$style.FlatsStoriesList)
        }, [s.title && s.isTitle ? (a(), n("div", {
          key: 0,
          class: i(e.$style.titleMobile),
          innerHTML: s.title
        }, null, 10, P)) : f("", !0), c("div", {
          ref_key: "sliderRef",
          ref: p,
          class: i(["swiper-container", e.$style.slider])
        }, [c("div", U, [(a(!0), n(B, null, T(s.list, (l, d) => (a(), n("div", {
          key: l.id,
          class: i([e.$style.slide, "swiper-slide"]),
          role: "button",
          tabindex: "0",
          "aria-label": S(l.title),
          onClick: _ => r(d),
          onKeydown: [y(w(_ => r(d), ["prevent"]), ["enter"]), y(w(_ => r(d), ["prevent"]), ["space"])]
        }, [c("div", {
          class: i(e.$style.item)
        }, [g(L, N({
          ref_for: !0
        }, m(O).lazy, {
          class: e.$style.image,
          image: l.preview,
          sizes: "mobile:58px tablet:100px laptop:60px desktop:70px",
          alt: l.title
        }), null, 16, ["class", "image", "alt"])], 2)], 42, Q))), 128))])], 2), g(h, {
          "model-value": m(o),
          "onUpdate:modelValue": t[1] || (t[1] = l => o.value = !1)
        }, {
          default: V(() => [s.list && s.list.length ? (a(), z(H, {
            key: 0,
            list: s.list,
            "initial-index": m(u),
            onClose: t[0] || (t[0] = l => o.value = !1)
          }, null, 8, ["list", "initial-index"])) : f("", !0)]),
          _: 1
        }, 8, ["model-value"])], 2)
      }
    }
  }),
  q = "_FlatsStoriesList_m69g1_15",
  J = "_slider_m69g1_18",
  W = "_slide_m69g1_18",
  X = "_item_m69g1_25",
  Y = "_image_m69g1_34",
  Z = "_titleMobile_m69g1_40",
  ee = {
    FlatsStoriesList: q,
    slider: J,
    slide: W,
    item: X,
    image: Y,
    titleMobile: Z
  },
  se = {
    $style: ee
  },
  oe = K(j, [
    ["__cssModules", se]
  ]);
export {
  oe as F
};