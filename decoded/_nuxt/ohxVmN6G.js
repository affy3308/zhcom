import {
  ak as F,
  v as a,
  Z as o,
  h as M
} from "./DYg5hYBM.js"; /* empty css        */
import {
  C as T,
  N as W,
  P as O,
  A as _,
  E as q,
  S as Z
} from "./S6Jkq2uJ.js";
const j = {
  effect: "slide",
  autoplayDelay: 0,
  speed: 400,
  slidesPerView: 1,
  spaceBetween: 0,
  dynamicBullets: !1
};

function K(u, c, w) {
  const i = {
      ...j,
      ...w
    },
    n = a(null),
    f = a(0),
    h = a(0),
    m = a(0),
    v = a(!1),
    l = a(!1),
    S = a(!1),
    p = !!(i.autoplayDelay && i.visibility?.pauseWhenInvisible),
    B = M(() => {
      try {
        return o(u)?.length ? o(u)[f.value] : null
      } catch (e) {
        return console.error("Error accessing activeSlide:", e), null
      }
    });

  function b() {
    const e = B.value;
    return !!(e?.video || e?.video_mp4 || e?.video_webm)
  }

  function y() {
    const e = n.value?.autoplay;
    if (!(!p || !e)) {
      if (!S.value) {
        e.stop();
        return
      }!e.running && !b() && e.start()
    }
  }

  function I() {
    const e = o(c.navigationRef);
    if (!e) return {};
    const r = e?.nextRef?.btnRef,
      s = e?.prevRef?.btnRef;
    return r && s ? {
      nextEl: r,
      prevEl: s
    } : {}
  }

  function k() {
    const e = o(c.paginationRef);
    return e ? {
      el: e,
      type: "bullets",
      horizontalClass: "swiper-pagination",
      clickable: !0,
      dynamicBullets: i.dynamicBullets
    } : {}
  }

  function C() {
    const e = o(c.sliderRef);
    if (!e && o(u).length <= Number(i.slidesPerView)) return;
    const r = I(),
      s = k(),
      d = {
        modules: [T, W, O, _],
        navigation: r,
        pagination: s,
        on: {
          init: t => {
            t.update(), l.value = t.isLocked, requestAnimationFrame(() => {
              v.value = !0
            })
          },
          lock: t => {
            l.value = t.isLocked
          },
          unlock: t => {
            l.value = t.isLocked
          },
          slideChange: t => {
            f.value = t.realIndex
          },
          slideChangeTransitionEnd: E,
          autoplayTimeLeft: (t, x, g) => {
            h.value = g
          },
          progress: (t, x) => {
            const g = o(u)?.length || 1,
              R = x * Math.max(1, g - 1),
              D = Math.floor(R),
              z = R - D;
            m.value = z
          }
        },
        ...i
      };
    if (i.autoplayDelay && (d.autoplay = {
        delay: i.autoplayDelay,
        disableOnInteraction: !1
      }), i.effect === "fade") {
      const t = d?.modules || [];
      d.modules = [...t, q]
    }
    n.value = new Z(e, d), y()
  }
  p && F(c.sliderRef, ([e]) => {
    S.value = e?.isIntersecting ?? !1, y()
  }, i.visibility?.observer ?? {});

  function P() {
    try {
      n.value && (n.value.destroy(), n.value = null), l.value = !1, v.value = !1
    } catch (e) {
      console.error("Error destroying slider:", e)
    }
  }

  function E(e) {
    try {
      if (!i.autoplayDelay) return;
      if (b()) {
        e.autoplay.pause();
        return
      }
      if (p) {
        y();
        return
      }
      e.autoplay.running || e.autoplay.resume()
    } catch (r) {
      console.error("Error in handleChangeSliderAutoplay:", r)
    }
  }

  function V() {
    try {
      n.value?.slideNext()
    } catch (e) {
      console.error("Error in handleVideoEnded:", e)
    }
  }

  function L(e = !1) {
    try {
      if (!n.value) {
        console.warn("Slider isn't initialized");
        return
      }
      e ? n.value?.slidePrev() : n.value?.slideNext()
    } catch (r) {
      console.error("Error in changeSlide:", r)
    }
  }

  function A(e, r = i.speed) {
    try {
      if (!n.value) {
        console.warn("Slider isn't initialized");
        return
      }
      n.value?.slideTo(e, r)
    } catch (s) {
      console.error("Error in changeSlideByIndex:", s)
    }
  }

  function N() {
    try {
      if (!n.value) {
        console.warn("Slider isn't initialized");
        return
      }
      n.value.update(), l.value = n.value.isLocked
    } catch (e) {
      console.error("Error in updateSlider:", e)
    }
  }
  return {
    activeIndex: f,
    currentSlideProgress: h,
    currentSlideFraction: m,
    handleInitSlider: C,
    handleChangeSliderAutoplay: E,
    handleVideoEnded: V,
    destroySlider: P,
    changeSlide: L,
    changeSlideByIndex: A,
    updateSlider: N,
    slider: n,
    isReady: v,
    isLocked: l
  }
}
export {
  K as u
};