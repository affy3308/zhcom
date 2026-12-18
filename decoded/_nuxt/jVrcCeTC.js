const __vite__mapDeps = (i, m = __vite__mapDeps, d = (m.f || (m.f = ["./Be55Jafu.js", "./DYg5hYBM.js", "./05mxoqqU.js", "./entry.Dqy4xDL9.css",
  "./NavigationCircle.DHcZ9ah2.css"
]))) => i.map(i => d[i]);
import {
  d as O,
  v as w,
  E as h,
  ak as T,
  O as F,
  B as $,
  D as A,
  k as L,
  b as v,
  n as l,
  g as e,
  e as f,
  F as W,
  G as q,
  N as D,
  f as d,
  c as _,
  q as U,
  y as B,
  A as G,
  o as n,
  l as Z,
  w as X,
  m as j,
  az as S,
  a1 as H,
  R as J,
  a as K,
  U as Q,
  V as Y,
  u as ee,
  h as se,
  C as ae,
  i as te
} from "./DYg5hYBM.js";
import {
  u as ie
} from "./ohxVmN6G.js";
import {
  g as le
} from "./CGr6UNLw.js";
import {
  M as oe
} from "./B2Gox_-q.js";
import {
  N as ne
} from "./CxVDg4Ni.js";
import {
  V as re
} from "./Lri0vWZ2.js";
const de = {
    class: "swiper-wrapper"
  },
  ue = O({
    __name: "ImagesSlider",
    props: {
      slides: {},
      autoPlay: {
        type: Boolean,
        default: !1
      },
      sizes: {
        default: "mobile:100vw tablet:100vw laptop:100vw desktop:100vw"
      },
      controlsPosition: {
        default: "top"
      },
      openOnIndex: {
        type: Boolean,
        default: !0
      },
      isZoom: {
        type: Boolean,
        default: !0
      },
      contain: {
        type: Boolean,
        default: !1
      },
      navigationParams: {
        default: () => ({})
      },
      isFixedImage: {
        type: Boolean,
        default: !1
      },
      alt: {
        default: ""
      },
      isVisibleBullets: {
        type: Boolean,
        default: !1
      },
      isCircleNavigation: {
        type: Boolean,
        default: !1
      },
      minWidthNav: {
        type: Boolean,
        default: !1
      },
      shadowBtn: {
        type: Boolean,
        default: !1
      },
      isFirstScreen: {
        type: Boolean,
        default: !1
      }
    },
    emits: ["openModal"],
    setup(s, {
      emit: k
    }) {
      const N = Q(() => Y(() => import("./Be55Jafu.js"), __vite__mapDeps([0, 1, 2, 3, 4]), import.meta.url)),
        t = s,
        I = k,
        a = ee(),
        g = w(h.Medium),
        u = B("sliderRef"),
        b = B("navigationRef"),
        z = {
          slidesPerView: 1,
          allowTouchMove: !0,
          spaceBetween: 8,
          autoplay: !1
        },
        {
          activeIndex: r,
          handleInitSlider: M,
          destroySlider: V,
          slider: y
        } = ie(G(() => t.slides), {
          sliderRef: u,
          navigationRef: b
        }, z),
        p = w(!1),
        P = se(() => [{
          [a[`_${t.controlsPosition}`]]: t.controlsPosition,
          [a._bullets]: t.isVisibleBullets,
          [a._navCircle]: t.isCircleNavigation,
          [a._minWidth]: t.minWidthNav,
          [a._shadow]: t.shadowBtn
        }]);

      function E() {
        const i = r.value ?? 0,
          o = t.slides?.[i]?.image,
          c = t.openOnIndex ? i : o;
        I("openModal", c)
      }

      function x() {
        if (!p.value || !u.value) return;
        const i = u.value.querySelectorAll(".swiper-slide"),
          o = r.value;
        [o - 1, o + 1].forEach(c => {
          i[c]?.querySelector('img[loading="lazy"]')?.removeAttribute("loading")
        })
      }
      const {
        stop: R
      } = T(u, ([i]) => {
        i?.isIntersecting && (p.value = !0, x(), R())
      });
      return F(r, x), $(async () => {
        await ae(), M()
      }), A(() => {
        y.value && V()
      }), L(i => {
        g.value = i ? h.Medium : h.Small
      }, "isDesktop"), (i, o) => {
        const c = U;
        return n(), v("div", {
          class: l([e(a).ImagesSlider, e(P)])
        }, [f("div", {
          ref_key: "sliderRef",
          ref: u,
          class: l(["swiper-container", e(a).slider])
        }, [f("div", de, [(n(!0), v(W, null, q(t.slides, (C, m) => (n(), v("div", {
          key: `slide_${m}`,
          class: l([e(a).slide, "swiper-slide"])
        }, [f("div", {
          class: l(e(a).slide)
        }, [Z(H, {
          name: "fade-fast"
        }, {
          default: X(() => [C.image ? (n(), _(oe, j({
              key: `image-${m}`
            }, {
              ref_for: !0
            }, e(le)(t.isFirstScreen && m === 0, !0), {
              preload: t.isFirstScreen && m === 0,
              image: C.image,
              sizes: s.sizes,
              class: e(a).image,
              "slide-index": m,
              alt: t.alt || e(S).IMAGE,
              contain: s.contain,
              "is-fixed-image": s.isFixedImage
            }), null, 16, ["preload", "image", "sizes", "class", "slide-index", "alt", "contain", "is-fixed-image"])) :
            d("", !0)
          ]),
          _: 2
        }, 1024)], 2)], 2))), 128))])], 2), f("div", {
          class: l([e(a).controls, "base-image-slider__controls"])
        }, [i.$slots.buttons ? (n(), v("div", {
          key: 0,
          class: l(e(a).buttons)
        }, [D(i.$slots, "buttons")], 2)) : d("", !0), f("div", {
          class: l(e(a).buttonsNav)
        }, [s.isZoom ? (n(), _(c, {
          key: 0,
          color: e(K).Tertiary,
          theme: e(J).Grey,
          size: e(g),
          class: l(e(a).zoom),
          equal: "",
          rounded: "",
          "prefix-icon": "fullscreen",
          "aria-label": e(S).FULLSCREEN,
          onClick: E
        }, null, 8, ["color", "theme", "size", "class", "aria-label"])) : d("", !0), s.slides?.length > 1 ? (n(), _(ne, {
          key: 1,
          ref_key: "navigationRef",
          ref: b,
          class: l(e(a).navigation),
          max: s.slides && s.slides.length - 1,
          index: e(r),
          "show-count": "",
          size: e(g),
          border: s.navigationParams?.border
        }, null, 8, ["class", "max", "index", "size", "border"])) : d("", !0)], 2)], 2), s.slides?.length > 1 && s.isCircleNavigation ? (n(), _(e(
        N), {
          key: 0,
          ref_key: "navigationRef",
          ref: b,
          class: l([e(a).navigationCircle, "base-image-slider__controls"]),
          max: s.slides && s.slides.length - 1,
          index: e(r),
          size: e(g),
          onNext: o[0] || (o[0] = () => e(y).slideNext()),
          onPrev: o[1] || (o[1] = () => e(y).slidePrev())
        }, null, 8, ["class", "max", "index", "size"])) : d("", !0), s.isVisibleBullets && s.slides?.length > 1 ? (n(), _(re, {
          key: 1,
          "slides-length": s.slides.length,
          "current-index": e(r),
          theme: "dark",
          min: 0,
          max: s.slides.length - 1,
          class: l(e(a).bullets)
        }, null, 8, ["slides-length", "current-index", "max", "class"])) : d("", !0)], 2)
      }
    }
  }),
  ce = "_ImagesSlider_1usra_15",
  me = "__top_1usra_22",
  fe = "_controls_1usra_22",
  _e = "__bottom_1usra_37",
  ge = "__bullets_1usra_53",
  ve = "_bullets_1usra_53",
  be = "_navigation_1usra_73",
  ye = "__navCircle_1usra_77",
  he = "_navigationCircle_1usra_77",
  pe = "__minWidth_1usra_97",
  xe = "__shadow_1usra_105",
  Ce = "_slider_1usra_124",
  we = "_buttons_1usra_141",
  Be = "_buttonsNav_1usra_147",
  Se = "_slide_1usra_124",
  ke = {
    ImagesSlider: ce,
    _top: me,
    controls: fe,
    _bottom: _e,
    _bullets: ge,
    bullets: ve,
    navigation: be,
    _navCircle: ye,
    navigationCircle: he,
    _minWidth: pe,
    _shadow: xe,
    slider: Ce,
    buttons: we,
    buttonsNav: Be,
    slide: Se
  },
  Ne = {
    $style: ke
  },
  Re = te(ue, [
    ["__cssModules", Ne]
  ]);
export {
  Re as I
};