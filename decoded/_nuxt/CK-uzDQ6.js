import {
  u as g
} from "./hOlY-xTI.js";
import {
  t as h,
  r as T
} from "./C2cQi9n_.js";
import {
  u as D
} from "./CMrNC6Cf.js";
import {
  I as E,
  B as H,
  C as b,
  ao as k,
  v,
  aj as y
} from "./DYg5hYBM.js";
const n = "7.2rem",
  F = {
    desktop: "--header-h",
    tablet: "--header-h",
    mobile: "--header-h"
  };

function V(l = F) {
  const {
    $device: s
  } = E(), o = g(), a = D(), e = y({
    isTicking: !1,
    lastScroll: 0,
    lastScrollForDirection: 0
  }), c = v({});

  function u() {
    const t = c[s?.device] || n,
      f = T(t),
      i = document.documentElement.scrollTop;
    if (i < f) {
      o.changeVisibility(!0);
      return
    }
    i > e.lastScroll && o.isVisible && o.changeVisibility(!1), e.lastScroll = i
  }

  function m() {
    const t = document.documentElement.scrollTop;
    t > e.lastScrollForDirection ? o.setScrollDirection("down") : t < e.lastScrollForDirection && o.setScrollDirection("up"), e.lastScrollForDirection = t
  }

  function d() {
    u(), m(), e.isTicking = !1
  }

  function S() {
    e.isTicking || (e.isTicking = !0, requestAnimationFrame(d))
  }

  function p() {
    const t = getComputedStyle(document.documentElement);
    return {
      Desktop: t.getPropertyValue(l.desktop)?.trim() || n,
      Tablet: t.getPropertyValue(l.tablet)?.trim() || n,
      Mobile: t.getPropertyValue(l.mobile)?.trim() || n
    }
  }
  const r = h(S, 300);
  return H(() => {
    b(() => {
      c.value = p(), e.lastScroll = document.documentElement.scrollTop, window.addEventListener("scroll", r)
    })
  }), k(() => {
    r && window.removeEventListener("scroll", r)
  }), {
    data: e,
    menuStore: a,
    throttleScroll: r,
    headerStore: o
  }
}
export {
  V as u
};