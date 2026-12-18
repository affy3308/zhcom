import {
  g as o,
  C as U,
  $ as G,
  H as z,
  v as C,
  d as j,
  E as T,
  k as B,
  O as H,
  o as i,
  b as V,
  e as D,
  n as r,
  l as c,
  w as u,
  s as h,
  t as f,
  q as W,
  c as v,
  f as g,
  aI as x,
  m as J,
  W as Q,
  h as _,
  i as q
} from "./DYg5hYBM.js";
import X from "./CEhZRjgH.js";
import K from "./DqLUb6vT.js";
import Y from "./E5uTuwRy.js";
import {
  E as $
} from "./COLPv8E4.js";
import {
  E as k
} from "./DrYileOp.js";

function Se(l) {
  const d = C(!1);
  async function e(n) {
    d.value = !0;
    const S = o(l.filterType),
      b = o(l.innerDefaultValues);
    if (localStorage.removeItem(`filter_${S}_${n}`), await l.onValuesChanged({
        ...b
      }), l.beforeResetEffects && await l.beforeResetEffects(), await U(), l.afterNextTickEffects && await l.afterNextTickEffects(), l.updateRoute !== !1) {
      const p = G(),
        w = z(),
        E = l.getStableQuery ? l.getStableQuery() : {};
      await p.replace({
        path: w.path,
        query: E
      })
    }
    setTimeout(() => {
      d.value = !1
    }, l.finishDelayMs ?? 200)
  }
  return {
    isCityChanging: d,
    handleCityChanged: e
  }
}
const Z = {
    class: "visually-hidden"
  },
  ee = "К выбору проектов",
  te = "Назад к генплану",
  se = "Дом",
  ae = "Секция",
  le = j({
    __name: "FilterViewsPanel",
    props: {
      view: {},
      viewSpecs: {
        default: () => []
      },
      state: {},
      chessStep: {
        default: k.PROJECTS
      },
      projectsCount: {
        default: 0
      },
      genplanStep: {
        default: $.PROJECTS
      }
    },
    emits: ["change-view", "change", "back", "backToGenPlan", "change-section"],
    setup(l, {
      emit: d
    }) {
      const e = l,
        n = d,
        S = [{
          value: "CARDS",
          label: "Карточками",
          icon: "border"
        }, {
          value: "LIST",
          label: "Списком",
          icon: "splitscreen-fill"
        }],
        b = C(T.Large),
        p = C(!1),
        w = C("");

      function E() {
        const t = e.state?.specs?.order,
          s = e.state?.values?.order,
          y = t.find(m => m?.value === s);
        w.value = y?.label ?? t[0]?.label ?? ""
      }
      const P = _(() => e.chessStep !== k.SCHEME ? [] : e.state.specs?.project ? e.state.specs?.project?.find(s => s.value === e.state?.values?.project?.[0])
          ?.buildings || [] : []),
        R = _(() => Array.isArray(e.state.values.building) ? e.state.values.building?.[0] : e.state.values.building);
      B(t => {
        t && (p.value && (p.value = !1), (e.view === "GROUP" || e.view === "CHEES" || e.view === "GENPLAN") && n("change-view", "CARDS"))
      }, "isMobileOrTablet"), B(t => {
        b.value = t ? T.Small : T.Large
      }, "isMobile");
      const I = _(() => e.view === "CHEES" ? e.projectsCount < 2 : (e.state.results?.length ?? 0) <= 1),
        N = _(() => {
          const t = e.state.facets.section;
          return e.state.specs.section.filter(s => t.includes(s.value))
        }),
        A = _(() => e.view === "CHEES" && e.chessStep === k.SCHEME);
      return H(() => e.state?.values?.order, () => E(), {
        immediate: !0
      }), (t, s) => {
        const y = W,
          m = X,
          O = Q,
          F = x,
          L = K,
          M = Y;
        return i(), V("div", {
          class: r(t.$style.FilterViewsPanel)
        }, [D("div", {
          class: r(t.$style.groupWrapper)
        }, [o(A) || l.genplanStep === o($).BUILDINGS ? (i(), V("div", {
          key: 0,
          class: r(t.$style.group)
        }, [c(y, {
          theme: "grey",
          color: "tertiary",
          size: "large",
          "prefix-icon": "arrow-left-fill",
          onClick: s[0] || (s[0] = a => n("back"))
        }, {
          default: u(() => [h(f(ee))]),
          _: 1
        }), o(P)?.length ? (i(), v(m, {
          key: 0,
          specs: o(P),
          facets: l.state.facets?.building,
          "model-value": o(R),
          class: r(t.$style.building),
          "dropdown-width": "16rem",
          "dropdown-height": "24rem",
          theme: "grey",
          "reset-label": "",
          label: se,
          "onUpdate:modelValue": s[1] || (s[1] = a => n("change", {
            building: [a]
          }))
        }, null, 8, ["specs", "facets", "model-value", "class"])) : g("", !0)], 2)) : l.genplanStep === o($).FLATS ? (i(), V("div", {
          key: 1,
          class: r(t.$style.group)
        }, [c(y, {
          theme: "grey",
          color: "tertiary",
          size: "large",
          "prefix-icon": "arrow-left-fill",
          onClick: s[2] || (s[2] = a => n("backToGenPlan"))
        }, {
          default: u(() => [h(f(te))]),
          _: 1
        }), o(N)?.length ? (i(), v(m, {
          key: 0,
          specs: o(N),
          facets: l.state.facets?.section,
          "model-value": l.state.values.section,
          class: r(t.$style.building),
          "dropdown-width": "13.4rem",
          "dropdown-height": "24rem",
          theme: "grey",
          "reset-label": "",
          label: ae,
          "onUpdate:modelValue": s[3] || (s[3] = a => n("change-section", {
            section: a
          }))
        }, null, 8, ["specs", "facets", "model-value", "class"])) : g("", !0)], 2)) : (i(), v(m, {
          key: 2,
          class: r(t.$style.order),
          specs: e.state.specs?.order,
          "model-value": e.state.values?.order,
          "dropdown-width": "24.4rem",
          "dropdown-height": "24rem",
          name: "order",
          theme: "grey",
          "reset-label": "",
          "aria-label": "Сортировка",
          disabled: o(I),
          "onUpdate:modelValue": s[4] || (s[4] = a => n("change", a))
        }, null, 8, ["class", "specs", "model-value", "disabled"]))], 2), e.viewSpecs?.length ? (i(), v(L, {
          key: 0,
          class: r(t.$style.views),
          "model-value": e.view,
          specs: e.viewSpecs,
          "bg-color": "white",
          shadow: "",
          "onUpdate:modelValue": s[5] || (s[5] = a => n("change-view", a))
        }, {
          "tab-content": u(({
            tab: a
          }) => [h(f(a.label) + " ", 1), a.info ? (i(), v(F, J({
            key: 0,
            class: t.$style.iconTooltip,
            nudge: 36
          }, a.info, {
            "right-to-activator": "",
            theme: "light"
          }), {
            activator: u(() => [c(O, {
              class: r([t.$style.icon, {
                [t.$style._active]: e.view === a.value
              }]),
              name: "info",
              size: "lMedium"
            }, null, 8, ["class"])]),
            _: 2
          }, 1040, ["class"])) : g("", !0)]),
          _: 1
        }, 8, ["class", "model-value", "specs"])) : g("", !0), g("", !0), c(M, {
          class: r([t.$style.order, t.$style._adaptive]),
          specs: e.state?.specs?.order,
          "model-value": e.state?.values?.order ?? e.state?.specs?.order[0].value,
          "button-props": {
            theme: "grey",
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
            sizeOption: o(b),
            isCloseFooter: !0
          },
          disabled: o(I),
          "reset-label": "",
          "onUpdate:modelValue": s[8] || (s[8] = a => n("change", {
            order: a
          }))
        }, {
          default: u(() => [h(f(o(w)), 1)]),
          _: 1
        }, 8, ["class", "specs", "model-value", "modal-params", "disabled"]), c(L, {
          class: r([t.$style.views, t.$style._adaptive]),
          "model-value": e.view,
          specs: S,
          facets: o(p) ? [""] : null,
          "bg-color": "white",
          size: "small",
          border: "",
          "onUpdate:modelValue": s[9] || (s[9] = a => n("change-view", a))
        }, {
          "tab-content": u(({
            tab: a
          }) => [c(O, {
            name: a.icon
          }, null, 8, ["name"]), D("span", Z, f(a.label), 1)]),
          _: 1
        }, 8, ["class", "model-value", "facets"])], 2)
      }
    }
  }),
  oe = "_FilterViewsPanel_ucutb_15",
  ne = "_order_ucutb_20",
  re = "__adaptive_ucutb_23",
  ie = "_views_ucutb_26",
  ce = "_switchText_ucutb_32",
  ue = "_icon_ucutb_38",
  de = "__active_ucutb_42",
  pe = "_group_ucutb_78",
  me = "_building_ucutb_82",
  fe = "_groupWrapper_ucutb_86",
  ve = {
    FilterViewsPanel: oe,
    order: ne,
    _adaptive: re,
    views: ie,
    switch: "_switch_ucutb_29",
    switchText: ce,
    icon: ue,
    _active: de,
    group: pe,
    building: me,
    groupWrapper: fe
  },
  ge = {
    $style: ve
  },
  Ee = q(le, [
    ["__cssModules", ge]
  ]);
export {
  Ee as F, Se as u
};