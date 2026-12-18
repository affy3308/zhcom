import {
  H as Ce,
  $ as be,
  v as I,
  O as le,
  a5 as Se,
  a6 as ke,
  h as v,
  aj as re,
  Z as x,
  d as X,
  o as u,
  b as $,
  M as Ve,
  g as e,
  n as s,
  t as q,
  aA as ve,
  i as Y,
  j as ye,
  y as Fe,
  a3 as R,
  bH as we,
  e as P,
  l as L,
  w,
  c as M,
  m as _e,
  a1 as W,
  ag as Be,
  F as K,
  G as se,
  f as V,
  R as ie,
  a as he,
  P as N,
  u as ge,
  E as J,
  q as Le,
  s as ce,
  S as Ne,
  I as Pe,
  A as ue,
  B as Me,
  C as Ae,
  a8 as Ie,
  a7 as Ee,
  r as De,
  N as ze,
  Y as He,
  aa as Re
} from "./DYg5hYBM.js";
import {
  V as qe
} from "./gAH66b7x.js";
import Ze from "./ChTxpRiN.js";
import {
  V as xe
} from "./Dac8SJv4.js";
import {
  V as Qe
} from "./GqPDZQaR.js";
import {
  u as Ge,
  V as Xe
} from "./CmqKJOCk.js";
import {
  L as Ye
} from "./RoJee7PC.js";
import {
  P as Ue,
  S as Je
} from "./CvZD_X7p.js";
import {
  C as We
} from "./ypSbLUkJ.js";
import {
  E as Ke
} from "./CPvxFMkp.js";
import {
  L as et
} from "./BoTow-LV.js";
import {
  D as pe,
  M as me,
  a as de
} from "./PAwitM3H.js";
import {
  _ as tt
} from "./Buiez19i.js";
import {
  t as ot
} from "./Ddx0zIlr.js";
import {
  b as st
} from "./CcBGes6l.js";
import {
  P as nt
} from "./DjZMmgTU.js";
import at from "./BC6SpXNi.js";

function lt(o, p, t, _, B, f, c, l, O, E, A, k, T, D, z) {
  const d = re(_),
    n = Ce(),
    F = be(),
    h = re({
      currentStepNumber: 0
    }),
    r = I({
      ...t
    }),
    m = I(null),
    g = I(!1),
    C = I(),
    y = v(() => d[h.currentStepNumber]),
    ee = v(() => ({
      parentObject: y.value.parentObject,
      childObjects: y.value.childObjects,
      hoveredObject: m.value,
      containerData: C.value,
      fitToScreen: B,
      currentStep: y,
      floors: x(A)?.floors || [],
      project: l || {},
      alwaysVisible: O,
      isTinyStroke: E,
      specs: x(A),
      filterValues: f,
      isCommercial: z
    }));
  le(() => [f, x(T)], async () => {
    if (x(T)?.id && y.value.name !== k) return;
    if (k && y.value.name === k) {
      Z(y.value, x(T));
      return
    }
    g.value = !0;
    const a = y.value?.parentObject?.[y.value?.parentIdField];
    await j(a), g.value = !1
  }, {
    deep: !0
  }), le(() => [y, x(T)], async () => {
    k && x(T)?.id && d[h.currentStepNumber + 1]?.name === k && (m.value = null, h.currentStepNumber += 1, Z(y.value, x(T)))
  }, {
    deep: !0,
    immediate: !0
  });
  async function G() {
    g.value = !0;
    try {
      if (r.value = ke(r.value, n.query), d?.length) {
        const a = await o[d[0].fetchFunctionName](f);
        d[0].parentObject = l, d[0].childObjects = a || []
      }
      D || await i()
    } catch (a) {
      console.log("[useGenplan] fetch loadData: ", a)
    }
    g.value = !1
  }
  async function i() {
    const a = [],
      S = [];
    for (let H = 0; H < d?.length; H++) {
      const ne = d[H],
        oe = d[H + 1];
      if (ne?.queryValueName && oe) {
        const ae = r.value[ne.queryValueName];
        ae && (S.push(oe), a.push(o[oe.fetchFunctionName](r.value[ae], f)))
      }
    }
    const te = await Promise.all(a);
    for (let H = 0; H < S?.length; H++) h.currentStepNumber += 1, Z(S[H], te[H])
  }
  async function j(a) {
    try {
      return await o[y.value.fetchFunctionName](a, f)
    } catch (S) {
      console.log("[Visual] fetchData: ", S)
    }
  }

  function Z(a, S) {
    a.parentObject = {
      ...S,
      [a.childObjectsField]: null
    }, a.childObjects = S?.[a.childObjectsField]
  }
  async function b(a) {
    if (h.currentStepNumber + 1 < d.length) {
      g.value = !0, m.value = null, h.currentStepNumber += 1;
      const S = await j(a.id);
      Z(y.value, S);
      const te = d[h.currentStepNumber - 1]?.queryValueName;
      Q({
        [te || ""]: a?.id
      }), g.value = !1
    }
  }

  function Q(a) {
    r.value = {
      ...r.value,
      ...a
    }, c && Se(r.value, F, n)
  }

  function U() {
    h.currentStepNumber -= 1, m.value = null, Q({
      [y.value?.queryValueName]: ""
    })
  }
  async function je(a) {
    g.value = !0;
    try {
      const S = await o[y.value.fetchFunctionName](a, f);
      Z(y.value, S), Q({
        floor: a
      }), m.value = null
    } catch (S) {
      console.error("[Visual/handleChangeFloor]", S)
    }
    g.value = !1
  }

  function Oe(a) {
    m.value = a
  }
  async function $e() {
    m.value = null
  }

  function Te() {
    if (p.value) {
      const a = p.value?.getBoundingClientRect();
      C.value = {
        ...C.value,
        visualOffsetX: a?.left || 0,
        visualOffsetY: a?.top + window.scrollY || 0,
        visualWidth: p.value?.offsetWidth || 0,
        visualHeight: p.value?.offsetHeight || 0
      }
    }
  }
  return {
    state: h,
    values: r,
    hoveredObject: m,
    currentStep: y,
    loading: g,
    containerData: C,
    objectsProps: ee,
    loadData: G,
    loadDataFromQuery: i,
    updateStepData: Z,
    fetchObjectData: j,
    handleChangeObject: b,
    handleChangeValue: Q,
    backToPrevStep: U,
    handleChangeFloor: je,
    setHoveredObject: Oe,
    clearHoveredObject: $e,
    updateContainerParams: Te
  }
}
const rt = X({
    __name: "VisualFlatShield",
    props: {
      top: {
        default: 0
      },
      left: {
        default: 0
      },
      number: {},
      price: {}
    },
    setup(o) {
      const p = v(() => ({
          top: o.top + "px",
          left: o.left + "px"
        })),
        t = v(() => `№${o.number} ${ve(o.price)}`);
      return (_, B) => (u(), $("div", {
        class: s([_.$style.VisualFlatShield, {
          [_.$style._hide]: !o.top && !o.left
        }]),
        style: Ve(e(p))
      }, q(e(t)), 7))
    }
  }),
  it = "_VisualFlatShield_1pg9o_15",
  ct = "__hide_1pg9o_31",
  ut = {
    VisualFlatShield: it,
    _hide: ct
  },
  pt = {
    $style: ut
  },
  mt = Y(rt, [
    ["__cssModules", pt]
  ]),
  dt = [{
    label: "Свободные",
    value: null,
    status: 5,
    isFilter: !0
  }],
  ft = X({
    __name: "VisualFlats",
    props: {
      parentObject: {},
      childObjects: {},
      hoveredObject: {},
      containerData: {},
      fitToScreen: {
        type: Boolean
      },
      currentStep: {},
      floors: {},
      project: {},
      infra: {},
      cityOffices: {},
      alwaysVisible: {
        type: Boolean
      },
      isTinyStroke: {
        type: Boolean
      },
      isShowScrollBar: {
        type: Boolean
      },
      isTooltipOutside: {
        type: Boolean
      },
      filterValues: {},
      isCommercial: {
        type: Boolean
      },
      type: {}
    },
    emits: ["on-leave", "on-hover", "on-floor-click", "on-tooltip-leave", "on-close-tooltip", "reset:view"],
    setup(o, {
      emit: p
    }) {
      const t = o,
        _ = p,
        {
          withCitySlug: B
        } = ye(),
        f = I({}),
        c = I(pe),
        l = I(null),
        O = I(null),
        E = Fe("tooltip"),
        A = be(),
        k = {
          [R.Flat]: {
            description: "Планировка этажа находится в работе, в скором <br> времени мы добавим ее на сайт. А пока вы можете <br> перейти к просмотру списка квартир выбранного <br> корпуса",
            buttonBackText: "Смотреть квартиры"
          },
          [R.Apartments]: {
            description: "Планировка этажа находится в работе, в скором <br> времени мы добавим ее на сайт. А пока вы можете <br> перейти к просмотру списка апартаментов выбранного <br> корпуса",
            buttonBackText: "Смотреть апартаменты"
          },
          [R.Commercial]: {
            description: "Планировка этажа находится в работе, в скором <br> времени мы добавим ее на сайт. А пока вы можете <br> перейти к просмотру списка коммерческих помещений <br> выбранного корпуса",
            buttonBackText: "Смотреть помещения"
          },
          [R.Parking]: {
            description: "Планировка этажа находится в работе, в скором <br> времени мы добавим ее на сайт. А пока вы можете <br> перейти к просмотру списка машиномест выбранного <br> корпуса",
            buttonBackText: "Смотреть машиноместа"
          },
          [R.Storage]: {
            description: "Планировка этажа находится в работе, в скором <br> времени мы добавим ее на сайт. А пока вы можете <br> перейти к просмотру списка кладовых выбранного <br> корпуса",
            buttonBackText: "Смотреть кладовые"
          }
        },
        T = v(() => t.type ? t.type : t.isCommercial ? R.Commercial : R.Flat),
        D = v(() => {
          const {
            description: i,
            buttonBackText: j
          } = k[T.value] ?? k[R.Flat];
          return {
            title: "Скоро здесь появится <br> планировка этажа",
            image: "/images/plan/plan-sale-default.png",
            isReset: !1,
            isForm: !1,
            background: !1,
            buttonBackText: j,
            isBack: !0,
            buttonOption: {
              color: he.Primary,
              theme: ie.Light
            },
            description: i
          }
        }),
        z = v(() => [...t.floors].sort((i, j) => Number(j.value) - Number(i.value))),
        d = v(() => ({
          in: c.value >= de,
          out: c.value <= me
        })),
        n = v(() => ({
          minScale: me,
          maxScale: de,
          startScale: pe,
          contain: "outside"
        }));
      we(() => {
        f.value = {}
      });
      const {
        position: F,
        visible: h,
        hoveredObject: r,
        handleObjectMouseEnter: m,
        handleObjectMouseLeave: g,
        handleTooltipMouseEnter: C,
        handleTooltipMouseLeave: y
      } = Ge({
        parentRef: l,
        tooltipRef: E,
        offset: 25,
        preferredPlacement: "right",
        hideDelay: 150,
        containerPadding: [32, 32, 32, 32]
      });

      function ee(i) {
        A.push(B(`${N.COMMERCIAL.url}${i.id}/`))
      }

      function G(i) {
        return !Array.isArray(i) || i?.length < 2 ? {
          top: 0,
          left: 0,
          visible: !1
        } : {
          top: Number(i[0]),
          left: Number(i[1]),
          visible: !0
        }
      }
      return (i, j) => {
        const Z = Ze;
        return u(), $("div", {
          ref_key: "wrapperRef",
          ref: l,
          class: s(i.$style.VisualFlats)
        }, [P("div", {
          class: s(i.$style.floors)
        }, [L(Qe, {
          floors: e(z),
          "active-floor": Number(t.filterValues?.floor_numbers) || 0,
          onOnFloorClick: j[0] || (j[0] = b => _("on-floor-click", b))
        }, null, 8, ["floors", "active-floor"])], 2), L(W, {
          mode: "out-in",
          name: "fade"
        }, {
          default: w(() => [t.parentObject?.genplan_image ? (u(), $("div", {
            key: 1,
            class: s(i.$style.wrapper)
          }, [L(We, {
            "base-legend": e(dt),
            "count-filters-checkerboard": 0
          }, null, 8, ["base-legend"]), P("div", {
            class: s(i.$style.container)
          }, [L(Ue, {
            class: s(i.$style.panZoom),
            zoom: e(c),
            options: e(n)
          }, {
            default: w(() => [L(W, {
              mode: "out-in",
              name: "fade"
            }, {
              default: w(() => [t.parentObject?.genplan_image ? (u(), M(Je, {
                ref_key: "imageRef",
                ref: O,
                key: t.parentObject.genplan_image,
                contain: "",
                plan: t.parentObject.genplan_image,
                plan_height: t.parentObject?.genplan_height,
                plan_width: t.parentObject?.genplan_width,
                "additional-img-class": i.$style.baseImage,
                "additional-visual-class": i.$style.visual,
                "is-height-index-svg": "",
                "no-lazy": ""
              }, Be({
                shields: w(() => [(u(!0), $(K, null, se(t.childObjects, b => (u(), $(K, null, [G(b.point)
                  ?.visible ? (u(), M(mt, {
                    key: b.id,
                    top: G(b.point)?.top,
                    left: G(b.point)?.left,
                    price: b.price,
                    number: b.number
                  }, null, 8, ["top", "left", "price", "number"])) : V("", !0)
                ], 64))), 256))]),
                _: 2
              }, [t.childObjects?.length ? {
                name: "hovers",
                fn: w(() => [(u(!0), $(K, null, se(t.childObjects, (b, Q) => (u(), M(xe, {
                  key: `hover__${Q}_${b.id}`,
                  item: b,
                  "is-property": "",
                  class: s(i.$style.hover),
                  highlighting: b.plan_hover,
                  active: !!e(r) && e(r).id === b.id,
                  onClick: U => ee(b),
                  onHoverPolygonEnterTarget: U => e(m)(b, U),
                  onHoverPolygonLeave: e(g)
                }, null, 8, ["item", "class", "highlighting", "active", "onClick",
                  "onHoverPolygonEnterTarget", "onHoverPolygonLeave"
                ]))), 128))]),
                key: "0"
              } : void 0]), 1032, ["plan", "plan_height", "plan_width", "additional-img-class",
                "additional-visual-class"
              ])) : V("", !0)]),
              _: 1
            })]),
            _: 1
          }, 8, ["class", "zoom", "options"]), L(Z, {
            class: s(i.$style.controls),
            theme: e(ie).Dark,
            "disable-in": e(d).in,
            "disable-out": e(d).out,
            onZoomIn: j[2] || (j[2] = b => c.value++),
            onZoomOut: j[3] || (j[3] = b => c.value--)
          }, null, 8, ["class", "theme", "disable-in", "disable-out"]), L(et, {
            degree: t.childObjects?.[0]?.azimuth || 0,
            class: s(i.$style.compass)
          }, null, 8, ["degree", "class"])], 2), L(W, {
            name: "fade-fast"
          }, {
            default: w(() => [e(r) ? (u(), M(Xe, {
              ref: "tooltip",
              key: e(r).id,
              visible: e(h),
              position: e(F),
              class: s(i.$style.tooltipTemplate),
              onMouseenter: e(C),
              onMouseleave: e(y)
            }, {
              default: w(() => [L(Ye, {
                data: e(r),
                type: e(R).Commercial,
                "is-tooltip": "",
                class: s(i.$style.tooltip)
              }, null, 8, ["data", "type", "class"])]),
              _: 1
            }, 8, ["visible", "position", "class", "onMouseenter", "onMouseleave"])) : V("", !0)]),
            _: 1
          })], 2)) : (u(), M(Ke, _e({
            key: 0
          }, e(D), {
            class: i.$style.empty,
            onBack: j[1] || (j[1] = b => _("reset:view"))
          }), null, 16, ["class"]))]),
          _: 1
        })], 2)
      }
    }
  }),
  bt = "_VisualFlats_1n0up_15",
  vt = "_empty_1n0up_27",
  yt = "_wrapper_1n0up_35",
  _t = "_baseImage_1n0up_42",
  ht = "_visual_1n0up_43",
  gt = "_container_1n0up_48",
  jt = "_tooltip_1n0up_54",
  Ot = "_panZoom_1n0up_60",
  $t = "_floors_1n0up_64",
  Tt = "_tooltipTemplate_1n0up_72",
  Ct = "_controls_1n0up_80",
  St = "_hover_1n0up_88",
  kt = "__hide_1n0up_92",
  Vt = "_compass_1n0up_97",
  Ft = {
    VisualFlats: bt,
    empty: vt,
    wrapper: yt,
    baseImage: _t,
    visual: ht,
    container: gt,
    tooltip: jt,
    panZoom: Ot,
    floors: $t,
    tooltipTemplate: Tt,
    controls: Ct,
    hover: St,
    _hide: kt,
    compass: Vt
  },
  wt = {
    $style: Ft
  },
  Bt = Y(ft, [
    ["__cssModules", wt]
  ]),
  Lt = o => o && Number(o) ? `от ${o} м²` : "-",
  Nt = o => o && Number(o) ? `от ${ve(Number(o))} млн ₽` : "-",
  fe = (o, p, t) => {
    if (!o || typeof o != "object") return [];
    const _ = c => c && c.count ? Number(c.count) : 0;
    return [{
      type: "Студии",
      key: "0",
      url: `${N.FLATS.url}?project=${p}&building=${t}&custom_rooms=0`
    }, {
      type: "1 комнатные",
      key: "1",
      url: `${N.FLATS.url}?project=${p}&building=${t}&custom_rooms=1`
    }, {
      type: "1+ комнатные",
      key: "2e",
      url: `${N.FLATS.url}?project=${p}&building=${t}&custom_rooms=2e`
    }, {
      type: "2 комнатные",
      key: "2",
      url: `${N.FLATS.url}?project=${p}&building=${t}&custom_rooms=2`
    }, {
      type: "2+ комнатные",
      key: "3e",
      url: `${N.FLATS.url}?project=${p}&building=${t}&custom_rooms=3e`
    }, {
      type: "3 комнатные",
      key: "3",
      url: `${N.FLATS.url}?project=${p}&building=${t}&custom_rooms=3`
    }, {
      type: "3+ комнатные",
      key: "4e",
      url: `${N.FLATS.url}?project=${p}&building=${t}&custom_rooms=4e`
    }, {
      type: "4 комнатные",
      key: "4",
      url: `${N.FLATS.url}?project=${p}&building=${t}&custom_rooms=4`
    }, {
      type: "Помещения",
      key: "commercial",
      url: `${N.COMMERCIAL.url}?project=${p}&building=${t}`
    }].map(c => {
      const l = o?.[c.key],
        O = _(l),
        E = Lt(l?.area ?? null),
        A = Nt(l?.price);
      return {
        type: c.type,
        area: E,
        price: A,
        url: c.url,
        count: O
      }
    }).filter(c => c.count > 0 || c.price !== "-" || c.area !== "-")
  },
  Pt = X({
    __name: "VisualTooltipFlatsList",
    props: {
      data: {},
      isCommercial: {
        type: Boolean,
        default: !1
      }
    },
    setup(o) {
      const p = o,
        t = ge(),
        _ = v(() => [{
          [t._isCommercial]: p.isCommercial
        }]);
      return (B, f) => {
        const c = at;
        return u(), $("div", {
          class: s([e(t).VisualTooltipFlatsList, e(_)])
        }, [(u(!0), $(K, null, se(p.data, l => (u(), M(c, {
          key: l.type,
          target: "_blank",
          to: `${l.url}`,
          class: s(e(t).property)
        }, {
          default: w(() => [P("div", {
            class: s(e(t).wrapperInfo)
          }, [P("div", {
            class: s(e(t).propertyInfo)
          }, [P("span", {
            class: s(e(t).type)
          }, q(l.type), 3), P("span", {
            class: s(e(t).area)
          }, q(l.area), 3)], 2), P("div", {
            class: s(e(t).price)
          }, [P("span", null, q(l.price), 1)], 2)], 2)]),
          _: 2
        }, 1032, ["to", "class"]))), 128))], 2)
      }
    }
  }),
  Mt = "_VisualTooltipFlatsList_1muj6_15",
  At = "__isCommercial_1muj6_33",
  It = "_type_1muj6_33",
  Et = "_property_1muj6_37",
  Dt = "_price_1muj6_45",
  zt = "_area_1muj6_54",
  Ht = "_propertyInfo_1muj6_64",
  Rt = "_wrapperInfo_1muj6_71",
  qt = {
    VisualTooltipFlatsList: Mt,
    _isCommercial: At,
    type: It,
    property: Et,
    price: Dt,
    area: zt,
    propertyInfo: Ht,
    wrapperInfo: Rt
  },
  Zt = {
    $style: qt
  },
  xt = Y(Pt, [
    ["__cssModules", Zt]
  ]),
  Qt = "Закрыть",
  Gt = X({
    __name: "VisualBuildingTooltip",
    props: {
      hoveredObject: {},
      parentObject: {},
      isCommercial: {
        type: Boolean,
        default: !1
      }
    },
    emits: ["on-change-object", "on-close-tooltip"],
    setup(o, {
      emit: p
    }) {
      const t = o,
        _ = p,
        {
          getTagsName: B
        } = st(),
        {
          withCitySlug: f
        } = ye(),
        c = v(() => B(t.hoveredObject?.tags)),
        l = v(() => `Дом ${t.parentObject?.show_sections?t.hoveredObject.building_number:t.hoveredObject?.number}`),
        O = v(() => t.hoveredObject?.released ? "Дом сдан" : t.hoveredObject?.completion_quarter && t.hoveredObject?.completion_year ?
          `Сдача до ${ot(t.hoveredObject?.completion_quarter)} квартала ${t.hoveredObject?.completion_year} г.` : ""),
        E = v(() => {
          if (!t.parentObject?.flat_count) return null;
          const n = D(t.hoveredObject?.estate_info);
          return n === 0 ? null : `Все ${n} ${Ne(n,nt.flats)}`
        }),
        A = v(() => f(`${N.FLATS.url}?project=${t.parentObject?.slug}&building=${t.hoveredObject?.id}`)),
        k = v(() => t.parentObject.show_sections ? `Секция ${t.hoveredObject.number}` : "");

      function T() {
        _("on-change-object", t.hoveredObject)
      }

      function D(n) {
        return n ? (Array.isArray(n) ? n : Object.values(n)).reduce((h, r) => h + (Number(r?.count) || 0), 0) : 0
      }
      const z = v(() => {
          const n = t.parentObject.show_sections ? t.hoveredObject.building_id : t.hoveredObject.id;
          if (t.isCommercial) {
            const F = t.parentObject.show_sections ? {
              commercial: t.hoveredObject.estate_info.commercial
            } : {
              commercial: {
                price: t.hoveredObject?.commercial_min_price,
                count: t.hoveredObject?.commercial_count,
                area: t.hoveredObject?.commercial_min_area
              }
            };
            return fe(F, t.parentObject.slug, String(n))
          }
          return fe(t.hoveredObject?.estate_info, t.parentObject.slug, String(n))
        }),
        d = v(() => t.isCommercial ? {
          buttonText: "Смотреть на этаже",
          to: "",
          isVisible: !!t.hoveredObject?.commercial_count || z.value.length
        } : {
          buttonText: E.value,
          to: A.value,
          isVisible: !0
        });
      return (n, F) => {
        const h = tt,
          r = Le;
        return u(), $("div", {
          class: s(n.$style.VisualBuildingTooltip)
        }, [P("div", {
          class: s(n.$style.top)
        }, [P("div", {
          class: s(n.$style.title)
        }, [e(l) ? (u(), $("span", {
          key: 0,
          class: s(n.$style.house)
        }, q(e(l)), 3)) : V("", !0), e(k) ? (u(), $("span", {
          key: 1,
          class: s([n.$style.house, n.$style.section])
        }, q(e(k)), 3)) : V("", !0)], 2), e(O) ? (u(), $("div", {
          key: 0,
          class: s(n.$style.completion)
        }, q(e(O)), 3)) : V("", !0)], 2), e(c)?.length ? (u(), M(h, {
          key: 0,
          size: e(J).Small,
          color: "grey",
          items: e(c),
          "icon-size": e(J).Medium,
          class: s(n.$style.tags),
          visible: "auto",
          "two-lines": ""
        }, null, 8, ["size", "items", "icon-size", "class"])) : V("", !0), e(z)?.length ? (u(), M(xt, {
          key: 1,
          data: e(z),
          class: s(n.$style.list),
          "is-commercial": o.isCommercial,
          values: {
            project: o.parentObject.slug,
            building: o.hoveredObject.number
          }
        }, null, 8, ["data", "class", "is-commercial", "values"])) : V("", !0), P("div", {
          class: s(n.$style.bottom)
        }, [e(d).buttonText && e(d).isVisible ? (u(), M(r, {
          key: 0,
          class: s(n.$style.button),
          size: e(J).Medium,
          "full-width": "",
          to: e(d).to,
          target: "_blank",
          onClick: T
        }, {
          default: w(() => [ce(q(e(d).buttonText), 1)]),
          _: 1
        }, 8, ["class", "size", "to"])) : V("", !0), L(r, {
          class: s(n.$style.buttonClose),
          size: e(J).Medium,
          color: e(he).Tertiary,
          "full-width": "",
          onClick: F[0] || (F[0] = m => _("on-close-tooltip"))
        }, {
          default: w(() => [ce(q(Qt))]),
          _: 1
        }, 8, ["class", "size", "color"])], 2)], 2)
      }
    }
  }),
  Xt = "_VisualBuildingTooltip_1c1wo_15",
  Yt = "_title_1c1wo_31",
  Ut = "_house_1c1wo_37",
  Jt = "_section_1c1wo_44",
  Wt = "_completion_1c1wo_59",
  Kt = "_tags_1c1wo_70",
  eo = "_top_1c1wo_71",
  to = "_list_1c1wo_75",
  oo = "_bottom_1c1wo_101",
  so = "_buttonClose_1c1wo_106",
  no = {
    VisualBuildingTooltip: Xt,
    title: Yt,
    house: Ut,
    section: Jt,
    completion: Wt,
    tags: Kt,
    top: eo,
    list: to,
    bottom: oo,
    buttonClose: so
  },
  ao = {
    $style: no
  },
  lo = Y(Gt, [
    ["__cssModules", ao]
  ]),
  ro = X({
    __name: "Visual",
    props: {
      firstStepPreviewInfo: {},
      filterValues: {
        default: () => ({})
      },
      needChangeQuery: {
        type: Boolean,
        default: !0
      },
      fitToScreen: {
        type: Boolean
      },
      fixedHeight: {
        type: Boolean,
        default: !1
      },
      infra: {
        default: () => []
      },
      alwaysVisible: {
        type: Boolean,
        default: !1
      },
      isTinyStroke: {
        type: Boolean,
        default: !0
      },
      steps: {
        default: () => [{
          name: "buildings",
          queryValueName: "building",
          fetchFunctionName: "getBuildings",
          childObjectsField: "building_set",
          parentIdField: "slug"
        }]
      },
      isCommercial: {
        type: Boolean,
        default: !1
      },
      specs: {
        default: () => ({})
      },
      extraStepName: {
        default: ""
      },
      extraDataObject: {
        default: () => ({})
      },
      noLoadFromQuery: {
        type: Boolean,
        default: !1
      },
      radiusOverlay: {
        type: Boolean,
        default: !1
      }
    },
    emits: ["changeStep", "changeFloor", "reset:view"],
    setup(o, {
      emit: p
    }) {
      const t = {
          building: "",
          section: "",
          floor: "",
          project: ""
        },
        _ = I(null),
        B = I(!0),
        f = ge(),
        {
          $fetchData: c
        } = Pe(),
        {
          currentStep: l,
          objectsProps: O,
          loadData: E,
          handleChangeObject: A,
          handleChangeFloor: k,
          updateContainerParams: T,
          setHoveredObject: D
        } = lt(c.projects, _, t, o.steps, o.fitToScreen, o.filterValues || {}, o.needChangeQuery, o.firstStepPreviewInfo, o.alwaysVisible, o.isTinyStroke, ue(
          () => o.specs), o.extraStepName, ue(() => o.extraDataObject) || {}, o.noLoadFromQuery, o.isCommercial),
        z = v(() => [{
          [f._fixedHeight]: o.fixedHeight,
          [f._radiusOverlay]: o.radiusOverlay
        }]),
        d = p,
        n = v(() => l.value.name === "flats" ? Bt : qe);

      function F(r) {
        const m = o.steps.findIndex(C => C.name === l.value.name) + 1,
          g = o.steps[m];
        if (g) {
          d("changeStep", {
            step: g.name,
            item: r
          });
          return
        }
        A(r)
      }

      function h(r) {
        if (o.isCommercial) {
          d("changeFloor", {
            floor_numbers: r
          });
          return
        }
        k(r)
      }
      return Me(async () => {
        await E(), Ae(() => {
          T()
        })
      }), (r, m) => {
        const g = Ie("resize");
        return Ee((u(), $("div", {
          ref_key: "containerRef",
          ref: _,
          class: s([e(f).Visual, e(z)])
        }, [e(l)?.parentObject && e(l)?.childObjects ? (u(), M(De(e(n)), _e({
          key: 0
        }, e(O), {
          key: `genplan-key-${JSON.parse(JSON.stringify(e(l)?.parentObject))}`,
          class: e(f).objects,
          infra: o.infra,
          onOnHover: e(D),
          onOnChangeObject: F,
          onOnCloseTooltip: m[2] || (m[2] = C => e(D)(null)),
          onOnImageLoaded: e(T),
          onOnFloorClick: h,
          "onReset:view": m[3] || (m[3] = C => d("reset:view"))
        }), {
          tooltip: w(() => [e(O).hoveredObject ? (u(), M(lo, {
            key: 0,
            "hovered-object": e(O).hoveredObject,
            "parent-object": e(O).parentObject,
            "is-commercial": o.isCommercial,
            type: e(l).name,
            onOnChangeObject: m[0] || (m[0] = C => F(C)),
            onOnCloseTooltip: m[1] || (m[1] = C => e(D)(null))
          }, null, 8, ["hovered-object", "parent-object", "is-commercial", "type"])) : V("", !0)]),
          _: 1
        }, 16, ["class", "infra", "onOnHover", "onOnImageLoaded"])) : V("", !0), e(l).name === "buildings" ? (u(), $("div", {
          key: 1,
          class: s(e(f).overlay),
          onTouchstart: m[4] || (m[4] = C => B.value = !1)
        }, [ze(r.$slots, "overlay", He(Re({
          isOverlayVisible: e(B)
        })))], 34)) : V("", !0), L(W, {
          name: "fade",
          mode: "out-in"
        }, {
          default: w(() => [e(O).hoveredObject && e(l).name === "buildings" ? (u(), $("div", {
            key: 0,
            class: s([e(f).overlayDesktop, {
              [e(f)._active]: e(O).hoveredObject
            }])
          }, null, 2)) : V("", !0)]),
          _: 1
        })], 2)), [
          [g, e(T)]
        ])
      }
    }
  }),
  io = "_Visual_1s577_15",
  co = "__fixedHeight_1s577_20",
  uo = "__radiusOverlay_1s577_23",
  po = "_overlayDesktop_1s577_23",
  mo = "_objects_1s577_35",
  fo = "_overlay_1s577_23",
  bo = "__active_1s577_60",
  vo = "_prev_1s577_76",
  yo = {
    Visual: io,
    _fixedHeight: co,
    _radiusOverlay: uo,
    overlayDesktop: po,
    objects: mo,
    overlay: fo,
    _active: bo,
    prev: vo
  },
  _o = {
    $style: yo
  },
  Ao = Y(ro, [
    ["__cssModules", _o]
  ]);
export {
  Ao as V
};