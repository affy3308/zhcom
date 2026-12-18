import {
  d as m,
  I as d,
  c as u,
  w as v,
  a1 as y,
  o as c,
  N as h,
  v as g
} from "./DYg5hYBM.js";
const w = m({
  __name: "FadeSizeTransition",
  props: {
    param: {
      default: "height"
    },
    paramOnly: {
      type: Boolean,
      default: !1
    },
    customParam: {
      default: "auto"
    },
    appear: {
      type: Boolean,
      default: !1
    },
    disappear: {
      type: Boolean,
      default: !1
    },
    optionAnimation: {
      default: () => ({
        leave: {},
        enter: {}
      })
    },
    resetHeightComplete: {
      type: Boolean,
      default: !1
    }
  },
  emits: ["enter", "leave", "before-enter", "before-leave", "after-enter", "after-leave"],
  setup(l, {
    emit: i
  }) {
    const e = l,
      t = i,
      {
        $gsap: n
      } = d(),
      r = g("auto");

    function s(a, o) {
      t("enter"), n.fromTo(a, {
        [e.param]: e.appear ? 0 : r.value,
        ...e.paramOnly ? {} : {
          opacity: 0
        }
      }, {
        [e.param]: e.customParam,
        ...e.paramOnly ? {} : {
          opacity: 1
        },
        duration: .3,
        ease: "power1.in",
        delay: .1,
        onStart: () => {
          a.style.overflow = "hidden", t("before-enter")
        },
        onComplete: () => {
          a.style.overflow = "visible", t("after-enter"), o(), e.resetHeightComplete && (a.style.height = "0")
        },
        ...e.optionAnimation.enter
      })
    }

    function p(a, o) {
      t("leave"), r.value = a.getBoundingClientRect()[e.param], e.resetHeightComplete && (a.style.height = "auto"), n.to(a, {
        ...e.paramOnly ? {} : {
          opacity: 0
        },
        ...e.disappear ? {
          [e.param]: 0
        } : {},
        duration: .3,
        ease: "power1.in",
        delay: .1,
        onStart: () => {
          a.style.overflow = "hidden", t("after-enter")
        },
        onComplete: () => {
          a.style.overflow = "visible", t("after-leave"), o()
        },
        ...e.optionAnimation.leave
      })
    }
    return (a, o) => (c(), u(y, {
      css: !1,
      mode: "out-in",
      onBeforeEnter: o[0] || (o[0] = f => t("before-enter")),
      onEnter: s,
      onLeave: p,
      onBeforeLeave: o[1] || (o[1] = f => t("before-leave"))
    }, {
      default: v(() => [h(a.$slots, "default")]),
      _: 3
    }))
  }
});
export {
  w as _
};