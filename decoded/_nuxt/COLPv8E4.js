import tt from "./D9SaPWtq.js";
import {
  u as st
} from "./D027xuDK.js";
import {
  a as lt,
  u as ot
} from "./CDL1m2HR.js";
import {
  u as De
} from "./BOh68NPo.js";
import {
  u as at
} from "./B1DUrTo9.js";
import {
  d as O,
  o as u,
  c as B,
  w as v,
  l as b,
  g as e,
  m as T,
  r as me,
  h as C,
  i as N,
  I as nt,
  a0 as rt,
  Z as X,
  v as E,
  a9 as it,
  aK as ut,
  B as Le,
  D as pt,
  z as ct,
  C as ze,
  j as He,
  E as oe,
  k as $e,
  b as _,
  n as p,
  f as h,
  q as J,
  s as P,
  t as S,
  a as ge,
  R as We,
  P as qe,
  at as Ue,
  S as he,
  O as we,
  ae as dt,
  e as M,
  N as Re,
  F as q,
  G as Q,
  a3 as j,
  a7 as Fe,
  aI as ft,
  Q as mt,
  u as Ce,
  a8 as Se,
  A as ce,
  ag as yt,
  y as Be,
  a1 as ye,
  W as _t,
  a2 as Xe,
  T as Je
} from "./DYg5hYBM.js";
import {
  s as Ye,
  d as vt
} from "./C2cQi9n_.js";
import {
  p as gt
} from "./DFbZ7N5D.js";
import {
  u as bt,
  a as $t
} from "./DKZjhNTj.js";
import {
  _ as Ke
} from "./BCBCw00c.js";
import ht from "./E5uTuwRy.js";
import {
  P as H,
  E as Ee
} from "./DjZMmgTU.js";
import {
  g as je
} from "./05mxoqqU.js";
import {
  g as Ft
} from "./C_kF9PTb.js";
import {
  E as de
} from "./DrYileOp.js";
import {
  _ as Ve
} from "./CkhpGIdL.js";
import {
  u as Ct
} from "./CCLFCdBn.js";
import {
  u as St
} from "./Buiez19i.js";
import {
  u as Bt
} from "./hOlY-xTI.js";
import {
  S as Tt
} from "./CMKdtzIs.js";
const kt = O({
    __name: "AreaFilter",
    props: {
      specs: {},
      facets: {},
      values: {},
      name: {},
      count: {},
      fullWidth: {
        type: Boolean
      },
      isDropdown: {
        type: Boolean
      },
      isModal: {
        type: Boolean
      },
      isAdaptive: {
        type: Boolean
      },
      isExtended: {
        type: Boolean
      },
      hasLabel: {
        type: Boolean,
        default: !1
      },
      label: {
        default: ""
      },
      infoTooltip: {},
      value: {},
      placeholder: {},
      resetLabel: {},
      dropdownWidth: {},
      dropdownHeight: {},
      size: {},
      loading: {
        type: Boolean
      },
      multiple: {
        type: Boolean
      },
      theme: {},
      bgColor: {},
      fullWidthWrapper: {
        type: Boolean
      },
      arrowRight: {
        type: Boolean
      },
      isOnlyApply: {
        type: Boolean
      },
      closeOnSelect: {
        type: Boolean
      },
      isButtonApplySelect: {
        type: Boolean
      }
    },
    emits: ["change"],
    setup(o, {
      expose: t,
      emit: s
    }) {
      const {
        customScheme: l
      } = De(), a = o, {
        effectiveSpecs: n
      } = at(() => a.specs?.area, () => Number(a.values?.area_min), () => Number(a.values?.area_max)), c = C(() => l.area(a.values, a.specs)?.label ||
        void 0), f = s, {
        getComponent: d,
        getAttrs: i
      } = lt(a, c), {
        rootRef: m,
        focusRoot: r
      } = st();
      return t({
        focus: r
      }), (F, g) => {
        const k = tt;
        return u(), B(me(e(d)), T(e(i), {
          ref_key: "rootRef",
          ref: m,
          class: [F.$style.AreaFilter, {
            [F.$style._fullwidth]: a.fullWidth
          }],
          onReset: g[1] || (g[1] = w => F.$emit("change", {
            area_min: null,
            area_max: null
          }))
        }), {
          default: v(() => [b(k, {
            specs: e(n),
            facets: a.facets?.area,
            "value-min": Number(a.values?.area_min),
            "value-max": Number(a.values?.area_max),
            label: a.label,
            "decimal-count": 0,
            "value-filter": w => String(Math.trunc(Number(w) || 0)),
            "value-parser": w => Math.trunc(Number(w) || 0),
            disabled: a.loading,
            onChange: g[0] || (g[0] = w => f("change", {
              area_min: w.min,
              area_max: w.max
            }))
          }, null, 8, ["specs", "facets", "value-min", "value-max", "label", "value-filter", "value-parser", "disabled"])]),
          _: 1
        }, 16, ["class"])
      }
    }
  }),
  At = "_AreaFilter_1mwop_15",
  Pt = "__fullwidth_1mwop_15",
  Mt = {
    AreaFilter: At,
    _fullwidth: Pt
  },
  wt = {
    $style: Mt
  },
  jo = N(kt, [
    ["__cssModules", wt]
  ]),
  {
    customScheme: z
  } = De(),
  Rt = {
    custom_rooms: z.rooms,
    price: z.price,
    payment: z.payment,
    area: z.area,
    floor: z.floor,
    exclude_first_floor: z.excludeFirstFloor,
    exclude_last_floor: z.excludeLastFloor,
    project: z.project,
    completion_year: "default",
    building: z.building,
    district_format: "default",
    ceiling_height: "default",
    tags: (o, t) => z.tags(o, t.tags?.[0]?.group_advantages),
    design: "default",
    features: "default",
    finishing: "default",
    has_superdiscount: z.superDiscount
  },
  Vt = {
    dictionaryFunction: Rt,
    exceptions: ["order"]
  };

function Pe(o) {
  const t = it(o) ?? o;
  return JSON.parse(JSON.stringify(t))
}

function Oo(o = "properties", t = "properties", s = {}, l = {}, a = !0, n = !1, c, f = null, d = !1, i = !1, m) {
  const {
    $fetchData: r
  } = nt(), F = {
    ...JSON.parse(JSON.stringify(s))
  }, g = rt(), k = E(!1);

  function w(y) {
    return i && y?.getFilteredSpecs ? y.getFilteredSpecs.bind(y) : y?.getSpecs?.bind(y)
  }

  function Z(y) {
    const V = X(f);
    return V || y?.getResults?.bind(y)
  }
  const Y = C(() => {
      const y = r[o],
        V = r[X(t) || o],
        W = X(l) || {},
        te = L => ({
          ...L || {},
          ...W
        }),
        se = Z(V),
        le = w(y),
        pe = y?.getFacets?.bind(y);
      return {
        getResults: se ? (L, U) => se(te(L), U) : void 0,
        getSpecs: le ? (L, U) => le(te(L), U) : void 0,
        getFacets: pe ? (L, U) => pe(te(L), U) : void 0
      }
    }),
    {
      state: I,
      usedFiltersCount: re,
      onValuesChanged: R,
      saveToLocalStorage: $,
      loadFromLocalStorage: K,
      onReset: ie,
      onAppendResults: A
    } = bt(F, Y, !0, !1, F.limit),
    {
      fetchDataFromServer: ae,
      prepareStates: Te
    } = $t(F, Y.value);

  function x(y) {
    return y !== null && typeof y == "object" && !Array.isArray(y) && ("min" in y || "max" in y)
  }

  function ne(y) {
    const V = Number(y?.min),
      W = Number(y?.max);
    return !Number.isFinite(V) || !Number.isFinite(W) || V === 0 && W === 0
  }

  function G(y, V) {
    if (ne(V)) return x(y) ? y : V;
    if (!x(y)) return V;
    const W = Number(y.min),
      te = Number(y.max),
      se = Number(V.min),
      le = Number(V.max);
    return {
      ...V,
      min: Number.isFinite(W) ? Math.min(W, se) : se,
      max: Number.isFinite(te) ? Math.max(te, le) : le
    }
  }

  function ke() {
    const y = r[o];
    return i && y?.getFilteredSpecs ? y.getFilteredSpecs.bind(y) : y.getSpecs.bind(y)
  }
  let _e = 0;
  async function ve() {
    const y = ++_e,
      V = ke(),
      W = X(l) || {},
      se = m === "extraOnly" ? W : {
        ...I.values,
        ...W
      },
      le = await V(se);
    if (y !== _e) return;
    const pe = gt(le),
      L = {
        ...I.specs
      };
    for (const U of Object.keys(pe)) {
      const Ae = pe[U];
      L[U] = x(Ae) ? G(L[U], Ae) : Ae
    }
    I.specs = L
  }
  async function D(y) {
    y instanceof Event || (await R(y), n && await ve(), ue(), $(`filter_${X(o)}_${g.location?.ref_id}`), a && Ye("__nuxt", 0))
  }
  async function ee() {
    await ie(), n && await ve()
  }

  function ue() {
    I.lastSearchValues = Pe(F), localStorage.removeItem(`filter_${X(o)}_${g.location?.ref_id}`)
  }

  function et(y) {
    Te(I, y), k.value = !0
  }
  return ot({
    onCityChanged: async () => {
      c && await c(), !d || !k.value ? await R(X(F)) : (I.values = Pe(F), I.lastSearchValues = Pe(F))
    },
    onCityUnchanged: () => {
      const y = `filter_${X(o)}_${g.location?.ref_id}`;
      K(y)
    },
    localStorageKeys: () => [`filter_${X(o)}_${g.location?.ref_id}`]
  }), {
    state: I,
    defaultValues: F,
    usedFiltersCount: re,
    fetchDataFromServer: ae,
    prepareStates: et,
    applyParams: Vt,
    onValuesChanged: D,
    onReset: ee,
    onAppendResults: A,
    onResetFilterInLocalStorage: ue
  }
}

function Oe(o) {
  return [...o].map(String).sort((t, s) => t.localeCompare(s))
}
const Ne = (o, t, s = []) => {
  const l = s.length ? s : Object.keys(o).sort();
  return !s.length && Object.keys(t).length !== l.length ? !1 : l.every(a => {
    if (!(a in t)) return !1;
    const n = o[a],
      c = t[a];
    return n === null && c === null ? !0 : n === null || c === null ? !1 : Array.isArray(n) && Array.isArray(c) ? Oe(n).join(",") === Oe(c).join(",") :
      typeof n == "number" || typeof c == "number" ? n.toString() === c.toString() : n === c
  })
};

function Et(o) {
  const {
    state: t,
    defaultValues: s
  } = ut(o);
  return {
    noNewFilterInRecovery: C(() => {
      const a = t.value.lastSearchValues,
        n = Ne(a, s.value);
      return !Object.keys(a)?.length || n ? !0 : Ne(a, t.value.values)
    })
  }
}

function Ge() {
  const o = ct("footerRef"),
    t = E(!1),
    s = E(!1);

  function l(f) {
    s.value = !f?.[0]?.isIntersecting
  }
  const a = C(() => !t.value && s.value);

  function n() {
    const f = o?.value?.$el?.getBoundingClientRect();
    if (!f) return;
    const d = window.innerHeight - f.top;
    t.value = d > 0
  }
  const c = vt(n, 100);
  return Le(async () => {
    await ze(), document.addEventListener("scroll", c)
  }), pt(() => {
    document.removeEventListener("scroll", c)
  }), {
    isVisible: a,
    onIntersectFilter: l
  }
}
const jt = "Фильтры",
  Ot = "На карте",
  Nt = "Сортировать",
  It = O({
    __name: "FilterMobileBtns",
    props: {
      usedFiltersCount: {},
      hideMapBtn: {
        type: Boolean,
        default: !1
      },
      isPanel: {
        type: Boolean,
        default: !1
      },
      currentView: {},
      state: {},
      isProject: {
        type: Boolean,
        default: !1
      },
      isSortBtn: {
        type: Boolean,
        default: !1
      }
    },
    emits: ["change-view", "open-filters", "change", "open-projects"],
    setup(o, {
      emit: t
    }) {
      const s = o,
        {
          withCitySlug: l
        } = He(),
        a = E(oe.Large),
        n = t,
        c = C(() => `${s.isProject?"":"Показать"} ${s.state.count} ${he(Number(s.state.count),H.flats)}`),
        f = C(() => (s.state.results?.length ?? 0) <= 1);
      return $e(d => {
        a.value = d ? oe.Small : oe.Large
      }, "isMobile"), (d, i) => {
        const m = J,
          r = Ke,
          F = ht;
        return u(), _("div", {
          class: p(d.$style.FilterMobileBtns)
        }, [s.isProject ? (u(), B(m, {
          key: 0,
          class: p(d.$style.link),
          to: e(l)(`${e(qe).FLATS.url}?${e(Ue)((({has_superdiscount:g,released:k,...w})=>w)(s.state.values))}`),
          target: "_blank",
          theme: e(We).Grey,
          color: e(ge).Secondary,
          size: e(oe).Medium,
          "full-width": ""
        }, {
          default: v(() => [P(S(e(c)), 1)]),
          _: 1
        }, 8, ["class", "to", "theme", "color", "size"])) : h("", !0), b(m, {
          "prefix-icon": "filter",
          color: "tertiary",
          "full-width": "",
          onClick: i[0] || (i[0] = g => n("open-filters"))
        }, {
          default: v(() => [P(S(jt) + " "), s.usedFiltersCount ? (u(), B(r, {
            key: 0,
            class: p(d.$style.tag),
            label: String(s.usedFiltersCount),
            size: "small",
            equal: ""
          }, null, 8, ["class", "label"])) : h("", !0)]),
          _: 1
        }), !o.hideMapBtn || o.isSortBtn ? (u(), _("div", {
          key: 1,
          class: p(d.$style.bottom)
        }, [o.hideMapBtn ? h("", !0) : (u(), B(m, {
          key: 0,
          color: "tertiary",
          "prefix-icon": "map",
          "full-width": "",
          onClick: i[1] || (i[1] = g => n("open-projects"))
        }, {
          default: v(() => [P(S(Ot))]),
          _: 1
        })), o.isSortBtn ? (u(), B(F, {
          key: 1,
          class: p(d.$style.sort),
          specs: s.state?.specs?.order,
          "model-value": s.state?.values?.order,
          "button-props": {
            color: "tertiary",
            prefixIcon: "swap-vert",
            fullWidth: !0
          },
          "modal-params": {
            swipeClose: !0,
            isClose: !1,
            isFooter: !1,
            animation: "slide_bottom",
            title: "Сортировка",
            sizeOption: e(a),
            isCloseFooter: !0
          },
          "reset-label": "",
          disabled: e(f),
          "onUpdate:modelValue": i[2] || (i[2] = g => n("change", {
            order: g
          }))
        }, {
          default: v(() => [P(S(Nt))]),
          _: 1
        }, 8, ["class", "specs", "model-value", "modal-params", "disabled"])) : h("", !0)], 2)) : h("", !0)], 2)
      }
    }
  }),
  xt = "_FilterMobileBtns_jnr04_15",
  Dt = "_bottom_jnr04_21",
  Lt = "_sort_jnr04_26",
  zt = "_tag_jnr04_29",
  Ht = {
    FilterMobileBtns: xt,
    bottom: Dt,
    sort: Lt,
    tag: zt
  },
  Wt = {
    $style: Ht
  },
  qt = N(It, [
    ["__cssModules", Wt]
  ]);

function Me(o, t = .5, s = !1, l = !1) {
  const a = E(l ? 0 : o.value);
  Le(() => {
    l && je?.fromTo(a, {
      value: 0
    }, {
      value: o.value,
      duration: t
    })
  });
  const n = C(() => s ? dt(a.value) : a.value.toFixed(0));

  function c(f) {
    je?.to(a, {
      duration: t,
      value: f
    })
  }
  return we(() => o.value, f => {
    c(f)
  }), n
}
const Ut = O({
    __name: "FilterAllTemplate",
    props: {
      label: {}
    },
    setup(o) {
      const t = o;
      return (s, l) => (u(), _("div", {
        class: p(s.$style.FilterAllTemplate)
      }, [M("h5", {
        class: p(s.$style.header)
      }, S(t.label), 3), M("div", {
        class: p(s.$style.form)
      }, [Re(s.$slots, "default")], 2)], 2))
    }
  }),
  Xt = "_FilterAllTemplate_8ngsj_15",
  Jt = "_header_8ngsj_21",
  Yt = "_form_8ngsj_28",
  Kt = {
    FilterAllTemplate: Xt,
    header: Jt,
    form: Yt
  },
  Gt = {
    $style: Kt
  },
  Qt = N(Ut, [
    ["__cssModules", Gt]
  ]),
  Zt = "project",
  es = O({
    __name: "FilterModalDesktopItem",
    props: {
      label: {},
      components: {},
      state: {},
      defaultValues: {},
      applyParams: {},
      usedFiltersCount: {},
      hideFilters: {
        default: () => []
      },
      filterParams: {},
      currentView: {},
      isAdaptive: {
        type: Boolean
      },
      isOpenModal: {
        type: Boolean
      },
      pageType: {},
      chessStep: {},
      chessboardStep: {},
      genplanStep: {}
    },
    setup(o) {
      const t = o,
        s = C(() => {
          const l = t.chessboardStep ?? t.chessStep;
          return (t.hideFilters && t.hideFilters.length > 0 ? t.components.filter(n => !t.hideFilters.includes(n.name)) : t.components).map(n => n.name !==
            Zt ? n : {
              ...n,
              props: {
                ...n.props,
                disabled: l === de.SCHEME
              }
            })
        });
      return (l, a) => (u(), B(Qt, {
        label: t.label,
        class: p(l.$style.FilterModalDesktopItem)
      }, {
        default: v(() => [(u(!0), _(q, null, Q(e(s), (n, c) => (u(), B(me(n.component), T({
          key: c
        }, {
          ref_for: !0
        }, n.props, {
          specs: t.state.specs,
          facets: t.state.facets,
          values: t.state.values,
          "is-adaptive": t.isAdaptive,
          loading: t.state?.flags?.isReloading,
          "full-width": "",
          onChange: a[0] || (a[0] = f => l.$emit("change", f)),
          onReset: a[1] || (a[1] = f => l.$emit("reset"))
        }), null, 16, ["specs", "facets", "values", "is-adaptive", "loading"]))), 128))]),
        _: 1
      }, 8, ["label", "class"]))
    }
  }),
  ts = "_FilterModalDesktopItem_p8cur_15",
  ss = "_header_p8cur_19",
  ls = {
    FilterModalDesktopItem: ts,
    header: ss
  },
  os = {
    $style: ls
  },
  as = N(es, [
    ["__cssModules", os]
  ]),
  ns = O({
    __name: "FilterModalDesktopContent",
    props: {
      state: {},
      defaultValues: {},
      applyParams: {},
      usedFiltersCount: {},
      hideFilters: {},
      filterParams: {},
      currentView: {},
      isAdaptive: {
        type: Boolean
      },
      isOpenModal: {
        type: Boolean
      },
      pageType: {},
      chessStep: {},
      chessboardStep: {},
      genplanStep: {}
    },
    setup(o) {
      const t = o;
      return (s, l) => (u(), _("div", {
        class: p(s.$style.FilterModalDesktopContent)
      }, [(u(!0), _(q, null, Q(t.filterParams?.modal, (a, n) => (u(), _(q, {
        key: a.id
      }, [M("div", {
        class: p(s.$style.item)
      }, [b(as, T({
        label: a.label,
        components: a.scheme
      }, {
        ref_for: !0
      }, t, {
        onChange: l[0] || (l[0] = c => s.$emit("change", c)),
        onReset: l[1] || (l[1] = c => s.$emit("reset"))
      }), null, 16, ["label", "components"])], 2), n !== t.filterParams?.modal?.length - 1 ? (u(), _("span", {
        key: 0,
        class: p(s.$style.separator)
      }, null, 2)) : h("", !0)], 64))), 128))], 2))
    }
  }),
  rs = "_FilterModalDesktopContent_qoebp_15",
  is = "_item_qoebp_21",
  us = "_separator_qoebp_26",
  ps = {
    FilterModalDesktopContent: rs,
    item: is,
    separator: us
  },
  cs = {
    $style: ps
  },
  ds = N(ns, [
    ["__cssModules", cs]
  ]),
  fs = O({
    __name: "FilterApplyTemplate",
    props: {
      values: {},
      defaultValues: {
        default: () => ({})
      },
      specs: {},
      disabled: {
        type: Boolean,
        default: !1
      },
      exceptions: {
        default: () => []
      },
      dictionaryFunction: {},
      isModal: {
        type: Boolean,
        default: !1
      },
      noPadding: {
        type: Boolean
      },
      noBorder: {
        type: Boolean
      },
      visible: {
        default: "all"
      },
      count: {},
      visibleType: {
        default: "tooltip"
      },
      twoLines: {
        type: Boolean,
        default: !1
      },
      buttonProps: {},
      pageType: {
        default: j.Flat
      },
      applyTemplateIsHidden: {
        type: Boolean,
        default: !1
      }
    },
    emits: ["change"],
    setup(o, {
      expose: t,
      emit: s
    }) {
      const l = o,
        a = s,
        n = Ce(),
        c = {
          [j.Flat]: H.flatsAlt,
          [j.Commercial]: H.commercial,
          [j.Parking]: H.parking,
          [j.Storage]: H.storage
        },
        f = E(!1),
        d = E(!1),
        {
          options: i,
          resetFields: m
        } = Ct(ce(() => l.dictionaryFunction), ce(() => l.values), ce(() => l.defaultValues), ce(() => l.exceptions), ce(() => l.specs)),
        {
          elementsRefs: r,
          isCalculating: F,
          visibleElements: g,
          hiddenElements: k,
          calcCountVisibleTags: w,
          addedClasses: Z
        } = St(i, l.twoLines ? 2 : 1);

      function Y(x) {
        a("change", {
          ...l.values,
          ...m(x)
        })
      }
      async function I() {
        l.visible === "auto" ? (await ze(), w()) : F.value = !1
      }

      function re() {
        l.visibleType === "line" && (d.value = !d.value)
      }
      const R = C(() => l.visible === "auto" ? g.value : i.value),
        $ = C(() => l.visible === "auto" ? k.value : []),
        K = C(() => Number(l.count) || 0),
        ie = Me(K),
        A = C(() => l.count ? `Нашли ${ie.value} ${he(l.count,c[l.pageType||j.Flat])} с такими параметрами:` : ""),
        ae = C(() => Z.value.map(x => n[x]), {
          [n._auto]: l.visible === "auto"
        }),
        Te = C(() => [{
          [n._modal]: l.isModal,
          [n._noPadding]: l.noPadding,
          [n._noBorder]: l.noBorder,
          [n._twoLines]: l.twoLines,
          [n._hidden]: l.applyTemplateIsHidden
        }]);
      return $e(x => {
        f.value = !x
      }, "isDesktop"), t({
        options: i
      }), (x, ne) => {
        const G = J,
          ke = ft,
          _e = Ve,
          ve = Se("resize");
        return e(i).length ? (u(), _("div", {
          key: 0,
          class: p([e(n).FilterApplyTemplate, e(Te)])
        }, [e(A) ? (u(), _("div", {
          key: 0,
          class: p(e(n).textPlural)
        }, S(e(A)), 3)) : h("", !0), M("div", {
          class: p(e(n).wrapper)
        }, [Fe((u(), _("div", {
          class: p([e(n).options, e(ae)])
        }, [e(F) && l.visible === "auto" ? (u(), _("div", {
          key: 0,
          ref_key: "elementsRefs",
          ref: r,
          class: p(e(n).option),
          style: {
            opacity: 0
          }
        }, [b(G, T(l.buttonProps, {
          size: "small",
          chips: ""
        }), {
          default: v(() => [P(S(`Ещё ${e(F)?e(i).length:e($).length}`), 1)]),
          _: 1
        }, 16)], 2)) : h("", !0), (u(!0), _(q, null, Q(e(R), (D, ee) => (u(), _("div", {
          key: `visible_${ee}`,
          ref_for: !0,
          ref_key: "elementsRefs",
          ref: r,
          class: p(e(n).option)
        }, [b(G, T({
          ref_for: !0
        }, l.buttonProps, {
          chips: "",
          size: "small",
          disabled: o.disabled,
          "prefix-icon": "close",
          onClick: ue => Y(D.fields)
        }), {
          default: v(() => [P(S(D.label), 1)]),
          _: 2
        }, 1040, ["disabled", "onClick"])], 2))), 128)), e($).length || e(F) ? (u(), B(ke, {
          key: 1,
          class: p([e(n).tooltip, {
            [e(n)._hidden]: e(F)
          }, "options-tooltip"]),
          "z-index": l.isModal ? 1200 : null,
          disabled: e(f) || o.visibleType === "line",
          "max-width": "32rem",
          hoverable: ""
        }, {
          activator: v(() => [e(d) ? h("", !0) : (u(), _("div", {
            key: 0,
            class: p(e(n).option)
          }, [b(G, T(l.buttonProps, {
            size: "small",
            chips: "",
            onClick: mt(re, ["stop", "prevent"])
          }), {
            default: v(() => [P(S(`Ещё ${e(F)?e(i).length:e($).length}`), 1)]),
            _: 1
          }, 16)], 2))]),
          hintContent: v(() => [M("div", {
            class: p(e(n).hintWrapper)
          }, [(u(!0), _(q, null, Q(e($), (D, ee) => (u(), _("div", {
            key: `hidden_${ee}`,
            class: p(e(n).option)
          }, [b(G, T({
            ref_for: !0
          }, l.buttonProps, {
            chips: "",
            size: "small",
            disabled: o.disabled,
            "prefix-icon": "close",
            onClick: ue => Y(D.fields)
          }), {
            default: v(() => [P(S(D.label), 1)]),
            _: 2
          }, 1040, ["disabled", "onClick"])], 2))), 128))], 2)]),
          _: 1
        }, 8, ["class", "z-index", "disabled"])) : h("", !0), b(_e, {
          appear: "",
          disappear: "",
          param: "height"
        }, {
          default: v(() => [o.visibleType === "line" && e(d) ? (u(), _("div", {
            key: 0,
            class: p(e(n).options)
          }, [(u(!0), _(q, null, Q(e($), (D, ee) => (u(), _("div", {
            key: `hidden_${ee}`,
            class: p(e(n).option)
          }, [b(G, T({
            ref_for: !0
          }, l.buttonProps, {
            chips: "",
            size: "small",
            disabled: o.disabled,
            "prefix-icon": "close",
            onClick: ue => Y(D.fields)
          }), {
            default: v(() => [P(S(D.label), 1)]),
            _: 2
          }, 1040, ["disabled", "onClick"])], 2))), 128)), e($).length ? (u(), _("div", {
            key: 0,
            class: p(e(n).option)
          }, [b(G, T(l.buttonProps, {
            chips: "",
            size: "small",
            disabled: o.disabled,
            onClick: ne[0] || (ne[0] = D => d.value = !e(d))
          }), {
            default: v(() => [...ne[1] || (ne[1] = [P(" Скрыть ", -1)])]),
            _: 1
          }, 16, ["disabled"])], 2)) : h("", !0)], 2)) : h("", !0)]),
          _: 1
        })], 2)), [
          [ve, I]
        ]), x.$slots.btns ? (u(), _("div", {
          key: 0,
          class: p(e(n).btns)
        }, [Re(x.$slots, "btns")], 2)) : h("", !0)], 2)], 2)) : h("", !0)
      }
    }
  }),
  ms = "_FilterApplyTemplate_utf7s_15",
  ys = "__noPadding_utf7s_24",
  _s = "__noBorder_utf7s_28",
  vs = "__hidden_utf7s_31",
  gs = "_textPlural_utf7s_36",
  bs = "_options_utf7s_39",
  $s = "_wrapper_utf7s_42",
  hs = "_tooltip_utf7s_46",
  Fs = "__auto_utf7s_59",
  Cs = "__isCalculating_utf7s_63",
  Ss = "__hideMore_utf7s_69",
  Bs = "_close_utf7s_74",
  Ts = "_btns_utf7s_79",
  ks = "_hintWrapper_utf7s_99",
  As = {
    FilterApplyTemplate: ms,
    _noPadding: ys,
    _noBorder: _s,
    _hidden: vs,
    textPlural: gs,
    options: bs,
    wrapper: $s,
    tooltip: hs,
    _auto: Fs,
    _isCalculating: Cs,
    _hideMore: Ss,
    close: Bs,
    btns: Ts,
    hintWrapper: ks
  },
  Ps = {
    $style: As
  },
  Ms = N(fs, [
    ["__cssModules", Ps]
  ]),
  Ie = "Сбросить всё",
  ws = O({
    __name: "FilterApply",
    props: {
      values: {},
      defaultValues: {
        default: () => ({})
      },
      specs: {},
      disabled: {
        type: Boolean,
        default: !1
      },
      exceptions: {
        default: () => []
      },
      dictionaryFunction: {},
      isModal: {
        type: Boolean,
        default: !1
      },
      noPadding: {
        type: Boolean
      },
      noBorder: {
        type: Boolean
      },
      hasReset: {
        type: Boolean,
        default: !0
      },
      visible: {
        default: "all"
      },
      count: {},
      twoLines: {
        type: Boolean,
        default: !1
      },
      visibleType: {
        default: "tooltip"
      },
      buttonProps: {},
      pageType: {
        default: j.Flat
      },
      applyTemplateIsHidden: {
        type: Boolean,
        default: !1
      },
      isChanged: {
        type: Boolean,
        default: !1
      },
      isDisabledReset: {
        type: Boolean,
        default: !1
      }
    },
    emits: ["change", "reset"],
    setup(o, {
      expose: t,
      emit: s
    }) {
      const l = o,
        a = s,
        n = Ce(),
        c = Be("filterApplyTemplate"),
        f = C(() => l.hasReset && l.isChanged && l.applyTemplateIsHidden);
      return t({
        filterApplyTemplateRef: c
      }), (d, i) => {
        const m = J;
        return u(), B(Ms, T({
          ref: "filterApplyTemplate"
        }, l, {
          "two-lines": l.twoLines,
          "is-modal": l.isModal,
          "apply-template-is-hidden": l.applyTemplateIsHidden,
          class: e(n).FilterDesktopApply,
          onChange: i[2] || (i[2] = r => a("change", r))
        }), yt({
          _: 2
        }, [l.hasReset ? {
          name: "btns",
          fn: v(() => [l.hasReset && !l.applyTemplateIsHidden ? (u(), B(m, {
            key: 0,
            disabled: o.isDisabledReset,
            size: e(oe).Small,
            color: e(ge).Tertiary,
            onClick: i[0] || (i[0] = r => a("reset"))
          }, {
            default: v(() => [P(S(Ie))]),
            _: 1
          }, 8, ["disabled", "size", "color"])) : e(f) ? (u(), B(m, {
            key: 1,
            size: e(oe).Small,
            color: e(ge).Tertiary,
            onClick: i[1] || (i[1] = r => a("reset"))
          }, {
            default: v(() => [P(S(Ie))]),
            _: 1
          }, 8, ["size", "color"])) : h("", !0)]),
          key: "0"
        } : void 0]), 1040, ["two-lines", "is-modal", "apply-template-is-hidden", "class"])
      }
    }
  }),
  Rs = {},
  Vs = {
    $style: Rs
  },
  be = N(ws, [
    ["__cssModules", Vs]
  ]),
  Es = "Все фильтры",
  xe = "Сбросить всё",
  js = O({
    __name: "FilterModal",
    props: {
      state: {},
      defaultValues: {},
      applyParams: {},
      usedFiltersCount: {},
      hideFilters: {
        default: () => []
      },
      filterParams: {},
      currentView: {},
      isAdaptive: {
        type: Boolean
      },
      isOpenModal: {
        type: Boolean
      },
      pageType: {},
      chessStep: {},
      chessboardStep: {},
      genplanStep: {}
    },
    setup(o) {
      const t = o,
        s = Ce(),
        l = {
          [j.Flat]: H.flatsAlt,
          [j.Commercial]: H.commercial,
          [j.Parking]: H.parking,
          [j.Storage]: H.storage,
          [Ee.parkingAlt]: H.parkingAlt
        },
        a = E(!1),
        n = Be("filterApply"),
        c = E("large"),
        {
          scrollRef: f,
          hasScroll: d,
          atBottom: i,
          onScroll: m,
          updateHasScroll: r
        } = Ft(),
        F = C(() => Number(t.state.count) || 0),
        g = C(() => Number(n.value?.filterApplyTemplateRef?.options?.length) || 0),
        k = Me(F),
        w = Me(g),
        Z = C(() => t.pageType === j.Parking && a.value ? Ee.parkingAlt : t.pageType || j.Flat),
        Y = C(() => t.state.results?.length ? `${t.isAdaptive?"":"Смотреть "}${k.value} ${he(Number(t.state.count),l[Z.value])}` : "Ничего не найдено"),
        I = C(() => `Выбрано: ${w.value}`),
        re = C(() => [{
          [s._hasScroll]: d.value && !i.value,
          [s._applyFilter]: !!g.value
        }]);
      return $e(R => {
        c.value = R === "mobile" ? "medium" : "large", a.value = R === "mobile"
      }, "device"), (R, $) => {
        const K = J,
          ie = Se("resize");
        return u(), _("div", {
          class: p([e(s).FilterModal, e(re)])
        }, [M("div", {
          class: p(e(s).wrapper)
        }, [M("div", {
          class: p(e(s).header)
        }, [M("div", {
          class: p(e(s).title)
        }, S(Es), 2), b(K, {
          color: "tertiary",
          size: e(c),
          "prefix-icon": "close",
          "aria-label": "Закрыть",
          equal: "",
          onClick: $[0] || ($[0] = A => R.$emit("close"))
        }, null, 8, ["size"])], 2), Fe((u(), _("div", {
          ref_key: "scrollRef",
          ref: f,
          "data-scroll-lock-scrollable": "",
          class: p([e(s).scrollbox, "custom-scrollbar"]),
          onScrollPassive: $[7] || ($[7] = (...A) => e(m) && e(m)(...A))
        }, [t.isAdaptive ? (u(), _("div", {
          key: 0,
          class: p(e(s).applyWrapper)
        }, [b(Ve, {
          appear: "",
          disappear: "",
          param: "height"
        }, {
          default: v(() => [b(be, T({
            ref: "filterApply"
          }, t.applyParams, {
            values: t.state.values,
            "default-values": t.defaultValues,
            specs: t.state.specs,
            class: e(s).apply,
            "has-reset": !1,
            visible: "auto",
            "visible-type": "line",
            "no-border": "",
            "no-padding": "",
            "is-modal": "",
            "two-lines": "",
            onChange: $[1] || ($[1] = A => R.$emit("change", A)),
            onReset: $[2] || ($[2] = A => R.$emit("reset"))
          }), null, 16, ["values", "default-values", "specs", "class"])]),
          _: 1
        })], 2)) : h("", !0), o.filterParams?.mobile && t.isAdaptive ? (u(), _("div", {
          key: 1,
          class: p(e(s).contentMobile)
        }, [(u(!0), _(q, null, Q(o.filterParams?.mobile, A => (u(), B(me(A.component), T({
          key: A.name
        }, {
          ref_for: !0
        }, A.props || {}, {
          specs: o.state.specs,
          facets: o.state.facets,
          values: o.state.values,
          onChange: $[3] || ($[3] = ae => R.$emit("change", ae)),
          onClose: $[4] || ($[4] = ae => R.$emit("close"))
        }), null, 16, ["specs", "facets", "values"]))), 128))], 2)) : (u(), B(ds, T({
          key: 2
        }, t, {
          "hide-filters": o.hideFilters,
          onChange: $[5] || ($[5] = A => R.$emit("change", A)),
          onReset: $[6] || ($[6] = A => R.$emit("reset"))
        }), null, 16, ["hide-filters"]))], 34)), [
          [ie, e(r)]
        ]), M("div", {
          class: p(e(s).footer)
        }, [t.isAdaptive ? h("", !0) : (u(), _("div", {
          key: 0,
          class: p(e(s).left)
        }, [M("p", {
          class: p(e(s).text)
        }, S(e(I)), 3), b(be, T({
          ref: "filterApply"
        }, t.applyParams, {
          values: t.state.values,
          "default-values": t.defaultValues,
          specs: t.state.specs,
          "has-reset": !1,
          "no-padding": "",
          "no-border": "",
          "is-modal": "",
          visible: "auto",
          onChange: $[8] || ($[8] = A => R.$emit("change", A)),
          onReset: $[9] || ($[9] = A => R.$emit("reset"))
        }), null, 16, ["values", "default-values", "specs"])], 2)), M("div", {
          class: p(e(s).buttons)
        }, [t.usedFiltersCount !== 0 && !t.isAdaptive ? (u(), B(K, {
          key: 0,
          color: "tertiary",
          onClick: $[10] || ($[10] = A => R.$emit("reset"))
        }, {
          default: v(() => [P(S(xe))]),
          _: 1
        })) : h("", !0), t.isAdaptive ? (u(), B(K, {
          key: 1,
          disabled: t.usedFiltersCount === 0,
          color: "tertiary",
          size: "large",
          "full-width": t.isAdaptive,
          onClick: $[11] || ($[11] = A => R.$emit("reset"))
        }, {
          default: v(() => [P(S(xe))]),
          _: 1
        }, 8, ["disabled", "full-width"])) : h("", !0), b(K, {
          class: p(e(s).button),
          size: t.isAdaptive ? "large" : "medium",
          "full-width": t.isAdaptive,
          loading: t.state?.flags?.isReloading,
          disabled: !t.state.results?.length,
          onClick: $[12] || ($[12] = A => R.$emit("close"))
        }, {
          default: v(() => [P(S(e(Y)), 1)]),
          _: 1
        }, 8, ["class", "size", "full-width", "loading", "disabled"])], 2)], 2)], 2)], 2)
      }
    }
  }),
  Os = "_FilterModal_yarb6_15",
  Ns = "__hasScroll_yarb6_22",
  Is = "_footer_yarb6_22",
  xs = "__applyFilter_yarb6_25",
  Ds = "_applyWrapper_yarb6_25",
  Ls = "_wrapper_yarb6_29",
  zs = "_scrollbox_yarb6_37",
  Hs = "_header_yarb6_45",
  Ws = "_title_yarb6_51",
  qs = "_buttons_yarb6_69",
  Us = "_left_yarb6_73",
  Xs = "_text_yarb6_78",
  Js = "_apply_yarb6_25",
  Ys = "_contentMobile_yarb6_136",
  Ks = {
    FilterModal: Os,
    _hasScroll: Ns,
    footer: Is,
    _applyFilter: xs,
    applyWrapper: Ds,
    wrapper: Ls,
    scrollbox: zs,
    header: Hs,
    title: Ws,
    buttons: qs,
    left: Us,
    text: Xs,
    apply: Js,
    contentMobile: Ys
  },
  Gs = {
    $style: Ks
  },
  Qe = N(js, [
    ["__cssModules", Gs]
  ]),
  Qs = "Все фильтры",
  Zs = O({
    __name: "PropertiesScroller",
    props: {
      scrollTarget: {
        default: "__nuxt"
      },
      scrollOffset: {
        default: 0
      },
      usedFiltersCount: {},
      withFilter: {
        type: Boolean,
        default: !0
      }
    },
    setup(o) {
      const t = o,
        s = E(!1),
        l = E("large"),
        a = Bt(),
        n = C(() => ({
          theme: "grey",
          color: "secondary",
          size: l.value
        }));
      return $e(c => {
        s.value = !c, l.value = c ? "large" : "medium"
      }, "isDesktop"), (c, f) => {
        const d = Ke,
          i = J,
          m = _t;
        return u(), _("div", {
          class: p(c.$style.PropertiesScroller)
        }, [b(ye, {
          name: "fade-fast",
          mode: "out-in"
        }, {
          default: v(() => [t.withFilter && e(a).scrollDirection === "down" ? (u(), B(i, T({
            key: 0
          }, e(n), {
            "prefix-icon": "filter",
            onClick: f[0] || (f[0] = r => c.$emit("open-filters"))
          }), {
            default: v(() => [P(S(Qs) + " "), t.usedFiltersCount ? (u(), B(d, {
              key: 0,
              class: p(c.$style.tag),
              label: String(t.usedFiltersCount),
              size: "small",
              color: "grey",
              equal: ""
            }, null, 8, ["class", "label"])) : h("", !0)]),
            _: 1
          }, 16)) : (u(), B(i, T({
            key: 1,
            equal: "",
            "prefix-icon": ""
          }, e(n), {
            "aria-label": "Наверх",
            onClick: f[1] || (f[1] = r => e(Ye)(o.scrollTarget, o.scrollOffset))
          }), {
            default: v(() => [b(m, {
              name: "arrow-top-fill"
            })]),
            _: 1
          }, 16))]),
          _: 1
        })], 2)
      }
    }
  }),
  el = "_PropertiesScroller_1asmm_15",
  tl = "_tag_1asmm_22",
  sl = {
    PropertiesScroller: el,
    tag: tl
  },
  ll = {
    $style: sl
  },
  Ze = N(Zs, [
    ["__cssModules", ll]
  ]),
  ol = O({
    __name: "FilterMobile",
    props: {
      hideMapBtn: {
        type: Boolean,
        default: !1
      },
      hasPanel: {
        type: Boolean,
        default: !0
      },
      isProject: {
        type: Boolean,
        default: !1
      },
      isSortBtn: {
        type: Boolean,
        default: !1
      },
      scrollerIsHidden: {
        type: Boolean,
        default: !1
      },
      state: {},
      defaultValues: {},
      applyParams: {},
      usedFiltersCount: {},
      hideFilters: {},
      filterParams: {},
      currentView: {},
      isAdaptive: {
        type: Boolean
      },
      isOpenModal: {
        type: Boolean
      },
      pageType: {},
      chessStep: {},
      chessboardStep: {},
      genplanStep: {}
    },
    emits: ["change", "reset", "open-projects"],
    setup(o, {
      emit: t
    }) {
      const s = E(!1),
        l = o,
        a = t,
        {
          onIntersectFilter: n,
          isVisible: c
        } = Ge();

      function f() {
        s.value = !1
      }
      return (d, i) => {
        const m = Se("intersect");
        return Fe((u(), _("div", {
          class: p(d.$style.FilterMobile)
        }, [b(qt, {
          "hide-map-btn": l.hideMapBtn,
          "used-filters-count": l.usedFiltersCount,
          "current-view": l.currentView,
          "is-project": l.isProject,
          state: l.state,
          "is-sort-btn": o.isSortBtn,
          onOpenFilters: i[0] || (i[0] = r => s.value = !0),
          onChange: i[1] || (i[1] = r => a("change", r)),
          onOpenProjects: i[2] || (i[2] = r => a("open-projects"))
        }, null, 8, ["hide-map-btn", "used-filters-count", "current-view", "is-project", "state", "is-sort-btn"]), b(ye, {
          name: "fade-fast"
        }, {
          default: v(() => [e(c) && !l.scrollerIsHidden ? (u(), B(Ze, {
            key: 0,
            "used-filters-count": l.usedFiltersCount,
            onOpenFilters: i[3] || (i[3] = r => s.value = !0)
          }, null, 8, ["used-filters-count"])) : h("", !0)]),
          _: 1
        }), b(Xe, {
          modelValue: e(s),
          "onUpdate:modelValue": i[7] || (i[7] = r => Je(s) ? s.value = r : null),
          animation: "slide_bottom"
        }, {
          default: v(() => [b(Qe, T(l, {
            "is-adaptive": "",
            onClose: i[4] || (i[4] = r => f()),
            onChange: i[5] || (i[5] = r => a("change", r)),
            onReset: i[6] || (i[6] = r => a("reset"))
          }), null, 16)]),
          _: 1
        }, 8, ["modelValue"])], 2)), [
          [m, e(n)]
        ])
      }
    }
  }),
  al = {},
  nl = {
    $style: al
  },
  rl = N(ol, [
    ["__cssModules", nl]
  ]),
  il = "Все фильтры",
  ul = O({
    __name: "FilterAll",
    props: {
      state: {},
      defaultValues: {},
      applyParams: {},
      usedFiltersCount: {},
      hideFilters: {},
      filterParams: {},
      currentView: {},
      isAdaptive: {
        type: Boolean
      },
      isOpenModal: {
        type: Boolean
      },
      pageType: {},
      chessStep: {},
      chessboardStep: {},
      genplanStep: {}
    },
    emits: ["change", "reset", "close-modal"],
    setup(o, {
      emit: t
    }) {
      const s = o,
        l = t,
        a = E(!1);

      function n() {
        a.value = !1, l("close-modal")
      }
      return we(() => s.isOpenModal, () => {
        s.isOpenModal && (a.value = s.isOpenModal)
      }), (c, f) => {
        const d = J;
        return u(), _(q, null, [M("div", T(c.$attrs, {
          class: c.$style.FilterAll
        }), [b(d, {
          color: "tertiary",
          size: "large",
          "prefix-icon": "filter",
          "full-width": "",
          onClick: f[0] || (f[0] = i => a.value = !0)
        }, {
          default: v(() => [P(S(il))]),
          _: 1
        })], 16), b(Xe, {
          modelValue: e(a),
          "onUpdate:modelValue": f[3] || (f[3] = i => Je(a) ? a.value = i : null),
          animation: "scale"
        }, {
          default: v(() => [b(Qe, T(s, {
            onClose: n,
            onChange: f[1] || (f[1] = i => l("change", i)),
            onReset: f[2] || (f[2] = i => l("reset"))
          }), null, 16)]),
          _: 1
        }, 8, ["modelValue"])], 64)
      }
    }
  }),
  pl = "_FilterAll_1je6e_15",
  cl = {
    FilterAll: pl
  },
  dl = {
    $style: cl
  },
  fl = N(ul, [
    ["__cssModules", dl]
  ]);
var fe = (o => (o.PROJECTS = "projects", o.BUILDINGS = "buildings", o.FLATS = "flats", o.EMPTY = "", o))(fe || {});
const ml = "project",
  yl = O({
    __name: "FilterDesktopConstructor",
    props: {
      hasPanel: {
        type: Boolean,
        default: !0
      },
      hasAll: {
        type: Boolean,
        default: !0
      },
      scrollerIsHidden: {
        type: Boolean,
        default: !1
      },
      flatsLink: {
        type: Boolean
      },
      isProject: {
        type: Boolean
      },
      constrainWidths: {
        type: Boolean,
        default: !1
      },
      chessboardStep: {
        default: de.PROJECTS
      },
      genplanStep: {
        default: fe.PROJECTS
      },
      hasReset: {
        type: Boolean,
        default: !1
      },
      isChanged: {
        type: Boolean
      },
      state: {},
      defaultValues: {},
      applyParams: {},
      usedFiltersCount: {},
      hideFilters: {},
      filterParams: {},
      currentView: {},
      isAdaptive: {
        type: Boolean
      },
      isOpenModal: {
        type: Boolean
      },
      pageType: {},
      chessStep: {}
    },
    setup(o) {
      const t = o,
        s = E(!1),
        {
          withCitySlug: l
        } = He(),
        {
          onIntersectFilter: a,
          isVisible: n
        } = Ge(),
        c = C(() => `${t.state.count} ${he(Number(t.state.count),H.flats)}`),
        f = C(() => !Number(t.state.count)),
        d = C(() => t.genplanStep === fe.BUILDINGS || t.genplanStep === fe.FLATS),
        i = C(() => t.filterParams?.desktop.map(m => ({
          name: m.name,
          component: m.component,
          props: m.name === ml ? {
            ...m.props,
            disabled: t.chessboardStep === de.SCHEME || d.value
          } : {
            ...m.props
          }
        })));
      return (m, r) => {
        const F = J,
          g = Se("intersect");
        return u(), _("div", {
          class: p(m.$style.FilterDesktopConstructor)
        }, [Fe((u(), _("div", {
          class: p(m.$style.wrapper)
        }, [(u(!0), _(q, null, Q(e(i), k => (u(), B(me(k.component), T({
            key: k.name
          }, {
            ref_for: !0
          }, k.props || {}, {
            "full-width": t.isProject,
            class: [m.$style.filter, {
              [m.$style[`_${k.name}`]]: k.name && o.constrainWidths
            }],
            "is-chess-scheme": t.chessboardStep === e(de).SCHEME,
            specs: t.state.specs,
            facets: t.state.facets,
            values: t.state.values,
            loading: t.state?.flags?.isReloading,
            onChange: r[0] || (r[0] = w => m.$emit("change", w)),
            onCloseTooltip: r[1] || (r[1] = w => m.$emit("closeTooltip"))
          }), null, 16, ["full-width", "class", "is-chess-scheme", "specs", "facets", "values", "loading"]))), 128)), t.filterParams?.modal && t
          .hasAll ? (u(), _("div", {
            key: 0,
            class: p(m.$style.all)
          }, [M("div", {
            class: p(m.$style.separator)
          }, null, 2), b(fl, T(t, {
            "is-open-modal": e(s),
            onChange: r[2] || (r[2] = k => m.$emit("change", k)),
            onReset: r[3] || (r[3] = k => m.$emit("reset")),
            onCloseModal: r[4] || (r[4] = k => s.value = !1)
          }), null, 16, ["is-open-modal"]), t.flatsLink ? (u(), B(F, {
            key: 0,
            class: p(m.$style.link),
            to: e(f) ? void 0 : e(l)(`${e(qe).FLATS.url}?${e(Ue)((({has_superdiscount:k,released:w,...Z})=>Z)(t.state.values))}`),
            target: "_blank",
            theme: e(We).Grey,
            color: e(ge).Secondary,
            size: e(oe).Large,
            disabled: e(f),
            "full-width": ""
          }, {
            default: v(() => [P(S(e(c)), 1)]),
            _: 1
          }, 8, ["class", "to", "theme", "color", "size", "disabled"])) : h("", !0)], 2)) : h("", !0)
        ], 2)), [
          [g, e(a)]
        ]), b(ye, {
          name: "fade-fast"
        }, {
          default: v(() => [e(n) && !t.scrollerIsHidden ? (u(), B(Ze, {
            key: 0,
            "with-filter": t.filterParams?.modal && t.hasAll,
            "used-filters-count": t.usedFiltersCount,
            onOpenFilters: r[5] || (r[5] = k => s.value = !0)
          }, null, 8, ["with-filter", "used-filters-count"])) : h("", !0)]),
          _: 1
        }), t.filterParams?.additional ? (u(), _("div", {
          key: 0,
          class: p(m.$style.additional)
        }, [(u(!0), _(q, null, Q(t.filterParams?.additional, k => (u(), B(me(k.component), T({
          key: k.name
        }, {
          ref_for: !0
        }, k.props || {}, {
          specs: t.state.specs,
          facets: t.state.facets,
          values: t.state.values,
          onChange: r[6] || (r[6] = w => m.$emit("change", w))
        }), null, 16, ["specs", "facets", "values"]))), 128))], 2)) : h("", !0)], 2)
      }
    }
  }),
  _l = "_FilterDesktopConstructor_ssgoe_15",
  vl = "_link_ssgoe_18",
  gl = "_wrapper_ssgoe_22",
  bl = "_all_ssgoe_30",
  $l = "_additional_ssgoe_40",
  hl = "_separator_ssgoe_46",
  Fl = "_filter_ssgoe_53",
  Cl = "__project_ssgoe_56",
  Sl = "__price_ssgoe_56",
  Bl = "__rooms_ssgoe_56",
  Tl = "__area_ssgoe_56",
  kl = "__tags_ssgoe_56",
  Al = "__ceiling_height_ssgoe_56",
  Pl = "__floor_ssgoe_61",
  Ml = {
    FilterDesktopConstructor: _l,
    link: vl,
    wrapper: gl,
    all: bl,
    additional: $l,
    separator: hl,
    filter: Fl,
    _project: Cl,
    _price: Sl,
    _rooms: Bl,
    _area: Tl,
    _tags: kl,
    _ceiling_height: Al,
    _floor: Pl
  },
  wl = {
    $style: Ml
  },
  Rl = N(yl, [
    ["__cssModules", wl]
  ]),
  Vl = "Восстановить поиск",
  El = "Восстановить",
  jl = "Закрыть",
  Ol = "Ранее вы искали:",
  Nl = "Недавний поиск",
  Il = O({
    __name: "FilterRecovery",
    props: {
      state: {},
      defaultValues: {},
      applyParams: {}
    },
    emits: ["reset-recovery", "change"],
    setup(o, {
      emit: t
    }) {
      const s = o,
        l = t,
        a = {
          theme: "grey",
          color: "tertiary"
        },
        n = Be("filterApply"),
        c = E(s.state.lastSearchValues);

      function f(d = {}) {
        c.value = d, n.value?.filterApplyTemplateRef?.options?.length <= 1 && l("reset-recovery")
      }
      return we(() => s.state.values, () => {
        c.value = {}
      }, {
        deep: !0
      }), (d, i) => {
        const m = J;
        return u(), _("div", {
          class: p(d.$style.FilterRecovery)
        }, [M("div", {
          class: p(d.$style.content)
        }, [M("div", {
          class: p(d.$style.wrapperAdaptive)
        }, [M("p", {
          class: p([d.$style.text, d.$style._adaptive])
        }, S(Nl), 2), b(m, {
          color: "tertiary",
          "prefix-icon": "close",
          "aria-label": "Не восстанавливать поиск",
          equal: "",
          onClick: i[0] || (i[0] = r => l("reset-recovery"))
        })], 2), M("p", {
          class: p(d.$style.text)
        }, S(Ol), 2), b(be, T({
          ref: "filterApply"
        }, s.applyParams, {
          values: e(c),
          "default-values": s.defaultValues,
          specs: s.state.specs,
          "button-props": a,
          "has-reset": !1,
          "no-border": "",
          "no-padding": "",
          onChange: f
        }), null, 16, ["values", "default-values", "specs"])], 2), M("div", {
          class: p(d.$style.buttons)
        }, [b(m, {
          class: p(d.$style.button),
          theme: "grey",
          color: "tertiary",
          size: "small",
          onClick: i[1] || (i[1] = r => l("change", e(c)))
        }, {
          default: v(() => [P(S(Vl))]),
          _: 1
        }, 8, ["class"]), b(m, {
          class: p([d.$style.button, d.$style._adaptive]),
          theme: "grey",
          color: "tertiary",
          onClick: i[2] || (i[2] = r => l("change", e(c)))
        }, {
          default: v(() => [P(S(El))]),
          _: 1
        }, 8, ["class"]), b(m, {
          class: p([d.$style.button, d.$style._reset]),
          theme: "grey",
          color: "tertiary",
          size: "small",
          "prefix-icon": "close",
          onClick: i[3] || (i[3] = r => l("reset-recovery"))
        }, {
          default: v(() => [P(S(jl))]),
          _: 1
        }, 8, ["class"])], 2)], 2)
      }
    }
  }),
  xl = "_FilterRecovery_1oxb6_15",
  Dl = "_content_1oxb6_24",
  Ll = "_text_1oxb6_30",
  zl = "__adaptive_1oxb6_38",
  Hl = "_buttons_1oxb6_41",
  Wl = "_button_1oxb6_41",
  ql = "_wrapperAdaptive_1oxb6_48",
  Ul = "__reset_1oxb6_70",
  Xl = {
    FilterRecovery: xl,
    content: Dl,
    text: Ll,
    _adaptive: zl,
    buttons: Hl,
    button: Wl,
    wrapperAdaptive: ql,
    _reset: Ul
  },
  Jl = {
    $style: Xl
  },
  Yl = N(Il, [
    ["__cssModules", Jl]
  ]),
  Kl = "На карте",
  Gl = "К выбору проектов",
  Ql = O({
    __name: "FilterConstructor",
    props: {
      hasAll: {
        type: Boolean,
        default: !0
      },
      hasApply: {
        type: Boolean,
        default: !0
      },
      visiblePanel: {
        type: Boolean,
        default: !1
      },
      hasPanel: {
        type: Boolean,
        default: !0
      },
      hasButtonMap: {
        type: Boolean,
        default: !1
      },
      headIsHidden: {
        type: Boolean,
        default: !1
      },
      recoveryIsHidden: {
        type: Boolean,
        default: !1
      },
      applyTemplateIsHidden: {
        type: Boolean,
        default: !1
      },
      scrollerIsHidden: {
        type: Boolean
      },
      flatsLink: {
        type: Boolean,
        default: !1
      },
      isProject: {
        type: Boolean,
        default: !1
      },
      settingsCity: {
        default: () => ({
          title: "Квартиры в",
          titleMobile: "Квартиры",
          titleMobileTwo: "в"
        })
      },
      constrainWidths: {
        type: Boolean,
        default: !1
      },
      visibleProjectBtn: {
        type: Boolean,
        default: !1
      },
      isSortBtn: {
        type: Boolean,
        default: !1
      },
      hideMapBtn: {
        type: Boolean,
        default: !1
      },
      chessboardStep: {
        default: de.PROJECTS
      },
      hasReset: {
        type: Boolean,
        default: !1
      },
      isChanged: {
        type: Boolean,
        default: !1
      },
      exceptions: {
        default: () => []
      },
      project: {
        default: ""
      },
      isDisabledReset: {
        type: Boolean,
        default: !1
      },
      isCommercial: {
        type: Boolean,
        default: !1
      },
      state: {},
      defaultValues: {},
      applyParams: {},
      usedFiltersCount: {},
      hideFilters: {},
      filterParams: {},
      currentView: {},
      isAdaptive: {
        type: Boolean
      },
      isOpenModal: {
        type: Boolean
      },
      pageType: {
        default: j.Flat
      },
      chessStep: {},
      genplanStep: {
        default: fe.PROJECTS
      }
    },
    emits: ["open-projects", "click-project", "change", "reset", "reset-recovery", "closeTooltip", "city-changed"],
    setup(o, {
      emit: t
    }) {
      const s = o,
        l = t,
        a = Ce(),
        n = Be("filterApply"),
        c = C(() => [{
          [a._project]: s.visibleProjectBtn,
          [a._isCommercial]: s.isCommercial
        }]);

      function f() {
        s.visibleProjectBtn && l("click-project")
      }
      const {
        noNewFilterInRecovery: d
      } = Et(s), i = C(() => n.value?.filterApplyTemplateRef?.options?.length || 0);
      return (m, r) => {
        const F = J;
        return u(), _("div", {
          class: p([e(a).FilterConstructor, e(c)])
        }, [s.headIsHidden ? h("", !0) : (u(), _("div", {
          key: 0,
          class: p(e(a).head)
        }, [M("div", {
          class: p(e(a).headWrapper)
        }, [M("div", {
          class: p(e(a).top)
        }, [b(Tt, {
          class: p(e(a).city),
          title: s.settingsCity?.title,
          "title-mobile": s.settingsCity?.titleMobile,
          "title-mobile-two": s.settingsCity?.titleMobileTwo,
          size: "large",
          project: o.project,
          onCityChanged: r[0] || (r[0] = g => l("city-changed", g))
        }, null, 8, ["class", "title", "title-mobile", "title-mobile-two", "project"]), b(ye, {
          name: "fade",
          mode: "out-in"
        }, {
          default: v(() => [o.visibleProjectBtn ? (u(), B(F, {
            key: 0,
            color: "tertiary",
            "full-width": "",
            "prefix-icon": "arrow-left-fill",
            onClick: f
          }, {
            default: v(() => [P(S(Gl))]),
            _: 1
          })) : h("", !0)]),
          _: 1
        })], 2), s.hasButtonMap && !s.project ? (u(), B(F, {
          key: 0,
          class: p(e(a).button),
          color: "tertiary",
          "prefix-icon": "map",
          onClick: r[1] || (r[1] = g => l("open-projects"))
        }, {
          default: v(() => [P(S(Kl))]),
          _: 1
        }, 8, ["class"])) : h("", !0)], 2), Re(m.$slots, "stories")], 2)), M("div", {
          class: p(e(a).desktopFilter)
        }, [M("div", {
          class: p(e(a).wrapper)
        }, [b(Rl, T(s, {
          "used-filters-count": e(i),
          onChange: r[2] || (r[2] = g => l("change", g)),
          onReset: r[3] || (r[3] = g => l("reset")),
          onCloseTooltip: r[4] || (r[4] = g => l("closeTooltip"))
        }), null, 16, ["used-filters-count"])], 2)], 2), b(rl, T(s, {
          "used-filters-count": e(i),
          class: e(a).mobileFilter,
          onChange: r[5] || (r[5] = g => l("change", g)),
          onReset: r[6] || (r[6] = g => l("reset")),
          onOpenProjects: r[7] || (r[7] = g => l("open-projects"))
        }), null, 16, ["used-filters-count", "class"]), b(ye, {
          name: "fade"
        }, {
          default: v(() => [!s.recoveryIsHidden && !e(d) ? (u(), B(Yl, {
            key: 0,
            class: p(e(a).recovery),
            state: o.state,
            "default-values": o.defaultValues,
            "apply-params": o.applyParams,
            onChange: r[8] || (r[8] = g => l("change", g)),
            onResetRecovery: r[9] || (r[9] = g => l("reset-recovery"))
          }, null, 8, ["class", "state", "default-values", "apply-params"])) : h("", !0)]),
          _: 1
        }), b(Ve, {
          appear: "",
          disappear: ""
        }, {
          default: v(() => [s.hasApply ? (u(), B(be, T({
            key: 0,
            ref: "filterApply",
            class: e(a).apply
          }, s.applyParams, {
            values: s.state.values,
            "default-values": s.defaultValues,
            specs: s.state.specs,
            exceptions: s.exceptions,
            "apply-template-is-hidden": o.applyTemplateIsHidden,
            "is-changed": s.isChanged,
            "is-disabled-reset": s.isDisabledReset,
            count: Number(s.state.count),
            "page-type": s.pageType,
            onChange: r[10] || (r[10] = g => l("change", g)),
            onReset: r[11] || (r[11] = g => l("reset"))
          }), null, 16, ["class", "values", "default-values", "specs", "exceptions", "apply-template-is-hidden", "is-changed",
            "is-disabled-reset", "count", "page-type"
          ])) : h("", !0)]),
          _: 1
        })], 2)
      }
    }
  }),
  Zl = "_FilterConstructor_1uqg2_15",
  eo = "_mobileFilter_1uqg2_19",
  to = "__project_1uqg2_28",
  so = "_head_1uqg2_28",
  lo = "__isCommercial_1uqg2_37",
  oo = "_headWrapper_1uqg2_65",
  ao = "_button_1uqg2_77",
  no = "_desktopFilter_1uqg2_81",
  ro = "_wrapper_1uqg2_85",
  io = "_apply_1uqg2_95",
  uo = "_city_1uqg2_100",
  po = "_recovery_1uqg2_106",
  co = "_top_1uqg2_119",
  fo = {
    FilterConstructor: Zl,
    mobileFilter: eo,
    _project: to,
    head: so,
    _isCommercial: lo,
    headWrapper: oo,
    button: ao,
    desktopFilter: no,
    wrapper: ro,
    apply: io,
    city: uo,
    recovery: po,
    top: co
  },
  mo = {
    $style: fo
  },
  No = N(Ql, [
    ["__cssModules", mo]
  ]);
export {
  jo as A, fe as E, No as F, Me as a, Rt as f, Oo as u
};