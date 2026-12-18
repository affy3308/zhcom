import {
  p as b
} from "./DFbZ7N5D.js";
import {
  t as z,
  a as P
} from "./C2cQi9n_.js";
import {
  H as E,
  $ as H,
  aj as K,
  Z as n,
  h as W,
  C as N,
  a5 as X,
  a6 as Y,
  aM as _
} from "./DYg5hYBM.js";

function U(r, i = ["facets", "count", "results"]) {
  if (r && typeof r == "object") {
    const g = {};
    return Object.keys(r).forEach(u => {
      i.includes(u) || (g[u] = r[u])
    }), g
  } else return console.warn("[extractInfo] argument is not an object! Got " + r), {}
}

function te(r = {}, i, g = !0, u = !1, w = 16, I = !1, c = [], d = null) {
  const h = E(),
    S = H(),
    s = K({
      specs: {},
      facets: {},
      values: JSON.parse(JSON.stringify(n(r))),
      lastSearchValues: {},
      additionalInfo: {},
      results: [],
      count: 0,
      pageInfo: {
        limit: n(d) ?? n(w),
        offset: 0,
        hasNext: !1
      },
      flags: {
        isAppending: !1,
        isReloading: !1
      }
    });
  let a = null,
    o = null,
    f = 0;
  const p = W(() => {
    const e = s.values,
      t = n(r);
    return Object.keys(e).filter(l => JSON.stringify(e[l]) !== JSON.stringify(t[l])).length
  });
  u && window?.addEventListener("popstate", async () => {
    await z(J, 300)
  });
  async function B() {
    try {
      return await n(i).getSpecs() || []
    } catch (e) {
      console.error("[useFilter] handleFetchSpecs: request failed: ", e)
    }
  }
  async function L() {
    a && a.abort(), a = new AbortController;
    try {
      const e = await n(i).getFacets(s.values, {
        signal: a.signal
      });
      a = null;
      const t = e?.facets || e?.results || e;
      return {
        facets: Array.isArray(t) ? b(t) : t || {},
        count: e?.count || null,
        additionalInfo: U(e)
      }
    } catch (e) {
      console.error("[useFilter] handleFetchFacets: request failed: ", e)
    }
  }
  async function R() {
    o && o.abort(), o = new AbortController;
    try {
      const e = {
          ...s.values,
          limit: s.pageInfo.limit,
          offset: s.pageInfo.offset
        },
        t = await n(i).getResults(e, {
          signal: o.signal
        });
      return o = null, t || []
    } catch (e) {
      console.error("[useFilter] handleFetchResults: ", e)
    }
  }
  async function M() {
    try {
      const e = await B();
      s.specs = e?.results || e || {}
    } catch (e) {
      console.error("[useFilter] onUpdateSpecs: ", e)
    }
  }
  async function x() {
    try {
      const e = await L();
      s.facets = e?.facets || e || {}, s.count = e?.count || 0, s.additionalInfo = e?.additionalInfo || {}
    } catch (e) {
      console.error("[useFilter] onUpdateFacets: ", e)
    }
  }
  async function O(e = 0) {
    try {
      const t = () => new Promise(y => {
        setTimeout(() => {
          y(!0)
        }, e)
      });
      s.pageInfo.limit = n(d) ?? n(w);
      const [l] = await Promise.all([R(), t()]);
      s.results = l?.results || l || [], s.pageInfo.hasNext = !!l?.next
    } catch (t) {
      console.error("[useFilter] onUpdateResults: ", t)
    }
    await N()
  }
  async function Q() {
    s.flags.isAppending = !0;
    try {
      s.pageInfo.offset = s.results.length, s.pageInfo.limit = n(w);
      const e = await R();
      e?.results && (s.results = s.results.concat(e?.results)), s.pageInfo.hasNext = !!e?.next
    } catch (e) {
      console.error("[useFilter] onAppendResults: ", e)
    }
    await N(), s.flags.isAppending = !1
  }
  async function T(e) {
    s.flags.isReloading = !0;
    try {
      s.pageInfo.offset = e;
      const t = await R();
      t?.results?.length && (s.results = t.results), s.pageInfo.hasNext = !!t?.next
    } catch (t) {
      console.error("[useFilter] handlePaginate: ", t)
    }
    await N(), s.flags.isReloading = !1
  }
  async function v(e = {}, t = 300) {
    const l = ++f;
    if (s.flags.isReloading = !0, A(e), await C(t), l === f) {
      if (g) {
        const y = {},
          q = s.values,
          $ = n(r);
        Object.keys(q).forEach(m => {
          if (n(c).includes(m)) return;
          const F = q[m];
          ((Array.isArray(F) ? F.length : !["", void 0, null].includes(F)) || JSON.stringify(F) !== JSON.stringify($[m])) && (y[m] = F)
        }), X(y, S, h, !!u)
      }
      s.flags.isReloading = !1
    }
  }
  async function J(e = 300) {
    const t = ++f;
    s.flags.isReloading = !0, A(h.query, !0), await C(e), t === f && (s.flags.isReloading = !1)
  }
  async function C(e = 300) {
    j(), I ? await O(e) : await Promise.all([x(), O(e)])
  }

  function A(e = {}, t) {
    let l = Object.fromEntries(Object.entries(e).filter(y => Object.keys(s.values).includes(y[0])));
    t && !Object.entries(l)?.length && (l = n(r)), P(s.values, l)
  }
  async function V() {
    await v(n(r))
  }

  function j() {
    s.pageInfo.offset = 0
  }
  async function D() {
    await v(JSON.parse(JSON.stringify(s.lastSearchValues)))
  }

  function G(e) {
    localStorage?.[e] && P(s.lastSearchValues, JSON.parse(localStorage.getItem(e)))
  }

  function Z(e) {
    if (!p.value && localStorage[e]) {
      localStorage.removeItem(e);
      return
    }
    localStorage.setItem(e, JSON.stringify(s.values))
  }
  return {
    state: s,
    usedFiltersCount: p,
    handleFetchResults: R,
    handlePaginate: T,
    onUpdateSpecs: M,
    onUpdateFacets: x,
    onUpdateResults: O,
    onAppendResults: Q,
    onValuesChanged: v,
    setValuesFromQuery: J,
    onReset: V,
    assignValues: A,
    resetPageInfo: j,
    saveToLocalStorage: Z,
    loadFromLocalStorage: G,
    applyLastSearch: D
  }
}

function ae(r = {}, i, g = !1) {
  const u = E();
  async function w(c, d, h) {
    let S = u?.query || {};
    d || (S = Object.fromEntries(Object.entries(u?.query).filter(p => Object.keys(r).includes(p[0]))));
    const s = h ? r : Y(r, S);
    let a, o, f;
    try {
      g ? f = await i.getResults(s) : [a, o, f] = await Promise.all([i.getSpecs(c ? s : void 0), i.getFacets(s), i.getResults(s)])
    } catch (p) {
      console.error("[getData/SSR] GET request failed: ", p), _({
        statusCode: p?.statusCode || 500,
        statusMessage: p?.statusMessage || "Ошибка запроса данных"
      })
    }
    return g ? {
      resultsRes: f
    } : {
      valuesRes: s,
      specsRes: a,
      facetsRes: o,
      resultsRes: f
    }
  }

  function I(c, d) {
    if (d) {
      const {
        valuesRes: h,
        specsRes: S,
        facetsRes: s,
        resultsRes: a
      } = d;
      if (c.values = h || JSON.parse(JSON.stringify(r)), c.count = s?.count || a?.count || a?.results?.length, c.results = Array.isArray(a) ? a : Array.isArray(
          a?.results) ? a.results : a || [], c.pageInfo.hasNext = !!a?.next, !g) {
        c.specs = b(S) || {};
        const o = s?.facets || s?.results || s;
        c.facets = Array.isArray(o) ? b(o) : o || {}, c.additionalInfo = U(s || {})
      }
    } else console.error("[prepareStates/SSR]: SSR request error")
  }
  return {
    fetchDataFromServer: w,
    prepareStates: I
  }
}
export {
  ae as a, te as u
};