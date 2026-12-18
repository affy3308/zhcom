import {
  br as a
} from "./DYg5hYBM.js";

function m(n, {
  hasBrackets: e = !0,
  useAreaCode4: t = !1
} = {}) {
  if (t) {
    const o = e ? "+$1 ($2) $3-$4" : "+$1 $2 $3-$4";
    return a(n).replace(/(\d{1})(\d{4})(\d{3})(\d{3})/, o)
  }
  const r = e ? "+$1 ($2) $3-$4-$5" : "+$1 $2 $3-$4-$5";
  return a(n).replace(/(\d{1})(\d{3})(\d{3})(\d{2})(\d{2})/, r)
}

function u(n, e = "") {
  if (typeof n != "number" && typeof n != "string") return console.warn("numbers-utils/toRoman: invalid type"), n;
  const t = parseInt(n.toString(), 10);
  if (isNaN(t)) return console.warn("numbers-utils/toRoman: invalid type"), n;
  const r = {
    M: 1e3,
    CM: 900,
    D: 500,
    CD: 400,
    C: 100,
    XC: 90,
    L: 50,
    XL: 40,
    X: 10,
    IX: 9,
    V: 5,
    IV: 4,
    I: 1
  };
  for (const o in r)
    if (t >= r[o] && t !== 0) return u(t - r[o], e + o);
  return e
}

function p(n) {
  return n.replace(/\r\n?/g, `
`)
}

function $(n) {
  return n ? n.replace(/<[^>]*>|&nbsp;/g, "").trim().length > 0 : !1
}

function f(n, e, t) {
  if (t && e.length > 1) {
    const r = e[e.length - 1];
    return {
      cleanTitle: e.slice(0, -1).join(" ").trim(),
      color: r
    }
  }
  return {
    cleanTitle: n
  }
}

function y(n, e, t = !1) {
  const r = (n || "").trim();
  if (!r) return {
    cleanTitle: ""
  };
  const o = r.split(/\s+/),
    i = o.findIndex(l => l.toLowerCase() === e.toLowerCase());
  if (i === -1) return f(r, o, t);
  const s = o.slice(0, i),
    c = o.slice(i + 1);
  return t ? {
    cleanTitle: s.join(" ").trim() || e,
    color: c.join(" ").trim() || void 0
  } : {
    cleanTitle: [...s, ...c].join(" ").trim() || e
  }
}

function g(n) {
  return [...n].sort((e, t) => e.order - t.order)
}
export {
  y as a, $ as h, p as n, m as p, g as s, u as t
};