import {
  a3 as O,
  d as D,
  a as T,
  u as N,
  o as i,
  b as r,
  e as n,
  t as u,
  g as e,
  n as a,
  f as _,
  h as l,
  ae as j,
  i as q,
  v as V,
  c as f,
  p as de,
  F as W,
  G as Z,
  l as m,
  Q as B,
  w as x,
  s as G,
  E as R,
  W as ue,
  q as Q,
  m as X,
  k as Y,
  O as ge,
  a1 as ve,
  r as fe,
  aC as be
} from "./DYg5hYBM.js";
import {
  g as ye
} from "./DrhyrGKP.js";
import {
  u as H,
  F as J
} from "./CcBGes6l.js";
import {
  _ as K
} from "./Buiez19i.js";
import {
  _ as U
} from "./CpkD8FxF.js";
import he from "./ChTxpRiN.js";
import {
  E as ee
} from "./C_kF9PTb.js";
import {
  _ as te
} from "./BMM3Vo6i.js";
import {
  P as ze,
  S as ae
} from "./CvZD_X7p.js";
import {
  E as se
} from "./CPvxFMkp.js";
import {
  L as oe
} from "./BoTow-LV.js";
import {
  _ as ie
} from "./CkhpGIdL.js";
import {
  V as ne
} from "./Dac8SJv4.js";
const re = {
    title: "Скоро здесь появится <br> планировка",
    image: "/images/plan/plan-sale-default.png",
    description: "Планировка находится в&nbsp;работе, но&nbsp;уже в&nbsp;скором времени мы&nbsp;добавим ее&nbsp;на&nbsp;сайт "
  },
  Ra = {
    title: "Не нашли машино-мест<br>по выбранным параметрам",
    description: "Вы можете сбросить введённые значения, изменить их или оставить заявку на консультацию, и наши специалисты вам помогут"
  },
  Va = {
    title: "Не нашли кладовых помещений<br>по выбранным параметрам",
    description: "Вы можете сбросить введённые значения, изменить их или оставить заявку на консультацию, и наши специалисты вам помогут"
  },
  La = {
    title: "Скоро здесь появится <br> планировка",
    image: "/images/plan/plan-sale-default.png",
    isReset: !1,
    isForm: !1,
    background: !1,
    description: "Планировка находится в&nbsp;работе, но&nbsp;уже в&nbsp;скором времени мы&nbsp;добавим ее&nbsp;на&nbsp;сайт "
  },
  Oa = [{
    label: "Свободные",
    value: null,
    status: 5,
    isFilter: !0
  }],
  ke = {
    [O.Parking]: {
      title: "Машино-место"
    },
    [O.Storage]: {
      title: "Кладовая"
    }
  },
  xe = D({
    __name: "ComparePrice",
    props: {
      price: {
        default: 0
      },
      originalPrice: {
        default: 0
      },
      size: {
        default: "medium"
      },
      color: {
        default: T.Primary
      }
    },
    setup(C) {
      const g = C,
        t = N(),
        y = l(() => Number(g.price)),
        s = l(() => Number(g.originalPrice)),
        d = l(() => `${j(y.value)} ₽`),
        o = l(() => `${j(s.value)} ₽`),
        $ = l(() => s.value > y.value),
        P = l(() => [{
          [t[`_${g.size}`]]: g.size,
          [t[`_${g.color}`]]: g.color,
          [t._sale]: $.value
        }]);
      return (S, b) => (i(), r("div", {
        class: a([e(t).ComparePrice, e(P)])
      }, [n("div", {
        class: a(e(t).price)
      }, u(e(d)), 3), e($) ? (i(), r("span", {
        key: 0,
        class: a(e(t).originalPrice)
      }, u(e(o)), 3)) : _("", !0)], 2))
    }
  }),
  $e = "_ComparePrice_f3aqz_15",
  Pe = "__sMedium_f3aqz_20",
  Se = "_price_f3aqz_20",
  Te = "__medium_f3aqz_26",
  Ce = "__primary_f3aqz_32",
  we = "__sale_f3aqz_35",
  Ie = "_originalPrice_f3aqz_49",
  Ae = {
    ComparePrice: $e,
    _sMedium: Pe,
    price: Se,
    _medium: Te,
    _primary: Ce,
    _sale: we,
    originalPrice: Ie
  },
  Be = {
    $style: Ae
  },
  le = q(xe, [
    ["__cssModules", Be]
  ]),
  Ee = "/images/plan/plan-sale-default.png",
  Me = D({
    __name: "ParkingStorageCard",
    props: {
      item: {},
      isActive: {
        type: Boolean
      },
      tagsCard: {},
      name: {},
      district: {},
      price: {},
      originalPrice: {},
      isShowSimplePrice: {
        type: Boolean
      },
      priceText: {},
      textToReserve: {},
      panzoomOptions: {},
      lotText: {}
    },
    emits: ["click:button-scheme"],
    setup(C, {
      emit: g
    }) {
      const t = C,
        y = g,
        s = N(),
        d = V(t.panzoomOptions.startScale),
        {
          isRemovedFromFavorites: o
        } = H(t.item),
        $ = l(() => [{
          [s._active]: t.isActive,
          [s._removed]: o.value
        }]),
        P = l(() => t.item.plan_png || Ee),
        S = l(() => ({
          in: d.value >= t.panzoomOptions.maxScale,
          out: d.value <= t.panzoomOptions.minScale
        })),
        b = l(() => !!(t.item?.floor?.plan_height && t.item?.floor?.plan_width));
      return (L, c) => {
        const p = de,
          w = K,
          E = U,
          I = ue,
          h = Q,
          A = he;
        return i(), r("div", {
          class: a([e(s).ParkingStorageCard, e($)])
        }, [n("div", {
          class: a(e(s).wrapper)
        }, [n("div", {
          class: a(e(s).main)
        }, [n("div", {
          class: a(e(s).left)
        }, [e(P) ? (i(), f(p, {
          key: 0,
          image: e(P),
          width: 500,
          class: a(e(s).bgImage),
          alt: t.name || "Изображение",
          contain: ""
        }, null, 8, ["image", "class", "alt"])) : _("", !0)], 2), n("div", {
          class: a(e(s).center)
        }, [n("div", {
          class: a(e(s).content)
        }, [t.name ? (i(), r("div", {
          key: 0,
          class: a(e(s).title)
        }, u(t.name), 3)) : _("", !0), n("div", {
          class: a(e(s).subTitle)
        }, [n("div", {
          class: a(e(s).third)
        }, [n("p", {
          class: a(e(s).cost)
        }, u(t.priceText), 3), t.isShowSimplePrice ? (i(), r("p", {
          key: 0,
          class: a(e(s).primary)
        }, u(e(j)(t.price)) + " ₽ ", 3)) : (i(), f(le, {
          key: 1,
          class: a(e(s).price),
          price: t.price,
          "original-price": t.originalPrice,
          size: "small",
          color: e(T).Primary
        }, null, 8, ["class", "price", "original-price", "color"]))], 2), n("div", {
          class: a(e(s).verticalDivider)
        }, null, 2), n("div", {
          class: a(e(s).primary)
        }, [t.item.project?.name ? (i(), r("p", {
          key: 0,
          class: a(e(s).name)
        }, u(t.item.project.name), 3)) : _("", !0), n("div", {
          class: a([e(s).secondary, e(s).top])
        }, [t.district?.length ? (i(), r("ul", {
          key: 0,
          class: a(e(s).list)
        }, [(i(!0), r(W, null, Z(t.district, (z, F) => (i(), r("li", {
          key: z,
          class: a(e(s).descriptionElement)
        }, [n("span", null, u(z), 1), F < t.district.length - 1 ? (i(), r("span", {
          key: 0,
          class: a(e(s).seporator)
        }, null, 2)) : _("", !0)], 2))), 128))], 2)) : _("", !0)], 2)], 2), t.tagsCard?.length ? (i(), r("div", {
          key: 0,
          class: a(e(s).verticalDivider)
        }, null, 2)) : _("", !0), n("div", {
          class: a(e(s).tagsWrapper)
        }, [t.tagsCard?.length ? (i(), f(w, {
          key: 0,
          size: "small",
          visible: "auto",
          "two-lines": "",
          theme: "light",
          color: "grey",
          items: t.tagsCard,
          class: a(e(s).tags)
        }, null, 8, ["items", "class"])) : _("", !0)], 2)], 2)], 2)], 2), n("div", {
          class: a(e(s).right)
        }, [m(E, {
          data: t.item,
          class: a(e(s).favoriteBtn),
          onClick: c[0] || (c[0] = B(() => {}, ["stop"]))
        }, null, 8, ["data", "class"]), n("div", {
          class: a(e(s).itemRight)
        }, [m(te, {
          size: e(R).Large,
          color: e(T).Tertiary,
          "form-type": e(ee).callback,
          "project-id": t.item.project.id,
          "init-project-id": "",
          "initial-data": {
            text: t.lotText
          },
          onClick: c[1] || (c[1] = B(() => {}, ["stop"]))
        }, {
          default: x(() => [G(u(t.textToReserve), 1)]),
          _: 1
        }, 8, ["size", "color", "form-type", "project-id", "initial-data"]), m(h, {
          color: e(T).Tertiary,
          size: e(R).Large,
          border: "",
          equal: "",
          rounded: "",
          class: a(e(s).buttonIcon),
          "aria-label": t.isActive ? "Скрыть схему" : "Показать схему",
          "aria-expanded": t.isActive,
          onClick: c[2] || (c[2] = z => y("click:button-scheme"))
        }, {
          default: x(() => [m(I, {
            class: a(e(s).icon),
            name: "arrow-down-fill"
          }, null, 8, ["class"])]),
          _: 1
        }, 8, ["color", "size", "class", "aria-label", "aria-expanded"])], 2)], 2)], 2), m(ie, {
          appear: "",
          disappear: ""
        }, {
          default: x(() => [t.isActive ? (i(), r("div", {
            key: 0,
            class: a(e(s).wrapperScheme)
          }, [e(b) ? (i(), r("div", {
            key: 0,
            class: a(e(s).wrapperSchemeInner)
          }, [n("div", {
            class: a(e(s).scheme)
          }, [m(ze, {
            zoom: e(d),
            options: t.panzoomOptions,
            class: a(e(s).panzoom)
          }, {
            default: x(() => [m(ae, {
              plan_width: t.item.floor.plan_width || 0,
              plan_height: t.item.floor.plan_height || 0,
              "additional-visual-class": e(s).baseVisual,
              "additional-img-class": e(s).baseImage,
              plan: t.item.floor.plan_png,
              class: a(e(s).plan),
              contain: "",
              "no-touch-action": ""
            }, {
              hovers: x(() => [m(ne, {
                item: t.item,
                class: a(e(s).visualHover),
                highlighting: t.item.plan_hover,
                "is-property": ""
              }, null, 8, ["item", "class", "highlighting"])]),
              _: 1
            }, 8, ["plan_width", "plan_height", "additional-visual-class", "additional-img-class", "plan",
              "class"
            ])]),
            _: 1
          }, 8, ["zoom", "options", "class"]), t.item?.floor?.plan ? (i(), r("div", {
            key: 0,
            onClick: c[5] || (c[5] = B(() => {}, ["stop"]))
          }, [m(A, {
            class: a([e(s).zoom, "plan-zooming-zoom"]),
            zoom: e(d),
            theme: "light",
            border: "",
            "disable-in": e(S).in,
            "disable-out": e(S).out,
            onZoomIn: c[3] || (c[3] = z => d.value++),
            onZoomOut: c[4] || (c[4] = z => d.value--)
          }, null, 8, ["class", "zoom", "disable-in", "disable-out"])])) : _("", !0), t.item?.floor?.plan ? (i(), f(oe, {
            key: 1,
            class: a(e(s).compass),
            degree: Number(t.item.azimuth) || 0
          }, null, 8, ["class", "degree"])) : _("", !0)], 2)], 2)) : (i(), f(se, X({
            key: 1,
            class: e(s).empty
          }, e(re), {
            "is-reset": !1,
            "is-form": !1,
            background: !1
          }), null, 16, ["class"]))], 2)) : _("", !0)]),
          _: 1
        })], 2), m(J, {
          data: t.item,
          "fallback-type": e(O).Parking
        }, null, 8, ["data", "fallback-type"])], 2)
      }
    }
  }),
  Re = "_ParkingStorageCard_1ga25_15",
  Ve = "__active_1ga25_34",
  Le = "_icon_1ga25_34",
  Oe = "__removed_1ga25_37",
  je = "_wrapper_1ga25_40",
  De = "_main_1ga25_53",
  Ne = "_buttonIcon_1ga25_59",
  qe = "_left_1ga25_64",
  Fe = "_bgImage_1ga25_69",
  He = "_visualHover_1ga25_77",
  We = "_center_1ga25_83",
  Ze = "_title_1ga25_89",
  Ge = "_subTitle_1ga25_96",
  Qe = "_primary_1ga25_100",
  Xe = "_secondary_1ga25_112",
  Ye = "_third_1ga25_122",
  Je = "_cost_1ga25_130",
  Ke = "_right_1ga25_141",
  Ue = "_itemRight_1ga25_147",
  et = "_verticalDivider_1ga25_153",
  tt = "_tags_1ga25_165",
  at = "_descriptionElement_1ga25_169",
  st = "_seporator_1ga25_174",
  ot = "_price_1ga25_184",
  it = "_list_1ga25_194",
  nt = "_name_1ga25_200",
  rt = "_wrapperSchemeInner_1ga25_204",
  lt = "_wrapperScheme_1ga25_204",
  ct = "_scheme_1ga25_217",
  _t = "_panzoom_1ga25_225",
  pt = "_visual_1ga25_77",
  mt = "_image_1ga25_231",
  dt = "_baseVisual_1ga25_235",
  ut = "_baseImage_1ga25_238",
  gt = "_plan_1ga25_242",
  vt = "_zoom_1ga25_245",
  ft = "_content_1ga25_252",
  bt = "_tagsWrapper_1ga25_257",
  yt = "_compass_1ga25_262",
  ht = {
    ParkingStorageCard: Re,
    _active: Ve,
    icon: Le,
    _removed: Oe,
    wrapper: je,
    main: De,
    buttonIcon: Ne,
    left: qe,
    bgImage: Fe,
    visualHover: He,
    center: We,
    title: Ze,
    subTitle: Ge,
    primary: Qe,
    secondary: Xe,
    third: Ye,
    cost: Je,
    right: Ke,
    itemRight: Ue,
    verticalDivider: et,
    tags: tt,
    descriptionElement: at,
    seporator: st,
    price: ot,
    list: it,
    name: nt,
    wrapperSchemeInner: rt,
    wrapperScheme: lt,
    scheme: ct,
    panzoom: _t,
    visual: pt,
    image: mt,
    baseVisual: dt,
    baseImage: ut,
    plan: gt,
    zoom: vt,
    content: ft,
    tagsWrapper: bt,
    compass: yt
  },
  zt = {
    $style: ht
  },
  kt = q(Me, [
    ["__cssModules", zt]
  ]),
  xt = D({
    __name: "ParkingStorageCardMob",
    props: {
      item: {},
      isActive: {
        type: Boolean
      },
      tagsCard: {},
      name: {},
      district: {},
      price: {},
      originalPrice: {},
      isShowSimplePrice: {
        type: Boolean
      },
      priceText: {},
      textToReserve: {},
      panzoomOptions: {},
      lotText: {}
    },
    emits: ["click:button-scheme"],
    setup(C, {
      emit: g
    }) {
      const t = C,
        y = g,
        s = V(!1),
        d = V(R.Medium),
        o = N(),
        {
          isRemovedFromFavorites: $
        } = H(t.item),
        P = l(() => [{
          [o._active]: t.isActive,
          [o._removed]: $.value
        }]),
        S = l(() => !!(t.item?.floor?.plan_height && t.item?.floor?.plan_width)),
        b = l(() => {
          const c = t.district ?? [];
          return t.isActive ? c : c.slice(0, 2)
        }),
        L = l(() => !t.isActive && !s.value);
      return Y(c => {
        d.value = c ? R.Small : R.Medium
      }, "isMobile"), ge(() => t.isActive, (c, p) => {
        p === !0 && c === !1 && (s.value = !0), c === !0 && (s.value = !1)
      }), (c, p) => {
        const w = U,
          E = K,
          I = Q;
        return i(), r("div", {
          class: a([e(o).ParkingStorageCardMob, e(P)])
        }, [n("div", {
          class: a(e(o).contentWrapper)
        }, [n("div", {
          class: a(e(o).main)
        }, [n("div", {
          class: a(e(o).center)
        }, [n("div", {
          class: a(e(o).content)
        }, [t.name ? (i(), r("div", {
          key: 0,
          class: a(e(o).title)
        }, u(t.name), 3)) : _("", !0), n("div", {
          class: a(e(o).subTitle)
        }, [n("div", {
          class: a(e(o).third)
        }, [n("p", {
          class: a(e(o).cost)
        }, u(t.priceText), 3), t.isShowSimplePrice ? (i(), r("p", {
          key: 0,
          class: a([e(o).primary, e(o)._color])
        }, u(e(j)(t.price)) + " ₽ ", 3)) : (i(), f(le, {
          key: 1,
          class: a(e(o).price),
          price: t.price,
          size: "small",
          color: e(T).Primary,
          "original-price": t.originalPrice
        }, null, 8, ["class", "price", "color", "original-price"]))], 2)], 2)], 2), m(w, {
          data: t.item,
          class: a(e(o).favoriteBtnAdaptive),
          onClick: p[0] || (p[0] = B(() => {}, ["stop"]))
        }, null, 8, ["data", "class"])], 2), n("div", {
          class: a(e(o).right)
        }, [m(w, {
          data: t.item,
          class: a(e(o).favoriteBtn),
          onClick: p[1] || (p[1] = B(() => {}, ["stop"]))
        }, null, 8, ["data", "class"]), n("div", {
          class: a(e(o).itemRight)
        }, [n("div", {
          class: a(e(o).primary)
        }, [t.item.project?.name ? (i(), r("p", {
          key: 0,
          class: a(e(o).name)
        }, u(t.item.project.name), 3)) : _("", !0), t.isActive ? _("", !0) : (i(), r("span", {
          key: 1,
          class: a(e(o).seporator)
        }, null, 2)), n("div", {
          class: a([e(o).secondary, e(o).top])
        }, [e(b).length ? (i(), r("ul", {
          key: 0,
          class: a(e(o).list)
        }, [(i(!0), r(W, null, Z(e(b), (h, A) => (i(), r("li", {
          key: `${h}-${A}`,
          class: a(e(o).descriptionElement)
        }, [n("span", null, u(h), 1), A < e(b).length - 1 ? (i(), r("span", {
          key: 0,
          class: a(e(o).seporator)
        }, null, 2)) : _("", !0)], 2))), 128))], 2)) : _("", !0)], 2)], 2), m(ve, {
          name: "fade",
          mode: "out-in"
        }, {
          default: x(() => [t.isActive ? (i(), r("div", {
            key: 0,
            class: a(e(o).wrapper)
          }, [t.tagsCard?.length ? (i(), f(E, {
            key: 0,
            size: "small",
            visible: "all",
            theme: "light",
            color: "grey",
            items: t.tagsCard,
            class: a(e(o).tags)
          }, null, 8, ["items", "class"])) : _("", !0), n("div", {
            class: a(e(o).bottom)
          }, [m(te, {
            size: e(d),
            color: e(T).Primary,
            "full-width": "",
            "form-type": e(ee).callback,
            "project-id": t.item.project.id,
            "init-project-id": "",
            "initial-data": {
              text: t.lotText
            },
            onClick: p[2] || (p[2] = B(() => {}, ["stop"]))
          }, {
            default: x(() => [G(u(t.textToReserve), 1)]),
            _: 1
          }, 8, ["size", "color", "form-type", "project-id", "initial-data"]), m(I, {
            color: e(T).Tertiary,
            size: e(d),
            border: "",
            equal: "",
            rounded: "",
            class: a([e(o).buttonIconActive, e(o).icon]),
            "prefix-icon": "arrow-down-fill",
            "aria-label": "Скрыть схему",
            "aria-expanded": "true",
            onClick: p[3] || (p[3] = h => y("click:button-scheme"))
          }, null, 8, ["color", "size", "class"])], 2)], 2)) : _("", !0)]),
          _: 1
        }), e(L) ? (i(), f(I, {
          key: 0,
          color: e(T).Tertiary,
          size: e(d),
          border: "",
          equal: "",
          rounded: "",
          class: a([e(o).buttonIcon, e(o)._notActive, e(o).icon]),
          "prefix-icon": "arrow-down-fill",
          "aria-label": "Показать схему",
          "aria-expanded": "false",
          onClick: p[4] || (p[4] = h => y("click:button-scheme"))
        }, null, 8, ["color", "size", "class"])) : _("", !0)], 2)], 2)], 2), m(ie, {
          appear: "",
          disappear: "",
          onAfterLeave: p[5] || (p[5] = h => s.value = !1)
        }, {
          default: x(() => [t.isActive ? (i(), r("div", {
            key: 0,
            class: a(e(o).wrapperScheme)
          }, [e(S) ? (i(), f(oe, {
            key: 0,
            class: a(e(o).compass),
            degree: 1
          }, null, 8, ["class"])) : _("", !0), n("div", {
            class: a(e(o).scheme)
          }, [n("div", {
            class: a(e(o).panzoom)
          }, [e(S) ? (i(), f(ae, {
            key: 0,
            plan_width: t.item.floor.plan_width || 0,
            plan_height: t.item.floor.plan_height || 0,
            "additional-visual-class": e(o).visual,
            "additional-img-class": e(o).image,
            plan: t.item?.floor?.plan,
            class: a(e(o).plan),
            contain: "",
            "no-touch-action": ""
          }, {
            hovers: x(() => [m(ne, {
              item: t.item,
              class: a(e(o).visualHover),
              highlighting: t.item.plan_hover,
              "is-property": ""
            }, null, 8, ["item", "class", "highlighting"])]),
            _: 1
          }, 8, ["plan_width", "plan_height", "additional-visual-class", "additional-img-class", "plan", "class"])) : (i(),
            f(se, X({
              key: 1,
              class: e(o).empty
            }, e(re), {
              "is-reset": !1,
              "is-form": !1,
              background: !1
            }), null, 16, ["class"]))], 2)], 2)], 2)) : _("", !0)]),
          _: 1
        })], 2), m(J, {
          data: t.item,
          "fallback-type": e(O).Parking
        }, null, 8, ["data", "fallback-type"])], 2)
      }
    }
  }),
  $t = "_ParkingStorageCardMob_85xz9_15",
  Pt = "__removed_85xz9_31",
  St = "_contentWrapper_85xz9_34",
  Tt = "__active_85xz9_37",
  Ct = "_icon_85xz9_37",
  wt = "_primary_85xz9_40",
  It = "_buttonIcon_85xz9_45",
  At = "__notActive_85xz9_45",
  Bt = "_favoriteBtnAdaptive_85xz9_49",
  Et = "_itemRight_85xz9_53",
  Mt = "_main_85xz9_65",
  Rt = "_center_85xz9_69",
  Vt = "_content_85xz9_34",
  Lt = "_title_85xz9_82",
  Ot = "_subTitle_85xz9_90",
  jt = "_secondary_85xz9_97",
  Dt = "_right_85xz9_108",
  Nt = "_wrapper_85xz9_126",
  qt = "_bottom_85xz9_132",
  Ft = "_buttonIconActive_85xz9_143",
  Ht = "_favoriteBtn_85xz9_49",
  Wt = "_verticalDivider_85xz9_167",
  Zt = "_cost_85xz9_168",
  Gt = "_bgImage_85xz9_169",
  Qt = "_list_85xz9_173",
  Xt = "_descriptionElement_85xz9_179",
  Yt = "_seporator_85xz9_184",
  Jt = "_price_85xz9_194",
  Kt = "_name_85xz9_204",
  Ut = "_wrapperScheme_85xz9_208",
  ea = "_scheme_85xz9_217",
  ta = "_panzoom_85xz9_225",
  aa = "_visual_85xz9_228",
  sa = "_image_85xz9_229",
  oa = "_plan_85xz9_233",
  ia = "_zoom_85xz9_236",
  na = "_third_85xz9_254",
  ra = "__color_85xz9_273",
  la = "_compass_85xz9_277",
  ca = "_visualHover_85xz9_291",
  _a = {
    ParkingStorageCardMob: $t,
    _removed: Pt,
    contentWrapper: St,
    _active: Tt,
    icon: Ct,
    primary: wt,
    buttonIcon: It,
    _notActive: At,
    favoriteBtnAdaptive: Bt,
    itemRight: Et,
    main: Mt,
    center: Rt,
    content: Vt,
    title: Lt,
    subTitle: Ot,
    secondary: jt,
    right: Dt,
    wrapper: Nt,
    bottom: qt,
    buttonIconActive: Ft,
    favoriteBtn: Ht,
    verticalDivider: Wt,
    cost: Zt,
    bgImage: Gt,
    list: Qt,
    descriptionElement: Xt,
    seporator: Yt,
    price: Jt,
    name: Kt,
    wrapperScheme: Ut,
    scheme: ea,
    panzoom: ta,
    visual: aa,
    image: sa,
    plan: oa,
    zoom: ia,
    third: na,
    _color: ra,
    compass: la,
    visualHover: ca
  },
  pa = {
    $style: _a
  },
  ma = q(xt, [
    ["__cssModules", pa]
  ]),
  da = "Стоимость",
  ua = "Забронировать",
  ga = D({
    __name: "ParkingStorageTemplate",
    props: {
      data: {}
    },
    emits: ["click:button-scheme"],
    setup(C, {
      emit: g
    }) {
      const t = C,
        y = g,
        s = N(),
        d = V(!1),
        o = {
          startScale: 1,
          minScale: 1,
          maxScale: 4,
          contain: "outside"
        },
        {
          building: $,
          section: P,
          floor: S
        } = H(t.data),
        b = V(!1),
        L = l(() => [{
          [s._emptyPlan]: !t.data?.floor_plan
        }]),
        c = l(() => ke[t.data?.type]),
        p = l(() => {
          const v = t.data?.number,
            k = t.data?.area;
          if (!v && !k) return "";
          const M = [];
          return v && M.push(`${c.value.title} №${v}`), k && M.push(`площадь ${k} м²`), M.join(", ")
        }),
        w = l(() => d.value ? ma : kt),
        E = l(() => {
          const v = t.data?.tags;
          return v?.length ? v.map(k => ({
            name: k.title,
            label: k.title
          })) : []
        }),
        I = l(() => `№ ${t.data?.number}, ${t.data.area} м²`),
        h = l(() => {
          const {
            building: v
          } = t.data ?? {}, k = be(v.completion_quarter), M = v.completion_year;
          return `До ${k} кв. ${M} г.`
        }),
        A = l(() => [h.value, $.value, P.value, S.value].filter(Boolean)),
        z = l(() => ye(t.data)),
        F = l(() => z.value.price),
        ce = l(() => z.value.oldPrice ?? 0),
        _e = l(() => z.value.oldPrice === null);

      function pe() {
        b.value = !b.value
      }

      function me() {
        y("click:button-scheme", t.data)
      }
      return Y(v => {
        d.value = !v
      }, "isDesktop"), (v, k) => (i(), r("div", {
        class: a([e(s).ParkingStorageTemplate, e(L)]),
        onClick: pe
      }, [(i(), f(fe(e(w)), {
        item: t.data,
        "is-active": e(b),
        "tags-card": e(E),
        name: e(I),
        district: e(A),
        price: e(F),
        "original-price": e(ce),
        "is-show-simple-price": e(_e),
        "price-text": da,
        "text-to-reserve": ua,
        "panzoom-options": o,
        "lot-text": e(p),
        "onClick:buttonScheme": me
      }, null, 40, ["item", "is-active", "tags-card", "name", "district", "price", "original-price", "is-show-simple-price", "lot-text"]))], 2))
    }
  }),
  va = "_ParkingStorageTemplate_10brb_15",
  fa = "_image_10brb_15",
  ba = "__emptyPlan_10brb_18",
  ya = {
    ParkingStorageTemplate: va,
    image: fa,
    _emptyPlan: ba
  },
  ha = {
    $style: ya
  },
  za = q(ga, [
    ["__cssModules", ha]
  ]),
  ja = Object.freeze(Object.defineProperty({
    __proto__: null,
    default: za
  }, Symbol.toStringTag, {
    value: "Module"
  }));
export {
  za as P, ke as S, Oa as a, Ra as b, Va as c, ja as d, La as e
};