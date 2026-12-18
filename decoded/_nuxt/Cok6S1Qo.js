import {
  d as A,
  E as f,
  R as v,
  A as K,
  B as U,
  O as M,
  D as q,
  b as S,
  n as o,
  g as e,
  e as g,
  M as J,
  F as Q,
  G as X,
  c as x,
  f as z,
  y as D,
  o as d,
  m as Y,
  r as Z,
  u as G,
  h as l,
  C as F,
  i as j,
  k as ee,
  t as te,
  l as ie,
  v as O
} from "./DYg5hYBM.js";
import {
  u as se
} from "./ohxVmN6G.js";
import {
  S as le,
  L as ae
} from "./RoJee7PC.js";
import {
  V as oe
} from "./Lri0vWZ2.js";
import {
  P as ne
} from "./BRds-034.js";
import {
  N as re
} from "./CxVDg4Ni.js";
var w = (u => (u.Public = "public", u.Lot = "lot", u))(w || {});
const T = {
    desktop: {
      slidesPerView: 4,
      spaceBetween: 15
    },
    tablet: {
      slidesPerView: 2,
      spaceBetween: 12
    },
    mobile: {
      slidesPerView: 1,
      spaceBetween: 12
    }
  },
  de = {
    class: "swiper-wrapper"
  },
  ce = 768,
  pe = 1280,
  ue = A({
    __name: "SimilarSlider",
    props: {
      navigationIndex: {},
      slides: {},
      link: {
        default: ""
      },
      promoCard: {
        default: null
      },
      typeCard: {
        default: w.Public
      },
      cardTheme: {
        default: v.Light
      },
      sliderConfig: {},
      heightSlider: {
        default: f.Medium
      },
      sizeButton: {
        default: f.Medium
      },
      sizeTitle: {
        default: f.Medium
      },
      typeLot: {
        default: null
      },
      slidesPerView: {},
      showNavigation: {
        type: Boolean
      },
      noContainer: {
        type: Boolean,
        default: !1
      }
    },
    emits: ["changeIndex"],
    setup(u, {
      emit: i
    }) {
      const t = u,
        m = i,
        s = G(),
        _ = D("sliderRef"),
        y = D("navigationRef"),
        {
          slider: V,
          activeIndex: a,
          handleInitSlider: N,
          destroySlider: b,
          changeSlideByIndex: k
        } = se(K(() => t.slides), {
          sliderRef: _,
          navigationRef: y
        }, t.sliderConfig),
        $ = l(() => [{
          [s[`_${t.heightSlider}`]]: t.heightSlider
        }]),
        c = l(() => {
          const n = t.slides.map(r => ({
            typeSlide: "data",
            data: r
          }));
          if (!t.promoCard) return n;
          const B = {
            typeSlide: "promo",
            promo: t.promoCard
          };
          return [...n, B]
        }),
        C = l(() => c.value.length <= t.slidesPerView),
        p = l(() => {
          const {
            slidesPerView: n,
            spaceBetween: B,
            breakpoints: r
          } = t.sliderConfig, P = {
            slidesPerView: n,
            spaceBetween: B
          }, W = {
            ...P,
            ...r?.[ce]
          }, H = {
            ...W,
            ...r?.[pe]
          };
          return Object.fromEntries(Object.entries({
            mobile: P,
            tablet: W,
            desktop: H
          }).flatMap(([E, R]) => [
            [`--slides-${E}`, Number(R.slidesPerView) || 1],
            [`--gap-${E}`, `${Number(R.spaceBetween)||0}px`]
          ]))
        }),
        h = l(() => t.typeCard === w.Lot ? ae : ne),
        L = l(() => t.typeCard === w.Public ? {
          theme: t.cardTheme
        } : {});

      function I() {
        C.value || V.value || N()
      }
      return U(async () => {
        await F(), I()
      }), M(C, async n => {
        if (n) {
          b();
          return
        }
        await F(), I()
      }), q(() => {
        b()
      }), M(() => t.navigationIndex, n => {
        k(n)
      }), M(() => a.value, n => {
        m("changeIndex", n)
      }), (n, B) => (d(), S("div", {
        class: o([e(s).SimilarSlider, {
          container: !t.noContainer,
          [e(s)._noContainer]: t.noContainer
        }, e($)])
      }, [g("div", {
        class: o(e(s).sliderWrapper)
      }, [g("div", {
        ref_key: "sliderRef",
        ref: _,
        class: o(["swiper-container", e(s).slider]),
        style: J(e(p))
      }, [g("div", de, [(d(!0), S(Q, null, X(e(c), (r, P) => (d(), S("div", {
        key: `Slider_${P}`,
        class: o([e(s).slide, "swiper-slide"])
      }, [r.typeSlide === "promo" ? (d(), x(le, {
        key: 0,
        class: o(e(s).slide),
        item: r.promo,
        "size-button": t.sizeButton,
        "size-title": t.sizeTitle
      }, null, 8, ["class", "item", "size-button", "size-title"])) : r.typeSlide === "data" ? (d(), x(Z(e(h)), Y({
        key: 1,
        class: e(s).slide,
        data: r.data,
        link: t.link,
        type: t.typeLot
      }, {
        ref_for: !0
      }, e(L)), null, 16, ["class", "data", "link", "type"])) : z("", !0)], 2))), 128))])], 6)], 2), t.showNavigation && e(c)?.length > 1 ? (d(), x(
        oe, {
          key: 0,
          "slides-length": e(c).length,
          "current-index": e(a),
          theme: "dark",
          "slides-per-view": t.slidesPerView,
          min: 0,
          max: e(c).length - 1,
          class: o(e(s).bullets)
        }, null, 8, ["slides-length", "current-index", "slides-per-view", "max", "class"])) : z("", !0)], 2))
    }
  }),
  me = "_SimilarSlider_148zo_15",
  _e = "__noContainer_148zo_18",
  he = "__medium_148zo_22",
  ve = "_sliderWrapper_148zo_22",
  fe = "__large_148zo_35",
  ge = "_slider_148zo_22",
  Se = "_slide_148zo_22",
  we = "_bullets_148zo_98",
  ye = {
    SimilarSlider: me,
    _noContainer: _e,
    _medium: he,
    sliderWrapper: ve,
    _large: fe,
    slider: ge,
    "swiper-wrapper": "_swiper-wrapper_148zo_55",
    "swiper-slide": "_swiper-slide_148zo_68",
    slide: Se,
    bullets: we
  },
  be = {
    $style: ye
  },
  ke = j(ue, [
    ["__cssModules", be]
  ]),
  Ce = A({
    __name: "SimilarSection",
    props: {
      slides: {
        default: () => []
      },
      title: {
        default: ""
      },
      link: {
        default: ""
      },
      promoCard: {
        default: null
      },
      hasNavigation: {
        type: Boolean
      },
      theme: {
        default: v.Grey
      },
      maxSlides: {
        default: 0
      },
      typeCard: {
        default: w.Public
      },
      sliderBreakpoints: {
        default: () => ({})
      },
      heightSlider: {
        default: f.Medium
      },
      sizeButton: {
        default: f.Medium
      },
      sizeTitle: {
        default: f.Medium
      },
      typeLot: {
        default: null
      },
      isFlushSlider: {
        type: Boolean,
        default: !1
      }
    },
    setup(u) {
      const i = u,
        t = G(),
        m = O(0),
        s = O(1),
        _ = l(() => i.maxSlides > 0 ? i.slides.slice(0, i.maxSlides) : i.slides),
        y = l(() => i.promoCard ? _.value.length + 1 : _.value.length),
        V = l(() => i.theme === v.Light ? v.Grey : v.Light),
        a = l(() => ({
          desktop: {
            ...T.desktop,
            ...i.sliderBreakpoints?.desktop ?? {}
          },
          tablet: {
            ...T.tablet,
            ...i.sliderBreakpoints?.tablet ?? {}
          },
          mobile: {
            ...T.mobile,
            ...i.sliderBreakpoints?.mobile ?? {}
          }
        })),
        N = l(() => ({
          slidesPerView: a.value.mobile.slidesPerView,
          spaceBetween: a.value.mobile.spaceBetween,
          breakpoints: {
            768: {
              slidesPerView: a.value.tablet.slidesPerView,
              spaceBetween: a.value.tablet.spaceBetween
            },
            1280: {
              slidesPerView: a.value.desktop.slidesPerView,
              spaceBetween: a.value.desktop.spaceBetween
            }
          },
          allowTouchMove: !0,
          loop: !1,
          centeredSlides: !1
        })),
        b = l(() => ({
          mobile: a.value.mobile.slidesPerView,
          tablet: a.value.tablet.slidesPerView,
          desktop: a.value.desktop.slidesPerView
        })),
        k = l(() => y.value > s.value),
        $ = l(() => y.value - s.value);

      function c(p) {
        if (p === "prev") {
          m.value--;
          return
        }
        m.value++
      }

      function C(p) {
        m.value = p
      }
      return ee(p => {
        s.value = b.value[p]
      }, "device"), (p, h) => (d(), S("section", {
        class: o([e(t).SimilarSection, e(t)[`_${i.theme}`]])
      }, [g("div", {
        class: o([e(t).wrapper, "container"])
      }, [g("div", {
        class: o(e(t).top)
      }, [i.title ? (d(), S("p", {
        key: 0,
        class: o(e(t).title)
      }, te(i.title), 3)) : z("", !0), i.hasNavigation && e(k) ? (d(), x(re, {
        key: 1,
        class: o(e(t).navigation),
        max: e($),
        index: e(m),
        "show-count": !1,
        border: i.theme === e(v).Light,
        onPrev: h[0] || (h[0] = L => c("prev")),
        onNext: h[1] || (h[1] = L => c("next"))
      }, null, 8, ["class", "max", "index", "border"])) : z("", !0)], 2), g("div", {
        class: o(e(t).sliderWrapper)
      }, [ie(ke, {
        slides: e(_),
        link: i.link,
        "promo-card": i.promoCard,
        "navigation-index": e(m),
        "type-card": i.typeCard,
        "card-theme": e(V),
        "slider-config": e(N),
        "height-slider": i.heightSlider,
        "size-button": i.sizeButton,
        "size-title": i.sizeTitle,
        "type-lot": i.typeLot,
        "show-navigation": e(k),
        "slides-per-view": e(s),
        "no-container": i.isFlushSlider,
        onChangeIndex: C
      }, null, 8, ["slides", "link", "promo-card", "navigation-index", "type-card", "card-theme", "slider-config", "height-slider",
        "size-button", "size-title", "type-lot", "show-navigation", "slides-per-view", "no-container"
      ])], 2)], 2)], 2))
    }
  }),
  Be = "_SimilarSection_pidhh_15",
  Pe = "__light_pidhh_32",
  xe = "_top_pidhh_36",
  ze = "_title_pidhh_44",
  Ve = "_sliderWrapper_pidhh_59",
  Ne = "_navigation_pidhh_83",
  $e = {
    SimilarSection: Be,
    _light: Pe,
    top: xe,
    title: ze,
    sliderWrapper: Ve,
    navigation: Ne
  },
  Le = {
    $style: $e
  },
  De = j(Ce, [
    ["__cssModules", Le]
  ]);
export {
  w as E, De as S
};