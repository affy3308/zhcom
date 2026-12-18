import {
  m as z
} from "./j5Nkb1Ev.js";
import {
  h as P,
  Z as T,
  I as Y,
  L as Z,
  v as V,
  af as q
} from "./DYg5hYBM.js";
import {
  p as G
} from "./DFbZ7N5D.js";
import {
  u as H,
  a as J
} from "./DKZjhNTj.js";

function M(u) {
  const [s, g, o] = String(u).split("-"), r = Number(s), p = Number(g), l = Number(o), c = Number.isFinite(r) && Number.isFinite(p) && Number.isFinite(l) ?
    new Date(r, p - 1, l).getTime() : Number.NaN;
  return {
    y: r,
    m: p,
    d: l,
    key: c
  }
}

function _(u) {
  const s = P(() => {
      const r = T(u).specs?.date,
        l = (Array.isArray(r) ? r : []).map(n => {
          const f = String(n.value ?? n.label),
            {
              y: i,
              m: h,
              key: y
            } = M(f);
          if (!Number.isFinite(y) || !Number.isFinite(i) || !Number.isFinite(h)) return null;
          const b = String(i),
            v = String(h).padStart(2, "0"),
            F = `${b}-${v}`;
          return {
            dc: n,
            key: y,
            year: b,
            month2: v,
            ym: F,
            m: h
          }
        }).filter(n => !!n).sort((n, f) => f.key - n.key),
        c = new Set;
      return l.filter(n => c.has(n.ym) ? !1 : (c.add(n.ym), !0)).map(n => ({
        ...n.dc,
        value: n.ym,
        label: `${z(Number(n.month2)-1,!1)} ${n.year}`,
        year: n.year,
        month: n.month2
      }))
    }),
    g = P(() => {
      const o = s.value;
      return o.length ? String(o[0].value) : null
    });
  return {
    dates: s,
    defaultLatestValue: g
  }
}

function x(u, s = {}) {
  const {
    $fetchData: g
  } = Y(), o = g.progress, r = s.allowAllPeriods ?? !1, p = s.autoPickFirstPeriodOnBuildingChange ?? !r, l = V(!0), c = V(1), m = s.defaultValues?.limit ?? 16,
    n = {
      project: u,
      building: "",
      year: "",
      month: "",
      limit: m
    }, f = {
      ...n,
      ...s.defaultValues ?? {},
      project: String(s.defaultValues?.project ?? n.project)
    }, {
      state: i,
      usedFiltersCount: h,
      onValuesChanged: y,
      onAppendResults: b,
      onReset: v
    } = H(f, o, !1, !1, m, !1, [], m), {
      fetchDataFromServer: F,
      prepareStates: R
    } = J(f, o), j = P(() => !i.values.year || !i.values.month), N = q(null);

  function A(e) {
    return o.getSpecs(e)
  }

  function D() {
    const e = i.specs?.date;
    if (!e?.length) return null;
    const t = e.map(C => d(C.value ?? C.label)).filter(Boolean).sort(),
      a = t[t.length - 1],
      [w, k] = a.split("-");
    return w && k ? {
      year: w,
      month: String(Number(k))
    } : null
  }

  function I(e) {
    if (!e) return null;
    const [t, a] = String(e).split("-");
    return t && a ? {
      year: t,
      month: String(Number(a))
    } : null
  }

  function d(e) {
    return e == null ? "" : String(e)
  }

  function L(e, t) {
    if (!e?.length) return;
    const a = d(t);
    return e.find(w => d(w.value) === a) ?? e[0]
  }

  function $() {
    const e = d(i.values?.building);
    if (e) return e;
    const t = i.specs?.building,
      a = i.results?.[0]?.building;
    return d(L(t, a)?.value)
  }
  async function B(e) {
    const t = await A({
        ...e,
        year: "",
        month: "",
        building: d(e.building)
      }),
      a = G(t);
    i.specs = {
      ...a,
      building: N.value ?? a.building
    }
  }
  async function S(e, t = !0) {
    const a = {
      ...i.values,
      ...e
    };
    await y(a), await B(a), t && c.value++
  }
  const E = async () => {
    l.value = !0;
    try {
      const e = await F(!0);
      R(i, e), N.value || (N.value = i.specs?.building ?? []);
      const t = $();
      await B({
        ...i.values,
        project: u,
        building: t,
        year: "",
        month: "",
        limit: m
      });
      const a = r ? null : D();
      await S({
        project: u,
        building: t,
        year: a?.year ?? "",
        month: a?.month ?? "",
        limit: m
      })
    } catch (e) {
      Z(e, "[ProgressBlock]: Exception in fetchInitialData")
    } finally {
      l.value = !1
    }
  };
  async function K(e) {
    const t = d(e?.building);
    if (!t || t === d(i.values.building)) return;
    await B({
      ...i.values,
      project: u,
      building: t,
      year: "",
      month: "",
      limit: m
    });
    const a = p && !r ? D() : null;
    await S({
      building: t,
      year: a?.year ?? "",
      month: a?.month ?? ""
    }, !1), c.value++
  }
  async function O(e) {
    const t = I(e?.date);
    if (!t) {
      if (!r) return;
      await S({
        year: "",
        month: ""
      });
      return
    }
    await S({
      year: t.year,
      month: t.month
    })
  }
  return {
    state: i,
    sliderKey: c,
    isLoading: l,
    usedFiltersCount: h,
    defaultValues: f,
    fetchInitialData: E,
    onChangeBuilding: K,
    onChangeDate: O,
    onAppendResults: b,
    onReset: v,
    isAllPeriods: j
  }
}
export {
  x as a, _ as u
};