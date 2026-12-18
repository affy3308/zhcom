import {
  d as k,
  o as n,
  b as a,
  n as i,
  l as g,
  p as q,
  m as D,
  g as e,
  f as d,
  e as p,
  t as P,
  i as w,
  y as I,
  v as y,
  E as v,
  A as O,
  k as N,
  B as W,
  C as U,
  D as X,
  F as J,
  G as K,
  h as m,
  u as H,
  c as M,
  w as B,
  s as z,
  a as T,
  q as F,
  a1 as Q,
  W as Y,
  M as V,
  bE as ee,
  H as te,
  aj as se,
  R
} from "./DYg5hYBM.js";
import {
  N as ie
} from "./CxVDg4Ni.js";
import {
  u as oe
} from "./ohxVmN6G.js";
import {
  I as ne
} from "./B6WKjoCW.js";
import {
  V as ae
} from "./BEVtLg48.js";
import "./05mxoqqU.js";
import "./C2cQi9n_.js"; /* empty css        */
import "./S6Jkq2uJ.js";
import "./gAH66b7x.js";
import "./BSx5z1MT.js";
import "./fIDibAZn.js";
import "./CmqKJOCk.js";
import "./DBtzDKvT.js";
import "./Dac8SJv4.js";
import "./BCBCw00c.js";
import "./CCijRdYA.js";
import "./ChTxpRiN.js";
import "./GqPDZQaR.js";
import "./DjZMmgTU.js";
import "./RoJee7PC.js";
import "./CGr6UNLw.js";
import "./CcBGes6l.js";
import "./DrhyrGKP.js";
import "./Buiez19i.js";
import "./BGn2ZPQ_.js";
import "./Sa9WaGrU.js";
import "./CpkD8FxF.js";
import "./9svy7Ab5.js";
import "./CbqNsXiQ.js";
import "./ByLlojrO.js";
import "./CvZD_X7p.js";
import "./COTpNHyp.js";
import "./ypSbLUkJ.js";
import "./CPvxFMkp.js";
import "./BMM3Vo6i.js";
import "./C_kF9PTb.js";
import "./DFbZ7N5D.js";
import "./BkaYJT2R.js";
import "./CoCZ-Ffj.js";
import "./CkhpGIdL.js";
import "./BSLaN7Kk.js";
import "./C4ukvIDm.js";
import "./Li5BTTQl.js";
import "./D-WPymRQ.js";
import "./BBpftny1.js";
import "./CBzAmvCj.js";
import "./CEhZRjgH.js";
import "./CdAr2hZX.js";
import "./BDPKx9dD.js";
import "./DqLUb6vT.js";
import "./BNnbVc4E.js";
import "./BP6h3vKQ.js";
import "./DUAkSe4l.js";
import "./CetFCjsH.js";
import "./B499eCia.js";
import "./BYvkOuQo.js";
import "./BoTow-LV.js";
import "./PAwitM3H.js";
import "./Ddx0zIlr.js";
import "./BC6SpXNi.js";
const le = k({
    __name: "SpecificationsCard",
    props: {
      card: {}
    },
    setup(t) {
      return (o, s) => {
        const r = q;
        return n(), a("article", {
          class: i(o.$style.SpecificationsCard)
        }, [t.card?.image ? (n(), a("div", {
          key: 0,
          class: i(o.$style.imageWrapper)
        }, [g(r, D(e(ne).lazy, {
          class: o.$style.image,
          image: t.card.image,
          width: 300,
          alt: "Преимущество"
        }), null, 16, ["class", "image"])], 2)) : d("", !0), p("div", {
          class: i(o.$style.info)
        }, [t.card?.title ? (n(), a("p", {
          key: 0,
          class: i(o.$style.infoTitle)
        }, P(t.card.title), 3)) : d("", !0), t.card?.subtitle ? (n(), a("div", {
          key: 1,
          class: i(o.$style.desc)
        }, P(t.card.subtitle), 3)) : d("", !0)], 2)], 2)
      }
    }
  }),
  re = "_SpecificationsCard_p6p9y_15",
  ce = "_info_p6p9y_33",
  pe = "_imageWrapper_p6p9y_46",
  de = "_image_p6p9y_46",
  ue = "_infoTitle_p6p9y_71",
  me = "_desc_p6p9y_86",
  Ce = {
    SpecificationsCard: re,
    info: ce,
    imageWrapper: pe,
    image: de,
    infoTitle: ue,
    desc: me
  },
  _e = {
    $style: Ce
  },
  E = w(le, [
    ["__cssModules", _e]
  ]),
  fe = {
    class: "swiper-wrapper"
  },
  ye = k({
    __name: "ProjectGenplanSlider",
    props: {
      slides: {},
      navigationRef: {}
    },
    setup(t, {
      expose: o
    }) {
      const s = t,
        r = I("sliderRef"),
        c = {
          loop: !1,
          slidesPerView: "auto",
          breakpoints: {
            375: {
              slidesPerView: 1.3,
              spaceBetween: 8
            },
            768: {
              slidesPerView: 2.08,
              spaceBetween: 12
            },
            1440: {
              slidesPerView: 4
            }
          },
          spaceBetween: 20,
          autoplay: {
            delay: 5e3
          }
        },
        _ = y(v.Medium),
        {
          activeIndex: u,
          handleInitSlider: f,
          destroySlider: S,
          currentSlideProgress: x,
          changeSlide: $,
          slider: h
        } = oe(O(() => s.slides), {
          sliderRef: r,
          navigationRef: O(s.navigationRef)
        }, c),
        b = m(() => h.value?.isEnd ?? !0),
        l = m(() => h.value?.isBeginning ?? !0);

      function G() {
        $(!1)
      }

      function j() {
        $(!0)
      }
      return o({
        activeIndex: u,
        currentSlideProgress: x,
        goNext: G,
        goPrev: j,
        isEnd: b,
        isBeginning: l
      }), N(C => {
        _.value = C ? v.Medium : v.Small
      }, "isDesktop"), W(async () => {
        await U(), s.slides?.length > 1 && f()
      }), X(() => {
        h.value && S()
      }), (C, Ct) => (n(), a("div", {
        class: i(C.$style.ProjectGenplanSlider)
      }, [s?.slides.length > 1 ? (n(), a("div", {
        key: 0,
        ref_key: "sliderRef",
        ref: r,
        class: i([C.$style.slider, "swiper-container"])
      }, [p("div", fe, [(n(!0), a(J, null, K(t.slides, (A, Z) => (n(), a("div", {
        key: `${Z}`,
        class: i(["swiper-slide", C.$style.slide])
      }, [g(E, {
        card: A
      }, null, 8, ["card"])], 2))), 128))])], 2)) : s?.slides.length === 1 ? (n(), a("div", {
        key: 1,
        class: i([C.$style.slideCard, "container"])
      }, [g(E, {
        card: s.slides[0]
      }, null, 8, ["card"])], 2)) : d("", !0)], 2))
    }
  }),
  ve = "_ProjectGenplanSlider_ay99v_15",
  ge = "_slider_ay99v_34",
  he = "_slide_ay99v_34",
  ke = "_slideCard_ay99v_58",
  we = {
    ProjectGenplanSlider: ve,
    slider: ge,
    slide: he,
    slideCard: ke
  },
  $e = {
    $style: we
  },
  be = w(ye, [
    ["__cssModules", $e]
  ]),
  je = "Online-экскурсия по проекту",
  Me = k({
    __name: "ProjectGenPlanHeader",
    props: {
      title: {
        default: ""
      },
      slidesSpecifications: {
        default: () => []
      },
      linkOnlineExcursion: {
        default: ""
      }
    },
    setup(t) {
      const o = t,
        s = H(),
        r = {
          desktop: 4,
          tablet: 2,
          mobile: 1
        },
        c = y(r.desktop),
        _ = I("navigationRef"),
        u = y(null),
        f = y(v.Medium),
        S = m(() => u.value?.activeIndex ?? 0),
        x = m(() => u.value?.currentSlideProgress ?? 0),
        $ = m(() => {
          const l = o.slidesSpecifications?.length ?? 0;
          return l > 2 && l > c.value
        }),
        h = m(() => {
          const l = o.slidesSpecifications?.length ?? 0;
          return Math.max(0, l - c.value)
        });
      N(l => {
        typeof l == "string" && (c.value = b(l), f.value = l === "desktop" ? v.Medium : v.Small)
      }, "device");

      function b(l) {
        switch (l) {
          case "desktop":
            return r.desktop;
          case "tablet":
            return r.tablet;
          default:
            return r.mobile
        }
      }
      return (l, G) => {
        const j = F;
        return n(), a("div", {
          class: i([e(s).ProjectGenPlanHeader, "container", "containerHeaderMobile"])
        }, [p("div", {
          class: i(e(s).top)
        }, [p("div", {
          class: i(e(s).left)
        }, [t.title ? (n(), a("h2", {
          key: 0,
          class: i(e(s).title)
        }, P(o.title), 3)) : d("", !0), t.linkOnlineExcursion ? (n(), M(j, {
          key: 1,
          size: e(f),
          color: e(T).Tertiary,
          to: t.linkOnlineExcursion,
          target: "_blank"
        }, {
          default: B(() => [z(P(je))]),
          _: 1
        }, 8, ["size", "color", "to"])) : d("", !0)], 2), e($) ? (n(), a("div", {
          key: 0,
          class: i(e(s).controls)
        }, [g(ie, {
          ref_key: "navigationRef",
          ref: _,
          max: e(h),
          index: e(S),
          progress: e(x),
          "show-count": !1,
          border: "",
          size: e(f),
          class: i(e(s).bullets),
          onNext: e(u)?.goNext,
          onPrev: e(u)?.goPrev
        }, null, 8, ["max", "index", "progress", "size", "class", "onNext", "onPrev"])], 2)) : d("", !0)], 2), t.slidesSpecifications?.length ? (n(),
          M(be, {
            key: 0,
            ref_key: "sliderComp",
            ref: u,
            "navigation-ref": e(_),
            slides: t.slidesSpecifications,
            class: i(e(s).slider)
          }, null, 8, ["navigation-ref", "slides", "class"])) : d("", !0)], 2)
      }
    }
  }),
  Pe = "_ProjectGenPlanHeader_eorqx_15",
  Se = "_top_eorqx_32",
  xe = "_title_eorqx_51",
  Ge = "_left_eorqx_67",
  Ve = "_bullets_eorqx_85",
  Be = "_controls_eorqx_90",
  ze = {
    ProjectGenPlanHeader: Pe,
    top: Se,
    title: xe,
    left: Ge,
    bullets: Ve,
    controls: Be
  },
  He = {
    $style: ze
  },
  Te = w(Me, [
    ["__cssModules", He]
  ]);
var L = (t => (t.Buildings = "buildings", t.Floors = "floors", t.Flats = "flats", t.Projects = "projects", t))(L || {});
const Ne = k({
    __name: "VisualOverlay",
    props: {
      isActive: {
        type: Boolean,
        default: !1
      },
      withFinger: {
        type: Boolean,
        default: !1
      },
      isAbsolute: {
        type: Boolean,
        default: !1
      }
    },
    setup(t) {
      const o = H(),
        s = m(() => [{
          [o._absolute]: t.isAbsolute,
          [o._active]: t.isActive
        }]);
      return (r, c) => {
        const _ = Y;
        return n(), a("div", {
          class: i([e(o).Overlay, e(s)])
        }, [g(Q, {
          name: "fade-fast"
        }, {
          default: B(() => [t.isActive ? (n(), a("div", {
            key: 0,
            class: i(e(o).blind),
            onClick: c[0] || (c[0] = u => r.$emit("touchstart")),
            onTouchstart: c[1] || (c[1] = u => r.$emit("touchstart"))
          }, [t.withFinger ? (n(), a("div", {
            key: 0,
            class: i(e(o).prompt)
          }, [g(_, {
            class: i(e(o).finger),
            adaptive: "",
            name: "finger-swipe",
            size: "large"
          }, null, 8, ["class"]), p("div", {
            class: i(e(o).text)
          }, [...c[2] || (c[2] = [z(" Для перемещения по генплану ", -1), p("br", null, null, -1), z(
            " двигайте карту влево и вправо ", -1)])], 2)], 2)) : d("", !0)], 34)) : d("", !0)]),
          _: 1
        })], 2)
      }
    }
  }),
  Oe = "_Overlay_1msn7_15",
  Re = "__absolute_1msn7_18",
  Ee = "_blind_1msn7_18",
  Ie = "__active_1msn7_21",
  Fe = "_prompt_1msn7_36",
  Le = "_text_1msn7_41",
  Ae = {
    Overlay: Oe,
    _absolute: Re,
    blind: Ee,
    _active: Ie,
    prompt: Fe,
    text: Le
  },
  Ze = {
    $style: Ae
  },
  qe = w(Ne, [
    ["__cssModules", Ze]
  ]),
  De = k({
    __name: "VCompass",
    props: {
      azimuth: {
        default: 0
      }
    },
    setup(t) {
      return (o, s) => (n(), a("svg", {
        width: "56",
        height: "56",
        viewBox: "0 0 56 56",
        fill: "none",
        xmlns: "http://www.w3.org/2000/svg",
        style: V({
          transform: `rotate(${t.azimuth}deg)`
        }),
        class: i(o.$style.VCompass)
      }, [s[0] || (s[0] = p("rect", {
        width: "56",
        height: "56",
        rx: "28",
        fill: "white",
        "fill-opacity": "0.2"
      }, null, -1)), p("path", {
        d: "M28.4297 11.7973C27.685 11.7973 27.0052 11.6436 26.3903 11.3361C25.7754 11.0218 25.2903 10.5846 24.935 10.0243C24.5798 9.45726 24.4021 8.80821 24.4021 8.07716C24.4021 7.34612 24.5798 6.70047 24.935 6.14023C25.2903 5.57316 25.7754 5.1359 26.3903 4.82845C27.0052 4.51417 27.685 4.35703 28.4297 4.35703C29.0651 4.35703 29.6458 4.4766 30.1719 4.71572C30.7048 4.95485 31.1489 5.28621 31.5042 5.70981C31.8595 6.12657 32.1054 6.60482 32.2421 7.14457H30.4384C30.329 6.90544 30.1753 6.69364 29.9772 6.50917C29.7859 6.3247 29.557 6.18123 29.2906 6.07874C29.0241 5.97626 28.7371 5.92502 28.4297 5.92502C28.0061 5.92502 27.6201 6.01726 27.2716 6.20172C26.9232 6.37936 26.6465 6.63215 26.4415 6.9601C26.2434 7.28121 26.1443 7.65357 26.1443 8.07716C26.1443 8.50076 26.2434 8.87653 26.4415 9.20447C26.6465 9.52559 26.9232 9.77838 27.2716 9.96285C27.6201 10.1405 28.0061 10.2293 28.4297 10.2293C28.8943 10.2293 29.3042 10.1132 29.6595 9.88086C30.0148 9.64857 30.2744 9.34112 30.4384 8.95851H32.2421C32.1122 9.51192 31.8663 10.0038 31.5042 10.4343C31.1489 10.8579 30.7048 11.1926 30.1719 11.4386C29.6458 11.6777 29.0651 11.7973 28.4297 11.7973Z",
        style: V({
          transform: `rotate(${-t.azimuth}deg)`
        }),
        fill: "white"
      }, null, 4), p("path", {
        opacity: "0.4",
        style: V({
          transform: `rotate(${-t.azimuth}deg)`
        }),
        d: "M29.8374 51.1957C29.2361 51.1957 28.6725 51.0762 28.1464 50.837C27.6203 50.5911 27.1762 50.2461 26.8141 49.802C26.452 49.351 26.2163 48.8386 26.107 48.2647H25.0924V51.0625H23.3502V43.8887H25.0924V46.6352H26.107C26.2368 46.0682 26.4793 45.566 26.8346 45.1287C27.1967 44.6915 27.6374 44.3533 28.1566 44.1142C28.6827 43.875 29.243 43.7555 29.8374 43.7555C30.5342 43.7555 31.1731 43.916 31.7538 44.2371C32.3345 44.5514 32.7957 44.9921 33.1373 45.5592C33.4789 46.1194 33.6497 46.7582 33.6497 47.4756C33.6497 48.193 33.4789 48.8352 33.1373 49.4023C32.7957 49.9625 32.3345 50.4032 31.7538 50.7243C31.1731 51.0386 30.5342 51.1957 29.8374 51.1957ZM29.8374 49.6277C30.2131 49.6277 30.5582 49.5389 30.8724 49.3613C31.1936 49.1836 31.4463 48.9309 31.6308 48.6029C31.8153 48.275 31.9075 47.8992 31.9075 47.4756C31.9075 47.052 31.8153 46.6762 31.6308 46.3483C31.4463 46.0203 31.1936 45.7676 30.8724 45.5899C30.5582 45.4123 30.2131 45.3235 29.8374 45.3235C29.4548 45.3235 29.1063 45.4123 28.792 45.5899C28.4778 45.7676 28.225 46.0203 28.0337 46.3483C27.8492 46.6762 27.757 47.052 27.757 47.4756C27.757 47.8992 27.8492 48.275 28.0337 48.6029C28.225 48.9309 28.4778 49.1836 28.792 49.3613C29.1063 49.5389 29.4548 49.6277 29.8374 49.6277Z",
        fill: "white"
      }, null, 4), p("path", {
        style: V({
          transform: `rotate(${-t.azimuth}deg)`
        }),
        opacity: "0.4",
        d: "M7.19963 32.0629C6.48908 32.0629 5.88102 31.9604 5.37544 31.7555C4.87669 31.5437 4.4975 31.2567 4.23788 30.8946C3.98509 30.5325 3.85869 30.1123 3.85869 29.6341H5.6009C5.6009 29.7912 5.65556 29.9381 5.76487 30.0747C5.87419 30.2114 6.04499 30.3241 6.27729 30.4129C6.50958 30.5018 6.8102 30.5462 7.17914 30.5462C7.53441 30.5462 7.82136 30.512 8.03999 30.4437C8.25862 30.3685 8.41576 30.2729 8.51141 30.1567C8.60706 30.0338 8.65489 29.8869 8.65489 29.7161C8.65489 29.5726 8.61048 29.4462 8.52166 29.3369C8.43284 29.2207 8.28937 29.1285 8.09123 29.0602C7.8931 28.985 7.64373 28.9474 7.34311 28.9474H6.44126V27.6562H7.31236C7.58565 27.6562 7.81111 27.622 7.98875 27.5537C8.17322 27.4853 8.30645 27.3965 8.38843 27.2872C8.47725 27.1779 8.52166 27.0549 8.52166 26.9183C8.52166 26.7611 8.47725 26.6279 8.38843 26.5186C8.29962 26.4024 8.15272 26.3102 7.94776 26.2419C7.74962 26.1736 7.49342 26.1394 7.17914 26.1394C6.83069 26.1394 6.55057 26.1838 6.33878 26.2726C6.13381 26.3546 5.9835 26.4605 5.88785 26.5903C5.7922 26.7133 5.74438 26.85 5.74438 27.0003H4.00217C4.00217 26.5493 4.12515 26.1462 4.3711 25.791C4.6239 25.4289 4.98942 25.1453 5.46767 24.9404C5.95276 24.7286 6.53008 24.6227 7.19963 24.6227C7.82819 24.6227 8.37477 24.7217 8.83936 24.9199C9.30395 25.1112 9.65581 25.3708 9.89493 25.6987C10.1409 26.0267 10.2639 26.3854 10.2639 26.7748C10.2639 27.1574 10.1546 27.4785 9.93593 27.7381C9.7173 27.9978 9.4645 28.172 9.17755 28.2608V28.312C9.5055 28.4009 9.78903 28.5819 10.0282 28.8552C10.2741 29.1217 10.3971 29.4598 10.3971 29.8698C10.3971 30.2729 10.2707 30.6418 10.0179 30.9766C9.77195 31.3045 9.40643 31.5676 8.92135 31.7657C8.43626 31.9638 7.86236 32.0629 7.19963 32.0629Z",
        fill: "white"
      }, null, 4), p("path", {
        style: V({
          transform: `rotate(${-t.azimuth}deg)`
        }),
        opacity: "0.4",
        d: "M45.8971 31.9297V24.7559H50.0169C50.4678 24.7559 50.8641 24.8413 51.2057 25.0121C51.5473 25.1829 51.8103 25.422 51.9948 25.7295C52.1861 26.0369 52.2818 26.3922 52.2818 26.7953C52.2818 27.0344 52.2373 27.2565 52.1485 27.4614C52.0597 27.6664 51.947 27.8406 51.8103 27.9841C51.6805 28.1207 51.5473 28.2232 51.4106 28.2915V28.3428C51.6634 28.4521 51.8923 28.6502 52.0973 28.9372C52.3091 29.2173 52.415 29.535 52.415 29.8903C52.415 30.2934 52.3227 30.6487 52.1383 30.9561C51.9538 31.2635 51.6908 31.5027 51.3492 31.6735C51.0075 31.8443 50.6113 31.9297 50.1604 31.9297H45.8971ZM49.8734 30.4539C50.0374 30.4539 50.1809 30.4232 50.3038 30.3617C50.4268 30.3002 50.519 30.2182 50.5805 30.1157C50.642 30.0133 50.6728 29.8903 50.6728 29.7468C50.6728 29.535 50.601 29.3642 50.4576 29.2344C50.3141 29.1046 50.1194 29.0397 49.8734 29.0397H47.6393V30.4539H49.8734ZM49.7197 27.6459C49.8905 27.6459 50.0374 27.6152 50.1604 27.5537C50.2902 27.4922 50.3858 27.4102 50.4473 27.3077C50.5088 27.2052 50.5395 27.0822 50.5395 26.9388C50.5395 26.7953 50.5088 26.6723 50.4473 26.5698C50.3858 26.4673 50.2902 26.3854 50.1604 26.3239C50.0374 26.2624 49.8905 26.2316 49.7197 26.2316H47.6393V27.6459H49.7197Z",
        fill: "white"
      }, null, 4), s[1] || (s[1] = ee(
        '<path opacity="0.2" d="M18.9633 10.4368C15.0899 12.4079 11.9575 15.5781 10.033 19.4747" stroke="white" stroke-width="1.02483" stroke-miterlimit="2.45859" stroke-linecap="round"></path><path d="M46.0671 19.2562C44.0961 15.3829 40.9258 12.2505 37.0292 10.326" stroke="white" stroke-width="1.02483" stroke-miterlimit="2.45859" stroke-linecap="round"></path><path opacity="0.2" d="M10.136 37.5406C12.1071 41.414 15.2773 44.5464 19.1739 46.4709" stroke="white" stroke-width="1.02483" stroke-miterlimit="2.45859" stroke-linecap="round"></path><path opacity="0.2" d="M37.2399 46.3601C41.1132 44.389 44.2456 41.2188 46.1701 37.3222" stroke="white" stroke-width="1.02483" stroke-miterlimit="2.45859" stroke-linecap="round"></path><path d="M29.5663 29.4582L27.4464 27.3383L35.0561 21.8485L29.5663 29.4582Z" fill="white"></path><path d="M29.5697 29.4618L21.958 34.9494L27.4464 27.3384L29.5697 29.4618Z" fill="white" fill-opacity="0.2"></path><defs><clipPath id="bgblur_0_341_15121_clip_path" transform="translate(60 60)"><rect width="56" height="56" rx="28"></rect></clipPath></defs>',
        7))], 6))
    }
  }),
  We = "_VCompass_19ur3_15",
  Ue = {
    VCompass: We
  },
  Xe = {
    $style: Ue
  },
  Je = w(De, [
    ["__cssModules", Xe]
  ]),
  Ke = "Аэрофотосъёмка",
  Qe = "Online-камеры",
  Ye = k({
    __name: "ProjectGenplanMain",
    props: {
      dataGenplan: {},
      project: {}
    },
    setup(t) {
      const o = t,
        s = H(),
        r = te(),
        c = y(null),
        _ = y(null),
        u = y(!1),
        f = y(v.Medium),
        S = y(L.Buildings),
        x = m(() => [{
          name: "buildings",
          queryValueName: "building",
          fetchFunctionName: o.project?.show_sections ? "getSections" : "getBuildings",
          childObjectsField: "building_set",
          parentIdField: "slug"
        }]),
        $ = se({
          project: r.params.slug
        }),
        h = m(() => o.project?.aerial_photo),
        b = m(() => o.project?.online_camera_url);
      return N(l => {
        f.value = l ? v.Medium : v.Small, u.value = !l
      }, "isDesktop"), (l, G) => {
        const j = F;
        return n(), a("div", {
          class: i([e(s).ProjectGenplanMain, "container"])
        }, [p("div", {
          ref_key: "containerRef",
          ref: c,
          class: i([e(s).wrapper, "genplan-tooltip-container"])
        }, [p("div", {
          ref_key: "clipRef",
          ref: _,
          class: i(e(s).clip)
        }, [p("div", {
          class: i(e(s).overlay)
        }, null, 2), t.project?.compass_degree ? (n(), M(Je, {
          key: 0,
          class: i(e(s).compass),
          azimuth: Number(t.project?.compass_degree)
        }, null, 8, ["class", "azimuth"])) : d("", !0), p("div", {
          class: i(e(s).buttons)
        }, [e(h) ? (n(), M(j, {
          key: 0,
          class: i(e(s).btn),
          size: e(f),
          theme: e(R).Grey,
          "prefix-icon": "cloud",
          color: e(T).Tertiary,
          to: e(h),
          target: "_blank"
        }, {
          default: B(() => [z(P(Ke))]),
          _: 1
        }, 8, ["class", "size", "theme", "color", "to"])) : d("", !0), e(b) ? (n(), M(j, {
          key: 1,
          class: i(e(s).btn),
          size: e(f),
          theme: e(R).Grey,
          "prefix-icon": "camera",
          color: e(T).Tertiary,
          to: e(b),
          target: "_blank"
        }, {
          default: B(() => [z(P(Qe))]),
          _: 1
        }, 8, ["class", "size", "theme", "color", "to"])) : d("", !0)], 2), g(ae, {
          "filter-values": e($),
          "first-step-preview-info": t.project,
          steps: e(x),
          "fixed-height": "",
          "always-visible": "",
          infra: t.dataGenplan?.infras,
          class: i(e(s).visual),
          "onChange:step": G[0] || (G[0] = C => S.value = C)
        }, {
          overlay: B(({
            isOverlayVisible: C
          }) => [g(qe, {
            "is-active": C,
            "with-finger": "",
            "is-absolute": ""
          }, null, 8, ["is-active"])]),
          _: 1
        }, 8, ["filter-values", "first-step-preview-info", "steps", "infra", "class"])], 2)], 2)], 2)
      }
    }
  }),
  et = "_ProjectGenplanMain_juwb2_15",
  tt = "_visual_juwb2_26",
  st = "_wrapper_juwb2_40",
  it = "_clip_juwb2_57",
  ot = "_buttons_juwb2_65",
  nt = "_overlay_juwb2_80",
  at = "_compass_juwb2_92",
  lt = {
    ProjectGenplanMain: et,
    visual: tt,
    wrapper: st,
    clip: it,
    buttons: ot,
    overlay: nt,
    compass: at
  },
  rt = {
    $style: lt
  },
  ct = w(Ye, [
    ["__cssModules", rt]
  ]),
  pt = k({
    __name: "ProjectGenplan",
    props: {
      dataGenplan: {},
      project: {}
    },
    setup(t) {
      const o = t,
        s = H(),
        r = m(() => o.dataGenplan.title ?? ""),
        c = m(() => o.dataGenplan.cards ?? []);
      return (_, u) => (n(), a("section", {
        class: i(e(s).ProjectGenplan)
      }, [g(Te, {
        title: e(r),
        "link-online-excursion": t.project?.online_camera_url,
        "slides-specifications": e(c)
      }, null, 8, ["title", "link-online-excursion", "slides-specifications"]), t.project.genplan ? (n(), M(ct, {
        key: 0,
        "data-genplan": t.dataGenplan,
        project: t.project
      }, null, 8, ["data-genplan", "project"])) : d("", !0)], 2))
    }
  }),
  dt = "_ProjectGenplan_17vfk_15",
  ut = {
    ProjectGenplan: dt
  },
  mt = {
    $style: ut
  },
  w2 = w(pt, [
    ["__cssModules", mt]
  ]);
export {
  w2 as
  default
};