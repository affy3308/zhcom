import {
  aN as H,
  v as c,
  h as M,
  I as b
} from "./DYg5hYBM.js";

function w(e, o) {
  const s = String(e ?? "").trim().toLowerCase();
  if (!s) return null;
  const m = [`min_price_${s}`, `min_price_${s}_room`, `min_price_${s}e_room`];
  for (const t of m)
    if (t in o) return t;
  return null
}

function F(e) {
  return {
    studio: "Студии",
    1: "1 комнатные",
    2: "2 комнатные",
    "2e": "1+ комнатные",
    3: "3 комнатные",
    "3e": "2+ комнатные",
    4: "4 комнатные",
    "4e": "3+ комнатные",
    "4_plus": "4+ комнатные"
  } [e] || `${e}-комнатные`
}

function S(e) {
  const o = e.match(/^min_price_(.+?)_room$/) || e.match(/^min_price_(studio)$/);
  return o ? o[1] : ""
}

function k(e) {
  return e === "studio" ? "0" : e
}

function E(e) {
  const o = e?.properties ?? {},
    s = o?.flats_price ?? {},
    m = (e.items ?? []).map(t => {
      const l = (t.extra_items ?? []).map(u => ({
        ...u,
        min_price: null
      }));
      if (t.info === "flats") {
        let u = l.map(r => {
          const a = w(r.info, s),
            i = a ? s[a] : null;
          return {
            ...r,
            min_price: i
          }
        });
        if (u.length === 0) {
          let r = 1e3;
          u = Object.entries(s).filter(([a, i]) => {
            const f = a.startsWith("min_price_") && (a.endsWith("_room") || a.includes("studio")),
              g = typeof i == "string" && i.length > 0;
            return f && g
          }).map(([a, i]) => {
            const f = S(a);
            return {
              id: r++,
              title: F(f),
              url: `/flats/?custom_rooms=${k(f)}`,
              info: f,
              min_price: i,
              order: 0
            }
          })
        }
        const p = u.map(r => r.min_price).filter(r => typeof r == "string" && r.length > 0),
          h = p.length ? Math.min(...p.map(Number)) : null;
        return {
          ...t,
          extra_items: u,
          min_price: h
        }
      }
      return t.info === "parking" ? {
        ...t,
        extra_items: l,
        min_price: o.min_price_parking ?? null
      } : t.info === "storage" ? {
        ...t,
        extra_items: l,
        min_price: o.min_price_storage ?? null
      } : {
        ...t,
        extra_items: l
      }
    });
  return {
    ...e,
    items: m
  }
}

function v(e) {
  return {
    ...e,
    tabs: (e?.tabs ?? []).map(E)
  }
}
const C = H("menu", function() {
  const e = c({
      tabs: [],
      id: 0,
      phone: "",
      city: null,
      personal_account_btn_link: "",
      personal_account_btn_text: "",
      personal_account_btn_icon: null
    }),
    o = c(0),
    s = c(!1),
    m = c(!1),
    t = c(!1),
    l = c(!1),
    u = c(!1),
    p = c(!1),
    h = c(!1),
    r = M(() => e.value?.tabs.find(n => n.id === o.value)),
    a = M(() => !!(r.value?.items?.length || r.value?.banners?.length || r.value?.projects?.length));
  let i = null;
  async function f() {
    if (i) return i;
    if (e.value?.tabs?.length) return;
    const {
      $fetchData: n
    } = b();
    i = (async () => {
      try {
        const _ = await n.header.getData();
        e.value = v(_?.[0])
      } catch (_) {
        console.warn("[useMenuStore/fetchMenu] GET request failed: ", _)
      }
    })();
    try {
      await i
    } finally {
      i = null
    }
  }
  async function g(n) {
    const {
      $fetchData: _
    } = b();
    try {
      const d = await _.header.getDataForPDF(n);
      e.value = v(d?.[0])
    } catch (d) {
      console.warn("[useMenuStore/fetchMenuForPDF] GET request failed: ", d)
    }
  }

  function P(n) {
    o.value = n
  }

  function x(n) {
    m.value = n
  }

  function y(n) {
    t.value = n
  }

  function T(n) {
    l.value = n
  }

  function D(n) {
    u.value = n
  }

  function I(n) {
    p.value = n
  }

  function $(n) {
    h.value = n
  }
  return {
    isHoveringTabs: t,
    isHoveringHeaderLinks: m,
    currentTab: o,
    headerMenu: e,
    isMobileMenuVisiblePopup: u,
    isMobileMenuVisibleDetailPopup: p,
    isMobileMenuVisibleDetailExtraPopup: h,
    mainMenuIsOpened: l,
    tabIsOpened: s,
    hasHeaderSubMenu: a,
    currentHeaderTab: r,
    fetchMenu: f,
    fetchMenuForPDF: g,
    setCurrentTab: P,
    setIsHoveringTabs: y,
    setIsHoveringHeaderLinks: x,
    toggleMainMenu: T,
    toggleMobileMenuPopup: D,
    toggleMobileMenuDetailPopup: I,
    toggleMobileMenuDetailExtraPopup: $
  }
});
export {
  C as u
};