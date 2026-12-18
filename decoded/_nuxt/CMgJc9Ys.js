const __vite__mapDeps = (i, m = __vite__mapDeps, d = (m.f || (m.f = ["./DYg5hYBM.js", "./05mxoqqU.js", "./entry.Dqy4xDL9.css", "./BJQ765bV.js",
  "./SliderImageModal.C3rlMwAJ.css"
]))) => i.map(i => d[i]);
import Me from "./DqLUb6vT.js";
import {
  d as E,
  v as V,
  k as D,
  B as te,
  b as _,
  n as s,
  e as i,
  l as j,
  g as e,
  f,
  c as w,
  r as Se,
  m as X,
  o as l,
  h as v,
  E as S,
  i as H,
  C as se,
  O as _e,
  F as I,
  G as N,
  aI as De,
  w as P,
  aE as ve,
  Q as ye,
  x as Ne,
  M as x,
  p as oe,
  u as pe,
  z as Ae,
  t as F,
  s as K,
  a1 as ze,
  q as Q,
  a as G,
  R as O,
  T as Ue,
  U as he,
  V as $e,
  ae as le,
  a8 as ce,
  a7 as ee,
  y as de,
  A as Be,
  D as me,
  a2 as Ve,
  W as ne,
  ab as We,
  am as be,
  al as Ke
} from "./DYg5hYBM.js";
import {
  u as Ge
} from "./L7L0zSgD.js";
import Fe from "./CEhZRjgH.js";
import Ye from "./BC6SpXNi.js";
import {
  I as Je
} from "./jVrcCeTC.js";
import {
  P as Qe,
  L as Pe
} from "./K1zWWdLc.js";
import {
  u as qe
} from "./ohxVmN6G.js";
import {
  V as je
} from "./Lri0vWZ2.js";
import {
  g as Ze
} from "./DrhyrGKP.js";
import {
  _ as ue
} from "./BMM3Vo6i.js";
import {
  g as Xe,
  E as ke
} from "./C_kF9PTb.js";
import {
  Q as xe
} from "./VjzkVr2w.js";
import {
  P as et
} from "./PkCJOY8h.js";
import {
  B as tt
} from "./n_S_lExT.js";
import {
  S as st
} from "./DXaGXnlD.js";
import {
  C as ot
} from "./u0WIFOQS.js";
import {
  F as lt
} from "./Bv1z5HB4.js";
import {
  M as nt
} from "./FIbWrEfA.js";
import {
  A as it
} from "./ZnHkEbVh.js";
import {
  H as at
} from "./D5p-Z-V9.js";
const di = p => p.map((r, t) => ({
    ...r,
    props: {
      ...r.props,
      backId: t > 0 ? p[t - 1].value : null,
      nextId: t < p.length - 1 ? p[t + 1].value : null
    }
  })),
  Ce = {
    finishing: 0,
    kitchen: 1,
    smarthouse: 2
  },
  rt = {
    ceiling_height: "Высота кухни",
    facade_materials: "Материалы фасадов",
    door_handle: "Ручки",
    furniture: "Фурнитура",
    countertop_wall_panel: "Столешница и стеновая панель",
    apron: "Фартук",
    facade_color: "Цвет фасада"
  },
  ui = Object.keys(rt),
  ct = {
    class: "container"
  },
  dt = "Обустройство квартиры",
  ut = E({
    __name: "LotArrangement",
    props: {
      lot: {
        default: null
      },
      viewSpecs: {
        default: () => []
      }
    },
    emits: ["changeFinishing", "selectColor", "openConstructor", "gotoCompare"],
    setup(p, {
      emit: r
    }) {
      const t = p,
        c = r,
        o = V(!1),
        y = V(t.viewSpecs[0]?.value ?? 1),
        n = V(null),
        d = V(null),
        {
          isSlider: a,
          checkOffsetWidthTabs: h
        } = Ge(),
        C = v(() => t.viewSpecs.length ? t.viewSpecs.find(g => g.value === y.value) : null),
        M = v(() => o.value ? S.Small : S.Medium);
      return D(g => {
        o.value = !g
      }, "isDesktop"), te(() => {
        h(d, n)
      }), (g, T) => {
        const $ = Me;
        return l(), _("div", {
          class: s(g.$style.LotArrangement)
        }, [i("div", ct, [i("div", {
          class: s(g.$style.content)
        }, [i("div", {
          class: s([g.$style.head, "containerHeaderMobile"])
        }, [i("div", {
          class: s(g.$style.title),
          innerHTML: dt
        }, null, 2), t.viewSpecs?.length ? (l(), _("div", {
          key: 0,
          ref_key: "tabsContainerRef",
          ref: n,
          class: s(g.$style.tabsContainer)
        }, [j($, {
          ref_key: "tabsRef",
          ref: d,
          class: s(g.$style.tabs),
          "model-value": e(y),
          specs: t.viewSpecs,
          size: e(M),
          slider: e(a),
          "full-width": !e(a),
          "bg-color": "white",
          border: "",
          "onUpdate:modelValue": T[0] || (T[0] = k => y.value = k)
        }, null, 8, ["class", "model-value", "specs", "size", "slider", "full-width"])], 2)) : f("", !0)], 2), e(C)?.component ? (l(), w(Se(e(
          C).component), X({
          key: 0
        }, e(C).props, {
          onOpenConstructor: T[1] || (T[1] = k => c("openConstructor", {
            id: e(y)
          })),
          onGotoCompare: T[2] || (T[2] = k => c("gotoCompare", {
            id: e(y),
            type: e(C)?.type
          })),
          onChangeFinishing: T[3] || (T[3] = k => c("changeFinishing", k)),
          onSelectColor: T[4] || (T[4] = k => c("selectColor", k))
        }), null, 16)) : f("", !0)], 2)])], 2)
      }
    }
  }),
  _t = "_LotArrangement_1f2qz_15",
  pt = "_content_1f2qz_20",
  mt = "_head_1f2qz_38",
  gt = "_title_1f2qz_57",
  ft = "_tabs_1f2qz_82",
  vt = "_tabsContainer_1f2qz_87",
  yt = {
    LotArrangement: _t,
    content: pt,
    head: mt,
    title: gt,
    tabs: ft,
    tabsContainer: vt
  },
  ht = {
    $style: yt
  },
  _i = H(ut, [
    ["__cssModules", ht]
  ]);

function Ie(p, r = 0) {
  function t() {
    se(() => {
      const c = document.getElementById(p);
      if (!c) return;
      const o = c.closest("[data-scroll-lock-scrollable]");
      if (!o) {
        c.scrollIntoView({
          behavior: "smooth",
          block: "start"
        });
        return
      }
      const y = o.getBoundingClientRect(),
        n = c.getBoundingClientRect(),
        d = o.scrollTop,
        a = n.top - y.top + d;
      o.scrollTo({
        top: a - r,
        behavior: "smooth"
      })
    })
  }
  return {
    scroll: t
  }
}
const $t = ["innerHTML"],
  bt = ["aria-label", "aria-pressed", "onClick", "onKeydown"],
  kt = ["innerHTML"],
  Ct = "Цвет: ",
  wt = E({
    __name: "ColorList",
    props: {
      list: {
        default: () => []
      },
      modelValue: {
        default: null
      }
    },
    emits: ["selectColor", "update:modelValue"],
    setup(p, {
      emit: r
    }) {
      const t = p,
        c = r,
        o = V(t.modelValue ?? null),
        y = V(!1),
        n = a => {
          o.value !== a && (o.value = a, c("update:modelValue", a), c("selectColor", o.value))
        },
        d = v(() => t.list.find(a => a.id === o.value));
      return _e(() => t.modelValue, a => {
        o.value = a ?? null
      }, {
        immediate: !0
      }), D(a => {
        y.value = !a
      }, "isDesktop"), (a, h) => {
        const C = oe,
          M = De;
        return l(), _("div", {
          class: s(a.$style.ColorList)
        }, [i("div", {
          class: s(a.$style.title)
        }, [i("div", {
          class: s(a.$style.label),
          innerHTML: Ct
        }, null, 2), e(d) ? (l(), _("div", {
          key: 0,
          class: s(a.$style.value),
          innerHTML: e(d).title
        }, null, 10, $t)) : f("", !0)], 2), i("div", {
          class: s(a.$style.list)
        }, [(l(!0), _(I, null, N(t.list, g => (l(), w(M, {
          key: g.id,
          disabled: e(y)
        }, {
          activator: P(() => [i("div", {
            class: s([a.$style.color, {
              [a.$style._active]: e(o) === g.id
            }]),
            role: "button",
            tabindex: "0",
            "aria-label": `Цвет: ${e(Ne)(g.title||"")}`,
            "aria-pressed": e(o) === g.id,
            onClick: T => n(g.id),
            onKeydown: [ve(ye(T => n(g.id), ["prevent"]), ["enter"]), ve(ye(T => n(g.id), ["prevent"]), ["space"])]
          }, [i("div", {
            class: s(a.$style.background),
            style: x({
              backgroundColor: g.color || null
            })
          }, [g.image ? (l(), w(C, {
            key: 0,
            class: s(a.$style.image),
            image: g.image,
            alt: g.title,
            sizes: "mobile:100vw tablet:100vw laptop:56px desktop:56px"
          }, null, 8, ["class", "image", "alt"])) : f("", !0)], 6)], 42, bt)]),
          hintContent: P(() => [i("div", {
            class: s(a.$style.hint),
            innerHTML: g.title
          }, null, 10, kt)]),
          _: 2
        }, 1032, ["disabled"]))), 128))], 2)], 2)
      }
    }
  }),
  Tt = "_ColorList_1bu9t_15",
  Lt = "_list_1bu9t_21",
  Mt = "_color_1bu9t_28",
  St = "__active_1bu9t_46",
  At = "_background_1bu9t_50",
  zt = "_image_1bu9t_57",
  Bt = "_hint_1bu9t_62",
  Vt = "_title_1bu9t_72",
  Ft = "_label_1bu9t_82",
  Pt = "_value_1bu9t_90",
  qt = {
    ColorList: Tt,
    list: Lt,
    color: Mt,
    _active: St,
    background: At,
    image: zt,
    hint: Bt,
    title: Vt,
    label: Ft,
    value: Pt
  },
  jt = {
    $style: qt
  },
  It = H(wt, [
    ["__cssModules", jt]
  ]),
  Et = ["innerHTML"],
  Ht = ["innerHTML"],
  Rt = "Назад",
  we = "Выбрать и продолжить",
  Te = "Перейти к оснащению кухни",
  Ot = "Перейти к квартире с интеллектом",
  Dt = "Узнать подробнее",
  Nt = E({
    __name: "FinishingList",
    props: {
      title: {
        default: ""
      },
      compareLabel: {
        default: ""
      },
      lot: {},
      finishingSpecs: {
        default: () => []
      },
      reversed: {
        type: Boolean,
        default: !1
      },
      currentView: {},
      currentFinishing: {
        default: 0
      },
      currentColor: {
        default: null
      },
      type: {
        default: "finishing"
      },
      backId: {
        default: null
      },
      nextId: {
        default: null
      },
      isProject: {
        type: Boolean,
        default: !1
      }
    },
    emits: ["openConstructor", "gotoCompare", "next", "back", "changeFinishing", "selectColor"],
    setup(p, {
      emit: r
    }) {
      const t = he(() => $e(() => import("./DYg5hYBM.js").then(z => z.bZ), __vite__mapDeps([0, 1, 2]), import.meta.url)),
        c = he(() => $e(() => import("./BJQ765bV.js"), __vite__mapDeps([3, 0, 1, 2, 4]), import.meta.url)),
        o = p,
        y = r,
        n = pe(),
        d = V(o.currentColor ?? null),
        a = V(!1),
        h = V(!1),
        C = V(!1),
        M = V(0),
        g = {
          title: o.title,
          align: "bottom",
          animation: "slide_bottom",
          swipeClose: !0,
          isClose: !1,
          isCloseFooter: !0
        },
        T = Ae(Qe, null),
        $ = v(() => [{
          [n._reversed]: o.reversed
        }]),
        k = v(() => o.reversed ? O.Grey : O.Light),
        b = v(() => o.isProject ? Te : we),
        u = v(() => o.isProject ? o.nextId === Ce.kitchen ? Te : o.nextId === Ce.smarthouse ? Ot : we : o.reversed ? Dt : b.value),
        B = v(() => o.finishingSpecs.length ? o.finishingSpecs.find(z => z.value === o.currentFinishing) : null);
      _e([() => o.currentColor, B], ([z, U]) => {
        if (z != null) {
          d.value = z;
          return
        }
        d.value = U?.colors?.[0]?.id ?? null
      }, {
        immediate: !0
      });
      const R = v(() => {
          const z = B.value;
          return !z || !d.value ? null : z.colorMeta?.[d.value] ?? null
        }),
        J = v(() => R.value?.description ?? B.value?.description ?? ""),
        Y = v(() => {
          const z = B.value;
          return z ? d.value && z.colorSlides?.[d.value] ? z.colorSlides[d.value] : z.slides ?? [] : []
        }),
        q = v(() => {
          if (!B.value) return "";
          const z = R.value?.price ?? B.value.price;
          return `${o.isProject?"от":"+"} ${le(z)} ₽`
        }),
        ie = v(() => a.value ? S.Small : S.Medium),
        m = v(() => o.reversed ? a.value ? S.Medium : S.Large : h.value ? S.Medium : S.Large),
        L = v(() => a.value ? S.Medium : S.Large),
        A = () => o.reversed ? y("openConstructor", {
          id: o.currentView
        }) : y("next", o.nextId),
        Z = () => y("gotoCompare", {
          id: o.currentView
        }),
        ge = z => {
          y("changeFinishing", {
            value: z,
            type: o.type
          })
        },
        He = z => {
          M.value = z, C.value = !0
        },
        fe = z => {
          d.value = z, y("selectColor", {
            value: z,
            type: o.type
          })
        };
      return D(z => {
        a.value = !z
      }, "isDesktop"), D(z => {
        h.value = !!z
      }, "isMobile"), (z, U) => {
        const Re = Fe,
          Oe = Ye,
          ae = Q;
        return l(), _("div", {
          class: s([e(n).FinishingList, e($)])
        }, [i("div", {
          class: s(e(n).info)
        }, [o.reversed ? f("", !0) : (l(), _("div", {
          key: 0,
          class: s(e(n).head)
        }, [i("div", {
          class: s(e(n).title),
          innerHTML: o.title
        }, null, 10, Et), i("p", {
          class: s(e(n).price)
        }, F(e(q)), 3)], 2)), i("div", {
          class: s(e(n).content)
        }, [j(Re, {
          "model-value": o.currentFinishing,
          specs: o.finishingSpecs,
          theme: e(k),
          size: e(ie),
          "mobile-modal": e(a),
          "modal-params": g,
          "no-description": "",
          required: "",
          "onUpdate:modelValue": U[0] || (U[0] = W => ge(W))
        }, null, 8, ["model-value", "specs", "theme", "size", "mobile-modal"]), e(J) ? (l(), _("div", {
          key: 0,
          class: s(e(n).description),
          innerHTML: e(J)
        }, null, 10, Ht)) : f("", !0), j(Oe, {
          class: s(e(n).compare),
          size: e(L),
          icon: "arrow-right-fill",
          onClick: Z
        }, {
          default: P(() => [K(F(o.compareLabel), 1)]),
          _: 1
        }, 8, ["class", "size"]), j(ze, {
          name: "fade"
        }, {
          default: P(() => [e(B)?.colors?.length ? (l(), w(It, {
            key: 0,
            class: s(e(n).colors),
            "model-value": e(d),
            list: e(B).colors,
            onSelectColor: fe,
            "onUpdate:modelValue": fe
          }, null, 8, ["class", "model-value", "list"])) : f("", !0)]),
          _: 1
        })], 2), i("div", {
          class: s(e(n).footer)
        }, [!o.reversed && o.lot && e(T) ? (l(), w(Pe, {
          key: 0,
          lot: o.lot,
          discount: o.lot.discount,
          type: "short"
        }, null, 8, ["lot", "discount"])) : f("", !0), i("div", {
          class: s(e(n).buttons)
        }, [o.backId !== null && !o.reversed ? (l(), w(ae, {
          key: 0,
          class: s(e(n).back),
          theme: e(O).Light,
          color: e(G).Tertiary,
          size: e(m),
          onClick: U[1] || (U[1] = W => y("back", o.backId))
        }, {
          default: P(() => [K(F(Rt))]),
          _: 1
        }, 8, ["class", "theme", "color", "size"])) : f("", !0), j(ae, {
          theme: e(O).Grey,
          color: e(G).Secondary,
          size: e(m),
          "full-width": "",
          onClick: A
        }, {
          default: P(() => [K(F(e(u)), 1)]),
          _: 1
        }, 8, ["theme", "color", "size"])], 2)], 2)], 2), e(Y).length ? (l(), w(Je, {
          key: `${e(B)?.value??"none"}-${e(d)??"base"}`,
          slides: e(Y),
          class: s(e(n).slider),
          sizes: "mobile:100vw tablet:100vw laptop:880px desktop:880px",
          "is-zoom": o.reversed,
          "min-width-nav": "",
          "shadow-btn": "",
          "navigation-params": {
            border: !1
          },
          "controls-position": "top",
          onOpenModal: He
        }, {
          buttons: P(() => [(l(!0), _(I, null, N(e(B).buttons, W => (l(), _(I, {
            key: W.id
          }, [W.label && W.link ? (l(), w(ae, {
            key: 0,
            theme: e(O).Grey,
            color: e(G).Tertiary,
            to: W.link,
            target: "_blank"
          }, {
            default: P(() => [K(F(W.label), 1)]),
            _: 2
          }, 1032, ["theme", "color", "to"])) : f("", !0)], 64))), 128))]),
          _: 1
        }, 8, ["slides", "class", "is-zoom"])) : f("", !0), e(Y)?.length ? (l(), w(e(t), {
          key: 1,
          modelValue: e(C),
          "onUpdate:modelValue": U[3] || (U[3] = W => Ue(C) ? C.value = W : null),
          align: "top"
        }, {
          default: P(() => [j(e(c), {
            slides: e(Y),
            "current-image-index": e(M),
            onClose: U[2] || (U[2] = W => C.value = !1)
          }, null, 8, ["slides", "current-image-index"])]),
          _: 1
        }, 8, ["modelValue"])) : f("", !0)], 2)
      }
    }
  }),
  Ut = "_FinishingList_1fyhd_15",
  Wt = "__reversed_1fyhd_19",
  Kt = "_info_1fyhd_29",
  Gt = "_slider_1fyhd_45",
  Yt = "_footer_1fyhd_54",
  Jt = "_head_1fyhd_86",
  Qt = "_title_1fyhd_104",
  Zt = "_price_1fyhd_128",
  Xt = "_description_1fyhd_152",
  xt = "_compare_1fyhd_169",
  es = "_colors_1fyhd_178",
  ts = "_content_1fyhd_183",
  ss = "_buttons_1fyhd_222",
  os = "_back_1fyhd_238",
  ls = {
    FinishingList: Ut,
    _reversed: Wt,
    info: Kt,
    slider: Gt,
    footer: Yt,
    head: Jt,
    title: Qt,
    price: Zt,
    description: Xt,
    compare: xt,
    colors: es,
    content: ts,
    buttons: ss,
    back: os
  },
  ns = {
    $style: ls
  },
  is = H(Nt, [
    ["__cssModules", ns]
  ]),
  as = ["innerHTML"],
  rs = ["innerHTML"],
  cs = ["innerHTML"],
  ds = E({
    __name: "FinishingCompareCard",
    props: {
      id: {},
      type: {
        default: "finishing"
      },
      image: {
        default: ""
      },
      title: {
        default: ""
      },
      price: {
        default: 0
      },
      description: {
        default: ""
      },
      parameters: {
        default: () => []
      },
      isFirstCard: {
        type: Boolean,
        default: !1
      },
      isLastCard: {
        type: Boolean,
        default: !1
      },
      isProject: {
        type: Boolean,
        default: !1
      }
    },
    setup(p) {
      const r = p,
        t = pe(),
        c = v(() => [{
          [t[`_${r.type}`]]: r.type,
          [t._first]: r.isFirstCard,
          [t._last]: r.isLastCard
        }]),
        o = v(() => `${r.isProject?"от":"+"} ${le(r.price)} ₽`);
      return (y, n) => {
        const d = oe;
        return l(), _("div", {
          class: s([e(t).FinishingCompareCard, e(c)])
        }, [r.image ? (l(), w(d, {
          key: 0,
          class: s(e(t).image),
          image: r.image,
          alt: r.title,
          sizes: "mobile:100vw tablet:100vw laptop:440px desktop:440px"
        }, null, 8, ["class", "image", "alt"])) : f("", !0), i("div", {
          class: s(e(t).head)
        }, [i("p", {
          class: s(e(t).title)
        }, F(r.title), 3), i("p", {
          class: s(e(t).price)
        }, F(e(o)), 3)], 2), i("div", {
          class: s(e(t).description),
          innerHTML: r.description
        }, null, 10, as), (l(!0), _(I, null, N(r.parameters, (a, h) => (l(), _(I, {
          key: a.id
        }, [i("div", {
          class: s([e(t).label, {
            [e(t)._firstParam]: h === 0
          }])
        }, [r.isFirstCard ? (l(), _("div", {
          key: 0,
          class: s(e(t).labelText),
          innerHTML: a.feature
        }, null, 10, rs)) : f("", !0)], 2), i("div", {
          class: s(e(t).value),
          innerHTML: a.value
        }, null, 10, cs)], 64))), 128))], 2)
      }
    }
  }),
  us = "_FinishingCompareCard_1qte9_15",
  _s = "__first_1qte9_35",
  ps = "_label_1qte9_35",
  ms = "__last_1qte9_38",
  gs = "__kitchen_1qte9_41",
  fs = "_image_1qte9_41",
  vs = "_head_1qte9_65",
  ys = "_title_1qte9_81",
  hs = "_price_1qte9_82",
  $s = "_labelText_1qte9_84",
  bs = "_description_1qte9_103",
  ks = "__firstParam_1qte9_133",
  Cs = "_value_1qte9_173",
  ws = {
    FinishingCompareCard: us,
    _first: _s,
    label: ps,
    _last: ms,
    _kitchen: gs,
    image: fs,
    head: vs,
    title: ys,
    price: hs,
    labelText: $s,
    description: bs,
    _firstParam: ks,
    value: Cs
  },
  Ts = {
    $style: ws
  },
  Ee = H(ds, [
    ["__cssModules", Ts]
  ]),
  Ls = ["innerHTML"],
  Ms = {
    class: "container"
  },
  Ss = "Выбрано",
  As = "Выбрать",
  zs = E({
    __name: "FinishingCompareDesktop",
    props: {
      title: {
        default: ""
      },
      type: {
        default: "finishing"
      },
      list: {
        default: () => []
      },
      currentFinishing: {
        default: 0
      },
      isProject: {
        type: Boolean,
        default: !1
      }
    },
    emits: ["changeFinishing"],
    setup(p, {
      emit: r
    }) {
      const t = p,
        c = r,
        o = V(!1),
        y = V(!1),
        n = v(() => t.isProject ? "от" : "+"),
        d = v(() => t.list[0]?.parameters?.length ?? 0),
        a = g => {
          o.value = g[0].isIntersecting
        },
        h = g => {
          y.value = g[0].isIntersecting
        },
        C = g => t.currentFinishing === g ? Ss : As,
        M = g => {
          c("changeFinishing", {
            value: g,
            type: t.type
          })
        };
      return (g, T) => {
        const $ = Q,
          k = ce("intersect");
        return ee((l(), _("div", {
          class: s(g.$style.FinishingCompareDesktop)
        }, [i("div", {
          class: s(g.$style.title),
          innerHTML: t.title
        }, null, 10, Ls), i("div", {
          class: s(g.$style.list),
          style: x({
            gridTemplateColumns: `repeat(${t.list.length}, 1fr)`,
            gridTemplateRows: `auto auto auto repeat(${e(d)}, auto auto)`
          })
        }, [(l(!0), _(I, null, N(t.list, (b, u) => (l(), w(Ee, X({
          key: b.id,
          class: g.$style.card
        }, {
          ref_for: !0
        }, b, {
          "is-project": t.isProject,
          type: t.type,
          "is-first-card": u === 0,
          "is-last-card": u === t.list.length - 1
        }), null, 16, ["class", "is-project", "type", "is-first-card", "is-last-card"]))), 128))], 6), j(ze, {
          name: "fade"
        }, {
          default: P(() => [e(o) ? (l(), _("div", {
            key: 0,
            class: s(g.$style.actions),
            style: x({
              boxShadow: e(y) ? null : "var(--box-shadow-top)"
            })
          }, [i("div", Ms, [i("div", {
            class: s(g.$style.wrapper),
            style: x({
              gridTemplateColumns: `repeat(${t.list.length}, 1fr`
            })
          }, [(l(!0), _(I, null, N(t.list, b => (l(), _("div", {
            key: b.id,
            class: s(g.$style.action)
          }, [i("p", {
            class: s(g.$style.price)
          }, F(`${e(n)} ${e(le)(b.price)} ₽`), 3), t.isProject ? f("", !0) : (l(), w($, {
            key: 0,
            theme: e(O).Grey,
            color: e(G).Secondary,
            size: e(S).Medium,
            disabled: t.currentFinishing === b.id,
            "full-width": "",
            onClick: u => M(b.id)
          }, {
            default: P(() => [K(F(C(b.id)), 1)]),
            _: 2
          }, 1032, ["theme", "color", "size", "disabled", "onClick"]))], 2))), 128))], 6)])], 6)) : f("", !0)]),
          _: 1
        }), ee(i("div", {
          class: s(g.$style.intersectBottom)
        }, null, 2), [
          [k, {
            handler: h,
            options: {
              threshold: [1]
            }
          }]
        ])], 2)), [
          [k, {
            handler: a,
            options: {
              threshold: [0]
            }
          }]
        ])
      }
    }
  }),
  Bs = "_FinishingCompareDesktop_q688o_15",
  Vs = "_title_q688o_22",
  Fs = "_wrapper_q688o_29",
  Ps = "_list_q688o_34",
  qs = "_actions_q688o_40",
  js = "_action_q688o_40",
  Is = "_price_q688o_57",
  Es = "_intersectBottom_q688o_64",
  Hs = {
    FinishingCompareDesktop: Bs,
    title: Vs,
    wrapper: Fs,
    list: Ps,
    actions: qs,
    action: js,
    price: Is,
    intersectBottom: Es
  },
  Rs = {
    $style: Hs
  },
  Os = H(zs, [
    ["__cssModules", Rs]
  ]),
  Ds = ["innerHTML"],
  Ns = {
    class: "swiper-wrapper"
  },
  Us = "Выбрано",
  Ws = "Выбрать",
  Ks = E({
    __name: "FinishingCompareMobile",
    props: {
      title: {
        default: ""
      },
      type: {
        default: "finishing"
      },
      list: {
        default: () => []
      },
      currentFinishing: {
        default: 0
      },
      isProject: {
        type: Boolean,
        default: !1
      }
    },
    emits: ["changeFinishing"],
    setup(p, {
      emit: r
    }) {
      const t = p,
        c = r,
        o = {
          desktop: {
            slidesPerView: 3
          },
          tablet: {
            slidesPerView: 2
          },
          mobile: {
            slidesPerView: 1
          }
        },
        y = {
          slidesPerView: "auto",
          spaceBetween: 12
        },
        n = de("sliderRef"),
        {
          activeIndex: d,
          handleInitSlider: a,
          destroySlider: h
        } = qe(Be(() => t.list), {
          sliderRef: n
        }, y),
        C = V(o.mobile.slidesPerView),
        M = v(() => ({
          mobile: o.mobile.slidesPerView,
          tablet: o.tablet.slidesPerView,
          desktop: o.desktop.slidesPerView
        })),
        g = v(() => t.isProject ? "от" : "+"),
        T = k => t.currentFinishing === k ? Us : Ws,
        $ = k => {
          c("changeFinishing", {
            value: k,
            type: t.type
          })
        };
      return te(async () => {
        await se(), a()
      }), me(() => {
        h()
      }), D(k => {
        C.value = M.value[k] ?? 1
      }, "device"), (k, b) => {
        const u = Q;
        return l(), _("div", {
          class: s(k.$style.FinishingCompareMobile)
        }, [i("div", {
          class: s(k.$style.title),
          innerHTML: t.title
        }, null, 10, Ds), i("div", {
          ref_key: "sliderRef",
          ref: n,
          class: s([k.$style.slider, "swiper-container"])
        }, [i("div", Ns, [(l(!0), _(I, null, N(t.list, (B, R) => (l(), _("div", {
          key: B.id,
          class: s([k.$style.cardWrapper, "swiper-slide"])
        }, [j(Ee, X({
          class: k.$style.card
        }, {
          ref_for: !0
        }, B, {
          type: t.type,
          "is-project": t.isProject,
          "is-first-card": R === 0,
          "is-last-card": R === t.list.length - 1
        }), null, 16, ["class", "type", "is-project", "is-first-card", "is-last-card"]), i("div", {
          class: s(k.$style.action)
        }, [i("p", {
          class: s(k.$style.price)
        }, F(`${e(g)} ${e(le)(B.price)} ₽`), 3), t.isProject ? f("", !0) : (l(), w(u, {
          key: 0,
          theme: e(O).Grey,
          color: e(G).Secondary,
          size: e(S).Medium,
          disabled: t.currentFinishing === B.id,
          "full-width": "",
          onClick: J => $(B.id)
        }, {
          default: P(() => [K(F(T(B.id)), 1)]),
          _: 2
        }, 1032, ["theme", "color", "size", "disabled", "onClick"]))], 2)], 2))), 128))])], 2), t.list?.length > 1 ? (l(), w(je, {
          key: 0,
          theme: e(O).Dark,
          "slides-length": t.list.length,
          "slides-per-view": e(C),
          "current-index": e(d),
          min: 0,
          max: t.list.length - 1
        }, null, 8, ["theme", "slides-length", "slides-per-view", "current-index", "max"])) : f("", !0)], 2)
      }
    }
  }),
  Gs = "_FinishingCompareMobile_1uokf_15",
  Ys = "_cardWrapper_1uokf_21",
  Js = "_title_1uokf_30",
  Qs = "_list_1uokf_46",
  Zs = "_actions_1uokf_47",
  Xs = "_card_1uokf_21",
  xs = "_action_1uokf_47",
  eo = "_price_1uokf_78",
  to = "_intersectBottom_1uokf_85",
  so = {
    FinishingCompareMobile: Gs,
    cardWrapper: Ys,
    title: Js,
    list: Qs,
    actions: Zs,
    card: Xs,
    action: xs,
    price: eo,
    intersectBottom: to
  },
  oo = {
    $style: so
  },
  lo = H(Ks, [
    ["__cssModules", oo]
  ]),
  no = E({
    __name: "FinishingBlock",
    props: {
      lot: {},
      finishingSpecs: {
        default: () => []
      },
      compareFinishingSpecs: {
        default: () => []
      },
      currentView: {},
      currentFinishing: {
        default: 0
      },
      currentColor: {
        default: null
      },
      finishingTitle: {
        default: ""
      },
      compareTitle: {
        default: ""
      },
      compareLabel: {
        default: ""
      },
      type: {
        default: "finishing"
      },
      backId: {
        default: null
      },
      nextId: {
        default: null
      },
      isCompare: {
        type: Boolean,
        default: !1
      },
      isProject: {
        type: Boolean,
        default: !1
      }
    },
    emits: ["changeFinishing", "selectColor", "next", "back"],
    setup(p, {
      emit: r
    }) {
      const t = p,
        c = r,
        o = V(!1),
        y = v(() => o.value ? 64 : 120),
        {
          scroll: n
        } = Ie("compare", y.value),
        d = () => {
          n()
        };
      return te(async () => {
        await se(), t.isCompare && setTimeout(d, 500)
      }), D(a => {
        o.value = !a
      }, "isDesktop"), (a, h) => (l(), _("div", {
        id: "finishing",
        class: s(a.$style.FinishingBlock)
      }, [t.finishingSpecs?.length ? (l(), w(is, {
        key: 0,
        type: t.type,
        title: t.finishingTitle,
        "compare-label": t.compareLabel,
        lot: t.lot,
        "finishing-specs": t.finishingSpecs,
        "current-view": t.currentView,
        "current-finishing": t.currentFinishing,
        "current-color": t.currentColor,
        "back-id": t.backId,
        "is-project": t.isProject,
        "next-id": t.nextId,
        onChangeFinishing: h[0] || (h[0] = C => c("changeFinishing", C)),
        onSelectColor: h[1] || (h[1] = C => c("selectColor", C)),
        onGotoCompare: d,
        onBack: h[2] || (h[2] = C => c("back", C)),
        onNext: h[3] || (h[3] = C => c("next", C))
      }, null, 8, ["type", "title", "compare-label", "lot", "finishing-specs", "current-view", "current-finishing", "current-color", "back-id",
        "is-project", "next-id"
      ])) : f("", !0), i("div", {
        id: "compare",
        class: s(a.$style.compareBlock)
      }, [t.compareFinishingSpecs?.length ? (l(), w(Os, {
        key: 0,
        class: s([a.$style.compare, a.$style._desktop]),
        type: t.type,
        title: t.compareTitle,
        "is-project": t.isProject,
        list: t.compareFinishingSpecs,
        "current-finishing": t.currentFinishing,
        onChangeFinishing: h[4] || (h[4] = C => c("changeFinishing", C))
      }, null, 8, ["class", "type", "title", "is-project", "list", "current-finishing"])) : f("", !0), t.compareFinishingSpecs?.length ? (l(), w(
        lo, {
          key: 1,
          class: s([a.$style.compare, a.$style._mobile]),
          type: t.type,
          title: t.compareTitle,
          "is-project": t.isProject,
          list: t.compareFinishingSpecs,
          "current-finishing": t.currentFinishing,
          onChangeFinishing: h[5] || (h[5] = C => c("changeFinishing", C))
        }, null, 8, ["class", "type", "title", "is-project", "list", "current-finishing"])) : f("", !0)], 2)], 2))
    }
  }),
  io = "_FinishingBlock_bcle9_15",
  ao = "_compareBlock_bcle9_19",
  ro = "_compare_bcle9_19",
  co = "__mobile_bcle9_26",
  uo = "__desktop_bcle9_34",
  _o = {
    FinishingBlock: io,
    compareBlock: ao,
    compare: ro,
    _mobile: co,
    _desktop: uo
  },
  po = {
    $style: _o
  },
  pi = H(no, [
    ["__cssModules", po]
  ]),
  mo = ["innerHTML"],
  go = ["innerHTML"],
  fo = "Назад",
  vo = "Продолжить",
  yo = "Узнать подробнее",
  ho = E({
    __name: "SmarthouseBlock",
    props: {
      lot: {
        default: null
      },
      data: {},
      backId: {
        default: null
      },
      nextId: {
        default: null
      },
      reversed: {
        type: Boolean,
        default: !1
      },
      currentView: {},
      isProject: {
        type: Boolean,
        default: !1
      }
    },
    emits: ["openConstructor", "next", "back"],
    setup(p, {
      emit: r
    }) {
      const t = p,
        c = r,
        o = pe(),
        y = V(!1),
        n = V(!1),
        d = v(() => [{
          [o._reversed]: t.reversed
        }]),
        a = v(() => {
          const T = t.lot;
          return T ? Ze(T).price > 0 : !1
        }),
        h = v(() => t.reversed ? yo : vo),
        C = v(() => t.reversed ? y.value ? S.Medium : S.Large : n.value ? S.Medium : S.Large),
        M = () => {
          if (t.reversed) {
            c("openConstructor", {
              id: t.currentView
            });
            return
          }
          t.nextId !== null && c("next", t.nextId)
        },
        g = T => T.description ? "mobile:100vw tablet:100vw laptop:583px desktop:583px" : "mobile:100vw tablet:100vw laptop:285px desktop:285px";
      return D(T => {
        y.value = !T
      }, "isDesktop"), D(T => {
        n.value = !!T
      }, "isMobile"), (T, $) => {
        const k = Q,
          b = oe;
        return l(), _("div", {
          class: s([e(o).SmarthouseBlock, e(d)])
        }, [i("div", {
          class: s(e(o).info)
        }, [i("div", {
          class: s(e(o).head)
        }, [i("p", {
          class: s(e(o).title)
        }, F(t.data.title), 3), i("p", {
          class: s(e(o).price)
        }, F(`+ ${t.data.price} ₽`), 3)], 2), i("p", {
          class: s(e(o).description)
        }, F(t.data.description), 3), i("div", {
          class: s(e(o).footer)
        }, [!t.reversed && e(a) ? (l(), w(Pe, {
          key: 0,
          lot: t.lot,
          discount: t.lot.discount,
          type: "short"
        }, null, 8, ["lot", "discount"])) : f("", !0), i("div", {
          class: s(e(o).buttons)
        }, [t.backId !== null && !t.reversed ? (l(), w(k, {
          key: 0,
          class: s(e(o).back),
          theme: e(O).Light,
          "full-width": t.isProject,
          color: e(G).Tertiary,
          size: e(C),
          onClick: $[0] || ($[0] = u => c("back", t.backId))
        }, {
          default: P(() => [K(F(fo))]),
          _: 1
        }, 8, ["class", "theme", "full-width", "color", "size"])) : f("", !0), t.isProject ? f("", !0) : (l(), w(k, {
          key: 1,
          theme: e(O).Grey,
          color: e(G).Secondary,
          size: e(C),
          "full-width": "",
          onClick: M
        }, {
          default: P(() => [K(F(e(h)), 1)]),
          _: 1
        }, 8, ["theme", "color", "size"]))], 2)], 2)], 2), i("div", {
          class: s(e(o).content)
        }, [(l(!0), _(I, null, N(t.data.cards, u => (l(), _("div", {
          key: u.id,
          class: s([e(o).card, {
            [e(o)._wide]: u.description
          }])
        }, [u.image ? (l(), _("div", {
          key: 0,
          class: s(e(o).background)
        }, [j(b, {
          class: s([e(o).image, e(o)._desktop]),
          sizes: g(u),
          image: u.image,
          alt: u.title,
          "no-preview": ""
        }, null, 8, ["class", "sizes", "image", "alt"]), j(b, {
          class: s([e(o).image, e(o)._mobile]),
          sizes: "mobile:100vw tablet:100vw laptop:64px desktop:64px",
          image: u.image_adaptive,
          alt: u.title,
          "no-preview": ""
        }, null, 8, ["class", "image", "alt"])], 2)) : f("", !0), i("div", {
          class: s(e(o).text)
        }, [i("div", {
          class: s(e(o).cardTitle),
          innerHTML: u.title
        }, null, 10, mo), u.description ? (l(), _("div", {
          key: 0,
          class: s(e(o).cardDescription),
          innerHTML: u.description
        }, null, 10, go)) : f("", !0)], 2)], 2))), 128))], 2)], 2)
      }
    }
  }),
  $o = "_SmarthouseBlock_fe44d_15",
  bo = "__reversed_fe44d_30",
  ko = "_head_fe44d_40",
  Co = "_info_fe44d_61",
  wo = "_content_fe44d_77",
  To = "_card_fe44d_85",
  Lo = "_image_fe44d_86",
  Mo = "_footer_fe44d_107",
  So = "_title_fe44d_161",
  Ao = "_description_fe44d_188",
  zo = "_price_fe44d_196",
  Bo = "_buttons_fe44d_249",
  Vo = "_back_fe44d_265",
  Fo = "__wide_fe44d_299",
  Po = "_cardTitle_fe44d_318",
  qo = "_cardDescription_fe44d_330",
  jo = "_background_fe44d_354",
  Io = "__mobile_fe44d_372",
  Eo = "__desktop_fe44d_384",
  Ho = "_text_fe44d_397",
  Ro = {
    SmarthouseBlock: $o,
    _reversed: bo,
    head: ko,
    info: Co,
    content: wo,
    card: To,
    image: Lo,
    footer: Mo,
    title: So,
    description: Ao,
    price: zo,
    buttons: Bo,
    back: Vo,
    _wide: Fo,
    cardTitle: Po,
    cardDescription: qo,
    background: jo,
    _mobile: Io,
    _desktop: Eo,
    text: Ho
  },
  Oo = {
    $style: Ro
  },
  mi = H(ho, [
    ["__cssModules", Oo]
  ]),
  Do = {
    class: "container"
  },
  No = {
    class: "container"
  },
  Uo = "Заказать консультацию",
  Wo = E({
    __name: "LotConstructorModal",
    props: {
      modelValue: {
        type: Boolean,
        default: !1
      },
      isCompare: {
        type: Boolean,
        default: !1
      },
      viewSpecs: {
        default: () => []
      },
      currentView: {
        default: 0
      },
      lot: {
        default: null
      },
      mortgagePrice: {
        default: 0
      },
      isProject: {
        type: Boolean,
        default: !1
      }
    },
    emits: ["close", "changeFinishing", "selectColor", "changePaymentMethod", "changeView", "next", "back"],
    setup(p, {
      emit: r
    }) {
      const t = p,
        c = r,
        o = V(!1),
        y = V(!1),
        n = {
          title: "Конструктор квартиры",
          align: "bottom",
          animation: "slide_bottom",
          swipeClose: !0,
          isClose: !1,
          isCloseFooter: !0
        },
        d = v(() => t.viewSpecs.length ? t.viewSpecs.find(b => b.value === t.currentView) ?? t.viewSpecs[0] : null),
        a = v(() => o.value ? S.Medium : S.Large),
        h = v(() => o.value ? S.Medium : S.LMedium),
        C = v(() => o.value ? 64 : 120),
        M = v(() => !!y.value),
        {
          scroll: g
        } = Ie("constructor-modal", C.value),
        T = v(() => t.viewSpecs?.[0]?.value ?? 0),
        $ = b => {
          const u = typeof b == "number" ? b : T.value;
          c("changeView", u), g()
        };
      _e(() => t.modelValue, b => {
        b ? Ke() : be()
      }), D(b => {
        o.value = !!b
      }, "isMobile"), D(b => {
        y.value = !!b
      }, "isTablet"), me(() => {
        t.modelValue && be()
      });
      const k = v(() => {
        const b = d.value;
        if (!b) return {};
        const u = b.props ?? {},
          B = u.defaultValues ?? {},
          R = Number(t.mortgagePrice ?? 0);
        return {
          ...u,
          mortgagePrice: R,
          defaultValues: {
            ...B,
            price: R
          }
        }
      });
      return (b, u) => {
        const B = Me,
          R = Fe,
          J = ne,
          Y = Q;
        return l(), w(Ve, {
          "model-value": t.modelValue,
          animation: "scale",
          align: "center",
          "onUpdate:modelValue": u[9] || (u[9] = q => c("close", !1))
        }, {
          default: P(() => [j(We, {
            "is-close": !1
          }, {
            default: P(() => [i("div", {
              id: "constructor-modal",
              class: s(b.$style.LotConstructorModal)
            }, [i("div", Do, [i("div", {
              class: s(b.$style.head)
            }, [i("div", No, [i("div", {
              class: s(b.$style.wrapper)
            }, [t.viewSpecs.length ? (l(), w(B, {
              key: 0,
              class: s(b.$style.tabs),
              "model-value": t.currentView,
              specs: t.viewSpecs,
              size: e(S).Medium,
              "full-width": e(M),
              "bg-color": "white",
              border: "",
              "onUpdate:modelValue": u[0] || (u[0] = q => $(q))
            }, null, 8, ["class", "model-value", "specs", "size", "full-width"])) : f("", !0), t.viewSpecs.length ? (
              l(), w(R, {
                key: 1,
                class: s(b.$style.select),
                specs: t.viewSpecs,
                "model-value": t.currentView,
                "mobile-modal": e(o),
                "modal-params": n,
                size: e(S).Small,
                "reset-label": "",
                "aria-label": "Вид",
                required: "",
                "onUpdate:modelValue": u[1] || (u[1] = q => $(q))
              }, null, 8, ["class", "specs", "model-value", "mobile-modal", "size"])) : f("", !0), i("div", {
              class: s(b.$style.buttons)
            }, [j(ue, {
              class: s(b.$style.callback),
              size: e(S).Large,
              "full-width": ""
            }, {
              default: P(() => [K(F(Uo))]),
              _: 1
            }, 8, ["class", "size"]), j(Y, {
              class: s(b.$style.close),
              theme: e(O).Light,
              color: e(G).Tertiary,
              size: e(a),
              equal: "",
              "aria-label": "Закрыть",
              onClick: u[2] || (u[2] = q => c("close", !1))
            }, {
              default: P(() => [j(J, {
                name: "close",
                size: e(h)
              }, null, 8, ["size"])]),
              _: 1
            }, 8, ["class", "theme", "color", "size"])], 2)], 2)])], 2), e(d) ? (l(), _("div", {
              key: 0,
              class: s([b.$style.content, {
                [b.$style._project]: t.isProject
              }])
            }, [(l(), w(Se(e(d).component), X({
              key: `spec-${e(d).value}-price-${t.mortgagePrice}`,
              "is-compare": t.isCompare
            }, e(k), {
              onChangeFinishing: u[3] || (u[3] = q => c("changeFinishing", q)),
              onSelectColor: u[4] || (u[4] = q => c("selectColor", q)),
              onChangePaymentMethod: u[5] || (u[5] = q => c("changePaymentMethod", q)),
              onBack: u[6] || (u[6] = q => c("back", q)),
              onNext: u[7] || (u[7] = q => c("next", q)),
              onClose: u[8] || (u[8] = q => c("close", q))
            }), null, 16, ["is-compare"]))], 2)) : f("", !0)])], 2)]),
            _: 1
          })]),
          _: 1
        }, 8, ["model-value"])
      }
    }
  }),
  Ko = "_LotConstructorModal_19zgd_15",
  Go = "_head_19zgd_20",
  Yo = "_wrapper_19zgd_39",
  Jo = "_buttons_19zgd_57",
  Qo = "_callback_19zgd_75",
  Zo = "_close_19zgd_80",
  Xo = "_content_19zgd_84",
  xo = "__project_19zgd_97",
  el = "_tabs_19zgd_112",
  tl = "_select_19zgd_122",
  sl = {
    LotConstructorModal: Ko,
    head: Go,
    wrapper: Yo,
    buttons: Jo,
    callback: Qo,
    close: Zo,
    content: Xo,
    _project: xo,
    tabs: el,
    select: tl
  },
  ol = {
    $style: sl
  },
  gi = H(Wo, [
    ["__cssModules", ol]
  ]),
  ll = {
    id: 2,
    title: "Наши смыслы — в уникальных подходах",
    image: "",
    is_story: !0,
    size: 0,
    order: 2
  },
  fi = {
    title: "Online-трансляция",
    description: "Наблюдайте за процессом <br> стройки в прямом эфире"
  },
  nl = ["innerHTML"],
  il = "Наши смыслы — в уникальных подходах",
  al = E({
    __name: "AdvantageStoryCard",
    props: {
      card: {},
      stories: {}
    },
    setup(p) {
      const r = V(S.Large),
        t = V(null),
        c = V(3),
        o = Ae("promoCursorAnimated", void 0);

      function y() {
        t.value?.openStories(0)
      }
      return D(n => {
        n === "desktop" ? (r.value = S.Large, c.value = 3) : n === "mobile" ? r.value = S.Small : (r.value = S.Medium, c.value = 4)
      }, "device"), (n, d) => {
        const a = ne,
          h = Q;
        return l(), _("article", {
          class: s(n.$style.AdvantageStoryCard),
          onClick: y
        }, [i("div", {
          class: s(n.$style.content)
        }, [p.card.title ? (l(), _("div", {
          key: 0,
          class: s(n.$style.title),
          innerHTML: p.card.title
        }, null, 10, nl)) : f("", !0), p.stories?.length ? (l(), _("div", {
          key: 1,
          class: s(n.$style.bottom)
        }, [j(st, {
          ref_key: "storiesRef",
          ref: t,
          class: s(n.$style.stories),
          list: p.stories,
          size: e(S).Small,
          "visible-items": e(c),
          title: il
        }, null, 8, ["class", "list", "size", "visible-items"]), j(h, {
          class: s(n.$style.button),
          size: e(r),
          color: e(G).Tertiary,
          theme: e(O).Grey,
          "aria-label": "Подробнее",
          equal: ""
        }, {
          default: P(() => [j(a, {
            name: "arrow-right-fill",
            size: "custom"
          })]),
          _: 1
        }, 8, ["class", "size", "color", "theme"])], 2)) : f("", !0)], 2), e(o) ? (l(), w(ot, {
          key: 0
        })) : f("", !0)], 2)
      }
    }
  }),
  rl = "_AdvantageStoryCard_1rp9h_15",
  cl = "_content_1rp9h_35",
  dl = "_title_1rp9h_43",
  ul = "_bottom_1rp9h_59",
  _l = {
    AdvantageStoryCard: rl,
    content: cl,
    title: dl,
    bottom: ul
  },
  pl = {
    $style: _l
  },
  ml = H(al, [
    ["__cssModules", pl]
  ]),
  gl = ["innerHTML"],
  fl = ["innerHTML"],
  vl = E({
    __name: "AdvantageTitleCard",
    props: {
      title: {},
      image: {},
      number: {}
    },
    setup(p) {
      const r = p;
      return (t, c) => {
        const o = oe;
        return l(), _("article", {
          class: s(t.$style.AdvantageTitleCard)
        }, [r?.image ? (l(), w(o, {
          key: 0,
          image: r.image,
          "no-lazy": "",
          sizes: "mobile:100vw tablet:100vw laptop:100vw desktop:100vw",
          alt: r?.title || "Изображение",
          class: s(t.$style.image)
        }, null, 8, ["image", "alt", "class"])) : f("", !0), i("div", {
          class: s(t.$style.content)
        }, [r.title ? (l(), _("div", {
          key: 0,
          class: s(t.$style.title),
          innerHTML: r.title
        }, null, 10, gl)) : f("", !0), r.number ? (l(), _("div", {
          key: 1,
          class: s(t.$style.number),
          innerHTML: r.number
        }, null, 10, fl)) : f("", !0)], 2)], 2)
      }
    }
  }),
  yl = "_AdvantageTitleCard_1r94h_15",
  hl = "_content_1r94h_41",
  $l = "_image_1r94h_64",
  bl = "_title_1r94h_72",
  kl = "_number_1r94h_96",
  Cl = {
    AdvantageTitleCard: yl,
    content: hl,
    image: $l,
    title: bl,
    number: kl
  },
  wl = {
    $style: Cl
  },
  Tl = H(vl, [
    ["__cssModules", wl]
  ]),
  Ll = ["innerHTML"],
  Ml = E({
    __name: "AdvantageUniqSlides",
    props: {
      card: {}
    },
    setup(p) {
      const r = p,
        t = de("sliderRef"),
        c = de("navigationRef"),
        o = {
          slidesPerView: 1,
          spaceBetween: 12
        },
        y = v(() => r.card.card_sides ?? []),
        n = v(() => {
          const $ = y.value || [];
          if (!$.length) return [];
          const k = $.findIndex(u => u.side === "our");
          return k === -1 ? $ : [$[k], ...$.slice(0, k), ...$.slice(k + 1)]
        }),
        d = v(() => n.value?.[0]),
        a = v(() => n.value?.[1]),
        h = v(() => (r.card.sides_items ?? []).map(k => ({
          left: {
            title: k.title,
            description: k.answer_our
          },
          right: {
            title: k.title,
            description: k.answer_other
          }
        }))),
        C = v(() => [{
          key: "left",
          title: d.value?.title ?? "",
          sideKey: "left",
          colClass: "_left"
        }, {
          key: "right",
          title: a.value?.title ?? "",
          sideKey: "right",
          colClass: "_right"
        }]),
        {
          activeIndex: M,
          handleInitSlider: g,
          destroySlider: T
        } = qe(Be(() => h.value), {
          sliderRef: t,
          navigationRef: c
        }, o);
      return te(async () => {
        await se(), g()
      }), me(() => {
        T()
      }), ($, k) => {
        const b = ne;
        return l(), _("div", {
          class: s($.$style.AdvantageUniqSlides)
        }, [i("div", {
          class: s($.$style.AdvantageUniqueCard)
        }, [i("div", {
          class: s($.$style.header)
        }, [p.card.title ? (l(), _("h3", {
          key: 0,
          class: s($.$style.title)
        }, F(p.card.title_card), 3)) : f("", !0)], 2), i("div", {
          ref_key: "sliderRef",
          ref: t,
          class: s(["swiper-container", $.$style.slider, $.$style.card])
        }, [i("div", {
          class: s([$.$style.cardWrap, "swiper-wrapper"])
        }, [(l(!0), _(I, null, N(e(C), u => (l(), _("div", {
          key: u.key,
          class: s(["swiper-slide", [$.$style.col, $.$style[u.colClass]]])
        }, [u.key === "left" ? (l(), w(b, {
          key: 0,
          class: s($.$style.icon),
          size: "custom",
          name: "zhelezno-logo"
        }, null, 8, ["class"])) : f("", !0), i("div", {
          class: s($.$style.colHead)
        }, [i("div", {
          class: s($.$style.colName)
        }, F(u.title), 3)], 2), (l(!0), _(I, null, N(e(h), (B, R) => (l(), _("div", {
          key: `${u.key}-${R}`,
          class: s($.$style.row)
        }, [B[u.sideKey]?.title ? (l(), _("div", {
          key: 0,
          class: s($.$style.rowTitle)
        }, F(B[u.sideKey].title), 3)) : f("", !0), B[u.sideKey]?.description ? (l(), _("div", {
          key: 1,
          class: s($.$style.rowText),
          innerHTML: B[u.sideKey].description
        }, null, 10, Ll)) : f("", !0)], 2))), 128))], 2))), 128))], 2)], 2)], 2), e(y)?.length > 1 ? (l(), w(je, {
          key: 0,
          "slides-length": e(y)?.length,
          "current-index": e(M),
          theme: "dark",
          min: 0,
          max: e(y)?.length - 1,
          class: s($.$style.bullets)
        }, null, 8, ["slides-length", "current-index", "max", "class"])) : f("", !0)], 2)
      }
    }
  }),
  Sl = "_AdvantageUniqSlides_l83cq_15",
  Al = "_title_l83cq_19",
  zl = "_col_l83cq_27",
  Bl = "__right_l83cq_33",
  Vl = "_rowTitle_l83cq_37",
  Fl = "_row_l83cq_37",
  Pl = "__left_l83cq_43",
  ql = "_colHead_l83cq_55",
  jl = "_colName_l83cq_59",
  Il = "_rowText_l83cq_76",
  El = "_icon_l83cq_92",
  Hl = "_bullets_l83cq_103",
  Rl = {
    AdvantageUniqSlides: Sl,
    title: Al,
    col: zl,
    _right: Bl,
    rowTitle: Vl,
    row: Fl,
    _left: Pl,
    colHead: ql,
    colName: jl,
    rowText: Il,
    icon: El,
    bullets: Hl
  },
  Ol = {
    $style: Rl
  },
  Dl = H(Ml, [
    ["__cssModules", Ol]
  ]),
  Nl = ["innerHTML"],
  Ul = ["innerHTML"],
  Wl = E({
    __name: "AdvantageUniqueCard",
    props: {
      card: {}
    },
    setup(p) {
      const r = p,
        t = v(() => r.card.card_sides ?? []),
        c = v(() => t.value?.[0]),
        o = v(() => t.value?.[1]),
        y = v(() => (r.card.sides_items ?? []).map(d => ({
          left: {
            title: d.title,
            description: d.answer_other
          },
          right: {
            title: d.title,
            description: d.answer_our
          }
        })));
      return (n, d) => {
        const a = ne;
        return l(), _("article", {
          class: s(n.$style.AdvantageUniqueCard)
        }, [i("div", {
          class: s(n.$style.header)
        }, [p.card.title_card ? (l(), _("div", {
          key: 0,
          class: s(n.$style.title)
        }, F(p.card.title_card), 3)) : f("", !0)], 2), i("div", {
          class: s(n.$style.cardWrap)
        }, [i("div", {
          class: s(n.$style.card)
        }, [i("div", {
          class: s(n.$style.colHeadRow)
        }, [i("div", {
          class: s([n.$style.colHead, n.$style._left])
        }, [i("div", {
          class: s(n.$style.colName)
        }, F(e(c).title), 3)], 2), i("div", {
          class: s([n.$style.colHead, n.$style._right])
        }, [e(o).title ? (l(), w(a, {
          key: 0,
          class: s(n.$style.icon),
          size: "custom",
          name: "zhelezno-logo"
        }, null, 8, ["class"])) : f("", !0), i("div", {
          class: s(n.$style.colName)
        }, F(e(o).title), 3)], 2)], 2), i("div", {
          class: s(n.$style.rightBg),
          "aria-hidden": "true"
        }, null, 2), (l(!0), _(I, null, N(e(y), (h, C) => (l(), _("div", {
          key: C,
          class: s([n.$style.rowWrap, C === 0 ? n.$style.rowFirst : ""])
        }, [i("div", {
          class: s([n.$style.colCell, n.$style._left])
        }, [h.left?.title ? (l(), _("div", {
          key: 0,
          class: s(n.$style.rowTitle)
        }, F(h.left.title), 3)) : f("", !0), h.left?.description ? (l(), _("div", {
          key: 1,
          class: s(n.$style.rowText),
          innerHTML: h.left.description
        }, null, 10, Nl)) : f("", !0)], 2), i("div", {
          class: s([n.$style.colCell, n.$style._right])
        }, [h.right?.title ? (l(), _("div", {
          key: 0,
          class: s(n.$style.rowTitle)
        }, F(h.right.title), 3)) : f("", !0), h.right?.description ? (l(), _("div", {
          key: 1,
          class: s(n.$style.rowText),
          innerHTML: h.right.description
        }, null, 10, Ul)) : f("", !0)], 2)], 2))), 128))], 2)], 2)], 2)
      }
    }
  }),
  Kl = "_AdvantageUniqueCard_4kkqs_15",
  Gl = "_title_4kkqs_29",
  Yl = "_card_4kkqs_46",
  Jl = "_colHeadRow_4kkqs_53",
  Ql = "_colHead_4kkqs_53",
  Zl = "_colName_4kkqs_65",
  Xl = "_rowWrap_4kkqs_72",
  xl = "_colCell_4kkqs_103",
  en = "__left_4kkqs_117",
  tn = "_rowTitle_4kkqs_117",
  sn = "_row_4kkqs_72",
  on = "__right_4kkqs_124",
  ln = "_rowText_4kkqs_149",
  nn = "_icon_4kkqs_165",
  an = "_rightBg_4kkqs_182",
  rn = "_cardWrap_4kkqs_201",
  cn = {
    AdvantageUniqueCard: Kl,
    title: Gl,
    card: Yl,
    colHeadRow: Jl,
    colHead: Ql,
    colName: Zl,
    rowWrap: Xl,
    colCell: xl,
    _left: en,
    rowTitle: tn,
    row: sn,
    _right: on,
    rowText: ln,
    icon: nn,
    rightBg: an,
    cardWrap: rn
  },
  dn = {
    $style: cn
  },
  un = H(Wl, [
    ["__cssModules", dn]
  ]),
  _n = ["id"],
  pn = E({
    __name: "AdvantagesList",
    props: {
      data: {},
      observerOptions: {
        default: void 0
      }
    },
    emits: ["close"],
    setup(p) {
      const r = p,
        {
          scrollRef: t,
          onScroll: c,
          updateHasScroll: o
        } = Xe(),
        y = v(() => r.data ?? []),
        n = d => String(d + 1).padStart(2, "0");
      return (d, a) => {
        const h = ce("intersect"),
          C = ce("resize");
        return ee((l(), _("div", {
          ref_key: "scrollRef",
          ref: t,
          class: s([d.$style.AdvantagesList, "container", "custom-scrollbar"]),
          onScrollPassive: a[0] || (a[0] = (...M) => e(c) && e(c)(...M))
        }, [i("div", {
          class: s(d.$style.cards)
        }, [(l(!0), _(I, null, N(e(y), (M, g) => (l(), _("div", {
          key: `group-${M.id}`,
          class: s(d.$style.groupWrapper)
        }, [ee(i("div", {
          id: `id-${String(M.id)}`,
          class: s(d.$style.groupAnchor),
          "aria-hidden": "true"
        }, null, 10, _n), [
          [h, r.observerOptions]
        ]), M?.card_sides?.length ? f("", !0) : (l(), w(Tl, {
          key: 0,
          title: M.title,
          number: n(g),
          class: s(d.$style.card),
          image: M.image ?? ""
        }, null, 8, ["title", "number", "class", "image"])), M?.card_sides?.length ? (l(), w(un, {
          key: 1,
          card: M,
          class: s([d.$style.containerCard, d.$style.desktopOnly])
        }, null, 8, ["card", "class"])) : f("", !0), M?.card_sides?.length ? (l(), w(Dl, {
          key: 2,
          card: M,
          class: s(d.$style.tabletOnly)
        }, null, 8, ["card", "class"])) : (l(!0), _(I, {
          key: 3
        }, N(M.blocks, (T, $) => (l(), w(it, {
          key: `card-${M.id}-${$}`,
          title: T?.title,
          description: T?.description,
          images: T?.images,
          class: s([d.$style.containerCard, d.$style.cardAdvantage])
        }, null, 8, ["title", "description", "images", "class"]))), 128))], 2))), 128))], 2)], 34)), [
          [C, e(o)]
        ])
      }
    }
  }),
  mn = "_AdvantagesList_ec5he_15",
  gn = "_cards_ec5he_26",
  fn = "_card_ec5he_26",
  vn = "_containerCard_ec5he_46",
  yn = "_cardAdvantage_ec5he_62",
  hn = "_groupWrapper_ec5he_76",
  $n = "_groupAnchor_ec5he_80",
  bn = "_desktopOnly_ec5he_90",
  kn = "_tabletOnly_ec5he_94",
  Cn = {
    AdvantagesList: mn,
    cards: gn,
    card: fn,
    containerCard: vn,
    cardAdvantage: yn,
    groupWrapper: hn,
    groupAnchor: $n,
    desktopOnly: bn,
    tabletOnly: kn
  },
  wn = {
    $style: Cn
  },
  Tn = H(pn, [
    ["__cssModules", wn]
  ]),
  Ln = E({
    __name: "AdvantagesModal",
    props: {
      initialTab: {},
      advantages: {}
    },
    emits: ["close"],
    setup(p) {
      const r = p,
        t = v(() => r.advantages?.length ? r.advantages?.map(c => ({
          label: c?.tab_title,
          value: `id-${String(c.id)}`
        })) : []);
      return (c, o) => (l(), w(nt, {
        class: s(c.$style.AdvantagesModal),
        "tabs-specs": e(t),
        "initial-tab": p.initialTab,
        onClose: o[0] || (o[0] = y => c.$emit("close"))
      }, {
        default: P(({
          observerOptions: y
        }) => [j(Tn, {
          data: p.advantages,
          "observer-options": y
        }, null, 8, ["data", "observer-options"])]),
        _: 1
      }, 8, ["class", "tabs-specs", "initial-tab"]))
    }
  }),
  Mn = "_AdvantagesModal_1elne_15",
  Sn = {
    AdvantagesModal: Mn
  },
  An = {
    $style: Sn
  },
  zn = H(Ln, [
    ["__cssModules", An]
  ]),
  Bn = {
    key: 0,
    class: "container"
  },
  re = "Преимущества",
  Le = "Online-экскурсия по проекту",
  Vn = E({
    __name: "Advantages",
    props: {
      project: {},
      stories: {},
      projectAbout: {},
      isDetailLot: {
        type: Boolean,
        default: !1
      },
      viewSpecs: {},
      currentAdvantage: {},
      propertyAdvantages: {},
      isTour: {
        type: Boolean,
        default: !1
      }
    },
    emits: ["changeAdvantage"],
    setup(p, {
      emit: r
    }) {
      const t = p,
        c = r,
        o = V(!1),
        y = V(null),
        n = V(!1),
        d = V(!1),
        a = V(2),
        h = v(() => {
          const m = t?.projectAbout?.special_card ?? null;
          return m ? ie(m) : null
        });

      function C() {
        const m = t.projectAbout?.cards ?? [];
        if (m.length) return m.map(A => ({
          ...A,
          isProject: !0,
          isClickable: !0
        }));
        const L = t.propertyAdvantages ?? [];
        return L.length ? L.map(A => ({
          id: A.id,
          title: A.title,
          text: A.description,
          image: A.image ?? "",
          size: A.size,
          tab_title: A.title,
          isProject: !0,
          isClickable: !0
        })) : []
      }

      function M(m) {
        return m.map(L => ({
          id: L.id,
          title: L.title,
          image: L.image ?? "",
          size: L.size ?? 0,
          tab_title: L.title,
          blocks: [{
            title: L.title,
            description: L.description,
            order: 0,
            images: L.image ? [{
              id: L.id,
              order: 0,
              image: L.image
            }] : []
          }]
        }))
      }

      function g(m) {
        const L = h.value;
        if (!L) return m;
        const A = m.length >= 4 ? a.value : 1;
        return m.length >= A ? [...m.slice(0, A), L, ...m.slice(A)] : [...m, L]
      }

      function T(m) {
        if (n.value) return m.filter(A => !A.is_story);
        if (!m.length) return [];
        const L = ll;
        return [m[0], L, ...m.slice(1)]
      }
      const $ = v(() => {
          const m = g(C());
          return T(m)
        }),
        k = v(() => (t.projectAbout?.cards ?? []).filter(L => L.blocks?.length)),
        b = v(() => {
          if ((t.projectAbout?.cards ?? []).length) {
            const A = [...k.value],
              Z = h.value;
            return Z && (A.length >= 3 ? A.splice(3, 0, Z) : A.push(Z)), A.length ? A : null
          }
          const L = t.propertyAdvantages ?? [];
          return L.length ? M(L) : null
        }),
        u = v(() => t.projectAbout?.title && t.projectAbout?.description),
        B = v(() => t.viewSpecs.length ? t.viewSpecs.find(L => L.value === t.currentAdvantage)?.prepositional : ""),
        R = v(() => d.value ? S.Medium : S.Large),
        J = v(() => $.value?.length > 4);

      function Y(m) {
        y.value = `id-${String(m)}`, o.value = !0
      }

      function q() {
        o.value = !1, y.value = null
      }

      function ie(m) {
        return {
          id: 9999,
          title: m.title ?? "",
          text: m.description ?? "",
          image: m.image,
          size: m.size ?? 0,
          card_sides: m.card_sides ?? [],
          sides_items: m.sides_items ?? [],
          tab_title: m.tab_title ?? "",
          title_card: m.title_card ?? "",
          orange_card: m.orange_card,
          isProject: !0,
          isClickable: !0
        }
      }
      return D(m => {
        a.value = m === "desktop" || m === "mobile" ? 2 : 1, n.value = m === "mobile"
      }, "device"), D(m => {
        d.value = m
      }, "isMobileOrTablet"), (m, L) => (l(), _("section", {
        class: s(m.$style.Advantages)
      }, [t.isDetailLot ? (l(), _("div", Bn, [i("div", {
        class: s(m.$style.head)
      }, [t.viewSpecs?.length ? (l(), w(at, {
        key: 0,
        title: re,
        "title-mobile": re,
        "modal-title": re,
        specs: t.viewSpecs,
        label: e(B),
        value: t.currentAdvantage,
        size: e(S).Medium,
        "is-flex": "",
        "onUpdate:modelValue": L[0] || (L[0] = A => c("changeAdvantage", A))
      }, null, 8, ["specs", "label", "value", "size"])) : f("", !0), p.isTour ? (l(), w(ue, {
        key: 1,
        class: s([m.$style.form, m.$style._desktop]),
        "form-type": e(ke).tourOfTheProject,
        theme: e(O).Grey,
        "project-slug": p.project.slug,
        "init-project-slug": "",
        color: e(G).Secondary,
        size: e(R)
      }, {
        default: P(() => [K(F(Le))]),
        _: 1
      }, 8, ["class", "form-type", "theme", "project-slug", "color", "size"])) : f("", !0)], 2)])) : e(u) ? (l(), w(xe, {
        key: 1,
        title: p.projectAbout.title,
        description: p.projectAbout.description,
        class: s(m.$style.quote),
        "max-width": ""
      }, null, 8, ["title", "description", "class"])) : f("", !0), p.stories?.length ? (l(), w(lt, {
        key: 2,
        class: s([m.$style.stories, "container", m.$style._adaptive]),
        list: p.stories
      }, null, 8, ["class", "list"])) : f("", !0), e($)?.length ? (l(), w(et, {
        key: 3,
        class: s([m.$style.bento, "container"]),
        reverse: e(J),
        "is-project": "",
        size: e($)?.length,
        "is-animated-cursor": ""
      }, {
        default: P(() => [(l(!0), _(I, null, N(e($), A => (l(), _(I, {
          key: A.id
        }, [A.is_story ? (l(), w(ml, {
          key: 0,
          card: A,
          stories: p.stories
        }, null, 8, ["card", "stories"])) : (l(), w(tt, X({
          key: 1,
          id: A.id
        }, {
          ref_for: !0
        }, A, {
          card_with_form: !1,
          onOpenModal: Y
        }), null, 16, ["id"]))], 64))), 128))]),
        _: 1
      }, 8, ["class", "reverse", "size"])) : f("", !0), p.isTour ? (l(), _("div", {
        key: 4,
        class: s([m.$style.form, m.$style._mobile])
      }, [j(ue, {
        "form-type": e(ke).tourOfTheProject,
        theme: e(O).Grey,
        "project-slug": p.project.slug,
        "init-project-slug": "",
        color: e(G).Secondary,
        size: e(S).Small,
        "hit-area": "",
        "full-width": ""
      }, {
        default: P(() => [K(F(Le))]),
        _: 1
      }, 8, ["form-type", "theme", "project-slug", "color", "size"])], 2)) : f("", !0), e(b) ? (l(), w(Ve, {
        key: 5,
        "model-value": e(o),
        align: "top",
        "onUpdate:modelValue": L[1] || (L[1] = A => o.value = !1)
      }, {
        default: P(() => [j(zn, {
          "initial-tab": e(y),
          advantages: e(b),
          onClose: q
        }, null, 8, ["initial-tab", "advantages"])]),
        _: 1
      }, 8, ["model-value"])) : f("", !0)], 2))
    }
  }),
  Fn = "_Advantages_pjgkz_15",
  Pn = "_quote_pjgkz_29",
  qn = "_stories_pjgkz_43",
  jn = "__adaptive_pjgkz_43",
  In = "_head_pjgkz_58",
  En = "_form_pjgkz_77",
  Hn = "__mobile_pjgkz_77",
  Rn = "__desktop_pjgkz_81",
  On = {
    Advantages: Fn,
    quote: Pn,
    stories: qn,
    _adaptive: jn,
    head: In,
    form: En,
    _mobile: Hn,
    _desktop: Rn
  },
  Dn = {
    $style: On
  },
  vi = H(Vn, [
    ["__cssModules", Dn]
  ]);
export {
  vi as A, ui as C, pi as F, _i as L, mi as S, rt as a, gi as b, di as c, Ce as d, is as e, fi as f
};