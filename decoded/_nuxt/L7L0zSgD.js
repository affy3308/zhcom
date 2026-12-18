import {
  v as W
} from "./DYg5hYBM.js";

function p() {
  const n = W(!1);

  function s(t) {
    t && (n.value ? (t.style.width = "auto", t.style.display = "inline-flex", t.style.minWidth = "max-content") : (t.style.width = "100%", t.style.display = "",
      t.style.minWidth = ""))
  }

  function u(t) {
    return t.value?.$el ?? t.value ?? null
  }

  function a(t) {
    return t.value ?? null
  }

  function f(t) {
    const e = t.querySelector?.(".tabs-list-container");
    return (e?.scrollWidth ?? e?.offsetWidth ?? t.scrollWidth ?? t.offsetWidth) || 0
  }

  function c(t) {
    return Math.floor(t.clientWidth || t.offsetWidth || 0)
  }

  function r(t, e) {
    const i = u(t),
      l = a(e);
    if (!i || !l) return;
    const d = f(i),
      h = c(l);
    n.value = d > h, s(i)
  }

  function o(t, e) {
    r(t, e)
  }
  return {
    isSlider: n,
    checkOffsetWidthTabs: o
  }
}
export {
  p as u
};