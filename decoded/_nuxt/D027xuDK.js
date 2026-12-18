import {
  C as s,
  v as u
} from "./DYg5hYBM.js";

function i(a) {
  const e = u(null);
  async function n() {
    await s();
    const r = e.value,
      o = r?.$el ?? r;
    if (!o || typeof o.querySelector != "function") return !1;
    const t = ["input", "textarea", "select", '[role="combobox"]', '[role="textbox"]', "button", '[tabindex]:not([tabindex="-1"])'].map(c => o.querySelector(
      c)).find(Boolean);
    return t ? (t.focus(), t.scrollIntoView?.({
      behavior: "smooth",
      block: "center"
    }), !0) : !1
  }
  return {
    rootRef: e,
    focusRoot: n
  }
}
export {
  i as u
};