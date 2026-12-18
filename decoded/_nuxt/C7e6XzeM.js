const __vite__mapDeps = (i, m = __vite__mapDeps, d = (m.f || (m.f = ["./BpcctabD.js", "./CPvxFMkp.js", "./DYg5hYBM.js", "./05mxoqqU.js", "./entry.Dqy4xDL9.css",
  "./BMM3Vo6i.js", "./C_kF9PTb.js", "./9svy7Ab5.js", "./DFbZ7N5D.js", "./BkaYJT2R.js", "./CoCZ-Ffj.js", "./VInfo.dLzQBk-2.css",
  "./VCheckbox.BB78zCeb.css", "./CkhpGIdL.js", "./BSLaN7Kk.js", "./VRating.ZwUQz1KC.css", "./C4ukvIDm.js", "./VTextArea.JNDl3XAo.css", "./Li5BTTQl.js",
  "./D-WPymRQ.js", "./BBpftny1.js", "./VFileUpload.DTAmwJ_g.css", "./CBzAmvCj.js", "./VFile.BnM2kgoz.css", "./CEhZRjgH.js", "./CdAr2hZX.js",
  "./BDPKx9dD.js", "./VSelect.Be6YuN6m.css", "./DqLUb6vT.js", "./BNnbVc4E.js", "./VTab.CkjZDvXk.css", "./VTabBar.CM0gReYU.css", "./BP6h3vKQ.js",
  "./DUAkSe4l.js", "./InputSearchResults.C1Gntf21.css", "./CetFCjsH.js", "./VScrollBox.tW3unK0o.css", "./B499eCia.js", "./VInput.B33AP4eM.css",
  "./BYvkOuQo.js", "./VCalendarPicker.Cvj_wgN-.css", "./BaseFormModal.C3uXTkOB.css", "./EmptySection.BF5NYXe8.css",
  "./MortgageCalculatorEmpty.D-nHEk3-.css"
]))) => i.map(i => d[i]);
import {
  d as G,
  R as le,
  a as Y,
  v as C,
  E as S,
  O as re,
  k as X,
  b as M,
  n,
  l as h,
  g as e,
  w as B,
  q as ne,
  o as r,
  s as A,
  t as y,
  bz as xe,
  h as i,
  z as Ie,
  at as Pe,
  i as q,
  f as F,
  e as l,
  c as P,
  F as K,
  G as ee,
  S as j,
  u as ce,
  M as Ye,
  p as Ke,
  aq as Qe,
  B as Ee,
  a2 as Je,
  W as Ze,
  aI as et,
  ae as he,
  bG as tt,
  I as we,
  H as _e,
  a3 as ge,
  K as Re,
  Z as Me,
  L as Ae,
  J as Ce,
  a1 as at,
  as as nt,
  U as st,
  V as ot
} from "./DYg5hYBM.js";
import {
  d as lt,
  s as rt
} from "./C2cQi9n_.js";
import {
  s as it,
  b as ct,
  E as ut
} from "./9svy7Ab5.js";
import {
  E as ye,
  u as dt,
  B as mt
} from "./C_kF9PTb.js";
import ft from "./E5uTuwRy.js";
import pt from "./D9SaPWtq.js";
import _t from "./BCMz2uo3.js";
import gt from "./UvsoLgVa.js";
import {
  _ as Ne
} from "./BMM3Vo6i.js";
import {
  L as yt
} from "./K1zWWdLc.js";
import bt from "./DGwxBnD3.js";
import vt from "./D6j7u_6g.js";
import {
  _ as kt
} from "./BCBCw00c.js";
import {
  T as $e
} from "./CCijRdYA.js";
import {
  P as ie
} from "./DjZMmgTU.js";
import ht from "./CEhZRjgH.js";
import Mt from "./BSx5z1MT.js";
import {
  p as Te
} from "./DFbZ7N5D.js";
import {
  u as Ct
} from "./BpfvUJn4.js";
import {
  u as $t,
  a as Tt
} from "./DKZjhNTj.js";
const $ = {
    FROM: "от",
    RATE: "Ставка",
    INITIAL_PAYMENT: "Первый взнос",
    CREDIT_AMOUNT: "Сумма кредита",
    PRICE: "Стоимость недвижимости",
    TERM: "Срок ипотеки",
    TERM_PREFIX: "до",
    TERM_POSTFIX: ["год", "года", "лет"],
    RUB: "₽",
    PER_MONTH: "₽/мес",
    MILLION: " млн ₽",
    THOUSAND: " тыс ₽",
    SHOW_OFFERS: "Подробнее о предложении",
    HIDE_OFFERS: "Скрыть предложения",
    CONSULTATION: "Заказать консультацию",
    LOAD_MORE: "Загрузить ещё",
    DISCLAIMER: "Ставки по ипотеке и расчёты ежемесячных платежей приведены для информации, не&nbsp;являются публичной офертой."
  },
  Bt = "Поделиться",
  St = "Ссылка скопирована",
  Lt = G({
    __name: "MortgageBtnsWrapper",
    props: {
      state: {},
      color: {
        default: Y.Tertiary
      },
      theme: {
        default: le.Grey
      }
    },
    emits: ["change"],
    setup(a, {
      emit: s
    }) {
      const t = a,
        o = s,
        {
          isCopied: d,
          copyTextToClipboard: k
        } = xe(),
        b = C(""),
        u = C(S.Large),
        m = Ie("fullUrl") || "",
        v = i(() => {
          const T = Pe(t.state.values);
          return `${m}?${T}`
        }),
        f = i(() => d.value ? St : Bt);

      function O() {
        const T = t.state?.specs?.order,
          I = t.state?.values?.order,
          p = T.find(w => w?.value === I);
        b.value = p?.label ?? T[0]?.label ?? ""
      }
      return re(() => t.state?.values?.order, () => O(), {
        immediate: !0
      }), X(T => {
        u.value = T ? S.Small : S.Large
      }, "isMobile"), (T, I) => {
        const p = ft,
          w = ne;
        return r(), M("div", {
          class: n(T.$style.adaptive)
        }, [h(p, {
          class: n([T.$style.order, T.$style._adaptive]),
          specs: t.state?.specs?.order,
          "model-value": t.state?.values?.order ?? t.state?.specs?.order[0].value,
          disabled: t.state.results.length <= 1,
          "button-props": {
            theme: a.theme,
            color: a.color,
            prefixIcon: "swap-vert",
            fullWidth: !0
          },
          "modal-params": {
            swipeClose: !0,
            isClose: !1,
            isFooter: !1,
            animation: "slide_bottom",
            title: "Сортировка",
            sizeOption: e(u),
            isCloseFooter: !0
          },
          "reset-label": "",
          "onUpdate:modelValue": I[0] || (I[0] = z => o("change", {
            order: z
          }))
        }, {
          default: B(() => [A(y(e(b)), 1)]),
          _: 1
        }, 8, ["class", "specs", "model-value", "disabled", "button-props", "modal-params"]), h(w, {
          size: "medium",
          color: t.color,
          "prefix-icon": e(d) ? "check" : "share",
          class: n(T.$style.btn),
          theme: t.theme,
          onClick: I[1] || (I[1] = () => e(k)(e(v)))
        }, {
          default: B(() => [A(y(e(f)), 1)]),
          _: 1
        }, 8, ["color", "prefix-icon", "class", "theme"])], 2)
      }
    }
  }),
  Ft = "_adaptive_1js4p_15",
  Ot = "_btn_1js4p_21",
  xt = "_order_1js4p_26",
  It = {
    adaptive: Ft,
    btn: Ot,
    order: xt
  },
  Pt = {
    $style: It
  },
  ze = q(Lt, [
    ["__cssModules", Pt]
  ]);

function pe(a, s) {
  return Math.round(a * s / 100)
}

function Be(a, s) {
  return Math.round(a / s * 100)
}

function Et(a, s) {
  return {
    min: pe(a, s.min),
    max: pe(a, s.max)
  }
}

function wt(a, s) {
  const {
    min: t,
    max: o
  } = a;
  if (!isFinite(t) || !isFinite(o) || !isFinite(s)) throw new TypeError("min, max и percent должны быть конечными числами");
  const d = Math.max(0, Math.min(1, s / 100));
  return Math.round(t + (o - t) * d)
}
const Rt = G({
    __name: "MortgageCalculatorFilter",
    props: {
      filter: {},
      filteredFacets: {},
      filtersCount: {},
      choicesProgramsList: {},
      isLotDetect: {
        type: Boolean
      },
      mortgageInfo: {},
      isLotConstructor: {
        type: Boolean
      },
      lot: {},
      backId: {},
      nextId: {},
      specialOffer: {},
      isSticky: {
        type: Boolean
      },
      isPriceEditable: {
        type: Boolean
      }
    },
    emits: ["change"],
    setup(a, {
      emit: s
    }) {
      const t = a,
        o = s,
        d = C(S.Medium),
        k = C(!1),
        b = i(() => t.filter.values.price || 0),
        u = i(() => ({
          min: t.filteredFacets?.initial_payment?.min || 0,
          max: t.filteredFacets?.initial_payment?.max || 0
        })),
        m = i(() => Et(b.value, u.value)),
        v = i(() => pe(b.value, t.filter.values.initial_payment) || u.value.min),
        f = C(Number(t.filter.values.term)),
        O = C(0);
      re(() => t.filter.values.initial_payment, () => {
        O.value = 0
      });
      const T = i(() => {
          const c = Number(t.filter.values.initial_payment);
          return Number.isFinite(c) ? c : null
        }),
        I = i(() => `${O.value||t.filter.values.initial_payment||u.value.min}%`),
        p = i(() => {
          const c = t.filter.specs?.category;
          return Array.isArray(c) ? c.map(_ => ({
            value: String(_?.value ?? ""),
            label: String(_?.label ?? ""),
            helper: String(_?.long_label ?? ""),
            long_label: String(_?.helper ?? "")
          })).filter(_ => _.value && _.long_label) : []
        }),
        w = i(() => {
          const c = t.filter.values?.category;
          return Array.isArray(c) ? c.map(String) : c === null || c === "" ? [] : [String(c)]
        });

      function z(c) {
        o("change", {
          initial_payment: Be(c.initial_payment, b.value)
        })
      }

      function H(c, _) {
        const N = new Set(w.value);
        _ ? N.add(c) : N.delete(c), o("change", {
          category: Array.from(N)
        })
      }

      function V(c) {
        O.value = 0, o("change", {
          initial_payment: c === null || c === "" ? u.value.min : Number(c)
        })
      }
      return X(c => {
        k.value = !c
      }, "isDesktop"), X(c => {
        d.value = c ? S.Small : S.Medium
      }, "isMobile"), (c, _) => {
        const N = pt,
          Q = _t,
          te = gt;
        return r(), M("div", {
          class: n(c.$style.MortgageCalculatorFilter)
        }, [a.isLotConstructor ? F("", !0) : (r(), M("div", {
          key: 0,
          class: n([c.$style.row, c.$style._price])
        }, [h(N, {
          label: e($).PRICE,
          name: "price",
          postfix: "₽",
          "dynamic-input-width": "",
          specs: a.filteredFacets.price,
          facets: a.filteredFacets.price,
          "value-min": Number(a.filter.values?.price),
          "show-label": "",
          disabled: !t.isPriceEditable,
          single: "",
          onChange: _[0] || (_[0] = x => o("change", x))
        }, null, 8, ["label", "specs", "facets", "value-min", "disabled"])], 2)), l("div", {
          class: n([c.$style.row, c.$style._payment])
        }, [h(N, {
          label: e($).INITIAL_PAYMENT,
          name: "initial_payment",
          specs: e(m),
          facets: e(m),
          "value-min": e(v),
          "right-text": e(I),
          postfix: "₽",
          "dynamic-input-width": "",
          single: "",
          onLazyChange: _[1] || (_[1] = x => O.value = e(Be)(x, e(b))),
          onChange: z
        }, null, 8, ["label", "specs", "facets", "value-min", "right-text"]), t.filter.specs.static_initial_payment?.length ? (r(), P(Q, {
          key: 0,
          class: n(c.$style.chips),
          size: "xs",
          theme: "light",
          color: "primary",
          "flex-wrap": "",
          "model-value": e(T),
          specs: t.filter.specs.static_initial_payment,
          facets: t.filter.facets?.static_deposit,
          multiple: !1,
          "onUpdate:modelValue": V
        }, null, 8, ["class", "model-value", "specs", "facets"])) : F("", !0)], 2), l("div", {
          class: n([c.$style.row, c.$style._term])
        }, [h(N, {
          label: e($).TERM,
          name: "term",
          prefixes: [e($).TERM_PREFIX],
          postfix: e(j)(e(f), [...e($).TERM_POSTFIX]),
          specs: a.filteredFacets.term,
          facets: a.filteredFacets.term,
          "value-min": Number(a.filter.values.term),
          "dynamic-input-width": "",
          single: "",
          onLazyChange: _[2] || (_[2] = x => f.value = x),
          onChange: _[3] || (_[3] = x => o("change", x))
        }, null, 8, ["label", "prefixes", "postfix", "specs", "facets", "value-min"])], 2), l("div", {
          class: n(c.$style.rootWrap)
        }, [(r(!0), M(K, null, ee(e(p), x => (r(), P(te, {
          key: x.value,
          "model-value": e(w).includes(x.value),
          class: n(c.$style.text),
          "false-info": x.helper || "",
          name: `category_${x.value}`,
          size: e(d),
          "onUpdate:modelValue": L => H(x.value, L)
        }, {
          falseLabel: B(() => [A(y(x.long_label), 1)]),
          _: 2
        }, 1032, ["model-value", "class", "false-info", "name", "size", "onUpdate:modelValue"]))), 128))], 2)], 2)
      }
    }
  }),
  At = "_programs_18ovr_15",
  Nt = "_row_18ovr_24",
  zt = "__price_18ovr_29",
  Vt = "__payment_18ovr_42",
  Dt = "__term_18ovr_50",
  Ut = "_rootWrap_18ovr_64",
  Wt = "_wrap_18ovr_75",
  qt = "_text_18ovr_80",
  Ht = "_price_18ovr_88",
  Xt = {
    programs: At,
    row: Nt,
    _price: zt,
    _payment: Vt,
    _term: Dt,
    rootWrap: Ut,
    wrap: Wt,
    text: qt,
    price: Ht
  },
  Gt = {
    $style: Xt
  },
  jt = q(Rt, [
    ["__cssModules", Gt]
  ]),
  Yt = "Назад",
  Kt = "Выбрать",
  Qt = G({
    __name: "FullPaymentFooter",
    props: {
      lot: {},
      data: {},
      backId: {
        default: null
      },
      nextId: {
        default: null
      }
    },
    emits: ["next", "back", "close"],
    setup(a, {
      emit: s
    }) {
      const t = a,
        o = s,
        d = C(!1),
        k = i(() => d.value ? S.Medium : S.Large);
      return X(b => {
        d.value = !!b
      }, "isMobile"), (b, u) => {
        const m = ne;
        return r(), M("div", {
          class: n(b.$style.FullPaymentFooter)
        }, [h(yt, {
          lot: t.lot,
          discount: t.lot.discount,
          type: "short"
        }, null, 8, ["lot", "discount"]), l("div", {
          class: n(b.$style.buttons)
        }, [t.backId !== null ? (r(), P(m, {
          key: 0,
          class: n(b.$style.back),
          theme: e(le).Light,
          color: e(Y).Tertiary,
          size: e(k),
          onClick: u[0] || (u[0] = v => o("back", t.backId))
        }, {
          default: B(() => [A(y(Yt))]),
          _: 1
        }, 8, ["class", "theme", "color", "size"])) : F("", !0), h(m, {
          theme: e(le).Grey,
          color: e(Y).Secondary,
          size: e(k),
          "full-width": "",
          onClick: u[1] || (u[1] = v => o("close", !1))
        }, {
          default: B(() => [A(y(Kt))]),
          _: 1
        }, 8, ["theme", "color", "size"])], 2)], 2)
      }
    }
  }),
  Jt = "_FullPaymentFooter_cpabc_15",
  Zt = "_buttons_cpabc_44",
  ea = "_back_cpabc_60",
  ta = {
    FullPaymentFooter: Jt,
    buttons: Zt,
    back: ea
  },
  aa = {
    $style: ta
  },
  na = q(Qt, [
    ["__cssModules", aa]
  ]),
  sa = ["innerHTML"],
  oa = G({
    __name: "MortgageCalculatorFilterBlock",
    props: {
      filter: {},
      filteredFacets: {},
      filtersCount: {},
      choicesProgramsList: {},
      isLotDetect: {
        type: Boolean
      },
      mortgageInfo: {},
      isLotConstructor: {
        type: Boolean,
        default: !1
      },
      lot: {
        default: null
      },
      backId: {
        default: null
      },
      nextId: {
        default: null
      },
      specialOffer: {
        default: null
      },
      isSticky: {
        type: Boolean,
        default: !1
      },
      isPriceEditable: {
        type: Boolean,
        default: !1
      }
    },
    emits: ["change", "reset", "delete", "next", "back", "close"],
    setup(a, {
      emit: s
    }) {
      const t = a,
        o = s,
        d = ce(),
        k = i(() => [{
          [d._sticky]: t.isSticky
        }]),
        b = i(() => ({
          mortgage_type: "base",
          initial_payment: t.filter?.values?.initial_payment ?? null,
          term: t.filter?.values?.term ?? null
        }));
      return (u, m) => (r(), M("div", {
        class: n([e(d).MortgageCalculatorFilterBlock, e(k)])
      }, [h(jt, {
        filter: a.filter,
        "is-lot-constructor": a.isLotConstructor,
        "is-price-editable": t.isPriceEditable,
        "filtered-facets": a.filteredFacets,
        class: n([e(d).filter, "containerMobile"]),
        onChange: m[0] || (m[0] = v => o("change", v))
      }, null, 8, ["filter", "is-lot-constructor", "is-price-editable", "filtered-facets", "class"]), l("div", {
        class: n([e(d).textInfo, "containerMobile"])
      }, [t.isLotConstructor ? F("", !0) : (r(), M("div", {
        key: 0,
        class: n(e(d).infoText),
        innerHTML: e($).DISCLAIMER
      }, null, 10, sa)), t.isLotConstructor ? F("", !0) : (r(), P(Ne, {
        key: 1,
        class: n(e(d).btn),
        size: e(S).Large,
        color: e(Y).Secondary,
        "form-type": e(ye).mortgage,
        "initial-data": e(b)
      }, {
        default: B(() => [A(y(e($).CONSULTATION), 1)]),
        _: 1
      }, 8, ["class", "size", "color", "form-type", "initial-data"])), t.isLotConstructor ? F("", !0) : (r(), P(ze, {
        key: 2,
        class: n(e(d).adaptive),
        state: a.filter,
        theme: e(le).Light,
        onChange: m[1] || (m[1] = v => o("change", v))
      }, null, 8, ["class", "state", "theme"])), t.isLotConstructor ? (r(), P(na, {
        key: 3,
        lot: t.lot,
        "next-id": t.nextId,
        "back-id": t.backId,
        onNext: m[2] || (m[2] = v => o("next", v)),
        onBack: m[3] || (m[3] = v => o("back", v)),
        onClose: m[4] || (m[4] = v => o("close", v))
      }, null, 8, ["lot", "next-id", "back-id"])) : F("", !0)], 2)], 2))
    }
  }),
  la = "_MortgageCalculatorFilterBlock_1eczp_15",
  ra = "__sticky_1eczp_21",
  ia = "_filter_1eczp_36",
  ca = "_btn_1eczp_51",
  ua = "_adaptive_1eczp_60",
  da = "_textInfo_1eczp_71",
  ma = "_infoText_1eczp_88",
  fa = {
    MortgageCalculatorFilterBlock: la,
    _sticky: ra,
    filter: ia,
    btn: ca,
    adaptive: ua,
    textInfo: da,
    infoText: ma
  },
  pa = {
    $style: fa
  },
  _a = q(oa, [
    ["__cssModules", pa]
  ]),
  ga = G({
    __name: "MortgageBankLogos",
    props: {
      logos: {},
      hiddenCount: {}
    },
    setup(a) {
      return (s, t) => {
        const o = Ke;
        return r(), M("div", {
          class: n(s.$style.MortgageBankLogos)
        }, [(r(!0), M(K, null, ee(a.logos, (d, k) => (r(), M("div", {
          key: d.id,
          class: n(s.$style.logo),
          style: Ye({
            zIndex: a.logos.length - k
          })
        }, [d.logo ? (r(), P(o, {
          key: 0,
          class: n(s.$style.image),
          image: d.logo,
          width: 500,
          contain: "",
          alt: "Лого банка"
        }, null, 8, ["class", "image"])) : F("", !0)], 6))), 128)), a.hiddenCount ? (r(), M("div", {
          key: 0,
          class: n([s.$style.logo, s.$style._hiddenLogoLength])
        }, " +" + y(a.hiddenCount), 3)) : F("", !0)], 2)
      }
    }
  }),
  ya = "_MortgageBankLogos_zy4t0_15",
  ba = "_logo_zy4t0_26",
  va = "__hiddenLogoLength_zy4t0_53",
  ka = "_image_zy4t0_77",
  ha = {
    MortgageBankLogos: ya,
    logo: ba,
    _hiddenLogoLength: va,
    image: ka
  },
  Ma = {
    $style: ha
  },
  Se = q(ga, [
    ["__cssModules", Ma]
  ]),
  Ca = "Ежемесячный платеж рассчитан на основании выбранных параметров и является справочным, подробности узнавайте в офисах продаж",
  $a = "Заказать консультацию",
  Ta = "Идеально подходит",
  Ba = G({
    __name: "MortgageBestOffer",
    props: {
      variant: {
        default: "body"
      },
      initialData: {
        default: void 0
      }
    },
    setup(a) {
      const s = a,
        t = ce(),
        {
          contactsInfo: o
        } = dt(),
        d = C(!1),
        k = C(S.Small),
        b = C(S.Medium),
        u = C(S.Medium);
      return X(m => {
        d.value = m !== "desktop", k.value = m === "mobile" ? S.Xs : S.Small, b.value = m === "mobile" ? S.Small : S.Medium, u.value = m === "mobile" ? S
          .Small : S.Medium
      }, "device"), (m, v) => {
        const f = kt;
        return s.variant === "tag" ? (r(), M("div", {
          key: 0,
          class: n(e(t).tag)
        }, [h(f, {
          "icon-before": "lightning",
          label: Ta,
          size: e(k),
          class: n(e(t).tagElement),
          "icon-size": e(b)
        }, null, 8, ["size", "class", "icon-size"])], 2)) : (r(), M("div", {
          key: 1,
          class: n(e(t).best)
        }, [l("div", {
          class: n(e(t).bestText),
          innerHTML: Ca
        }, null, 2), l("div", {
          class: n(e(t).bestBtn)
        }, [e(o)?.media_networks?.length ? (r(), P(Qe, {
          key: 0,
          list: e(o).media_networks,
          size: e(u)
        }, null, 8, ["list", "size"])) : F("", !0), h(Ne, {
          size: e(u),
          "full-width": e(d),
          "form-type": e(ye).mortgage,
          "initial-data": s.initialData
        }, {
          default: B(() => [A(y($a))]),
          _: 1
        }, 8, ["size", "full-width", "form-type", "initial-data"])], 2)], 2))
      }
    }
  }),
  Sa = "_tag_138db_15",
  La = "_tagElement_138db_25",
  Fa = "_best_138db_29",
  Oa = "_bestText_138db_50",
  xa = "_bestBtn_138db_77",
  Ia = {
    tag: Sa,
    tagElement: La,
    best: Fa,
    bestText: Oa,
    bestBtn: xa
  },
  Pa = {
    $style: Ia
  },
  Le = q(Ba, [
    ["__cssModules", Pa]
  ]),
  Ea = ["innerHTML"],
  wa = ["innerHTML"],
  Ra = G({
    __name: "MortgageBankCard",
    props: {
      bank: {},
      isBestOffer: {
        type: Boolean,
        default: !1
      },
      mortgageInfo: {
        default: null
      }
    },
    setup(a) {
      const s = a,
        t = ce(),
        o = C(S.Medium),
        d = C(""),
        k = C(!1),
        b = C("scale"),
        u = i(() => ({
          [t._bestOffer]: s.isBestOffer
        })),
        m = i(() => !s.isBestOffer),
        v = i(() => Array.isArray(s.bank?.bank_set) ? s.bank.bank_set : []),
        f = i(() => v.value.length),
        O = i(() => s.bank.isSpecialOffer ? s.bank?.bank_set[0]?.name : `${f.value} ${j(f.value,ie.banks)}`),
        T = i(() => {
          const L = v.value.map(U => Number(U?.payment)).filter(Number.isFinite),
            D = L.length ? Math.min(...L) : 0;
          return `${$.FROM} ${he(D)} ${$.PER_MONTH}`
        }),
        I = i(() => `${$.FROM} ${Number(s.bank.rate).toFixed(1)||"-"}%`),
        p = i(() => s.bank.initial_payment ?? null),
        w = i(() => p.value !== null ? $.INITIAL_PAYMENT : "-"),
        z = i(() => {
          if (p.value === null) return "";
          const D = Number(s.mortgageInfo?.price) * (Number(p.value) / 100);
          return D ? tt(D, $.MILLION, $.THOUSAND) : `${$.FROM} 0 ${$.RUB}`
        }),
        H = i(() => `${he(s.bank.credit)} ${$.RUB}`),
        V = i(() => [{
          label: $.RATE,
          value: I.value
        }, {
          label: w.value,
          value: z.value
        }, {
          label: $.CREDIT_AMOUNT,
          value: H.value
        }].filter(L => !!L.value)),
        c = i(() => v.value.slice(0, 2)),
        _ = i(() => Math.max(0, f.value - c.value.length)),
        N = i(() => {
          const L = [`URL - ${d.value};`, `${$.RATE} - ${I.value};`];
          return p.value !== null && L.push(`${$.INITIAL_PAYMENT} - ${z.value};`), L.push(`${$.CREDIT_AMOUNT} - ${H.value};`), L.join(`
`)
        }),
        Q = i(() => {
          const L = v.value.map(U => Number(U?.payment)).filter(Number.isFinite),
            D = L.length ? Math.min(...L) : null;
          return {
            mortgage_type: "base",
            initial_payment: s.mortgageInfo?.initial_payment ?? null,
            payment_in_month: D,
            rate: Number(s.bank.rate) || null,
            term: s.mortgageInfo?.term ?? null,
            text: N.value
          }
        });

      function te() {
        s.isBestOffer || (k.value = !0)
      }

      function x() {
        k.value = !1
      }
      return X(L => {
        o.value = L ? S.Small : S.Medium
      }, "isMobile"), X(L => {
        b.value = L ? "scale" : "slide_bottom"
      }, "isDesktop"), Ee(() => {
        d.value = window.location.href
      }), (L, D) => {
        const U = Ze,
          J = et,
          ue = ne,
          se = bt,
          de = vt;
        return r(), M("div", {
          class: n([e(t).MortgageBankCard, e(u)])
        }, [a.isBestOffer ? (r(), P(Le, {
          key: 0,
          variant: "tag"
        })) : F("", !0), a.isBestOffer ? F("", !0) : (r(), P(Je, {
          key: 1,
          "model-value": e(k),
          animation: e(b),
          align: "center",
          "onUpdate:modelValue": x
        }, {
          default: B(() => [h(mt, {
            type: e(ye).mortgage,
            "initial-data": e(Q),
            onClose: x
          }, null, 8, ["type", "initial-data"])]),
          _: 1
        }, 8, ["model-value", "animation"])), l("article", {
          class: n(e(t).cardShell)
        }, [e(m) ? (r(), M("div", {
          key: 0,
          class: n(e(t).mobileOnly)
        }, [h(de, {
          class: n(e(t).accordion)
        }, {
          default: B(() => [h(se, {
            size: "small",
            theme: "clear",
            class: n(e(t).accordionContent)
          }, {
            "header-content": B(() => [l("div", {
              class: n(e(t).headerLeft)
            }, [l("p", {
              class: n(e(t).price)
            }, y(e(T)), 3), l("div", {
              class: n(e(t).bankWrapper)
            }, [a.bank.description ? (r(), P($e, {
              key: 0,
              "modal-title": a.bank.name
            }, {
              content: B(() => [l("div", {
                class: n(e(t).tooltipText),
                innerHTML: a.bank.description
              }, null, 10, Ea)]),
              default: B(() => [a.bank.description ? (r(), P(J, {
                key: 0,
                text: a.bank.description
              }, {
                activator: B(() => [l("div", {
                  class: n(e(t).tooltipWrapper)
                }, [l("p", {
                  class: n(e(t).bankProgramm)
                }, y(a.bank.name), 3), h(U, {
                  name: "info"
                })], 2)]),
                _: 1
              }, 8, ["text"])) : F("", !0)]),
              _: 1
            }, 8, ["modal-title"])) : F("", !0), l("p", {
              class: n(e(t).bankCount)
            }, y(e(O)), 3)], 2)], 2)]),
            "header-icon": B(({
              open: R
            }) => [l("div", {
              class: n(e(t).headerRight)
            }, [h(Se, {
              logos: e(c),
              "hidden-count": e(_)
            }, null, 8, ["logos", "hidden-count"]), h(ue, {
              color: "tertiary",
              border: "",
              equal: "",
              rounded: "",
              size: e(o),
              class: n(e(t).arrow),
              "aria-label": R ? e($).HIDE_OFFERS : e($).SHOW_OFFERS,
              "aria-expanded": R
            }, {
              default: B(() => [h(U, {
                class: n([e(t).icon, {
                  [e(t)._rotated]: R
                }]),
                name: "arrow-down-fill"
              }, null, 8, ["class"])]),
              _: 2
            }, 1032, ["size", "class", "aria-label", "aria-expanded"])], 2)]),
            default: B(() => [(r(!0), M(K, null, ee(e(V), (R, Z) => (r(), M("div", {
              key: Z,
              class: n(e(t).body)
            }, [l("div", null, [l("p", {
              class: n(e(t).bankCount)
            }, y(R.label), 3), l("span", {
              class: n(e(t).data)
            }, y(R.value), 3)])], 2))), 128))]),
            _: 1
          }, 8, ["class"])]),
          _: 1
        }, 8, ["class"])], 2)) : F("", !0), l("div", {
          class: n([e(t).normalVersion, {
            [e(t)._forceShowOnMobile]: a.isBestOffer,
            [e(t)._clickable]: !a.isBestOffer
          }]),
          onClick: te
        }, [l("div", {
          class: n(e(t).headerRow)
        }, [l("div", {
          class: n(e(t).headerLeft)
        }, [h(Se, {
          logos: e(c),
          "hidden-count": e(_)
        }, null, 8, ["logos", "hidden-count"]), l("div", {
          class: n(e(t).priceBlock)
        }, [l("div", {
          class: n(e(t).bankWrapper)
        }, [a.bank.description ? (r(), P($e, {
          key: 0,
          "modal-title": a.bank.name
        }, {
          content: B(() => [l("div", {
            class: n(e(t).tooltipText),
            innerHTML: a.bank.description
          }, null, 10, wa)]),
          default: B(() => [h(J, {
            text: a.bank.description
          }, {
            activator: B(() => [l("div", {
              class: n(e(t).tooltipWrapper)
            }, [l("p", {
              class: n(e(t).bankProgramm)
            }, y(a.bank.name), 3), h(U, {
              name: "info"
            })], 2)]),
            _: 1
          }, 8, ["text"])]),
          _: 1
        }, 8, ["modal-title"])) : F("", !0), l("p", {
          class: n(e(t).bankCount)
        }, y(e(O)), 3)], 2), l("p", {
          class: n(e(t).price)
        }, y(e(T)), 3)], 2)], 2), l("div", {
          class: n(e(t).rightWrapper)
        }, [(r(!0), M(K, null, ee(e(V), (R, Z) => (r(), M(K, {
          key: Z
        }, [l("div", null, [l("p", {
          class: n(e(t).bankCount)
        }, y(R.label), 3), l("span", {
          class: n(e(t).data)
        }, y(R.value), 3)]), Z !== e(V).length - 1 ? (r(), M("span", {
          key: 0,
          class: n(e(t).seporator)
        }, null, 2)) : F("", !0)], 64))), 128))], 2)], 2), a.isBestOffer ? (r(), P(Le, {
          key: 0,
          variant: "body",
          "initial-data": e(Q)
        }, null, 8, ["initial-data"])) : F("", !0)], 2)], 2)], 2)
      }
    }
  }),
  Aa = "_MortgageBankCard_1vdbn_15",
  Na = "__bestOffer_1vdbn_18",
  za = "_cardShell_1vdbn_18",
  Va = "_headerLeft_1vdbn_30",
  Da = "_priceBlock_1vdbn_37",
  Ua = "_seporator_1vdbn_44",
  Wa = "_mobileOnly_1vdbn_78",
  qa = "_normalVersion_1vdbn_87",
  Ha = "__forceShowOnMobile_1vdbn_96",
  Xa = "_headerRow_1vdbn_101",
  Ga = "_headerRight_1vdbn_134",
  ja = "_firstWrapper_1vdbn_140",
  Ya = "_bankWrapper_1vdbn_146",
  Ka = "_tooltipWrapper_1vdbn_158",
  Qa = "_tooltipText_1vdbn_166",
  Ja = "_price_1vdbn_37",
  Za = "_bankProgramm_1vdbn_212",
  en = "_bankCount_1vdbn_222",
  tn = "_data_1vdbn_232",
  an = "_rightWrapper_1vdbn_255",
  nn = "_mortgageBankCardAccordion_1vdbn_309",
  sn = "_mortgageBankCardAccordionContent_1vdbn_313",
  on = "_body_1vdbn_317",
  ln = "_topInfo_1vdbn_331",
  rn = "_arrow_1vdbn_338",
  cn = "_icon_1vdbn_350",
  un = "__rotated_1vdbn_353",
  dn = "__clickable_1vdbn_357",
  mn = {
    MortgageBankCard: Aa,
    _bestOffer: Na,
    cardShell: za,
    headerLeft: Va,
    priceBlock: Da,
    seporator: Ua,
    mobileOnly: Wa,
    normalVersion: qa,
    _forceShowOnMobile: Ha,
    headerRow: Xa,
    headerRight: Ga,
    firstWrapper: ja,
    bankWrapper: Ya,
    tooltipWrapper: Ka,
    tooltipText: Qa,
    price: Ja,
    bankProgramm: Za,
    bankCount: en,
    data: tn,
    rightWrapper: an,
    mortgageBankCardAccordion: nn,
    mortgageBankCardAccordionContent: sn,
    body: on,
    topInfo: ln,
    arrow: rn,
    icon: cn,
    _rotated: un,
    _clickable: dn
  },
  fn = {
    $style: mn
  },
  pn = q(Ra, [
    ["__cssModules", fn]
  ]),
  _n = "Поделиться",
  gn = "Ссылка скопирована",
  Fe = "Найдено",
  Oe = "от",
  yn = G({
    __name: "MortgageCalculatorPanel",
    props: {
      countOffer: {
        default: 0
      },
      countBanks: {
        default: 0
      },
      order: {},
      state: {}
    },
    emits: ["change"],
    setup(a, {
      emit: s
    }) {
      const t = a,
        o = s,
        d = C("medium"),
        {
          isCopied: k,
          copyTextToClipboard: b
        } = xe(),
        u = Ie("fullUrl") || "",
        m = i(() => {
          const f = Pe(t.state.values);
          return `${u}?${f}`
        }),
        v = i(() => k.value ? gn : _n);
      return X(f => {
        d.value = f ? "small" : "medium"
      }, "isMobile"), (f, O) => {
        const T = ht,
          I = ne;
        return r(), M("div", {
          class: n(f.$style.MortgageCalculatorPanel)
        }, [l("div", {
          class: n(f.$style.wrapperLeft)
        }, [h(T, {
          name: "order",
          "reset-label": "",
          "model-value": a.order,
          "dropdown-height": "24rem",
          specs: t.state.specs.order,
          disabled: t.state.results.length <= 1,
          class: n([f.$style.select, f.$style._adaptive]),
          "aria-label": "Сортировка",
          "onUpdate:modelValue": O[0] || (O[0] = p => o("change", p))
        }, null, 8, ["model-value", "specs", "disabled", "class"]), l("p", {
          class: n(f.$style.text)
        }, [A(y(Fe) + " "), l("span", null, y(a.countOffer) + " " + y(e(j)(a.countOffer, e(ie).offers)), 1), A(" " + y(Oe) + " "), l("span",
          null, y(a.countBanks), 1), A(" " + y(e(j)(a.countBanks, ["банк", "банков", "банков"])), 1)], 2)], 2), l("div", {
          class: n(f.$style.wrapper)
        }, [h(I, {
          size: "large",
          color: "tertiary",
          "prefix-icon": e(k) ? "check" : "share",
          onClick: O[1] || (O[1] = () => e(b)(e(m)))
        }, {
          default: B(() => [A(y(e(v)), 1)]),
          _: 1
        }, 8, ["prefix-icon"])], 2), h(ze, {
          class: n(f.$style.adaptive),
          state: a.state,
          onChange: O[2] || (O[2] = p => o("change", p))
        }, null, 8, ["class", "state"]), l("p", {
          class: n(f.$style.adaptiveText)
        }, [A(y(Fe) + " "), l("span", {
          class: n(f.$style.count)
        }, y(a.countOffer) + " ", 3), l("span", null, y(e(j)(a.countOffer, e(ie).offers)), 1), l("br", {
          class: n(f.$style.isMobile)
        }, null, 2), A(" " + y(Oe) + " "), l("span", null, y(a.countBanks) + " " + y(e(j)(a.countBanks, ["банк", "банков", "банков"])), 1)], 2)], 2)
      }
    }
  }),
  bn = "_MortgageCalculatorPanel_rbumm_15",
  vn = "_order_rbumm_20",
  kn = "__adaptive_rbumm_20",
  hn = "_select_rbumm_30",
  Mn = "_wrapperLeft_rbumm_35",
  Cn = "_wrapper_rbumm_35",
  $n = "_text_rbumm_65",
  Tn = "_adaptiveText_rbumm_75",
  Bn = "_isMobile_rbumm_99",
  Sn = "_adaptive_rbumm_75",
  Ln = {
    MortgageCalculatorPanel: bn,
    order: vn,
    _adaptive: kn,
    select: hn,
    wrapperLeft: Mn,
    wrapper: Cn,
    text: $n,
    adaptiveText: Tn,
    isMobile: Bn,
    adaptive: Sn
  },
  Fn = {
    $style: Ln
  },
  On = q(yn, [
    ["__cssModules", Fn]
  ]),
  xn = "_MortgageCalculatorSkeleton_s635r_15",
  In = {
    MortgageCalculatorSkeleton: xn
  },
  Pn = {};

function En(a, s) {
  const t = Mt;
  return r(), M("div", {
    class: n(a.$style.MortgageCalculatorSkeleton)
  }, [(r(), M(K, null, ee(5, o => h(t, {
    key: `item_${o}`,
    "is-loading": "",
    height: "11rem"
  })), 64))], 2)
}
const wn = {
    $style: In
  },
  Rn = q(Pn, [
    ["render", En],
    ["__cssModules", wn]
  ]),
  An = 10;
async function Nn(a) {
  const {
    asyncKey: s = "prefetchFacets",
    defaultValues: t,
    initialPaymentField: o,
    fetchRoot: d
  } = a, k = _e(), b = C(t.property_type || k.query?.property_type?.toString() || ge.Flat), u = C({}), {
    data: m,
    error: v
  } = await Re(s, async () => Me(d).getFacets({
    property_type: b.value
  }), "$MkcAqzNbcl");
  v.value ? Ae(v.value, `[usePrefetchFilters / ${s}]: SSR request error`) : u.value = Array.isArray(m.value?.facets) ? Te(m.value.facets) : {};
  async function f() {
    try {
      const p = await Me(d).getFacets({
        property_type: b.value
      });
      u.value = Array.isArray(p?.facets) ? Te(p.facets) : {}
    } catch (p) {
      console.warn(`[usePrefetchFilters / handlePrefetch - ${s}]: request error: `, p)
    }
  }

  function O() {
    const p = u.value?.[o] ?? {},
      w = p?.min ?? 0,
      z = p?.max ?? 0,
      H = Number(t?.[o]);
    return H ? Math.max(w, Math.min(H, z)) : z
  }
  const T = i(() => {
    const p = {
      ...t,
      property_type: b.value
    };
    return p.price = t?.price || wt(u.value.price, An), p[o] = O(), p.term = t.term || u.value.term?.max || 0, p
  });
  async function I(p) {
    p?.property_type && (b.value = p.property_type, await f())
  }
  return {
    filteredFacets: u,
    updatedValues: T,
    handleUpdateValues: I
  }
}
const zn = {
  category: null,
  property_type: ge.Flat,
  price: null,
  initial_payment: 20,
  term: null,
  order: "payment",
  project: []
};
async function Vn(a) {
  const {
    $fetchData: s
  } = we(), t = _e(), o = {};
  t.query.price && (o.price = Number(t.query.price)), t.query.initial_payment && (o.initial_payment = Number(t.query.initial_payment)), t.query.term && (o
    .term = Number(t.query.term));
  const d = {
    ...zn,
    ...a,
    ...o
  };
  return Nn({
    asyncKey: "Mortgage",
    defaultValues: d,
    initialPaymentField: "initial_payment",
    fetchRoot: s.mortgage
  })
}
const oe = 5,
  Dn = G({
    __name: "MortgageCalculator",
    props: {
      defaultValues: {
        default: () => ({
          project: [],
          property_type: ge.Flat,
          price: null
        })
      },
      isLotDetails: {
        type: Boolean,
        default: !1
      },
      lotQuery: {
        default: ""
      },
      paymentInfo: {
        default: () => ({
          max_amount: 0,
          payment: 0
        })
      },
      propertyId: {
        default: null
      },
      title: {
        default: ""
      },
      titleSize: {
        default: S.Medium
      },
      isLotConstructor: {
        type: Boolean,
        default: !1
      },
      backId: {
        default: null
      },
      lot: {
        default: null
      },
      isSticky: {
        type: Boolean,
        default: !1
      },
      mortgagePrice: {
        default: 0
      },
      instance: {
        default: "page"
      },
      isPriceEditable: {
        type: Boolean,
        default: !1
      }
    },
    emits: ["next", "back", "close"],
    async setup(a, {
      emit: s
    }) {
      let t, o;
      const d = st(() => ot(() => import("./BpcctabD.js"), __vite__mapDeps([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21,
          22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43
        ]), import.meta.url)),
        k = a,
        b = s,
        u = ce(),
        {
          $fetchData: m
        } = we(),
        v = _e(),
        f = C(!1),
        O = C(!1),
        T = C(Y.Tertiary),
        I = C(!1),
        p = C(oe),
        w = C(null),
        z = C(null),
        {
          filteredFacets: H,
          updatedValues: V,
          handleUpdateValues: c
        } = ([t, o] = Ce(() => Vn(k.defaultValues)), t = await t, o(), t),
        {
          state: _,
          onValuesChanged: N,
          onReset: Q,
          usedFiltersCount: te
        } = $t(V.value, m.mortgage, !1),
        {
          fetchDataFromServer: x,
          prepareStates: L
        } = Tt(V.value, m.mortgage),
        {
          data: D,
          error: U
        } = ([t, o] = Ce(async () => Re(Ct("getMortgageData"), async () => {
          const [g, E] = await Promise.all([x(), m.mortgage.getSpecialOffer(V.value)]);
          return {
            mortgageRes: g,
            specialOfferRes: E
          }
        }, "$sf17qFRxCI")), t = await t, o(), t);
      if (U.value) Ae(U.value, "[fetchMortgageData/SSR]: SSR request error");
      else {
        const g = D.value?.mortgageRes;
        w.value = D.value?.specialOfferRes ?? [], g?.facetsRes && g?.specsRes && L(_, g)
      }
      const J = C([]),
        ue = C(null),
        se = i(() => ({
          ..._.values
        })),
        de = i(() => [{
          [u._empty]: !_?.results.length,
          [u[`_${k.titleSize}`]]: k.titleSize
        }]),
        R = i(() => {
          const g = _.results?.map(ae => ({
            ...ae,
            isSpecialOffer: !1
          })) ?? [];
          return [...w.value.map(ae => ({
            ...ae,
            isSpecialOffer: !0
          })), ...g]
        }),
        Z = i(() => R.value.slice(0, p.value)),
        me = i(() => {
          const E = R.value.length - p.value;
          return Math.max(0, Math.min(E, oe))
        }),
        Ve = i(() => me.value <= 0 ? "" : `${$.LOAD_MORE} ${me.value} ${j(me.value,ie.offers)}`),
        De = i(() => p.value < R.value?.length),
        be = i(() => R.value.flatMap(g => Array.isArray(g.bank_set) ? g.bank_set : [])),
        Ue = i(() => be.value.length),
        We = i(() => new Set(be.value.map(g => g.id)).size),
        qe = i(() => {
          const g = Number(k.mortgagePrice ?? 0);
          return g > 0 ? g : Number(k.defaultValues?.price ?? 0)
        });
      async function fe() {
        try {
          w.value = await m.mortgage.getSpecialOffer(_.values)
        } catch (g) {
          console.error("[MortgageCalculator] getSpecialOffer: request failed: ", g)
        }
      }

      function He(g) {
        J.value = J.value.filter(E => E.id !== g), ue.value = g
      }
      const Xe = lt(() => {
        it(ut.CalcMortgage, ct(_.values))
      }, 500);
      async function ve(g) {
        f.value = !0, "property_type" in g ? (await c(g), await N(V.value)) : await N(g), await fe(), Xe(), f.value = !1
      }
      async function ke() {
        f.value = !0, await Q(), await fe(), f.value = !1
      }

      function Ge() {
        p.value += oe
      }

      function je() {
        (v.query.property_type || v.query.price || v.query.initial_payment) && rt("MortgageCalculator", 0, !1)
      }
      return Ee(() => {
        je()
      }), X(g => {
        T.value = g === "desktop" ? Y.Tertiary : Y.Secondary, I.value = g === "mobile"
      }, "device"), re(() => _.results, () => {
        p.value = oe
      }, {
        deep: !1
      }), re(qe, async g => {
        g <= 0 || (f.value = !0, await N({
          ...V.value,
          price: g
        }), await fe(), f.value = !1)
      }, {
        immediate: !0
      }), (g, E) => {
        const ae = ne;
        return r(), M("section", {
          id: "MortgageCalculator",
          ref_key: "mortgageSection",
          ref: z,
          class: n([e(u).MortgageCalculator, "container", e(de)])
        }, [a.title ? (r(), M("p", {
          key: 0,
          class: n([e(u).title, "containerHeaderMobile"])
        }, y(a.title), 3)) : F("", !0), l("div", {
          class: n([e(u).main, "container"])
        }, [l("div", {
          class: n(e(u).filterBox)
        }, [h(_a, {
          filter: e(_),
          "filtered-facets": e(H),
          "is-lot-details": a.isLotDetails,
          "choices-programs-list": e(J),
          "filters-count": e(te),
          "payment-info": a.paymentInfo,
          lot: a.lot,
          "is-sticky": a.isSticky,
          "is-price-editable": k.isPriceEditable,
          "back-id": a.backId,
          "is-lot-constructor": a.isLotConstructor,
          "mortgage-info": e(se),
          onChange: ve,
          onReset: ke,
          onDelete: He,
          onNext: E[0] || (E[0] = W => b("next", W)),
          onBack: E[1] || (E[1] = W => b("back", W)),
          onClose: E[2] || (E[2] = W => b("close", !1))
        }, null, 8, ["filter", "filtered-facets", "is-lot-details", "choices-programs-list", "filters-count", "payment-info", "lot",
          "is-sticky", "is-price-editable", "back-id", "is-lot-constructor", "mortgage-info"
        ])], 2), l("div", {
          class: n(e(u).content)
        }, [e(_)?.results.length ? (r(), P(On, {
          key: 0,
          order: e(_).values.order,
          state: e(_),
          "count-offer": e(Ue),
          "count-banks": e(We),
          class: n(e(u).panel),
          onChange: ve
        }, null, 8, ["order", "state", "count-offer", "count-banks", "class"])) : F("", !0), h(at, {
          name: "fade-fast",
          mode: "out-in"
        }, {
          default: B(() => [e(f) ? (r(), P(Rn, {
            key: 0
          })) : e(_)?.results.length ? (r(), M("div", {
            key: 1,
            class: n(e(u).list)
          }, [h(nt, {
            tag: "div",
            name: "list"
          }, {
            default: B(() => [(r(!0), M(K, null, ee(e(Z), W => (r(), P(pn, {
              key: `bank-${W?.id}-${W.isSpecialOffer?"special":"regular"}`,
              bank: W,
              "mortgage-info": e(se),
              class: n(e(u).bank),
              "is-best-offer": !!W.isSpecialOffer
            }, null, 8, ["bank", "mortgage-info", "class", "is-best-offer"]))), 128)), e(De) ? (r(), M("div", {
              key: 0,
              class: n(e(u).btn)
            }, [h(ae, {
              size: "medium",
              color: e(T),
              "full-width": e(I),
              disabled: e(f),
              onClick: Ge
            }, {
              default: B(() => [A(y(e(Ve)), 1)]),
              _: 1
            }, 8, ["color", "full-width", "disabled"])], 2)) : F("", !0)]),
            _: 1
          })], 2)) : (r(), P(e(d), {
            key: 2,
            onReset: ke,
            onConsultation: E[3] || (E[3] = W => O.value = !0)
          }))]),
          _: 1
        })], 2)], 2)], 2)
      }
    }
  }),
  Un = "_MortgageCalculator_157tc_16",
  Wn = "__empty_157tc_16",
  qn = "_content_157tc_16",
  Hn = "__medium_157tc_23",
  Xn = "_title_157tc_23",
  Gn = "__small_157tc_45",
  jn = "_main_157tc_84",
  Yn = "_filterBox_157tc_93",
  Kn = "_panel_157tc_128",
  Qn = "_bank_157tc_143",
  Jn = "_list_157tc_157",
  Zn = "_btn_157tc_161",
  es = {
    MortgageCalculator: Un,
    _empty: Wn,
    content: qn,
    _medium: Hn,
    title: Xn,
    _small: Gn,
    main: jn,
    filterBox: Yn,
    panel: Kn,
    bank: Qn,
    list: Jn,
    btn: Zn
  },
  ts = {
    $style: es
  },
  Ms = q(Dn, [
    ["__cssModules", ts]
  ]);
export {
  na as F, Ms as M
};