import {
  Z as o,
  h as b
} from "./DYg5hYBM.js";

function y(c, l, u, a = !0) {
  if (!c || !l?.length) return "";
  const p = Array.isArray(c) ? c : [c],
    s = l?.filter(({
      value: f
    }) => p.includes(f) && JSON.stringify(f) !== JSON.stringify(u));
  return s.length ? a ? s.map(({
    label: f
  }) => f).join(", ") : s : ""
}

function h(c, l, u, a, p) {
  function s(i, n, t) {
    const e = y(i[t], n[t], o(u)[t], !1);
    return e ? e.map(r => ({
      key: t,
      ...r,
      fields: [{
        key: t,
        value: r.value
      }]
    })) : ""
  }

  function f(i, n, t) {
    const e = y(i[t], n[t], o(u)[t], !0);
    return e ? {
      key: t,
      label: e,
      fields: [t]
    } : ""
  }

  function F(i, n) {
    return Object.entries(i).filter(([t]) => !n.includes(t)).map(([t, e]) => ({
      key: t,
      func: e
    }))
  }

  function A(i, n, t, e) {
    return i.map(r => typeof r.func == "function" ? r.func(n, t, r.key, e) : r.func === "default-join" ? f(n, t, r.key) : s(n, t, r.key)).flat().filter(Boolean)
  }

  function j(i) {
    return Object.fromEntries(i.map(n => {
      if (typeof n == "object") {
        const {
          key: t,
          value: e
        } = n;
        let r = o(l)[t];
        return Array.isArray(r) ? Array.isArray(e) ? r = r.filter(g => !e.includes(g)) : r = r.filter(g => g !== e) : r = o(u)[t], [t, r]
      }
      return [n, o(u)[n]]
    }))
  }
  const m = b(() => {
    const i = F(o(c), o(a) || []);
    return A(i, o(l), o(p), o(u))
  });
  return {
    getDefaultFunctionFormattingJoin: f,
    options: m,
    resetFields: j
  }
}
export {
  h as u
};