import {
  aj as W,
  v as c,
  C as S
} from "./DYg5hYBM.js";

function g(l) {
  const o = c(!1),
    i = c(!1),
    n = W({
      scrollLeft: 0,
      scrollWidth: 0,
      offsetWidth: 0
    });

  function r() {
    o.value || (o.value = !0, requestAnimationFrame(s))
  }

  function s() {
    const e = l.value;
    e && (Object.assign(n, {
      scrollLeft: e.scrollLeft,
      scrollWidth: e.scrollWidth,
      offsetWidth: e.offsetWidth
    }), o.value = !1)
  }
  async function f() {
    if (!l.value) return null;
    a(), s(), i.value = !1, await S()
  }

  function u() {
    i.value || (i.value = !0, requestAnimationFrame(f))
  }

  function a(e, d) {
    const t = l.value,
      h = e || (t.scrollWidth - t.offsetWidth) / 2,
      v = d || (t.scrollHeight - t.offsetHeight) / 2;
    t.scrollLeft = h, t.scrollTop = v
  }
  return {
    scrollData: n,
    onScroll: r,
    handleResize: u,
    handleScroll: a
  }
}
export {
  g as u
};