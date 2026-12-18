const __vite__mapDeps = (i, m = __vite__mapDeps, d = (m.f || (m.f = ["./CtjJnAFq.js", "./kGRW8eGI.js", "./DYg5hYBM.js", "./05mxoqqU.js", "./entry.Dqy4xDL9.css",
  "./VDropDownMenuTrigger.CKJKS5kY.css", "./CetFCjsH.js", "./VScrollBox.tW3unK0o.css", "./FilterDesktopTemplate.DYt7iLZ7.css", "./EK8wUrjh.js",
  "./LabelWrapper.hUhenzW2.css"
]))) => i.map(i => d[i]);
import {
  aK as y,
  u as _,
  h as u,
  aL as c,
  U as d,
  V as f,
  g as C,
  B as R,
  Z as k,
  $ as L,
  H as w,
  C as A
} from "./DYg5hYBM.js";
const D = d(() => f(() => import("./CtjJnAFq.js"), __vite__mapDeps([0, 1, 2, 3, 4, 5, 6, 7, 8]), import.meta.url)),
  M = d(() => f(() => import("./EK8wUrjh.js"), __vite__mapDeps([9, 2, 3, 4, 10]), import.meta.url));

function b(e, n, t, a, r, o) {
  return {
    label: e,
    fullWidth: t,
    value: n,
    placeholder: a,
    hasLabel: r,
    isModal: o
  }
}

function I(e) {
  return {
    label: e
  }
}

function E(e, n) {
  const {
    isDropdown: t,
    isModal: a,
    hasLabel: r,
    fullWidth: o,
    label: l,
    placeholder: m
  } = y(e), v = u(() => C(n)), h = u(() => t?.value ? c(D) : r?.value ? c(M) : "div"), g = u(() => t?.value ? b(l?.value, v.value, o?.value, m?.value, r?.value,
    a?.value) : r?.value ? I(l?.value) : {}), s = _(), p = u(() => [{
    [s._isDropdown]: t?.value,
    [s._fullWidth]: o?.value
  }]);
  return {
    getComponent: h,
    getAttrs: g,
    classList: p
  }
}
let i = !1;

function S() {
  return localStorage.getItem("city_changed") === "1"
}

function T() {
  i || (i = !0, A(() => {
    try {
      localStorage.removeItem("city_changed")
    } catch {}
  }))
}

function O(e) {
  R(async () => {
    if (!S()) {
      e.onCityUnchanged && await e.onCityUnchanged();
      return
    }
    T(), await e.onCityChanged();
    const t = k(e.localStorageKeys) ?? [];
    for (const a of t) try {
      localStorage.removeItem(a)
    } catch {}
    if (e.clearQueryOnChange) {
      const a = L(),
        r = w();
      await a.replace({
        path: r.path,
        query: {}
      })
    }
  })
}
export {
  E as a, O as u
};