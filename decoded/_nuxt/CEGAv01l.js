import {
  S as c
} from "./DF5yIbFE.js";
import {
  H as g,
  aD as i,
  h as p,
  I as f,
  bA as h
} from "./DYg5hYBM.js";

function S(o) {
  const r = g(),
    a = p(() => {
      const t = o?.seo?.tags;
      if (!Array.isArray(t) || !t?.length) return n();
      const s = {};
      return t.forEach(e => {
        s[e.title] = e.image || e.content
      }), s
    });

  function n() {
    if (!o || f().$seo(r.path)) return {};
    const t = `${h}-`,
      s = String(r.name ?? ""),
      e = s.startsWith(t) ? s.slice(t.length) : s,
      u = c?.[e];
    return u?.(o) || {}
  }
  i(a.value)
}
export {
  S as u
};