import {
  I as ve,
  O as G,
  v as y,
  a3 as M,
  Z as B,
  d as U,
  a0 as ze,
  E as k,
  k as He,
  o as S,
  c as R,
  w as E,
  l as F,
  g as e,
  m as O,
  r as Qe,
  h as C,
  i as z,
  af as Xe,
  b as x,
  n as j,
  s as Ye,
  t as Ke,
  f as W,
  a1 as J,
  H as Ze,
  $ as et,
  J as tt,
  L as at,
  X as K,
  B as ot,
  e as Z,
  a2 as nt,
  K as lt,
  a4 as st,
  C as rt,
  a5 as ee
} from "./DYg5hYBM.js";
import {
  a as q
} from "./DrYileOp.js";
import {
  E as p,
  A as ae,
  u as it,
  F as pt,
  f as ct
} from "./COLPv8E4.js";
import {
  p as te
} from "./DFbZ7N5D.js";
import {
  D as ut
} from "./BGn2ZPQ_.js";
import {
  P as oe,
  F as ne
} from "./6sh_ssmL.js";
import {
  P as le
} from "./B1DUrTo9.js";
import {
  C as se
} from "./CAkcqWdA.js";
import re from "./C7EHqR8Z.js";
import mt from "./CEhZRjgH.js";
import {
  a as dt
} from "./CDL1m2HR.js";
import ie from "./mQ6H4b5o.js";
import {
  F as ft,
  u as gt
} from "./ByzAW_WL.js";
import {
  C as vt,
  L as yt
} from "./DG7ezSbQ.js";
import ht from "./UvsoLgVa.js";
import {
  V as St
} from "./BEVtLg48.js";
import {
  E as _t
} from "./CPvxFMkp.js";
import {
  P as bt
} from "./BGpHwmE5.js";
import {
  u as wt
} from "./BpfvUJn4.js";
import "./05mxoqqU.js";
import "./D9SaPWtq.js";
import "./C0yMeL26.js";
import "./B499eCia.js";
import "./CIiAKVbW.js";
import "./C3zEoqvr.js";
import "./Sa9WaGrU.js";
import "./BtHtuiNn.js";
import "./D027xuDK.js";
import "./BOh68NPo.js";
import "./C_kF9PTb.js";
import "./9svy7Ab5.js";
import "./BkaYJT2R.js";
import "./CoCZ-Ffj.js";
import "./CkhpGIdL.js";
import "./BSLaN7Kk.js";
import "./C4ukvIDm.js";
import "./Li5BTTQl.js";
import "./D-WPymRQ.js";
import "./BBpftny1.js";
import "./CBzAmvCj.js";
import "./DqLUb6vT.js";
import "./BNnbVc4E.js";
import "./BDPKx9dD.js";
import "./BP6h3vKQ.js";
import "./DUAkSe4l.js";
import "./CetFCjsH.js";
import "./BYvkOuQo.js";
import "./C2cQi9n_.js";
import "./DKZjhNTj.js";
import "./BCBCw00c.js";
import "./CCijRdYA.js";
import "./E5uTuwRy.js";
import "./CdAr2hZX.js";
import "./DjZMmgTU.js";
import "./CCLFCdBn.js";
import "./Buiez19i.js";
import "./hOlY-xTI.js";
import "./CMKdtzIs.js";
import "./FFb1ww2e.js";
import "./xajqwHTC.js";
import "./BCMz2uo3.js";
import "./DiW158_u.js";
import "./RoJee7PC.js";
import "./CGr6UNLw.js";
import "./B6WKjoCW.js";
import "./CcBGes6l.js";
import "./DrhyrGKP.js";
import "./CpkD8FxF.js";
import "./CbqNsXiQ.js";
import "./ByLlojrO.js";
import "./ohxVmN6G.js"; /* empty css        */
import "./S6Jkq2uJ.js";
import "./Dac8SJv4.js";
import "./BSx5z1MT.js";
import "./1vIekQ_K.js";
import "./_k3euvtB.js";
import "./B2Gox_-q.js";
import "./BMM3Vo6i.js";
import "./nuNBjvV0.js";
import "./CcqFabbn.js";
import "./CmqKJOCk.js";
import "./ypSbLUkJ.js";
import "./BUFZ9Mmh.js";
import "./gAH66b7x.js";
import "./fIDibAZn.js";
import "./DBtzDKvT.js";
import "./ChTxpRiN.js";
import "./GqPDZQaR.js";
import "./CvZD_X7p.js";
import "./COTpNHyp.js";
import "./BoTow-LV.js";
import "./PAwitM3H.js";
import "./Ddx0zIlr.js";
import "./BC6SpXNi.js";
import "./DY51sjqO.js";
import "./Dz2fExCP.js";

function Ct({
  filters: r,
  currentView: b
}) {
  const l = y([]),
    d = y(p.EMPTY),
    n = y(null),
    f = y([]),
    u = y({
      plan_width: 0,
      plan_height: 0,
      plan_png: ""
    }),
    _ = y(!1),
    {
      $fetchData: P
    } = ve();
  async function c(s = []) {
    try {
      const o = {
          ...B(r),
          slug: s,
          type: M.Commercial
        },
        A = await P.projects.getProjectsGenplan(o);
      l.value = Array.isArray(A) ? A : []
    } catch (o) {
      console.error("flats:getProjectForChess/SSR]: SSR request error", o)
    }
  }
  async function m(s) {
    try {
      const o = await P.commercial.getFilteredSpecs(s);
      f.value = te(o)?.floor_numbers || []
    } catch (o) {
      console.error("commercial:getFloors/SSR]: SSR request error", o)
    }
  }
  async function g(s) {
    try {
      u.value = await P.projects.getFloorById(s)
    } catch (o) {
      console.error("commercial:getFloors/SSR]: SSR request error", o)
    }
  }

  function h(s) {
    d.value = s, s !== p.FLATS && (u.value = {})
  }

  function I(s) {
    const o = l.value.find(A => A.slug === s);
    o?.slug && (n.value = {
      slug: o.slug,
      name: o.name,
      genplan_image: o.genplan,
      genplan_width: o.genplan_width,
      genplan_height: o.genplan_height,
      genplan: o.genplan,
      infra: o.genplan_infra || [],
      show_sections: _.value
    })
  }
  async function a(s) {
    await c(s?.project || [])
  }
  async function H() {
    const s = B(r)?.project;
    s && (l.value?.length || await c(B(r)?.project), I(s[0]))
  }
  async function Q(s) {
    !s?.floor_numbers && !s?.section || (await g(s.floor_numbers), await m(s))
  }

  function X(s) {
    _.value = s
  }
  return G([() => B(r), () => d.value, () => B(b)], async ([s, o, A]) => {
    A === q.GENPLAN && (o === p.PROJECTS && await a(s), o === p.BUILDINGS && await H(), o === p.FLATS && await Q(s))
  }, {
    deep: !0,
    immediate: !0
  }), {
    projectsGenPlan: l,
    currentGenPlanStep: d,
    genPlanData: n,
    getProjectsGenPlan: c,
    setGenPlanStep: h,
    floors: f,
    dataFloor: u,
    setShowSectionHovers: X,
    isSectionsHovers: _
  }
}
const Pt = 12,
  jt = {
    order: "original_price",
    limit: Pt,
    area_max: null,
    area_min: null,
    floor_max: null,
    floor_min: null,
    price_max: null,
    price_min: null,
    completion_year: null,
    completion_quarter: null,
    type: "",
    project: [],
    building: [],
    ceiling_height: [],
    tags: [],
    has_superdiscount: "",
    discount: "",
    floor_numbers: null,
    section: null
  },
  Tt = [{
    value: "CARDS",
    label: "Карточками"
  }, {
    value: "LIST",
    label: "Списком"
  }, {
    value: "GENPLAN",
    label: "На генплане"
  }],
  Ft = {
    title: "Не нашли коммерческих помещений<br>по выбранным параметрам",
    description: "Вы можете сбросить введённые значения, изменить их или оставить заявку на консультацию, и наши специалисты вам помогут"
  },
  L = {
    defaultType: "commercial",
    innerDefaultValues: jt
  },
  Rt = {
    title: "Коммерческие помещения в",
    titleMobile: "Коммерческие помещения",
    titleMobileTwo: "в"
  },
  At = [{
    name: "project",
    component: oe,
    props: {
      label: "Проект и дом",
      dropdownWidth: "24.4rem"
    }
  }, {
    name: "price",
    component: le,
    props: {
      label: "Стоимость, млн ₽"
    }
  }, {
    name: "area",
    component: ae,
    props: {
      label: "Площадь, м²"
    }
  }, {
    name: "floor",
    component: ne,
    props: {
      label: "Этаж"
    }
  }, {
    name: "tags",
    component: re,
    props: {
      label: "Назначение помещения",
      name: "tags",
      nameTags: "podkhoditdliatipabiznesa",
      dropdownWidth: "24.4rem",
      dropdownHeight: "24rem",
      arrowRight: !0
    }
  }, {
    name: "ceiling_height",
    component: se,
    props: {
      label: "Высота потолков, м",
      name: "ceiling_height",
      dropdownWidth: "24.4rem",
      dropdownHeight: "24rem"
    }
  }],
  Gt = U({
    __name: "CityFilter",
    props: {
      disabled: {
        type: Boolean,
        default: !1
      },
      specs: {},
      facets: {},
      values: {},
      name: {},
      count: {},
      fullWidth: {
        type: Boolean,
        default: !1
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
        default: "Город"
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
    emits: ["close"],
    setup(r, {
      emit: b
    }) {
      const l = r,
        d = b,
        n = ze(),
        f = y(k.Medium),
        u = y(n.location?.ref_id?.toString() ?? null),
        {
          getComponent: _,
          getAttrs: P,
          classList: c
        } = dt(l, ""),
        m = C(() => n.city?.length ? n.city.map(g => ({
          label: g.name,
          value: g.ref_id
        })) : []);
      return G(() => n.location?.ref_id, g => {
        u.value = g?.toString() ?? null
      }, {
        immediate: !0
      }), He(g => {
        f.value = g ? k.Xs : k.Medium
      }, "isMobile"), (g, h) => {
        const I = mt;
        return S(), R(Qe(e(_)), O(e(P), {
          class: [g.$style.CityFilter, e(c)]
        }), {
          default: E(() => [F(I, {
            placeholder: l.placeholder,
            label: l.label,
            disabled: l.loading || l.disabled,
            "mobile-modal": l.isModal || l.isAdaptive,
            "is-button-apply-select": !0,
            "model-value": e(n).location?.ref_id?.toString(),
            specs: e(m),
            "dropdown-width": l.dropdownWidth,
            "modal-params": {
              title: l.label,
              isBack: !0,
              isFooter: !0,
              isOnlyApply: !0,
              isRightTitle: !0,
              sizeOption: e(f)
            },
            "padding-size": e(k).Xs,
            "arrow-right": l.isModal || l.isAdaptive,
            "reset-label": "",
            "onUpdate:modelValue": e(n).setLocation,
            onClose: h[0] || (h[0] = a => d("close", !1))
          }, null, 8, ["placeholder", "label", "disabled", "mobile-modal", "model-value", "specs", "dropdown-width", "modal-params",
            "padding-size", "arrow-right", "onUpdate:modelValue"
          ])]),
          _: 1
        }, 16, ["class"])
      }
    }
  }),
  Dt = "_CityFilter_1xyfl_15",
  Lt = "__isDropdown_1xyfl_18",
  Et = "__fullWidth_1xyfl_22",
  Vt = {
    CityFilter: Dt,
    _isDropdown: Lt,
    _fullWidth: Et
  },
  $t = {
    $style: Vt
  },
  ye = z(Gt, [
    ["__cssModules", $t]
  ]),
  It = [{
    name: "city",
    component: ye,
    props: {
      label: "Город"
    }
  }, {
    name: "project",
    component: oe,
    props: {
      label: "Проект и дом"
    }
  }],
  Nt = [{
    name: "area",
    component: ae,
    props: {
      label: "Площадь, м²"
    }
  }, {
    name: "price",
    component: le,
    props: {
      label: "Стоимость, млн ₽"
    }
  }, {
    name: "floor",
    component: ne,
    props: {
      label: "Этаж"
    }
  }, {
    name: "tags",
    component: re,
    props: {
      label: "",
      name: "tags",
      nameTags: "podkhoditdliatipabiznesa"
    }
  }, {
    name: "ceiling_height",
    component: se,
    props: {
      label: "Высота потолков, м",
      name: "ceiling_height",
      dropdownWidth: "24.4rem",
      dropdownHeight: "24rem"
    }
  }],
  Bt = [{
    name: "tags",
    component: ie,
    props: {
      name: "tags",
      nameTags: "faster_advantages",
      additional: [{
        label: "",
        name: "has_superdiscount",
        prefixIcon: "lightning",
        special: !0
      }]
    }
  }],
  Mt = [{
    name: "city",
    component: ye,
    props: {
      label: "Город",
      isModal: !0
    }
  }, {
    name: "price",
    component: le,
    props: {
      label: "Стоимость, млн ₽",
      isModal: !0
    }
  }, {
    name: "area",
    component: ae,
    props: {
      label: "Площадь, м²"
    }
  }, {
    name: "floor",
    component: ne,
    props: {
      label: "Этаж",
      isExtended: !1
    }
  }, {
    name: "project",
    component: oe,
    props: {
      label: "Проект и дом",
      isModal: !0
    }
  }, {
    name: "tags",
    component: re,
    props: {
      label: "Назначение помещения",
      name: "tags",
      nameTags: "podkhoditdliatipabiznesa",
      arrowRight: !0,
      modalTitle: "Назначение помещения",
      isModal: !0
    }
  }, {
    name: "ceiling_height",
    component: se,
    props: {
      name: "ceiling_height",
      isModal: !0
    },
    isModal: !0
  }, {
    name: "tags",
    component: ie,
    props: {
      label: "Особенности",
      name: "tags",
      nameTags: "faster_advantages",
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
  xt = [{
    name: "tags",
    component: ie,
    props: {
      label: "",
      name: "tags",
      nameTags: "faster_advantages",
      additional: [{
        label: "",
        name: "has_superdiscount",
        prefixIcon: "lightning",
        special: !0
      }]
    }
  }],
  kt = {
    desktop: At,
    mobile: Mt,
    modal: [{
      id: 1,
      label: "Проект",
      scheme: It
    }, {
      id: 2,
      label: "Помещение",
      scheme: Nt
    }, {
      id: 3,
      label: "Особенности",
      scheme: Bt
    }],
    additional: xt
  },
  Ot = "Инфраструктура",
  qt = "flats",
  Wt = U({
    __name: "CommercialGenPlan",
    props: {
      dataGenplan: {
        default: () => ({})
      },
      genplanStep: {
        default: p.PROJECTS
      },
      filterValues: {
        default: () => ({})
      },
      floors: {
        default: () => []
      },
      floorData: {
        default: () => ({})
      }
    },
    emits: ["changeStep", "change", "reset:view"],
    setup(r, {
      emit: b
    }) {
      const l = r,
        d = b,
        n = y(!1),
        f = C(() => [{
          name: "buildings",
          queryValueName: "project",
          fetchFunctionName: l.dataGenplan?.show_sections ? "getSections" : "getBuildingsCommercial",
          childObjectsField: "",
          parentIdField: "slug"
        }, {
          name: "flats",
          queryValueName: "section",
          fetchFunctionName: "",
          childObjectsField: "properties",
          parentIdField: "genplan_image"
        }]),
        u = C(() => n.value ? l.dataGenplan?.infra : []),
        _ = Xe(l.filterValues),
        P = C(() => ({
          floors: l.floors
        }));
      return G(() => [l.genplanStep, l.filterValues], () => {
        if (l.genplanStep === p.BUILDINGS) {
          const c = l.filterValues,
            m = {
              project: c.project?.[0],
              area_min: c.area_min,
              area_max: c.area_max,
              price_min: c.price_min,
              price_max: c.price_max,
              floor_min: c.floor_min,
              floor_max: c.floor_max,
              ceiling_heigh: c.ceiling_heigh
            };
          JSON.stringify(_.value) !== JSON.stringify(m) && (_.value = m);
          return
        }
        _.value = l.filterValues
      }, {
        immediate: !0,
        deep: !0
      }), (c, m) => {
        const g = ht;
        return S(), x("div", {
          class: j(c.$style.CommercialGenPlan)
        }, [F(J, {
          mode: "out-in",
          name: "fade"
        }, {
          default: E(() => [r.genplanStep === e(p).BUILDINGS ? (S(), R(g, {
            key: 0,
            class: j(c.$style.switch),
            "model-value": e(n),
            disabled: !l.dataGenplan?.infra?.length,
            bordered: "",
            "onUpdate:modelValue": m[0] || (m[0] = h => n.value = h)
          }, {
            trueLabel: E(() => [Ye(Ke(Ot))]),
            _: 1
          }, 8, ["class", "model-value", "disabled"])) : W("", !0)]),
          _: 1
        }), r.dataGenplan || r.floorData ? (S(), R(St, {
          key: `key-${r.dataGenplan?.slug}`,
          "first-step-preview-info": r.dataGenplan ?? {},
          steps: e(f),
          infra: e(u),
          "always-visible": "",
          "radius-overlay": "",
          specs: e(P),
          "is-tiny-stroke": !1,
          "extra-step-name": qt,
          "extra-data-object": r.floorData,
          "is-commercial": "",
          "no-load-from-query": "",
          class: j(c.$style.visual),
          "filter-values": e(_),
          onChangeStep: m[1] || (m[1] = h => d("changeStep", h)),
          onChangeFloor: m[2] || (m[2] = h => d("change", h)),
          "onReset:view": m[3] || (m[3] = h => d("reset:view"))
        }, null, 8, ["first-step-preview-info", "steps", "infra", "specs", "extra-data-object", "class", "filter-values"])) : W("", !0)], 2)
      }
    }
  }),
  Jt = "_CommercialGenPlan_1npt8_15",
  Ut = "_visual_1npt8_31",
  zt = {
    CommercialGenPlan: Jt,
    switch: "_switch_1npt8_22",
    visual: Ut
  },
  Ht = {
    $style: zt
  },
  Qt = z(Wt, [
    ["__cssModules", Ht]
  ]),
  Xt = U({
    __name: "CommercialGenPlanWrapper",
    props: {
      dataGenplan: {
        default: () => ({})
      },
      projects: {},
      genplanStep: {
        default: p.PROJECTS
      },
      countAvailableProjects: {
        default: 0
      },
      filterValues: {
        default: () => ({})
      },
      floors: {
        default: () => []
      },
      floorData: {
        default: () => null
      }
    },
    emits: ["change:project:genPlan", "reset:projects", "reset:view", "changeGenPlanStep"],
    setup(r, {
      emit: b
    }) {
      const l = b;
      return (d, n) => (S(), x("div", {
        class: j(d.$style.CommercialGenPlanWrapper)
      }, [F(J, {
        name: "fade",
        mode: "out-in"
      }, {
        default: E(() => [r.genplanStep === e(p).PROJECTS ? (S(), R(vt, {
          key: `genPlan-step-projects-${r.genplanStep}`,
          projects: r.projects,
          "is-gen-plan": "",
          "count-available-projects": r.countAvailableProjects,
          "onReset:projects": n[0] || (n[0] = f => l("reset:projects")),
          "onChange:project:genPlan": n[1] || (n[1] = f => l("change:project:genPlan", f))
        }, null, 8, ["projects", "count-available-projects"])) : (S(), R(Qt, {
          key: `genplan-step-visual-${r.genplanStep}`,
          "data-genplan": r.dataGenplan,
          "genplan-step": r.genplanStep,
          floors: r.floors,
          "filter-values": r.filterValues,
          "floor-data": r.floorData,
          onChangeStep: n[2] || (n[2] = f => l("changeGenPlanStep", f)),
          "onReset:view": n[3] || (n[3] = f => l("reset:view"))
        }, null, 8, ["data-genplan", "genplan-step", "floors", "filter-values", "floor-data"]))]),
        _: 1
      })], 2))
    }
  }),
  Yt = {},
  Kt = {
    $style: Yt
  },
  Zt = z(Xt, [
    ["__cssModules", Kt]
  ]),
  ea = "Коммерческие помещения",
  ta = U({
    __name: "index",
    async setup(r) {
      let b, l;
      const {
        $fetchData: d
      } = ve(), n = Ze(), f = et(), u = y("CARDS"), _ = y(n?.query?.view || "CARDS"), P = y([]), c = y(null), m = y(!1), g = y([]), h = y(!1), I = () => {
        n.query.genplanStep = p.PROJECTS, n.query.showSections = "false"
      }, {
        state: a,
        defaultValues: H,
        usedFiltersCount: Q,
        fetchDataFromServer: X,
        prepareStates: s,
        onValuesChanged: o,
        onReset: A,
        onAppendResults: he,
        onResetFilterInLocalStorage: Se
      } = it(L.defaultType, L.defaultType, L.innerDefaultValues, {}, !0, !1, I), _e = wt("getCommercialPageData"), {
        data: pe,
        error: ce
      } = ([b, l] = tt(() => lt(_e, () => X(), "$9j-Z_SJWYz")), b = await b, l(), b);
      ce.value ? at(ce.value, "[getCommercialPageData/SSR]: SSR request error") : pe.value && s(pe.value);
      const {
        data: be
      } = K("getCommercialPromos", () => d.promos.getResultsOnProperty({
        show_in_commercial: !0
      }), {
        server: !1,
        default: () => []
      }), {
        data: we
      } = K("getCommercialQuestionnaire", () => d.questionnaire.getData({
        type: M.Commercial
      }), {
        server: !1,
        default: () => []
      }), {
        data: Ce
      } = K("getCommercialProjects", () => d.projects.getResults({
        ...ut,
        limit: 20
      }), {
        server: !1,
        default: () => ({
          results: []
        })
      });
      G(be, t => {
        P.value = t || []
      }, {
        immediate: !0
      }), G(we, t => {
        c.value = t?.[0] || null
      }, {
        immediate: !0
      }), G(Ce, t => {
        const i = t,
          v = Array.isArray(i) ? i : i?.results ?? [];
        g.value = v || []
      }, {
        immediate: !0
      });
      const {
        dataFloor: N,
        floors: Pe,
        projectsGenPlan: je,
        isSectionsHovers: D,
        getProjectsGenPlan: Te,
        genPlanData: Fe,
        currentGenPlanStep: w,
        setGenPlanStep: T,
        setShowSectionHovers: ue
      } = Ct({
          filters: a.values,
          currentView: u
        }), Re = C(() => ({
          dictionaryFunction: ct,
          exceptions: ["building"]
        })), Ae = C(() => w.value === p.BUILDINGS || w.value === p.FLATS ? ["building", "project"] : ["building"]), V = C(() => u.value === q.GENPLAN), Ge =
        C(() => ({
          items: a.results,
          questionnaire: c.value,
          promoList: P.value,
          currentView: u.value,
          count: Number(a.count),
          loading: a.flags.isReloading,
          hasNext: a.pageInfo.hasNext,
          pageType: M.Commercial
        })), De = C(() => w.value !== p.FLATS ? {
          id: N.value?.id
        } : {
          ...N.value,
          genplan_image: N.value?.plan_png || "",
          genplan_width: N.value?.plan_width || "",
          genplan_height: N.value?.plan_height || "",
          properties: a.results
        }), Le = C(() => ({
          projects: je.value,
          genplanStep: w.value,
          dataGenplan: Fe.value,
          filterValues: a.values,
          countAvailableProjects: a.facets.project?.length || 0,
          floors: Pe.value,
          floorData: De.value || {}
        })), {
          handleCityChanged: Ee,
          isCityChanging: Y
        } = gt({
          filterType: L.defaultType,
          innerDefaultValues: L.innerDefaultValues,
          onValuesChanged: o,
          beforeResetEffects: async () => {
            V.value && T(p.PROJECTS)
          },
          afterNextTickEffects: async () => {
            V.value && await Te(a.values.project)
          },
          awaitNextTickAfterReset: !0,
          finishDelayMs: 200
        }), me = C(() => a.flags.isReloading || a.flags.isAppending || Y.value), Ve = t => ({
          ...t,
          view: u.value,
          ...V.value ? {
            genplanStep: w.value,
            showSections: D.value
          } : {}
        });
      G(() => n.query, async t => {
        await ee(Ve(t), f, n, !1)
      }, {
        immediate: !1
      });
      const $e = () => {
        m.value = !0
      };

      function de(t, i) {
        return t.filter(v => i.floor_numbers?.includes(String(v.id)))
      }

      function fe(t, i) {
        return t.sections.filter(v => !v.floors?.length || !i.section.includes(String(v.id)) ? !1 : (v.floors = de(v.floors, i), v.floors.length > 0))
      }

      function Ie(t, i) {
        return D.value ? t.id : fe(t, i)?.[0].id
      }

      function Ne(t, i) {
        return D.value ? de(t.floors, i)?.[0].id : fe(t, i)?.[0]?.floors?.[0].id
      }
      async function Be(t) {
        const i = await d.commercial.getFacets({
            ...a.values,
            building: D.value ? a.facets.builidng : [t.item.id],
            section: D.value ? t.item.id : null
          }),
          v = te(i?.facets) || {},
          $ = Ie(t.item, v),
          Ue = Ne(t.item, v);
        await o({
          ...a.values,
          building: t.item.id,
          section: String($),
          floor_numbers: [Ue]
        }), await rt(() => {
          a.values.floor_numbers && T(p.FLATS)
        })
      }
      async function Me(t) {
        const i = await d.commercial.getFacets({
            ...a.values,
            section: t.section
          }),
          v = te(i?.facets) || {},
          $ = v.floor_numbers?.includes(a.values.floor_numbers);
        await o({
          ...a.values,
          section: t.section,
          floor_numbers: $ ? a.values.floor_numbers : v.floor_numbers?.[0]
        })
      }
      async function xe(t) {
        ue(t.project?.show_sections), T(p.BUILDINGS), await o({
          ...a.values,
          project: [t.project.slug]
        }), await ee({
          ...a.values,
          view: u.value,
          genplanStep: w.value,
          showSections: D.value
        }, f, n, !1)
      }
      const ke = t => {
        o({
          project: t
        })
      };
      async function Oe() {
        T(p.PROJECTS), await o({
          ...a.values,
          project: []
        })
      }
      async function qe() {
        T(p.BUILDINGS), await o({
          ...a.values,
          section: null,
          building: [],
          floor_numbers: null
        })
      }
      const We = async t => {
        _.value = u.value, u.value = t, (_.value === q.GENPLAN || V.value) && T(p.PROJECTS), await ee({
          ...a.values,
          view: u.value,
          genplanStep: w.value,
          showSections: D.value
        }, f, n, !1)
      };
      async function Je() {
        await o({
          ...a.values,
          section: null,
          floor_numbers: null
        }), T(p.PROJECTS), u.value = q.CARDS
      }

      function ge() {
        if (w.value === p.BUILDINGS) {
          o({
            ...L.innerDefaultValues,
            project: a.values.project
          });
          return
        }
        if (w.value === p.FLATS) {
          const t = !a.count;
          o({
            ...L.innerDefaultValues,
            project: t ? [] : a.values.project,
            section: t ? null : a.values.section,
            building: t ? [] : a.values.building,
            floor_numbers: t ? [] : a.values.floor_numbers
          }), t && T(p.PROJECTS);
          return
        }
        A()
      }
      return G(() => a.flags.isReloading, t => {
        t || (h.value = !0, Y.value && (Y.value = !1))
      }, {
        immediate: !0
      }), ot(() => {
        n.query?.view && (u.value = n.query?.view), n.query?.genplanStep && T(n.query?.genplanStep), n.query?.showSections && ue(n.query
          .showSections === "true")
      }), (t, i) => {
        const v = st;
        return S(), x("div", {
          class: j([t.$style.CommercialPage, "page"])
        }, [Z("div", {
          class: j([t.$style.top, "container"])
        }, [Z("h1", {
          class: "visually-hidden",
          innerHTML: ea
        }), F(pt, {
          class: j([t.$style.filter, "container _full"]),
          "filter-params": e(kt),
          state: e(a),
          "scroller-is-hidden": e(V),
          "default-values": e(H),
          "apply-params": e(Re),
          "used-filters-count": e(Q),
          "current-view": e(u),
          "genplan-step": e(w),
          "settings-city": e(Rt),
          "page-type": e(M).Commercial,
          "has-all": !1,
          "has-button-map": !!e(g)?.length,
          "visible-panel": "",
          "is-commercial": "",
          exceptions: e(Ae),
          "constrain-widths": "",
          onChange: e(o),
          onReset: ge,
          onResetRecovery: e(Se),
          onOpenProjects: $e,
          onCityChanged: e(Ee)
        }, null, 8, ["class", "filter-params", "state", "scroller-is-hidden", "default-values", "apply-params", "used-filters-count",
          "current-view", "genplan-step", "settings-city", "page-type", "has-button-map", "exceptions", "onChange", "onResetRecovery",
          "onCityChanged"
        ])], 2), F(J, {
          name: "fade",
          mode: "out-in"
        }, {
          default: E(() => [e(a).results?.length ? (S(), x("div", {
            key: 0,
            class: j(t.$style.main)
          }, [Z("div", {
            class: j([t.$style.list, "container"])
          }, [F(ft, {
            view: e(u),
            state: e(a),
            "view-specs": e(Tt),
            "genplan-step": e(w),
            onChangeView: We,
            onChange: e(o),
            onBack: Oe,
            onBackToGenPlan: qe,
            onChangeSection: Me
          }, null, 8, ["view", "state", "view-specs", "genplan-step", "onChange"]), F(J, {
            mode: "out-in",
            name: "fade"
          }, {
            default: E(() => [e(V) ? (S(), R(Zt, O({
              key: 0
            }, e(Le), {
              "onChange:project:genPlan": xe,
              onChangeGenPlanStep: Be,
              onChange: e(o),
              "onReset:projects": i[0] || (i[0] = $ => e(o)({
                ...e(a).values,
                project: []
              })),
              "onReset:view": Je
            }), null, 16, ["onChange"])) : (S(), R(yt, O({
              key: 1
            }, e(Ge), {
              onAppend: e(he)
            }), null, 16, ["onAppend"]))]),
            _: 1
          })], 2)], 2)) : e(me) ? (S(), x("div", {
            key: 1,
            class: j([t.$style.loader])
          }, [F(v)], 2)) : e(h) && !e(me) ? (S(), R(_t, O({
            key: 2,
            class: t.$style.empty
          }, e(Ft), {
            onReset: ge
          }), null, 16, ["class"])) : W("", !0)]),
          _: 1
        }), F(nt, {
          "model-value": e(m),
          "onUpdate:modelValue": i[2] || (i[2] = $ => m.value = !1)
        }, {
          default: E(() => [e(g)?.length ? (S(), R(bt, {
            key: 0,
            projects: e(g),
            count: Number(e(a).count),
            "selected-projects": e(a).values.project,
            "page-type": e(M).Commercial,
            onClose: i[1] || (i[1] = $ => m.value = !1),
            onChangeProjects: ke
          }, null, 8, ["projects", "count", "selected-projects", "page-type"])) : W("", !0)]),
          _: 1
        }, 8, ["model-value"])], 2)
      }
    }
  }),
  aa = "_CommercialPage_1fs3p_15",
  oa = "_title_1fs3p_20",
  na = "_stories_1fs3p_28",
  la = "__adaptive_1fs3p_28",
  sa = "_filter_1fs3p_46",
  ra = "_top_1fs3p_55",
  ia = "_main_1fs3p_68",
  pa = "_list_1fs3p_87",
  ca = "_empty_1fs3p_102",
  ua = "_loader_1fs3p_116",
  ma = {
    CommercialPage: aa,
    title: oa,
    stories: na,
    _adaptive: la,
    filter: sa,
    top: ra,
    main: ia,
    list: pa,
    empty: ca,
    loader: ua
  },
  da = {
    $style: ma
  },
  nn = z(ta, [
    ["__cssModules", da]
  ]);
export {
  nn as
  default
};