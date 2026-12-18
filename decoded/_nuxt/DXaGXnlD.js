import {
  d as q,
  E as k,
  o as n,
  b as a,
  aE as D,
  Q as G,
  g as t,
  n as i,
  l as b,
  m as K,
  f as S,
  u as W,
  h,
  p as Y,
  x as ae,
  i as N,
  M as oe,
  F as V,
  G as Z,
  y as A,
  B as U,
  ao as re,
  O as ee,
  e as g,
  a1 as ce,
  w as H,
  c as R,
  as as de,
  _ as ue,
  q as _e,
  a as te,
  R as ve,
  v as I,
  A as se,
  D as ie,
  k as F,
  C as le,
  a7 as fe,
  ad as me,
  t as pe,
  a2 as ge
} from "./DYg5hYBM.js";
import {
  u as ne
} from "./ohxVmN6G.js";
import {
  I as ye
} from "./B6WKjoCW.js";
import {
  C as Se
} from "./C_kF9PTb.js";
import {
  N as we
} from "./CxVDg4Ni.js";
const $e = ["aria-label"],
  ke = ["innerHTML"],
  be = q({
    __name: "StoryPreview",
    props: {
      id: {
        default: 0
      },
      is_circle: {
        type: Boolean,
        default: !1
      },
      title: {
        default: ""
      },
      preview: {
        default: ""
      },
      size: {
        default: k.Large
      }
    },
    emits: ["click"],
    setup(u, {
      emit: M
    }) {
      const e = u,
        o = M,
        s = W(),
        d = h(() => [{
          [s[`_${e.size}`]]: e.size,
          [s._circle]: e.is_circle
        }]),
        r = {
          [k.Large]: "mobile:58vw tablet:30vw laptop:26vw desktop:26vw",
          [k.Medium]: "mobile:12vw tablet:12vw laptop:6vw desktop:6vw",
          [k.Small]: "mobile:12vw tablet:12vw laptop:6vw desktop:6vw"
        },
        y = h(() => r[e.size] || r[k.Large]),
        x = h(() => {
          const C = ae(e.title || "");
          return C ? `Открыть историю «${C}»` : "Открыть историю"
        });
      return (C, m) => {
        const z = Y;
        return n(), a("div", {
          class: i([t(s).StoryPreview, t(d)]),
          role: "button",
          tabindex: "0",
          "aria-label": t(x),
          onClick: m[0] || (m[0] = _ => o("click")),
          onKeydown: [m[1] || (m[1] = D(G(_ => o("click"), ["prevent"]), ["enter"])), m[2] || (m[2] = D(G(_ => o("click"), ["prevent"]), ["space"]))]
        }, [e.preview ? (n(), a("div", {
          key: 0,
          class: i(t(s).imageBlock)
        }, [b(z, K(t(ye).lazy, {
          class: t(s).image,
          image: e.preview,
          sizes: t(y),
          alt: e.title
        }), null, 16, ["class", "image", "sizes", "alt"])], 2)) : S("", !0), e.title && e.size === t(k).Large ? (n(), a("div", {
          key: 1,
          class: i(t(s).title),
          innerHTML: e.title
        }, null, 10, ke)) : S("", !0)], 42, $e)
      }
    }
  }),
  he = "_StoryPreview_1aauu_15",
  Ce = "__large_1aauu_21",
  Me = "__circle_1aauu_32",
  ze = "_imageBlock_1aauu_35",
  xe = "_title_1aauu_38",
  Te = "__medium_1aauu_76",
  Ie = "__small_1aauu_94",
  Be = "_image_1aauu_35",
  Le = {
    StoryPreview: he,
    _large: Ce,
    _circle: Me,
    imageBlock: ze,
    title: xe,
    _medium: Te,
    _small: Ie,
    image: Be
  },
  Pe = {
    $style: Le
  },
  X = N(be, [
    ["__cssModules", Pe]
  ]),
  Ee = q({
    __name: "VStoriesPagination",
    props: {
      count: {
        default: 0
      },
      currentIndex: {
        default: 0
      },
      duration: {
        default: 4e3
      },
      disabled: {
        type: Boolean
      }
    },
    setup(u) {
      const M = u,
        e = A("navigationRef");
      return (o, s) => u.count > 0 ? (n(), a("div", {
        key: 0,
        ref_key: "paginationRef",
        ref: e,
        class: i(o.$style.VStoriesPagination),
        style: oe({
          "--duration": `${M.duration}ms`
        })
      }, [(n(!0), a(V, null, Z(u.count, d => (n(), a("div", {
        key: d,
        class: i([o.$style.page, {
          [o.$style._active]: d === u.currentIndex + 1 && !u.disabled,
          [o.$style._filled]: d < u.currentIndex + 1 && !u.disabled
        }])
      }, null, 2))), 128))], 6)) : S("", !0)
    }
  }),
  Ve = "_VStoriesPagination_1ljer_15",
  Ae = "_page_1ljer_23",
  Re = "__active_1ljer_39",
  qe = "_filling_1ljer_1",
  Ne = "__filled_1ljer_42",
  He = {
    VStoriesPagination: Ve,
    page: Ae,
    _active: Re,
    filling: qe,
    _filled: Ne
  },
  De = {
    $style: He
  },
  Ge = N(Ee, [
    ["__cssModules", De]
  ]),
  Ze = ["innerHTML"],
  je = ["innerHTML"],
  Oe = ["innerHTML"],
  Ke = ["tabindex"],
  We = ["tabindex"],
  Q = 16e3,
  Ue = q({
    __name: "StorySlide",
    props: {
      count: {
        default: 0
      },
      activeIndex: {
        default: 0
      },
      isActiveSlide: {
        type: Boolean,
        default: !1
      },
      id: {
        default: 0
      },
      is_circle: {
        type: Boolean
      },
      title: {
        default: ""
      },
      description: {
        default: ""
      },
      preview: {
        default: ""
      },
      banner: {
        default: null
      },
      images: {
        default: () => []
      }
    },
    emits: ["next", "prev"],
    setup(u, {
      emit: M
    }) {
      const e = u,
        o = M,
        s = W(),
        d = I(null),
        r = I(0);

      function y(_, c) {
        m(), z();
        const $ = e.images.length - 1;
        if (e.isActiveSlide && c?.stopPropagation(), _) {
          if (r.value < $) {
            r.value++;
            return
          }
          e.activeIndex < e.count - 1 && r.value === $ && o("next")
        } else r.value === 0 && o("prev"), r.value > 0 && r.value--
      }
      const x = h(() => [{
          [s._isActiveSlide]: e.isActiveSlide
        }]),
        C = h(() => e.images[r.value]);

      function m() {
        d.value !== null && (clearTimeout(d.value), d.value = null)
      }

      function z() {
        m(), d.value = window.setTimeout(() => {
          y(!0)
        }, Q)
      }
      return U(() => {
        e.isActiveSlide && z()
      }), re(() => {
        m()
      }), ee(() => e.isActiveSlide, _ => {
        _ ? z() : m(), r.value = 0
      }, {
        immediate: !0
      }), (_, c) => {
        const $ = Y,
          B = _e,
          L = ue;
        return n(), a("div", {
          class: i([t(s).StorySlide, t(x)])
        }, [g("div", {
          class: i(t(s).imageContainer)
        }, [g("div", {
          class: i(t(s).StoryImagesSlider)
        }, [g("div", {
          class: i(t(s).head)
        }, [g("div", {
          class: i(t(s).controls)
        }, [b(Ge, {
          count: e.images.length,
          "current-index": t(r),
          disabled: !u.isActiveSlide,
          duration: Q
        }, null, 8, ["count", "current-index", "disabled"])], 2)], 2), g("div", {
          class: i(t(s).imageContainer)
        }, [b(ce, {
          name: "fade-fast"
        }, {
          default: H(() => [t(C)?.image ? (n(), R($, {
            key: `image-${t(r)}`,
            image: t(C)?.image,
            class: i(t(s).image),
            alt: `Изображение истории ${t(r)}`,
            sizes: "mobile:100vw tablet:100vw laptop:100vw desktop:600px"
          }, null, 8, ["image", "class", "alt"])) : S("", !0)]),
          _: 1
        })], 2)], 2), g("div", {
          class: i([t(s).shadow, t(s)._mobile])
        }, null, 2)], 2), (n(), a("div", {
          key: t(r),
          class: i(t(s).content)
        }, [b(de, {
          name: "fade-fast"
        }, {
          default: H(() => [e.title ? (n(), a("div", {
            key: 0,
            class: i(t(s).title),
            innerHTML: e.title
          }, null, 10, Ze)) : S("", !0), e.description ? (n(), a("div", {
            key: 1,
            class: i(t(s).description),
            innerHTML: e.description
          }, null, 10, je)) : S("", !0), e.banner?.link ? (n(), R(L, {
            key: 2,
            class: i(t(s).banner),
            to: e.banner.link
          }, {
            default: H(() => [e.banner.image ? (n(), a("div", {
              key: 0,
              class: i(t(s).bannerBackground)
            }, [b($, {
              class: i(t(s).image),
              image: e.banner.image,
              sizes: "mobile:100vw tablet:100vw laptop:70vw desktop:50vw",
              alt: e.banner.text
            }, null, 8, ["class", "image", "alt"])], 2)) : S("", !0), e.banner.text ? (n(), a("div", {
              key: 1,
              class: i(t(s).bannerTitle),
              innerHTML: e.banner.text
            }, null, 10, Oe)) : S("", !0), b(B, {
              class: i(t(s).button),
              theme: t(ve).Grey,
              color: t(te).Tertiary,
              "prefix-icon": "arrow-right-fill",
              tag: "span",
              "aria-hidden": "true",
              equal: ""
            }, null, 8, ["class", "theme", "color"])]),
            _: 1
          }, 8, ["class", "to"])) : S("", !0)]),
          _: 1
        })], 2)), g("div", {
          class: i(t(s).hoveredContainer)
        }, [g("div", {
          class: i(t(s).hoverZone),
          role: "button",
          tabindex: e.isActiveSlide ? 0 : -1,
          "aria-label": "Предыдущая история",
          onClick: c[0] || (c[0] = v => y(!1, v)),
          onKeydown: c[1] || (c[1] = D(G(v => y(!1, v), ["prevent"]), ["enter"]))
        }, null, 42, Ke), g("div", {
          class: i(t(s).hoverZone),
          role: "button",
          tabindex: e.isActiveSlide ? 0 : -1,
          "aria-label": "Следующая история",
          onClick: c[2] || (c[2] = v => y(!0, v)),
          onKeydown: c[3] || (c[3] = D(G(v => y(!0, v), ["prevent"]), ["enter"]))
        }, null, 42, We)], 2)], 2)
      }
    }
  }),
  Fe = "_StorySlide_82s64_15",
  Xe = "_imageContainer_82s64_33",
  Qe = "_head_82s64_50",
  Je = "_slider_82s64_63",
  Ye = "_image_82s64_33",
  et = "_shadow_82s64_73",
  tt = "__mobile_82s64_76",
  st = "_StoryImagesSlider_82s64_85",
  it = "_hoveredContainer_82s64_127",
  lt = "_hoverZone_82s64_139",
  nt = "_controls_82s64_144",
  at = "_content_82s64_160",
  ot = "_title_82s64_175",
  rt = "_description_82s64_191",
  ct = "_banner_82s64_208",
  dt = "_bannerBackground_82s64_229",
  ut = "_bannerTitle_82s64_234",
  _t = "_button_82s64_251",
  vt = {
    StorySlide: Fe,
    imageContainer: Xe,
    head: Qe,
    slider: Je,
    image: Ye,
    shadow: et,
    _mobile: tt,
    StoryImagesSlider: st,
    hoveredContainer: it,
    hoverZone: lt,
    controls: nt,
    content: at,
    title: ot,
    description: rt,
    banner: ct,
    bannerBackground: dt,
    bannerTitle: ut,
    button: _t
  },
  ft = {
    $style: vt
  },
  J = N(Ue, [
    ["__cssModules", ft]
  ]),
  mt = q({
    __name: "StoriesModal",
    props: {
      initialIndex: {
        default: 0
      },
      list: {
        default: () => []
      }
    },
    emits: ["close"],
    setup(u, {
      emit: M
    }) {
      const e = u,
        o = M,
        s = A("sliderRef"),
        d = I(!1),
        r = I(!1),
        y = h(() => !d.value && !r.value ? {
          prev: {
            shadow: !0,
            translate: ["-20%", 0, -1],
            opacity: 0
          },
          next: {
            translate: ["100%", 0, 0],
            opacity: 0
          }
        } : null),
        x = h(() => r.value ? k.Large : k.Medium),
        C = I({
          effect: y.value ? "coverflow" : "slide",
          creativeEffect: y.value,
          slidesPerView: 3.6,
          autoplay: !1,
          loop: !1,
          centeredSlides: !0,
          grabCursor: !0,
          initialSlide: e.initialIndex,
          spaceBetween: 0,
          breakpoints: {
            320: {
              slidesPerView: 1,
              spaceBetween: 0,
              effect: "slide",
              creativeEffect: null
            },
            375: {
              slidesPerView: 1,
              spaceBetween: 0,
              effect: "slide",
              creativeEffect: null
            },
            768: {
              slidesPerView: 1,
              spaceBetween: 0,
              effect: "slide",
              creativeEffect: null
            },
            1280: {
              slidesPerView: 1,
              spaceBetween: 0,
              effect: "slide",
              creativeEffect: null
            },
            1440: {
              slidesPerView: 2.6,
              spaceBetween: 0,
              effect: "coverflow",
              creativeEffect: y.value
            }
          },
          on: {
            init: l => $(l),
            slideChange: l => $(l)
          }
        }),
        {
          handleInitSlider: m,
          destroySlider: z,
          slider: _,
          activeIndex: c
        } = ne(se(() => e.list), {
          sliderRef: s
        }, {
          ...C.value
        });

      function $(l) {
        l && (c.value = l.realIndex, l.slides.forEach(function(T, f) {
          L(T, f)
        }))
      }

      function B() {
        o("close")
      }

      function L(l, T) {
        let f = "";
        if (r.value) f = "scale(1) translateX(0)";
        else {
          const w = T < c.value,
            E = `${r.value?"-45%":"-10%"} * ${T-c.value}`,
            O = w ? "-" : "+";
          T !== c.value && (f = `scale(0.8) translateX(calc(${E} ${O} 4.8rem))`, l.style.transition = "transform 0.2s ease-in-out")
        }
        l.style.transform = f
      }

      function v(l) {
        _.value && _.value.slideTo(l)
      }

      function P() {
        _.value && _.value.slidePrev()
      }

      function j() {
        _.value && _.value.slideNext()
      }
      return U(async () => {
        await le(), m()
      }), ie(() => {
        z()
      }), F(l => {
        d.value = !!l
      }, "isMobile"), F(l => {
        r.value = !!l
      }, "isTablet"), ee(() => r.value, () => {
        s.value && $(s.value?.swiper)
      }), (l, T) => (n(), a("div", {
        class: i(l.$style.StoriesModal)
      }, [b(Se, {
        class: i(l.$style.close),
        size: t(x),
        color: t(te).Tertiary,
        onClick: B
      }, null, 8, ["class", "size", "color"]), e.list && e.list.length > 1 ? (n(), a("div", {
        key: 0,
        class: i(l.$style.sliderContainer)
      }, [g("div", {
        ref_key: "sliderRef",
        ref: s,
        class: i(["swiper-container", l.$style.slider])
      }, [g("div", {
        class: i(["swiper-wrapper", l.$style.swiperWrapper])
      }, [g("div", {
        class: i(l.$style.overlay),
        onClick: B
      }, null, 2), (n(!0), a(V, null, Z(e.list, (f, w) => (n(), a("div", {
        key: f.id,
        class: "swiper-slide"
      }, [g("div", {
        class: i(l.$style.slideContainer)
      }, [b(J, K({
        class: [l.$style.slide, {
          [l.$style._activeSlide]: t(c) === w
        }]
      }, {
        ref_for: !0
      }, f, {
        count: e.list.length,
        "active-index": t(c),
        "is-active-slide": t(c) === w,
        onClick: p => v(w),
        onNext: j,
        onPrev: P
      }), null, 16, ["class", "count", "active-index", "is-active-slide", "onClick"])], 2)]))), 128))], 2)], 2)], 2)) : (n(), a("div", {
        key: 1,
        class: i([l.$style.sliderContainer, l.$style._centered])
      }, [b(J, K({
        class: [l.$style.slide, {
          [l.$style._activeSlide]: e.list.length === 1
        }]
      }, e.list[0], {
        count: e.list.length,
        "active-index": t(c),
        "is-active-slide": !0
      }), null, 16, ["class", "count", "active-index"])], 2))], 2))
    }
  }),
  pt = "_StoriesModal_s749z_15",
  gt = "_sliderContainer_s749z_35",
  yt = "__centered_s749z_45",
  St = "_swiperWrapper_s749z_56",
  wt = "_slider_s749z_35",
  $t = "_slideContainer_s749z_85",
  kt = "_slide_s749z_35",
  bt = "__activeSlide_s749z_121",
  ht = "_close_s749z_161",
  Ct = "_overlay_s749z_174",
  Mt = {
    StoriesModal: pt,
    sliderContainer: gt,
    _centered: yt,
    swiperWrapper: St,
    slider: wt,
    slideContainer: $t,
    slide: kt,
    _activeSlide: bt,
    close: ht,
    overlay: Ct
  },
  zt = {
    $style: Mt
  },
  xt = N(mt, [
    ["__cssModules", zt]
  ]),
  Tt = ["innerHTML"],
  It = {
    class: "swiper-wrapper"
  },
  Bt = q({
    __name: "StoriesList",
    props: {
      title: {
        default: ""
      },
      size: {
        default: k.Large
      },
      isAlternative: {
        type: Boolean,
        default: !1
      },
      visibleItems: {
        default: 4
      },
      list: {
        default: () => []
      },
      isSmallTitle: {
        type: Boolean,
        default: !1
      }
    },
    setup(u, {
      expose: M
    }) {
      const e = u,
        o = W(),
        s = I(!1),
        d = I(0),
        r = A("sliderRef"),
        y = A("navigationRef"),
        x = A("paginationRef"),
        C = {
          spaceBetween: 24,
          slidesPerView: "auto",
          grabCursor: !0,
          watchOverflow: !0,
          breakpoints: {
            0: {
              spaceBetween: 12
            },
            1440: {
              spaceBetween: 24
            }
          }
        },
        {
          activeIndex: m,
          handleInitSlider: z,
          destroySlider: _,
          currentSlideProgress: c,
          isReady: $,
          isLocked: B
        } = ne(se(() => e.list), {
          sliderRef: r,
          navigationRef: y,
          paginationRef: x
        }, {
          ...C
        }),
        L = h(() => [{
          [o[`_${e.size}`]]: e.size,
          [o._alternative]: e.isAlternative,
          [o._smallTitle]: e.isSmallTitle
        }]),
        v = h(() => e.size === k.Large && e.list && e.list.length || e.isAlternative),
        P = h(() => {
          const f = e.list.length,
            w = f - e.visibleItems;
          return w <= 1 ? {
            list: e.list.slice(0, f),
            hiddenCount: 0
          } : {
            list: e.list.slice(0, e.visibleItems),
            hiddenCount: w
          }
        }),
        j = h(() => v.value && $.value && !B.value),
        l = f => {
          e.list.length && (d.value = f, s.value = !0)
        };

      function T(f = 0) {
        d.value = f, s.value = !0
      }
      return M({
        openStories: T
      }), U(async () => {
        await le(), v.value && z()
      }), ie(() => {
        v.value && _()
      }), (f, w) => (n(), a("div", {
        class: i([t(o).MainStories, t(L)])
      }, [e.title || t(v) ? (n(), a("div", {
        key: 0,
        class: i(t(o).head)
      }, [e.title && e.size !== t(k).Small ? (n(), a("div", {
        key: 0,
        class: i(t(o).title),
        innerHTML: e.title
      }, null, 10, Tt)) : S("", !0), fe(b(we, {
        ref_key: "navigationRef",
        ref: y,
        class: i(t(o).navigation),
        max: e.list && e.list.length - 1,
        index: t(m),
        progress: t(c),
        "show-count": !1,
        border: ""
      }, null, 8, ["class", "max", "index", "progress"]), [
        [me, t(j)]
      ])], 2)) : S("", !0), g("div", {
        class: i(t(o).list)
      }, [t(v) ? (n(), a("div", {
        key: 0,
        ref_key: "sliderRef",
        ref: r,
        class: i(["swiper-container", t(o).slider])
      }, [g("div", It, [(n(!0), a(V, null, Z(e.list, (p, E) => (n(), R(X, {
        id: p.id,
        key: p.id,
        is_circle: p.is_circle,
        title: p.title,
        preview: p.preview,
        size: e.size,
        class: "swiper-slide",
        onClick: O => l(E)
      }, null, 8, ["id", "is_circle", "title", "preview", "size", "onClick"]))), 128))])], 2)) : (n(), a(V, {
        key: 1
      }, [(n(!0), a(V, null, Z(t(P).list, (p, E) => (n(), R(X, {
        id: p.id,
        key: p.id,
        is_circle: p.is_circle,
        title: p.title,
        preview: p.preview,
        size: e.size,
        class: "swiper-slide",
        onClick: O => l(E)
      }, null, 8, ["id", "is_circle", "title", "preview", "size", "onClick"]))), 128)), t(P).hiddenCount > 0 ? (n(), a("div", {
        key: 0,
        class: i([t(o).hiddenItems, t(L)])
      }, pe(t(P).hiddenCount) + "+ ", 3)) : S("", !0)], 64))], 2), t(v) ? (n(), a("div", {
        key: 1,
        ref_key: "paginationRef",
        ref: x,
        class: i([t(o).pagination, "swiper-pagination"])
      }, null, 2)) : S("", !0), b(ge, {
        "model-value": t(s),
        "onUpdate:modelValue": w[1] || (w[1] = p => s.value = !1)
      }, {
        default: H(() => [e.list && e.list.length ? (n(), R(xt, {
          key: 0,
          list: e.list,
          "initial-index": t(d),
          onClose: w[0] || (w[0] = p => s.value = !1)
        }, null, 8, ["list", "initial-index"])) : S("", !0)]),
        _: 1
      }, 8, ["model-value"])], 2))
    }
  }),
  Lt = "_MainStories_1uql4_15",
  Pt = "__large_1uql4_18",
  Et = "_head_1uql4_27",
  Vt = "_title_1uql4_32",
  At = "_slider_1uql4_47",
  Rt = "_list_1uql4_50",
  qt = "_navigation_1uql4_55",
  Nt = "_pagination_1uql4_59",
  Ht = "__medium_1uql4_77",
  Dt = "__alternative_1uql4_90",
  Gt = "__small_1uql4_116",
  Zt = "__smallTitle_1uql4_119",
  jt = "_hiddenItems_1uql4_132",
  Ot = {
    MainStories: Lt,
    _large: Pt,
    head: Et,
    title: Vt,
    slider: At,
    list: Rt,
    navigation: qt,
    pagination: Nt,
    _medium: Ht,
    _alternative: Dt,
    _small: Gt,
    _smallTitle: Zt,
    hiddenItems: jt
  },
  Kt = {
    $style: Ot
  },
  Yt = N(Bt, [
    ["__cssModules", Kt]
  ]);
export {
  Yt as S, xt as a
};