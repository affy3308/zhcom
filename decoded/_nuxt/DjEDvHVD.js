import {
  a3 as H,
  H as Ve,
  I as Be,
  v as C,
  h as _,
  aj as ye,
  d as Y,
  E as le,
  O as et,
  k as Oe,
  b as V,
  n as r,
  g as e,
  e as E,
  l as $,
  q as tt,
  w as W,
  a1 as Q,
  c as N,
  f as U,
  o as f,
  s as xe,
  t as ie,
  u as ce,
  i as q,
  F as re,
  G as be,
  B as ot,
  ao as st,
  Z as ve,
  A as he,
  M as nt,
  N as lt,
  a as at,
  R as Fe,
  p as it,
  Q as Ce,
  a7 as ee,
  m as ae,
  a8 as Se,
  a4 as Ee,
  a0 as rt,
  $ as ct,
  J as ut,
  L as pt,
  a2 as dt,
  K as gt
} from "./DYg5hYBM.js";
import {
  A as ze,
  u as mt,
  F as ft
} from "./COLPv8E4.js";
import {
  P as Ae
} from "./B1DUrTo9.js";
import {
  C as De
} from "./CAkcqWdA.js";
import Ie from "./mQ6H4b5o.js";
import {
  p as He
} from "./DFbZ7N5D.js";
import {
  D as _t
} from "./BGn2ZPQ_.js";
import {
  P as vt,
  S as ht,
  a as yt,
  e as Ne,
  b as bt,
  c as St
} from "./DgV3LFCd.js";
import {
  E as Ue
} from "./CPvxFMkp.js";
import Pt from "./CEhZRjgH.js";
import wt from "./DqLUb6vT.js";
import {
  P as kt
} from "./BUFZ9Mmh.js";
import {
  E as je
} from "./DjZMmgTU.js";
import $t from "./ChTxpRiN.js";
import {
  D as Re,
  M as Le,
  a as Te
} from "./PAwitM3H.js";
import {
  P as Ct
} from "./CvZD_X7p.js";
import {
  V as jt
} from "./Dac8SJv4.js";
import {
  C as Rt
} from "./ypSbLUkJ.js";
import {
  L as Lt
} from "./BoTow-LV.js";
import {
  _ as Tt
} from "./CpkD8FxF.js";
import {
  E as Mt
} from "./C_kF9PTb.js";
import {
  L as Vt,
  a as Bt
} from "./CcBGes6l.js";
import {
  _ as Ot
} from "./BMM3Vo6i.js";
import {
  V as xt
} from "./GqPDZQaR.js";
import {
  P as Ft
} from "./BGpHwmE5.js";
import "./05mxoqqU.js";
import "./D9SaPWtq.js";
import "./C0yMeL26.js";
import "./B499eCia.js";
import "./CIiAKVbW.js";
import "./C3zEoqvr.js";
import "./Sa9WaGrU.js";
import "./BtHtuiNn.js";
import "./D027xuDK.js";
import "./CDL1m2HR.js";
import "./BOh68NPo.js";
import "./C2cQi9n_.js";
import "./DKZjhNTj.js";
import "./BCBCw00c.js";
import "./CCijRdYA.js";
import "./E5uTuwRy.js";
import "./DrYileOp.js";
import "./CkhpGIdL.js";
import "./CCLFCdBn.js";
import "./Buiez19i.js";
import "./hOlY-xTI.js";
import "./CMKdtzIs.js";
import "./FFb1ww2e.js";
import "./xajqwHTC.js";
import "./BCMz2uo3.js";
import "./BDPKx9dD.js";
import "./CdAr2hZX.js";
import "./DrhyrGKP.js";
import "./CoCZ-Ffj.js";
import "./BNnbVc4E.js";
import "./DBtzDKvT.js";
import "./COTpNHyp.js";
import "./9svy7Ab5.js";
import "./CbqNsXiQ.js";
import "./BkaYJT2R.js";
import "./BSLaN7Kk.js";
import "./C4ukvIDm.js";
import "./Li5BTTQl.js";
import "./D-WPymRQ.js";
import "./BBpftny1.js";
import "./CBzAmvCj.js";
import "./BP6h3vKQ.js";
import "./DUAkSe4l.js";
import "./CetFCjsH.js";
import "./BYvkOuQo.js"; /* empty css        */
import "./S6Jkq2uJ.js";
import "./DY51sjqO.js";
import "./Dz2fExCP.js";
import "./BSx5z1MT.js";
const Et = 12,
  We = {
    order: "original_price",
    limit: Et,
    area_max: null,
    area_min: null,
    floor_max: null,
    floor_min: null,
    price_max: null,
    price_min: null,
    effective_price: null,
    type: "",
    project: [],
    building: [],
    ceiling_height: [],
    tags: [],
    discount: "",
    section: null,
    floor_numbers: null
  };
var I = (o => (o.Projects = "projects", o.ParkingStorage = "parkingStorage", o))(I || {}),
  D = (o => (o.List = "list", o.Scheme = "scheme", o))(D || {});
const zt = {
    [H.Parking]: "Паркинг и машиноместа",
    [H.Storage]: "Кладовые"
  },
  At = [{
    value: "list",
    label: "Списком"
  }, {
    value: "scheme",
    label: "На плане этажа"
  }],
  Dt = {
    [H.Parking]: {
      title: "Машино-места в",
      titleMobile: "Машино-места",
      titleMobileTwo: "в"
    },
    [H.Storage]: {
      title: "Кладовые в",
      titleMobile: "Кладовые",
      titleMobileTwo: "в"
    }
  },
  It = [{
    name: "price",
    component: Ae,
    props: {
      label: "Стоимость, млн ₽",
      priceKey: "effective_price"
    }
  }, {
    name: "area",
    component: ze,
    props: {
      label: "Площадь, м²"
    }
  }, {
    name: "ceiling_height",
    component: De,
    props: {
      label: "Высота потолков, м",
      name: "ceiling_height"
    }
  }],
  Ht = [{
    name: "tags",
    component: Ie,
    props: {
      label: "",
      name: "tags",
      nameTags: "preimushchestva",
      additional: [{
        label: "",
        name: "has_superdiscount",
        prefixIcon: "lightning",
        special: !0
      }, {
        label: "Скидка",
        name: "discount",
        prefixIcon: "percent"
      }]
    }
  }],
  Nt = [{
    name: "price",
    component: Ae,
    props: {
      label: "Стоимость, млн ₽",
      priceKey: "effective_price"
    }
  }, {
    name: "area",
    component: ze,
    props: {
      label: "Площадь, м²"
    }
  }, {
    name: "ceiling_height",
    component: De,
    props: {
      name: "ceiling_height",
      isModal: !0
    },
    isModal: !0
  }, {
    name: "tags",
    component: Ie,
    props: {
      label: "Особенности",
      name: "tags",
      nameTags: "preimushchestva",
      hasLabel: !0,
      additional: [{
        label: "",
        name: "has_superdiscount",
        prefixIcon: "lightning",
        special: !0
      }, {
        label: "Скидка",
        name: "discount",
        prefixIcon: "percent"
      }]
    }
  }],
  Ut = {
    desktop: It,
    mobile: Nt,
    additional: Ht
  };

function Wt(o) {
  const h = Ve(),
    {
      $fetchData: t,
      $device: c
    } = Be(),
    n = o.view,
    d = o.schemeFloorId,
    l = _(() => h.path.includes(`/${H.Storage}`) ? H.Storage : H.Parking),
    g = C(I.Projects),
    y = C(null),
    u = ye({
      name: "",
      slug: "",
      buildings: [],
      sections: [],
      sectionsByBuilding: {}
    }),
    L = {
      getFacets: s => t.parkingStorage.getFacets(s),
      getSpecs: s => t.parkingStorage.getSpecs({
        ...s,
        type: l.value
      })
    },
    w = {
      [D.Scheme]: {
        getResults: (s = {}, p = {}) => {
          const m = d.value;
          return m ? t.propertyScheme.getResults(m, {
            ...s,
            type: l.value
          }, p) : Promise.resolve({
            results: {
              buildings: []
            }
          })
        },
        ...L
      }
    },
    S = _(() => zt[l.value]),
    i = _(() => w[D.Scheme]),
    a = _(() => n.value === D.Scheme && c.isDesktop);

  function P(s) {
    if (Array.isArray(s)) {
      const p = s.filter(m => m !== null && m !== "").map(String);
      return p.length ? p : null
    }
    return s === null || s === "" ? null : [String(s)]
  }

  function O(s) {
    return s === null || s === "" ? null : String(s)
  }

  function v() {
    return u.buildings?.[0] ?? null
  }

  function z(s) {
    return s ? u.sectionsByBuilding[String(s)] ?? [] : u.sections ?? []
  }

  function k(s) {
    return s?.[0] ?? null
  }

  function b(s) {
    const m = P(s?.building)?.[0] ?? null,
      R = O(s?.section),
      B = m && u.buildings.includes(String(m)) ? String(m) : v(),
      F = z(B),
      G = new Set(F.map(String)),
      fe = R && G.has(String(R)) ? String(R) : k(F);
    return {
      building: B ? [B] : null,
      section: fe
    }
  }
  const X = _(() => P(o.state.values?.building)?.[0] ?? null);
  async function j(s, p) {
    if (!u.slug) return;
    const m = await t.parkingStorage.getFilteredSpecs({
      type: l.value,
      project: u.slug,
      building: s || void 0,
      section: p || void 0
    });
    y.value = He(m)
  }

  function T(s) {
    const p = y.value?.floor_numbers ?? [];
    if (!p.length) return null;
    if (s != null) {
      const m = String(s);
      if (p.some(B => String(B.value) === m)) return m
    }
    return String(p[0].value)
  }

  function Z(s) {
    if (!u.slug) return s;
    const p = {
        ...o.state.values,
        ...s || {}
      },
      m = b({
        building: p.building,
        section: p.section
      });
    return {
      ...s,
      building: m.building,
      section: m.section
    }
  }
  const ue = _(() => {
      const s = o.state.specs?.building,
        p = Array.isArray(s) ? s : [],
        m = u.buildings;
      return (m?.length ? p.filter(B => m.includes(String(B.value))) : p).map(B => ({
        value: String(B.value),
        label: B.label
      }))
    }),
    pe = _(() => {
      const s = o.state.specs?.section,
        p = Array.isArray(s) ? s : [],
        m = X.value,
        R = z(m);
      if (!R.length) return [];
      const B = new Set(R.map(String));
      return p.filter(F => F.value !== "None" && F.value !== null).filter(F => B.has(String(F.value))).map(F => ({
        value: String(F.value),
        label: F.label === null ? String(F.value) : `${F.label}`
      })).sort((F, G) => F.label.localeCompare(G.label))
    });
  async function te(s, p, m) {
    if (!s) {
      g.value = I.Projects, u.name = "", u.slug = "", u.buildings = [], u.sections = [], u.sectionsByBuilding = {}, d.value = null, await o.onValuesChanged({
        project: [],
        building: [],
        section: null,
        floor_numbers: null
      });
      return
    }
    g.value = I.ParkingStorage, u.name = p || "", u.slug = s || "", u.buildings = (m ?? []).map(B => String(B.id)), u.sectionsByBuilding = (m ?? []).reduce((
      B, F) => (B[String(F.id)] = (F.sections ?? []).map(String), B), {}), u.sections = Object.values(u.sectionsByBuilding).flat();
    const R = b({
      building: o.state.values?.building,
      section: o.state.values?.section
    });
    await o.onValuesChanged({
      project: [s],
      building: R.building,
      section: R.section
    })
  }
  async function oe() {
    const s = String(h.query?.project || "");
    if (!s || u.slug) return;
    const p = o.projectsCards?.value;
    if (!p?.length) return;
    const m = p.find(R => String(R.slug) === s);
    m && await te(m.slug, m.name, m.buildings)
  }
  async function se(s) {
    if (!u.slug && (await oe(), !u.slug)) return;
    const p = b(s),
      m = p.building?.[0] ?? null,
      R = p.section ?? null;
    await j(m, R);
    const B = T(o.state.values.floor_numbers ?? null);
    d.value = B, await o.onValuesChanged({
      ...s,
      building: p.building,
      section: p.section,
      floor_numbers: B ? Number(B) : null
    })
  }
  async function de(s) {
    if (!s || s instanceof Event || g.value !== I.ParkingStorage) return o.onValuesChanged(s);
    const p = Object.prototype.hasOwnProperty.call(s, "building"),
      m = Object.prototype.hasOwnProperty.call(s, "section");
    if (n.value === D.Scheme && (p || m)) {
      await se({
        ...o.state.values,
        ...s
      });
      return
    }
    if (n.value === D.List) {
      if (p || m) {
        const R = Z(s);
        await o.onValuesChanged({
          ...R,
          floor_numbers: null
        });
        return
      }
      await o.onValuesChanged({
        ...s,
        floor_numbers: null
      });
      return
    }
    await o.onValuesChanged(s)
  }
  async function ge(s) {
    if (n.value = s, s !== D.Scheme) {
      d.value = null, await o.onValuesChanged({
        floor_numbers: null
      });
      return
    }
    await se({
      building: o.state.values?.building,
      section: o.state.values?.section
    })
  }
  async function ne(s) {
    const p = Number(s);
    o.state.values.floor_numbers !== p && (d.value = String(p), await o.onValuesChanged({
      floor_numbers: p
    }))
  }

  function K(s) {
    return {
      ...We,
      type: l.value,
      project: o.state.values?.project ?? null,
      ...s
    }
  }
  async function me() {
    if (g.value !== I.ParkingStorage) {
      await o.onReset();
      return
    }
    const {
      building: s,
      section: p,
      floor_numbers: m
    } = o.state.values ?? {};
    if (n.value === D.Scheme) {
      await o.onValuesChanged(K({
        building: s,
        section: p,
        floor_numbers: m ?? null
      }));
      return
    }
    const R = b({
      building: s,
      section: p
    });
    await o.onValuesChanged(K({
      building: R.building,
      section: R.section,
      floor_numbers: null
    }))
  }
  return {
    step: g,
    view: n,
    currentProject: u,
    titlePage: S,
    isSchemeInDesktop: a,
    buildingSpecs: ue,
    sectionSpecs: pe,
    filteredSpecs: y,
    onChangeStep: te,
    onChangeView: ge,
    onBeforeReset: me,
    apiParams: i,
    onValuesChanged: de,
    onChangeSchemeFloor: ne,
    hydrateProjectFromQueryOnce: oe
  }
}
const Yt = "К выбору проектов",
  qt = Y({
    __name: "ParkingStorageResultsHeader",
    props: {
      step: {},
      view: {},
      typePage: {},
      buildingSpecs: {},
      sectionSpecs: {},
      isScheme: {
        type: Boolean
      },
      titlePage: {},
      projectsCards: {},
      filteredSpecs: {},
      isLoading: {
        type: Boolean
      },
      isEmpty: {
        type: Boolean
      },
      isCityChanging: {
        type: Boolean
      },
      state: {}
    },
    emits: ["back", "change", "change:view"],
    setup(o, {
      emit: h
    }) {
      const t = o,
        c = h,
        n = ce(),
        d = C(""),
        l = C(le.Large),
        g = _(() => [{
          [n[`_${t.step}`]]: t.step
        }]),
        y = _(() => t.state.flags.isReloading);

      function u() {
        const w = t.state?.specs?.order,
          S = t.state?.values?.order,
          i = w.find(a => a?.value === S);
        d.value = i?.label ?? w[0]?.label ?? ""
      }

      function L(w, S) {
        const i = t.state?.values?.[S],
          a = w?.[S],
          P = Array.isArray(i) ? i[0] : i;
        String(P ?? "") !== String(a ?? "") && c("change", w)
      }
      return et(() => t.state?.values?.order, () => u(), {
        immediate: !0
      }), Oe(w => {
        l.value = w === "mobile" ? le.Small : le.Large
      }, "device"), (w, S) => {
        const i = tt,
          a = Pt,
          P = wt;
        return f(), V("div", {
          class: r([e(n).ParkingStorageResultsHeader, "containerMobile", e(g)])
        }, [E("div", {
          class: r(e(n).left)
        }, [$(i, {
          class: r([e(n).buttonBack, e(n)._adaptive]),
          theme: "grey",
          color: "tertiary",
          size: "large",
          "prefix-icon": "arrow-left-fill",
          onClick: S[0] || (S[0] = O => c("back"))
        }, {
          default: W(() => [xe(ie(Yt))]),
          _: 1
        }, 8, ["class"]), $(Q, {
          name: "fade",
          mode: "out-in"
        }, {
          default: W(() => [t.view !== e(D).Scheme ? (f(), N(a, {
            key: 0,
            class: r([e(n).order, e(n)._adaptive]),
            specs: t.state.specs?.order,
            "model-value": t.state.values?.order,
            "dropdown-width": "24.4rem",
            "dropdown-height": "24rem",
            name: "order",
            disabled: e(y),
            theme: "grey",
            "reset-label": "",
            "onUpdate:modelValue": S[1] || (S[1] = O => L(O, "order"))
          }, null, 8, ["class", "specs", "model-value", "disabled"])) : U("", !0)]),
          _: 1
        }), t.buildingSpecs?.length ? (f(), N(a, {
          key: 0,
          "model-value": String(t.state.values.building) || "",
          specs: t.buildingSpecs,
          placeholder: "",
          "reset-label": "",
          name: "building",
          "mobile-modal": "",
          label: "Дом",
          "modal-params": {
            title: "Номер дома",
            swipeClose: !0,
            isClose: !1,
            isCloseFooter: !0,
            sizeOption: e(l),
            animation: "slide_bottom",
            align: "bottom"
          },
          disabled: t.state.flags.isReloading,
          theme: "grey",
          border: "",
          class: r([e(n).select, e(n).selectMini]),
          "onUpdate:modelValue": S[2] || (S[2] = O => L(O, "building"))
        }, null, 8, ["model-value", "specs", "modal-params", "disabled", "class"])) : U("", !0), t.sectionSpecs?.length ? (f(), N(a, {
          key: 1,
          "model-value": String(t.state.values?.section) || "",
          specs: t.sectionSpecs,
          placeholder: "",
          "reset-label": "",
          "mobile-modal": "",
          label: "Секция",
          name: "section",
          disabled: t.state.flags.isReloading,
          theme: "grey",
          border: "",
          "modal-params": {
            title: "Номер секции",
            swipeClose: !0,
            isClose: !1,
            isCloseFooter: !0,
            sizeOption: e(l),
            animation: "slide_bottom",
            align: "bottom"
          },
          class: r([e(n).select, e(n).selectMini]),
          "onUpdate:modelValue": S[3] || (S[3] = O => L(O, "section"))
        }, null, 8, ["model-value", "specs", "disabled", "modal-params", "class"])) : U("", !0)], 2), $(P, {
          "model-value": t.view,
          specs: e(At),
          color: "primary",
          type: "segment",
          "bg-color": "white",
          class: r([e(n).bar, e(n)._adaptive]),
          "onUpdate:modelValue": S[4] || (S[4] = O => c("change:view", O))
        }, null, 8, ["model-value", "specs", "class"])], 2)
      }
    }
  }),
  Xt = "_ParkingStorageResultsHeader_1z132_15",
  Kt = "_order_1z132_25",
  Gt = "_selectMini_1z132_28",
  Qt = "_left_1z132_37",
  Zt = "__adaptive_1z132_49",
  Jt = "_buttonBack_1z132_50",
  eo = "_bar_1z132_51",
  to = {
    ParkingStorageResultsHeader: Xt,
    order: Kt,
    selectMini: Gt,
    left: Qt,
    _adaptive: Zt,
    buttonBack: Jt,
    bar: eo
  },
  oo = {
    $style: to
  },
  so = q(qt, [
    ["__cssModules", oo]
  ]),
  no = "Сначала выберите проект:",
  lo = Y({
    __name: "ParkingProjectList",
    props: {
      projectsCard: {
        default: null
      }
    },
    emits: ["choice:project"],
    setup(o, {
      emit: h
    }) {
      const t = h,
        c = o;
      return (n, d) => (f(), V("div", {
        class: r(n.$style.ParkingProjectList)
      }, [E("div", {
        class: r(n.$style.wrapper)
      }, [E("h2", {
        class: r(n.$style.text)
      }, ie(no), 2), c.projectsCard?.length ? (f(), V("div", {
        key: 0,
        class: r(n.$style.list)
      }, [(f(!0), V(re, null, be(c.projectsCard, (l, g) => (f(), N(kt, {
        key: g,
        project: l,
        type: e(H).Parking,
        class: r(n.$style.wrapperProject),
        "onChoice:project": d[0] || (d[0] = y => t("choice:project", y))
      }, null, 8, ["project", "type", "class"]))), 128))], 2)) : U("", !0)], 2)], 2))
    }
  }),
  ao = "_ParkingProjectList_7d19x_16",
  io = "_wrapper_7d19x_21",
  ro = "_text_7d19x_21",
  co = "_list_7d19x_49",
  uo = "_wrapperProject_7d19x_59",
  po = {
    ParkingProjectList: ao,
    wrapper: io,
    text: ro,
    list: co,
    wrapperProject: uo
  },
  go = {
    $style: po
  },
  mo = q(lo, [
    ["__cssModules", go]
  ]),
  fo = Y({
    __name: "ParkingPlaceListCard",
    props: {
      data: {
        default: () => []
      }
    },
    emits: ["click:button-scheme"],
    setup(o, {
      emit: h
    }) {
      const t = o,
        c = h;
      return (n, d) => (f(), V("div", {
        class: r(n.$style.ParkingPlaceListCard)
      }, [E("ul", {
        class: r(n.$style.list)
      }, [(f(!0), V(re, null, be(t.data, l => (f(), V("li", {
        key: l.id
      }, [$(vt, {
        data: l,
        "onClick:buttonScheme": d[0] || (d[0] = g => c("click:button-scheme", g))
      }, null, 8, ["data"])]))), 128))], 2)], 2))
    }
  }),
  _o = "_list_1653r_15",
  vo = {
    list: _o
  },
  ho = {
    $style: vo
  },
  yo = q(fo, [
    ["__cssModules", ho]
  ]),
  bo = Y({
    __name: "ParkingPlaceList",
    props: {
      data: {
        default: () => []
      },
      title: {
        default: ""
      },
      view: {}
    },
    emits: ["click:button-scheme"],
    setup(o, {
      emit: h
    }) {
      const t = o,
        c = h;
      return (n, d) => (f(), V("div", {
        class: r(n.$style.ParkingPlaceList)
      }, [E("div", {
        class: r(n.$style.wrapper)
      }, [E("div", {
        class: r(n.$style.list)
      }, [$(Q, {
        name: "fade",
        mode: "out-in"
      }, {
        default: W(() => [t.view === e(D).List ? (f(), N(yo, {
          key: 0,
          data: t.data,
          "onClick:buttonScheme": d[0] || (d[0] = l => c("click:button-scheme", l))
        }, null, 8, ["data"])) : U("", !0)]),
        _: 1
      })], 2)], 2)], 2))
    }
  }),
  So = {},
  Po = {
    $style: So
  },
  wo = q(bo, [
    ["__cssModules", Po]
  ]);

function ko(o, h, t, c, n, d = 24) {
  const l = ye({
    width: 0,
    height: 0
  });
  let g = null;

  function y() {
    const L = o.value;
    if (!L) return;
    const w = L.getBoundingClientRect();
    l.width = w.width, l.height = w.height
  }
  const u = _(() => {
    const L = ve(h),
      w = ve(t);
    if (!w && !L) return {
      left: "0px",
      top: "0px"
    };
    const {
      visualOffsetX: S = 0,
      visualOffsetY: i = 0,
      visualHeight: a = 0,
      visualWidth: P = 0
    } = ve(c) || {}, {
      height: O,
      width: v
    } = l, z = L - i + n.y, k = w - S + n.x, b = Math.max(d, a - O - d), X = Math.max(d, P - v - d), j = Math.min(Math.max(z, d), b), T = Math.min(Math
      .max(k, d), X);
    return {
      top: `${j}px`,
      left: `${T}px`
    }
  });
  return ot(() => {
    y(), o.value && (g = new ResizeObserver(() => y()), g.observe(o.value))
  }), st(() => {
    g?.disconnect(), g = null
  }), {
    position: u
  }
}
const $o = Y({
    __name: "VisualTooltip",
    props: {
      top: {
        default: 0
      },
      left: {
        default: 0
      },
      containerData: {},
      cursorOffset: {
        default: () => ({
          x: 20,
          y: -10
        })
      },
      fixed: {
        type: Boolean,
        default: !1
      },
      shadow: {
        type: Boolean,
        default: !1
      },
      size: {
        default: "medium"
      }
    },
    setup(o) {
      const h = ce(),
        t = _(() => ({
          [h._fixed]: o.fixed,
          [h[`_${o.size}`]]: o.size,
          [h._shadow]: o.shadow
        })),
        c = C(null),
        {
          position: n
        } = ko(c, he(() => o.top), he(() => o.left), he(() => o.containerData), o.cursorOffset);
      return (d, l) => (f(), V("div", {
        ref_key: "tooltipRef",
        ref: c,
        class: r([
          [e(h).VisualTooltip, e(t)], "visual__tooltip"
        ]),
        style: nt(e(n)),
        onMouseleave: l[0] || (l[0] = g => d.$emit("on-tooltip-leave", g))
      }, [lt(d.$slots, "default")], 38))
    }
  }),
  Co = "_VisualTooltip_84zw8_15",
  jo = "__fixed_84zw8_32",
  Ro = "__small_84zw8_35",
  Lo = "__medium_84zw8_38",
  To = "__xMedium_84zw8_41",
  Mo = "__large_84zw8_44",
  Vo = "__shadow_84zw8_52",
  Bo = {
    VisualTooltip: Co,
    _fixed: jo,
    _small: Ro,
    _medium: Lo,
    _xMedium: To,
    _large: Mo,
    _shadow: Vo
  },
  Oo = {
    $style: Bo
  },
  xo = q($o, [
    ["__cssModules", Oo]
  ]),
  Fo = "Забронировать",
  Eo = Y({
    __name: "ParkingCardTooltip",
    props: {
      hoveredObject: {},
      typePage: {}
    },
    emits: ["form-open", "form-close"],
    setup(o, {
      emit: h
    }) {
      const t = h,
        c = _(() => ht[o.typePage]),
        n = _(() => `${c.value.title} №${o.hoveredObject.number}, ${o.hoveredObject.area} м²`),
        d = _(() => {
          const l = o.hoveredObject;
          return {
            project: {
              name: l.project_name
            },
            building: {
              number: l.building_number,
              completion_year: l.completion_year,
              completion_quarter: l.completion_quarter
            },
            section: {
              number: l.section_number || 0,
              floors_count: l.floors_count || 0
            },
            floor: {
              number: l.floor_number
            },
            number_on_floor: l.number_on_floor || 0,
            tags: l.tags ?? []
          }
        });
      return (l, g) => {
        const y = Tt;
        return f(), V("div", {
          class: r(l.$style.ParkingCardTooltip)
        }, [E("div", {
          class: r(l.$style.top)
        }, [E("div", {
          class: r(l.$style.content)
        }, [E("p", {
          class: r(l.$style.title)
        }, ie(e(n)), 3), $(Vt, {
          data: o.hoveredObject,
          size: "medium"
        }, null, 8, ["data"])], 2), E("div", {
          class: r(l.$style.fav)
        }, [$(y, {
          data: o.hoveredObject
        }, null, 8, ["data"])], 2)], 2), $(Bt, {
          class: r(l.$style.project),
          data: e(d)
        }, null, 8, ["class", "data"]), $(Ot, {
          size: e(le).Medium,
          theme: e(Fe).Light,
          color: e(at).Primary,
          "form-type": e(Mt).callback,
          class: r(l.$style.button),
          "project-id": o.hoveredObject?.project_id,
          "init-project-id": "",
          "initial-data": {
            text: e(n)
          },
          onOpen: g[0] || (g[0] = u => t("form-open")),
          onClose: g[1] || (g[1] = u => t("form-close"))
        }, {
          default: W(() => [xe(ie(Fo))]),
          _: 1
        }, 8, ["size", "theme", "color", "form-type", "class", "project-id", "initial-data"])], 2)
      }
    }
  }),
  zo = "_ParkingCardTooltip_wbvwo_15",
  Ao = "_title_wbvwo_21",
  Do = "_top_wbvwo_30",
  Io = "_content_wbvwo_36",
  Ho = "_button_wbvwo_43",
  No = {
    ParkingCardTooltip: zo,
    title: Ao,
    top: Do,
    content: Io,
    button: Ho
  },
  Uo = {
    $style: No
  },
  Wo = q(Eo, [
    ["__cssModules", Uo]
  ]),
  Yo = ["viewBox"],
  qo = Y({
    __name: "ParkingPlanScheme",
    props: {
      scheme: {},
      hoveredObject: {},
      containerData: {},
      alwaysVisible: {
        type: Boolean
      },
      isTinyStroke: {
        type: Boolean
      },
      typePage: {}
    },
    emits: ["on-hover", "on-leave", "on-image-loaded", "on-lot-click", "on-close-tooltip", "on-tooltip-leave", "on-tooltip-enter", "form-open", "form-close"],
    setup(o, {
      emit: h
    }) {
      const t = o,
        c = h,
        n = ye({
          top: 0,
          left: 0
        }),
        d = C({}),
        l = C(Re),
        g = C(null),
        y = _(() => ({
          in: l.value >= Te,
          out: l.value <= Le
        })),
        u = _(() => ({
          minScale: Le,
          maxScale: Te,
          startScale: Re,
          contain: "outside"
        }));

      function L(i, a) {
        c("on-hover", {
          item: i,
          evt: a
        }), n.top = a.pageY, n.left = a.pageX
      }

      function w(i) {
        n.top = i.top, n.left = i.left
      }

      function S(i, a) {
        i && (d.value[a] = i)
      }
      return (i, a) => {
        const P = it,
          O = $t;
        return f(), V("div", {
          class: r(i.$style.ParkingPlanScheme)
        }, [E("div", {
          class: r(i.$style.headerBlock)
        }, [$(Rt, {
          "base-legend": e(yt)
        }, null, 8, ["base-legend"])], 2), E("div", {
          class: r(i.$style.scheme)
        }, [$(Ct, {
          zoom: e(l),
          options: e(u),
          class: r(i.$style.panzoom)
        }, {
          default: W(() => [E("div", {
            class: r(i.$style.wrapper)
          }, [t.scheme.plan_png && t.scheme.plan_width && t.scheme.plan_height ? (f(), N(P, {
            key: 0,
            class: r(i.$style.image),
            image: t.scheme.plan_png,
            sizes: "mobile:100vw tablet:100vw laptop:100vw desktop:100vw",
            alt: "План этажа",
            "no-lazy": "",
            contain: "",
            onLoad: a[0] || (a[0] = v => c("on-image-loaded"))
          }, null, 8, ["class", "image"])) : U("", !0), (f(), V("svg", {
            ref_key: "svgRef",
            ref: g,
            class: r(i.$style.svg),
            xmlns: "http://www.w3.org/2000/svg",
            viewBox: `0 0 ${t.scheme.plan_width} ${t.scheme.plan_height}`
          }, [(f(!0), V(re, null, be(t.scheme.properties, (v, z) => (f(), V(re, {
            key: v.id
          }, [v.plan_hover ? (f(), N(jt, {
            ref_for: !0,
            ref: k => S(k, String(v.id)),
            key: `hover__${z}_${v.id}`,
            item: v,
            active: !!t.hoveredObject && t.hoveredObject.id === v.id,
            "is-property": "",
            highlighting: v.plan_hover,
            fill: !1,
            onClick: k => c("on-lot-click", v),
            onHoverPolygonLeave: a[1] || (a[1] = k => c("on-leave", k)),
            onHoverPolygonEnter: k => L(v, k),
            onHoverPolygonMove: w
          }, null, 8, ["item", "active", "highlighting", "onClick", "onHoverPolygonEnter"])) : U("", !0)], 64))), 128))], 10, Yo))], 2)]),
          _: 1
        }, 8, ["zoom", "options", "class"]), $(O, {
          class: r([i.$style.zoom, "plan-zooming-zoom"]),
          theme: e(Fe).Dark,
          "disable-in": e(y).in,
          "disable-out": e(y).out,
          border: "",
          onZoomIn: a[2] || (a[2] = v => l.value++),
          onZoomOut: a[3] || (a[3] = v => l.value--)
        }, null, 8, ["class", "theme", "disable-in", "disable-out"]), $(Lt, {
          class: r(i.$style.compass),
          degree: 0
        }, null, 8, ["class"])], 2), $(Q, {
          name: "fade-fast"
        }, {
          default: W(() => [t.hoveredObject && t.containerData ? (f(), V("div", {
            key: 0,
            class: r(i.$style.tooltipWrap),
            onMouseenter: a[7] || (a[7] = () => {
              c("on-tooltip-enter")
            }),
            onMouseleave: a[8] || (a[8] = v => {
              c("on-tooltip-leave", v)
            }),
            onMousedown: a[9] || (a[9] = Ce(() => {}, ["stop"])),
            onClick: a[10] || (a[10] = Ce(() => {}, ["stop"]))
          }, [$(xo, {
            class: "tooltip",
            top: e(n).top,
            left: e(n).left,
            "container-data": t.containerData,
            size: "large",
            onOnCloseTooltip: a[6] || (a[6] = v => c("on-close-tooltip"))
          }, {
            default: W(() => [$(Wo, {
              "hovered-object": t.hoveredObject,
              "type-page": t.typePage,
              onFormOpen: a[4] || (a[4] = v => c("form-open")),
              onFormClose: a[5] || (a[5] = v => c("form-close"))
            }, null, 8, ["hovered-object", "type-page"])]),
            _: 1
          }, 8, ["top", "left", "container-data"])], 34)) : U("", !0)]),
          _: 1
        })], 2)
      }
    }
  }),
  Xo = "_ParkingPlanScheme_mws7u_15",
  Ko = "_scheme_mws7u_22",
  Go = "_panzoom_mws7u_30",
  Qo = "_image_mws7u_35",
  Zo = "_svg_mws7u_41",
  Jo = "_zoom_mws7u_49",
  es = "_compass_mws7u_56",
  ts = "_wrapper_mws7u_64",
  os = "_tooltipWrap_mws7u_70",
  ss = {
    ParkingPlanScheme: Xo,
    scheme: Ko,
    panzoom: Go,
    image: Qo,
    svg: Zo,
    zoom: Jo,
    compass: es,
    wrapper: ts,
    tooltipWrap: os
  },
  ns = {
    $style: ss
  },
  ls = q(qo, [
    ["__cssModules", ns]
  ]),
  as = Y({
    __name: "ParkingVisual",
    props: {
      scheme: {},
      floors: {},
      fixedHeight: {
        type: Boolean
      },
      alwaysVisible: {
        type: Boolean
      },
      isTinyStroke: {
        type: Boolean
      },
      typePage: {},
      isLoading: {
        type: Boolean
      }
    },
    emits: ["on-floor-click"],
    setup(o, {
      emit: h
    }) {
      const t = o,
        c = h,
        n = C(null),
        d = C(null),
        l = C(!1),
        g = C(null);
      let y = null;
      const u = {
          [H.Storage]: je.storage,
          [H.Parking]: je.parking
        },
        L = _(() => !!(t.scheme?.plan_png && t.scheme?.plan_width && t.scheme?.plan_height)),
        w = _(() => t.floors ?? []),
        S = _(() => u[t.typePage]),
        i = _(() => Number(t.scheme?.id) || 0);

      function a() {
        const j = n.value;
        if (!j) return;
        const T = j.getBoundingClientRect();
        d.value = {
          visualOffsetX: T.left || 0,
          visualOffsetY: T.top + window.scrollY || 0,
          visualWidth: j.offsetWidth || 0,
          visualHeight: j.offsetHeight || 0
        }
      }

      function P() {
        y && (window.clearTimeout(y), y = null)
      }

      function O(j) {
        P(), g.value = j.item
      }

      function v() {
        l.value || (P(), y = window.setTimeout(() => {
          l.value || (g.value = null, y = null)
        }, 400))
      }

      function z() {
        P(), g.value = null, l.value = !1
      }

      function k() {
        l.value = !0, P()
      }

      function b() {
        l.value = !1, v()
      }

      function X(j) {
        typeof j != "string" && typeof j != "number" || c("on-floor-click", j)
      }
      return (j, T) => {
        const Z = Se("resize");
        return ee((f(), V("div", {
          ref_key: "containerRef",
          ref: n,
          class: r([j.$style.Visual, {
            [j.$style._fixedHeight]: t.fixedHeight
          }])
        }, [e(w).length ? (f(), V("div", {
          key: 0,
          class: r(j.$style.floors)
        }, [$(xt, {
          floors: e(w),
          "post-fix-key": e(S),
          "active-floor": e(i),
          onOnFloorClick: X
        }, null, 8, ["floors", "post-fix-key", "active-floor"])], 2)) : U("", !0), $(Q, {
          name: "fade",
          mode: "out-in"
        }, {
          default: W(() => [e(L) ? (f(), N(ls, {
            key: 0,
            scheme: t.scheme,
            "hovered-object": e(g),
            "container-data": e(d),
            "always-visible": t.alwaysVisible,
            "is-tiny-stroke": t.isTinyStroke,
            "type-page": t.typePage,
            onOnHover: O,
            onOnLeave: v,
            onOnTooltipEnter: P,
            onOnTooltipLeave: v,
            onOnCloseTooltip: z,
            onFormOpen: k,
            onFormClose: b
          }, null, 8, ["scheme", "hovered-object", "container-data", "always-visible", "is-tiny-stroke", "type-page"])) : (f(), N(Ue, ae({
            key: 1,
            class: j.$style.empty,
            "is-reset": !1
          }, e(Ne)), null, 16, ["class"]))]),
          _: 1
        })], 2)), [
          [Z, a]
        ])
      }
    }
  }),
  is = "_Visual_hu5o3_15",
  rs = "__fixedHeight_hu5o3_19",
  cs = "_floors_hu5o3_23",
  us = {
    Visual: is,
    _fixedHeight: rs,
    floors: cs
  },
  ps = {
    $style: us
  },
  ds = q(as, [
    ["__cssModules", ps]
  ]),
  gs = {
    key: 1
  },
  ms = Y({
    __name: "ParkingStorageResultsList",
    props: {
      step: {},
      view: {},
      typePage: {},
      buildingSpecs: {},
      sectionSpecs: {},
      isScheme: {
        type: Boolean
      },
      titlePage: {},
      projectsCards: {},
      filteredSpecs: {},
      isLoading: {
        type: Boolean
      },
      isEmpty: {
        type: Boolean
      },
      isCityChanging: {
        type: Boolean
      },
      state: {}
    },
    emits: ["append-results", "choice:project", "click:button-scheme", "change:scheme-floor"],
    setup(o, {
      emit: h
    }) {
      const t = o,
        c = h,
        n = ce();

      function d() {
        c("append-results")
      }

      function l(a) {
        a[0].isIntersecting && d()
      }
      const g = {
          handler: l,
          threshold: .5
        },
        y = _(() => t.projectsCards),
        u = _(() => t.state?.results),
        L = _(() => (t.filteredSpecs?.floor_numbers ?? []).map(P => ({
          value: String(P.value),
          label: String(P.label),
          count: Number(P.count ?? 0)
        }))),
        w = _(() => [{
          [n._isScheme]: t.isScheme
        }]),
        S = _(() => t.step === I.Projects && !!y.value?.length),
        i = _(() => t.step === I.ParkingStorage && !t.isScheme && t.state.results?.length);
      return (a, P) => {
        const O = Ee,
          v = Se("intersect");
        return f(), V("div", {
          class: r([e(n).ParkingStorageResultsList, e(w)])
        }, [$(Q, {
          name: "fade",
          mode: "out-in"
        }, {
          default: W(() => [e(S) ? (f(), N(mo, {
            key: 0,
            "projects-card": e(y),
            "onChoice:project": P[0] || (P[0] = z => c("choice:project", z))
          }, null, 8, ["projects-card"])) : e(i) ? (f(), V("div", gs, [$(wo, {
            data: o.state.results,
            title: t.titlePage,
            view: t.view
          }, null, 8, ["data", "title", "view"]), t.state.pageInfo.hasNext && t.state?.results?.length ? ee((f(), V("div", {
            key: 0,
            class: r(e(n).loaderWrap)
          }, [$(O, {
            class: r(e(n).loading),
            size: "custom"
          }, null, 8, ["class"])], 2)), [
            [v, g]
          ]) : U("", !0)])) : t.isScheme ? (f(), N(ds, {
            key: 2,
            scheme: e(u),
            floors: e(L),
            "type-page": t.typePage,
            "is-loading": t.state.flags.isReloading,
            "fixed-height": "",
            onOnFloorClick: P[1] || (P[1] = z => c("change:scheme-floor", Number(z)))
          }, null, 8, ["scheme", "floors", "type-page", "is-loading"])) : U("", !0)]),
          _: 1
        })], 2)
      }
    }
  }),
  fs = "_ParkingStorageResultsList_lujxy_15",
  _s = "__isScheme_lujxy_15",
  vs = "_loaderWrap_lujxy_21",
  hs = "_loading_lujxy_27",
  ys = {
    ParkingStorageResultsList: fs,
    _isScheme: _s,
    loaderWrap: vs,
    loading: hs
  },
  bs = {
    $style: ys
  },
  Ss = q(ms, [
    ["__cssModules", bs]
  ]),
  Ps = Y({
    __name: "ParkingStorageResults",
    props: {
      step: {},
      view: {},
      typePage: {},
      buildingSpecs: {},
      sectionSpecs: {},
      isScheme: {
        type: Boolean
      },
      titlePage: {},
      projectsCards: {},
      filteredSpecs: {},
      isLoading: {
        type: Boolean
      },
      isEmpty: {
        type: Boolean
      },
      isCityChanging: {
        type: Boolean
      },
      state: {}
    },
    emits: ["back", "reset", "change", "change:view", "choice:project", "append-results", "click:button-scheme", "change:scheme-floor", "onReset"],
    setup(o, {
      emit: h
    }) {
      const t = o,
        c = h,
        n = ce(),
        d = C(null),
        l = C(null),
        g = C(!1),
        y = C(!1),
        u = C(!1),
        L = C(!1),
        w = _(() => {
          const k = t.isScheme ? !Number(t.state.count) : !t.state.results?.length;
          return t.step === I.ParkingStorage && (t.isScheme || t.view !== D.Scheme) && !t.isLoading && !t.state.flags.isReloading && k
        }),
        S = _(() => {
          const k = !t.projectsCards?.length;
          return t.step === I.Projects && !t.isLoading && !t.state.flags.isReloading && k
        }),
        i = _(() => w.value || S.value),
        a = _(() => [{
          [n._empty]: i.value
        }]),
        P = _(() => {
          switch (t.typePage) {
            case H.Storage:
              return St;
            case H.Parking:
              return bt;
            default:
              return Ne
          }
        }),
        O = k => {
          k.forEach(b => {
            b.target === d.value && (g.value = b.isIntersecting), b.target === l.value && (y.value = b.isIntersecting)
          }), u.value = !g.value && !y.value
        },
        v = k => {
          L.value = k[0].isIntersecting
        },
        z = {
          handler: O,
          options: {
            rootMargin: "0px 0px -10% 0px"
          }
        };
      return (k, b) => {
        const X = Ee,
          j = Se("intersect");
        return ee((f(), V("div", {
          class: r([e(n).ParkingStorageResults, "container", e(a)])
        }, [E("div", {
          class: r(e(n).main)
        }, [t.step === e(I).ParkingStorage ? ee((f(), V("div", {
          key: 0,
          ref_key: "topRef",
          ref: d
        }, [$(so, ae(t, {
          onChange: b[0] || (b[0] = T => c("change", T)),
          "onChange:view": b[1] || (b[1] = T => c("change:view", T)),
          onBack: b[2] || (b[2] = T => c("back"))
        }), null, 16)])), [
          [j, z]
        ]) : U("", !0), $(Q, {
          name: "fade",
          mode: "out-in"
        }, {
          default: W(() => [t.isCityChanging || t.isLoading ? (f(), V("div", {
            key: 0,
            class: r(e(n).loader)
          }, [$(X)], 2)) : e(i) ? (f(), N(Ue, ae({
            key: t.view,
            class: e(n).empty,
            "is-reset": t.step !== e(I).Projects
          }, e(P), {
            onReset: b[3] || (b[3] = T => c("onReset"))
          }), null, 16, ["class", "is-reset"])) : (f(), N(Ss, ae({
            key: 2
          }, t, {
            "onChoice:project": b[4] || (b[4] = T => c("choice:project", T.slug, T.name, T.buildings)),
            onAppendResults: b[5] || (b[5] = T => c("append-results")),
            "onClick:buttonScheme": b[6] || (b[6] = T => c("click:button-scheme", T)),
            "onChange:schemeFloor": b[7] || (b[7] = T => c("change:scheme-floor", T))
          }), null, 16))]),
          _: 1
        })], 2), ee(E("div", {
          ref_key: "bottomRef",
          ref: l
        }, null, 512), [
          [j, z]
        ])], 2)), [
          [j, {
            handler: v,
            options: {
              rootMargin: "100px 0px 0px 0px"
            }
          }]
        ])
      }
    }
  }),
  ws = "_ParkingStorageResults_1nnw4_15",
  ks = "__empty_1nnw4_15",
  $s = "_empty_1nnw4_15",
  Cs = "_loader_1nnw4_22",
  js = "_main_1nnw4_30",
  Rs = {
    ParkingStorageResults: ws,
    _empty: ks,
    empty: $s,
    loader: Cs,
    main: js
  },
  Ls = {
    $style: Rs
  },
  Ts = q(Ps, [
    ["__cssModules", Ls]
  ]),
  Ms = ["innerHTML"],
  Me = "parkingStorage",
  Vs = Y({
    __name: "index",
    async setup(o) {
      let h, t;
      const c = rt(),
        n = Ve(),
        d = ct(),
        {
          $fetchData: l
        } = Be(),
        g = C(null),
        y = C(!1),
        u = C([]),
        L = C(null),
        w = C(!1),
        S = C("LIST"),
        i = C(n.path.includes(`/${H.Storage}`) ? H.Storage : H.Parking),
        a = C(D.List),
        P = {
          ...We,
          type: i.value
        },
        O = _(() => ({
          type: i.value
        }));
      async function v() {
        await d.replace({
          path: n.path,
          query: {
            step: I.Projects
          }
        })
      }
      const z = _(() => a.value !== D.Scheme ? null : (M, x) => {
          const A = g.value;
          return A ? l.propertyScheme.getResults(A, M, x ?? {}) : Promise.resolve({
            results: {
              buildings: []
            }
          })
        }),
        {
          state: k,
          defaultValues: b,
          usedFiltersCount: X,
          applyParams: j,
          fetchDataFromServer: T,
          prepareStates: Z,
          onValuesChanged: ue,
          onReset: pe,
          onResetFilterInLocalStorage: te,
          onAppendResults: oe
        } = mt(Me, Me, P, O, !0, !0, v, z, !0);

      function se(M) {
        return !M || M instanceof Event ? {
          type: i.value
        } : {
          ...M,
          type: i.value
        }
      }
      async function de(M) {
        await ue(se(M))
      }
      const ge = Wt({
          state: k,
          onValuesChanged: de,
          onReset: pe,
          projectsCards: L,
          view: a,
          schemeFloorId: g
        }),
        {
          titlePage: ne,
          step: K,
          isSchemeInDesktop: me,
          filteredSpecs: s,
          buildingSpecs: p,
          sectionSpecs: m,
          onChangeStep: R,
          currentProject: B,
          onChangeView: F,
          onBeforeReset: G,
          hydrateProjectFromQueryOnce: fe,
          onValuesChanged: Pe,
          onChangeSchemeFloor: Ye
        } = ge,
        qe = _(() => k.flags.isReloading),
        Xe = _(() => `getParkingStoragePageData:${String(i.value)}:${n.fullPath}`),
        Ke = _(() => Dt[i.value]),
        we = _(() => K.value === I.ParkingStorage),
        {
          data: J,
          error: ke
        } = ([h, t] = ut(async () => gt(Xe, async () => {
          const [M, x, A, _e] = await Promise.all([T(), n.query?.project ? l.parkingStorage.getFilteredSpecs({
            type: i.value,
            project: n.query?.project
          }) : null, l.projects.getProjectsNonresidentialRealtyResults({
            type: i.value
          }), l.projects.getResults({
            ..._t,
            limit: 20
          })]);
          return {
            parkingStorageData: M,
            filteredSpecsData: x,
            projectsCardsData: A,
            projectsRes: _e
          }
        }, "$D9mcDdzAQW")), h = await h, t(), h);
      if (ke.value) pt(ke.value, "[fetchParkingStoragePage/SSR] SSR request error");
      else {
        const {
          parkingStorageData: M
        } = J.value || {};
        Z(M), L.value = J.value?.projectsCardsData || null, J.value?.filteredSpecsData && (s.value = He(J.value.filteredSpecsData));
        const x = J.value?.projectsRes,
          A = Array.isArray(x) ? x : x?.results ?? [];
        u.value = A || [], fe()
      }
      const Ge = () => {
        y.value = !0
      };
      async function Qe(M) {
        await F(M)
      }
      async function Ze() {
        g.value = null, a.value = D.List, await R(), await v()
      }
      async function $e(M, x, A) {
        await R(M, x, A)
      }
      const Je = async M => {
        const x = M?.[0];
        if (!x) {
          g.value = null, a.value = D.List, R(), v();
          return
        }
        const A = L.value?.find(_e => String(_e.slug) === String(x));
        await $e(x, A?.name || "", A?.buildings || [])
      };
      return Oe(M => {
        w.value = !M
      }, "isDesktop"), (M, x) => (f(), V("div", {
        class: r([M.$style.ParkingPage, "page"])
      }, [E("div", {
        class: r([M.$style.top, "container"])
      }, [E("h1", {
        class: "visually-hidden",
        innerHTML: e(ne)
      }, null, 8, Ms), $(ft, {
        class: r([M.$style.filter, "container _full"]),
        "filter-params": e(Ut),
        state: e(k),
        "apply-params": e(j),
        "default-values": e(b),
        "current-view": e(S),
        "used-filters-count": e(X),
        "settings-city": e(Ke),
        "page-type": e(i),
        "has-all": !1,
        "has-button-map": !!e(u)?.length,
        "is-sort-btn": e(we),
        "hide-map-btn": e(we),
        "visible-panel": "",
        "scroller-is-hidden": "",
        project: e(B).name,
        "visible-project-btn": e(w) && e(K) !== e(I).Projects,
        onChange: e(Pe),
        onReset: e(G),
        onResetRecovery: e(te),
        onClickProject: e(R),
        onOpenProjects: Ge
      }, null, 8, ["class", "filter-params", "state", "apply-params", "default-values", "current-view", "used-filters-count", "settings-city",
        "page-type", "has-button-map", "is-sort-btn", "hide-map-btn", "project", "visible-project-btn", "onChange", "onReset",
        "onResetRecovery", "onClickProject"
      ])], 2), E("div", {
        class: r(M.$style.containerResults)
      }, [$(Ts, {
        state: e(k),
        step: e(K),
        "is-city-changing": e(c).isCityChanging,
        "filtered-specs": e(s),
        view: e(a),
        "type-page": e(i),
        "building-specs": e(p),
        "section-specs": e(m),
        "title-page": e(ne),
        "projects-cards": e(L),
        "is-loading": e(qe),
        "is-scheme": e(me),
        "onChange:view": Qe,
        "onChoice:project": $e,
        onBack: Ze,
        onChange: e(Pe),
        onAppendResults: e(oe),
        onOnReset: e(G),
        "onChange:schemeFloor": x[0] || (x[0] = A => e(Ye)(A))
      }, null, 8, ["state", "step", "is-city-changing", "filtered-specs", "view", "type-page", "building-specs", "section-specs",
        "title-page", "projects-cards", "is-loading", "is-scheme", "onChange", "onAppendResults", "onOnReset"
      ])], 2), $(dt, {
        "model-value": e(y),
        "onUpdate:modelValue": x[2] || (x[2] = A => y.value = !1)
      }, {
        default: W(() => [e(u)?.length ? (f(), N(Ft, {
          key: 0,
          projects: e(u),
          count: Number(e(k).count),
          "selected-projects": e(k).values.project,
          "page-type": e(i),
          onClose: x[1] || (x[1] = A => y.value = !1),
          onChangeProjects: Je
        }, null, 8, ["projects", "count", "selected-projects", "page-type"])) : U("", !0)]),
        _: 1
      }, 8, ["model-value"])], 2))
    }
  }),
  Bs = "_ParkingPage_1pnfl_15",
  Os = "_top_1pnfl_21",
  xs = "_filter_1pnfl_35",
  Fs = "_containerResults_1pnfl_49",
  Es = {
    ParkingPage: Bs,
    top: Os,
    filter: xs,
    containerResults: Fs
  },
  zs = {
    $style: Es
  },
  il = q(Vs, [
    ["__cssModules", zs]
  ]);
export {
  il as
  default
};