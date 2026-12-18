import {
  aG as i
} from "./DYg5hYBM.js";
const $ = /^(utm_|gclid$|fbclid$|yclid$|ymclid$|_ga$|_openstat$|from$)/i;

function u(s) {
  const r = i(),
    o = Object.entries(r.query).filter(([t]) => !$.test(t)).sort(([t], [e]) => t.localeCompare(e)).map(([t, e]) => {
      const n = Array.isArray(e) ? [...e].sort().join(",") : e ?? "";
      return `${t}=${n}`
    }),
    a = o.length ? `?${o.join("&")}` : "";
  return `${s}:${r.path}${a}`
}
export {
  u
};