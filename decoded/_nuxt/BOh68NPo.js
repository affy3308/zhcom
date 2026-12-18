import {
  h as g,
  Z as F,
  aA as x
} from "./DYg5hYBM.js";
import {
  u as q
} from "./C_kF9PTb.js";

function C(m, h) {
  const f = g(() => F(m)?.map(a => {
      const [s = "", p = ""] = a?.split("-") || [];
      return {
        year: s,
        quarter: p
      }
    }) || []),
    b = g(() => {
      const a = {};
      for (const {
          year: s,
          quarter: p
        }
        of f.value) s && (a[s] || (a[s] = new Set), p && a[s].add(p));
      return Object.entries(a)?.map(([s, p]) => ({
        year: s,
        quarters: Array.from(p)
      })) || []
    });

  function d(a) {
    return f.value.filter(s => s.year === a)
  }

  function $(a) {
    return d(a).map(s => s.quarter).filter(s => s)
  }
  const _ = g(() => []),
    S = g(() => []);

  function y(a, s) {
    return `${a}-${s}`
  }
  return {
    completionFormating: f,
    uniqueCompletionFormating: b,
    handleGetYear: d,
    handleGetQuarter: $,
    getYears: _,
    getQuarters: S,
    getDecodeCompletion: y
  }
}

function w() {
  function m(e, n, t, r = !0) {
    if (!e || !n?.length) return "";
    const o = Array.isArray(e) ? e : [e],
      l = n?.filter(({
        value: i
      }) => o.includes(i) && JSON.stringify(i) !== JSON.stringify(t));
    return l.length ? r ? l.map(({
      label: i
    }) => i).join(", ") : l : ""
  }

  function h(e, n, t, r) {
    const o = m(e[r], n[r], t[r], !1);
    return o ? o.map(l => ({
      key: r,
      ...l,
      fields: [{
        key: r,
        value: l.value
      }]
    })) : ""
  }

  function f(e, n, t, r) {
    const o = m(e[r], n[r], t[r], !0);
    return o ? {
      key: r,
      label: o,
      fields: [r]
    } : ""
  }
  const b = (e, n, t = "price") => {
      let r = "";
      const o = x(e[`${t}_min`], "millions"),
        l = x(e[`${t}_max`], "millions");
      return e[`${t}_min`] && e[`${t}_max`] ? r = `${o}-${l} млн ₽` : e[`${t}_min`] ? r = `от ${o} млн ₽` : e[`${t}_max`] && (r = `до ${l} млн ₽`), r ? {
        label: r,
        fields: [`${t}_min`, `${t}_max`]
      } : ""
    },
    d = (e, n, t = "payment") => {
      let r = "";
      const o = e[`${t}_min`],
        l = e[`${t}max`];
      return e[`${t}_min`] && e[`${t}max`] ? r = `${o}-${l} ₽/мес.` : e[`${t}_min`] ? r = `от ${o} ₽/мес.` : e[`${t}_max`] && (r = `до ${l} ₽/мес.`), r ? {
        label: r,
        fields: [`${t}_min`, `${t}_min`]
      } : ""
    },
    $ = e => {
      let n = "";
      const t = e.area_min,
        r = e.area_max;
      return t && r ? n = `${t}-${r} м²` : t ? n = `от ${t} м²` : r && (n = `до ${r} м²`), n ? {
        label: n,
        fields: ["area_min", "area_max"]
      } : ""
    },
    _ = (e, n) => {
      if (e.custom_rooms?.length) {
        const t = m(e.custom_rooms, n.custom_rooms, {
          custom_rooms: []
        }, !1);
        if (Array.isArray(t)) return t.map(r => ({
          label: r.label,
          fields: [{
            key: "custom_rooms",
            value: r.value
          }]
        }))
      }
      return ""
    },
    S = e => {
      let n = "";
      const t = e.floor_min,
        r = e.floor_max;
      return t && r ? n = `${t} — ${r} этаж` : t ? n = `от ${t} этажа` : r && (n = `до ${r} этажа`), n ? {
        label: n,
        fields: ["floor_min", "floor_max"]
      } : ""
    },
    y = e => e.exclude_last_floor ? {
      label: "Не последний",
      fields: ["exclude_last_floor"]
    } : "",
    a = e => e.exclude_first_floor ? {
      label: "Не первый",
      fields: ["exclude_first_floor"]
    } : "",
    s = e => e.euro ? {
      label: "Евро",
      fields: ["euro"]
    } : "",
    p = (e, n) => {
      const {
        uniqueCompletionFormating: t,
        getDecodeCompletion: r
      } = C(e.completion), o = t.value;
      if (!e.completion || !o.length) return "";

      function l(i) {
        return i.quarters.length ? `${i.quarters.join(",")} кв. ${i.year} г.` : Number(i.year) <= 1900 ? (n.completion || []).find(c => c.value === i.year)
          ?.label || "" : i.year
      }
      return o.map(i => ({
        label: l(i),
        fields: [{
          key: "completion",
          value: i.quarters.length ? i.quarters.map(u => r(i.year, u)) : i.year
        }]
      }))
    },
    A = (e, n) => {
      if (!e.project?.length) return "";
      const t = n.project || [];
      let r = h(e, {
        project: t
      }, {
        project: []
      }, "project") || [];
      return r.length && (r = r.map(o => {
        const l = t.find(i => i.value === o.value)?.buildings || [];
        return {
          ...o,
          fields: [...o.fields, {
            key: "building",
            value: l.map(i => i.value)
          }]
        }
      })), r
    };
  return {
    customScheme: {
      price: b,
      area: $,
      rooms: _,
      floor: S,
      excludeLastFloor: y,
      excludeFirstFloor: a,
      completion: p,
      euro: s,
      payment: d,
      project: A,
      tags: (e, n) => {
        if (!e.tags?.length) return "";
        const t = new Map;
        n?.forEach(o => {
          (o?.choices || []).forEach(l => {
            t.set(String(l.value), l)
          })
        });
        const r = e.tags?.map(o => t.get(String(o))).filter(Boolean);
        return r.length ? r.map(o => ({
          label: o.label,
          fields: [{
            key: "tags",
            value: o.value
          }]
        })) : ""
      },
      projectJoin: (e, n) => {
        const t = A(e, n);
        return t ? {
          label: t?.map(r => r.label).join(", "),
          fields: ["building", "project"]
        } : ""
      },
      superDiscount: e => {
        const n = q();
        return e.has_superdiscount ? {
          label: n?.promotionSettings?.title,
          fields: ["has_superdiscount"]
        } : ""
      },
      building: (e, n) => {
        const t = e.building;
        if (!Array.isArray(t) || !t.length) return "";
        const r = n.project || [],
          o = new Map;
        r.forEach(u => {
          (u.buildings || []).forEach(c => {
            o.set(String(c.value), {
              projectValue: u.value,
              projectLabel: u.label,
              building: c
            })
          })
        });
        const l = new Map;
        t.forEach(u => {
          const c = o.get(String(u));
          if (!c) return;
          const j = String(c.projectValue);
          l.has(j) || l.set(j, {
            projectValue: c.projectValue,
            projectLabel: c.projectLabel,
            buildings: []
          }), l.get(j).buildings.push(c.building)
        });
        const i = Array.from(l.values()).map(u => ({
          label: `${u.projectLabel}, ${u.buildings.map(c=>c.label).join(", ")}`,
          fields: ["building"]
        }));
        return i.length ? i : ""
      }
    },
    getStrSpecs: m,
    getDefaultFunctionFormatting: h,
    getDefaultFunctionFormattingJoin: f
  }
}
export {
  w as u
};