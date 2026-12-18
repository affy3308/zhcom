function m() {
  function s(t, r, n, e = !0) {
    if (!t || !r?.length) return "";
    const c = Array.isArray(t) ? t : [t],
      o = r?.filter(({
        value: a
      }) => c.includes(a) && JSON.stringify(a) !== JSON.stringify(n));
    return o.length ? e ? o.map(({
      label: a
    }) => a).join(", ") : o : ""
  }

  function p(t, r, n, e) {
    const c = s(t[e], r[e], n[e], !1);
    return c ? c.map(o => ({
      key: e,
      ...o,
      fields: [{
        key: e,
        value: o.value
      }]
    })) : ""
  }

  function i(t, r, n, e) {
    const c = s(t[e], r[e], n[e], !0);
    return c ? {
      key: e,
      label: c,
      fields: [e]
    } : ""
  }

  function u(t, r, n, e, c) {
    const o = s(t[e], r[c], n[e], !1);
    return o ? o.map(a => ({
      key: e,
      ...a,
      fields: [{
        key: e,
        value: a.value
      }]
    })) : ""
  }
  return {
    customScheme: {
      project: (t, r) => t.project?.length ? u(t, r, {
        project: []
      }, "project", "projects") || [] : "",
      year: (t, r) => t.year?.length ? p(t, r, {
        year: []
      }, "year") || [] : ""
    },
    getStrSpecs: s,
    getDefaultFunctionFormatting: p,
    getDefaultFunctionFormattingJoin: i
  }
}
const {
  customScheme: l,
  getDefaultFunctionFormatting: f
} = m(), d = {
  property_class: "default",
  project: l.project,
  year: l.year,
  design: "default",
  features: "default"
}, h = {
  property_class: "default",
  year: l.year,
  design: "default",
  features: "default"
}, j = {
  property_class: "default",
  category: (s, p, i, u) => f(s, p, u, "category"),
  projects: (s, p, i, u) => f(s, p, u, "projects"),
  design: "default",
  features: "default"
};
export {
  h as m, d as n, j as p
};