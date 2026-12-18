import {
  d as M,
  b as y,
  n as l,
  e as c,
  F as le,
  G as ie,
  o as i,
  c as b,
  m as ne,
  g as a,
  R as ue,
  a as pe,
  i as T,
  I as ce,
  H as me,
  j as ve,
  v as s,
  E as _,
  J as de,
  L as fe,
  aD as _e,
  aF as $,
  a0 as ge,
  B as be,
  P as k,
  k as ye,
  t as Pe,
  l as I,
  f as g,
  h as o,
  K as he,
  a3 as Le,
  ae as S
} from "./DYg5hYBM.js";
import {
  S as $e,
  E as Se
} from "./Cok6S1Qo.js";
import {
  t as je
} from "./Ddx0zIlr.js";
import {
  g as we
} from "./DrhyrGKP.js";
import {
  h as Ce,
  u as Ee,
  a as Ae,
  b as Be
} from "./B9V6-Dxy.js";
import {
  s as De,
  a as ke,
  E as Ie
} from "./9svy7Ab5.js";
import {
  u as Me
} from "./Yrb_vb5U.js";
import {
  B as Te
} from "./n_S_lExT.js";
import {
  b as Re,
  c as Ne,
  P as Oe,
  S as ze
} from "./Dg59JSq_.js";
import {
  u as Ke
} from "./CEGAv01l.js";
import {
  P as Ve,
  N as Fe
} from "./K1zWWdLc.js";
import {
  a as Ge
} from "./nuNBjvV0.js";
import {
  u as qe
} from "./BpfvUJn4.js";
import "./05mxoqqU.js";
import "./ohxVmN6G.js"; /* empty css        */
import "./S6Jkq2uJ.js";
import "./RoJee7PC.js";
import "./CGr6UNLw.js";
import "./B6WKjoCW.js";
import "./CcBGes6l.js";
import "./CCijRdYA.js";
import "./Buiez19i.js";
import "./BCBCw00c.js";
import "./C2cQi9n_.js";
import "./BGn2ZPQ_.js";
import "./Sa9WaGrU.js";
import "./CpkD8FxF.js";
import "./CbqNsXiQ.js";
import "./ByLlojrO.js";
import "./Dac8SJv4.js";
import "./Lri0vWZ2.js";
import "./BRds-034.js";
import "./j5Nkb1Ev.js";
import "./CxVDg4Ni.js";
import "./DY51sjqO.js";
import "./C_kF9PTb.js";
import "./DFbZ7N5D.js";
import "./BkaYJT2R.js";
import "./CoCZ-Ffj.js";
import "./CkhpGIdL.js";
import "./BSLaN7Kk.js";
import "./C4ukvIDm.js";
import "./Li5BTTQl.js";
import "./D-WPymRQ.js";
import "./BBpftny1.js";
import "./CBzAmvCj.js";
import "./CEhZRjgH.js";
import "./CdAr2hZX.js";
import "./BDPKx9dD.js";
import "./DqLUb6vT.js";
import "./BNnbVc4E.js";
import "./BP6h3vKQ.js";
import "./DUAkSe4l.js";
import "./CetFCjsH.js";
import "./B499eCia.js";
import "./BYvkOuQo.js";
import "./BMM3Vo6i.js";
import "./CQnCLBmU.js";
import "./D6vMaDqN.js";
import "./u0WIFOQS.js";
import "./D1AdRILP.js";
import "./DNWIJ6Eg.js";
import "./ChTxpRiN.js";
import "./COTpNHyp.js";
import "./PAwitM3H.js";
import "./BoTow-LV.js";
import "./BC6SpXNi.js";
import "./CcqFabbn.js";
import "./DF5yIbFE.js";
import "./B_FrSr8r.js";
const Je = {
    class: "container"
  },
  Ye = "Особенности и сервисы",
  Ue = M({
    __name: "LotBenefits",
    props: {
      list: {
        default: () => []
      }
    },
    setup(j) {
      const u = j;
      return (n, p) => (i(), y("div", {
        class: l(n.$style.LotBenefits)
      }, [c("div", Je, [c("p", {
        class: l(n.$style.title),
        innerHTML: Ye
      }, null, 2), c("div", {
        class: l(n.$style.list)
      }, [(i(!0), y(le, null, ie(u.list, m => (i(), b(Te, ne({
        id: m.id,
        key: m.id,
        class: n.$style.item
      }, {
        ref_for: !0
      }, m, {
        "is-project": "",
        "color-btn": a(pe).Tertiary,
        "theme-btn": a(ue).Grey,
        card_with_form: !1,
        "no-lazy": ""
      }), null, 16, ["id", "class", "color-btn", "theme-btn"]))), 128))], 2)])], 2))
    }
  }),
  He = "_LotBenefits_1j8w4_15",
  Qe = "_title_1j8w4_19",
  xe = "_list_1j8w4_48",
  We = "_item_1j8w4_70",
  Xe = {
    LotBenefits: He,
    title: Qe,
    list: xe,
    item: We
  },
  Ze = {
    $style: Xe
  },
  et = T(Ue, [
    ["__cssModules", Ze]
  ]),
  tt = {
    class: "visually-hidden"
  },
  at = {
    class: "container"
  },
  rt = "Паспорт проекта",
  ot = "Похожие помещения",
  st = M({
    __name: "index",
    async setup(j) {
      let u, n;
      const {
        $fetchData: p
      } = ce(), m = me(), {
          withCitySlug: R
        } = ve(), f = o(() => m.params.id.toString()), t = s(null), N = s(null), w = s(null), O = s(null), z = s(null), P = s([]), C = s(_.Large), h = s(!
        1), K = qe("getCommercialDetail"), {
          data: v,
          error: E
        } = ([u, n] = de(async () => he(K, async () => {
          const e = await p.commercial.getDetail(f.value),
            r = e?.project?.slug;
          if (!r) throw new Error("Project slug is missing in detail response");
          const [d, D, oe, se] = await Promise.all([p.commercial.getSimilarLots(f.value).catch(() => ({
            results: []
          })), p.commercial.getPropertyAdvantages(f.value).catch(() => []), p.projects.getProject(r), p.projects.getProjectPage(r)]);
          return {
            detailPage: e,
            similarLots: d,
            propAdv: D,
            project: oe,
            projectAbout: se
          }
        }, "$30VglQk0Ue")), u = await u, n(), u);
      E.value ? fe(E.value, "[fetchCommercialDetail/SSR] SSR request error") : (t.value = v.value.detailPage, P.value = v.value.similarLots?.results || [],
        w.value = v.value.propAdv, O.value = v.value.project, z.value = v.value.projectAbout, Ke(t.value || null), t.value && !Ce(t.value) && _e({
          robots: "noindex, follow"
        }), $("lotId", f.value));
      const V = ge();
      be(() => {
        t.value && De(Ie.ViewLotPlan, ke(t.value, V.location?.name))
      });
      const F = o(() => t.value?.building?.passport.length ? t.value.building.passport[0].items : []),
        A = o(() => t.value ? [{
          id: 0,
          label: "Стоимость за м²",
          value: Number(t.value.price_per_meter) ? `${S(t.value.price_per_meter)} ₽` : ""
        }, {
          id: 1,
          label: "Высота потолков",
          value: Number(t.value.ceiling_height) ? `${t.value.ceiling_height} м` : ""
        }, {
          id: 2,
          label: "Мощность электрооборудования",
          value: Number(t.value.electrical_equipment_capacity) ? `${t.value.electrical_equipment_capacity} кВт` : ""
        }].filter(e => !!e.value) : []),
        G = o(() => {
          if (!t.value) return [];
          const e = t.value.building,
            r = t.value.section,
            d = t.value.floor;
          return [q(e), J(e), Y(r), U(d, r)].filter(H)
        });

      function q(e) {
        return e?.completion_year ? {
          id: 0,
          label: `До ${je(e.completion_quarter)} кв. ${e.completion_year} г.`,
          value: e.completion_year
        } : null
      }

      function J(e) {
        return e?.number ? {
          id: 1,
          label: `Дом ${e.number}`,
          value: e.number
        } : null
      }

      function Y(e) {
        return e?.name ? {
          id: 2,
          label: e.name,
          value: e.name
        } : null
      }

      function U(e, r) {
        return !e?.number || !r?.floors_count ? null : {
          id: 3,
          label: `${e.number} из ${r.floors_count} эт.`,
          value: r.floors_count
        }
      }

      function H(e) {
        return e !== null && !!e.value
      }
      const Q = o(() => t.value ? t.value.tags.map(e => ({
          label: e.title
        })) : []),
        x = o(() => ({
          hint: {
            title: "Не является офертой",
            description: "Указан ориентировочный срок окупаемости и доходности. Не является офертой. Зависит от конъюнктуры рынка на момент сдачи помещения в аренду"
          },
          list: [{
            id: 0,
            label: "Окупаемость",
            value: "10 лет"
          }, {
            id: 1,
            label: "Ср. месячный доход",
            value: "50 139 ₽/мес."
          }, {
            id: 2,
            label: "Доходность",
            value: "9.1%"
          }, {
            id: 3,
            label: "Ср. годовой доход",
            value: "600 704 ₽"
          }]
        })),
        W = o(() => [{
          label: "Торговое помещение"
        }, {
          label: "Дошкольное образование"
        }, {
          label: "Пекарня"
        }, {
          label: "Ресторан / Кофейня"
        }]),
        X = o(() => [{
          label: "Планировка",
          value: 1,
          image: t.value?.plan_png || ""
        }, {
          label: "На этаже",
          value: 2,
          image: t.value?.floor?.plan || ""
        }, {
          label: "На генплане",
          value: 3,
          image: t.value?.project?.genplan || ""
        }, {
          label: "Галерея",
          value: 4,
          image: ""
        }].filter(e => !!e.image)),
        B = o(() => w.value?.find(e => e.slug === "formatdoma")?.property_advantages ?? []),
        Z = o(() => {
          if (!t.value) return {
            price: "0 ₽",
            oldPrice: ""
          };
          const {
            price: e,
            oldPrice: r
          } = we(t.value);
          return {
            price: `${S(e)} ₽`,
            oldPrice: r !== null ? `${S(r)} ₽` : "",
            rawPrice: e
          }
        }),
        ee = o(() => t.value ? `№${t.value.number} ${t.value.area} м²` : ""),
        L = o(() => t.value ? `Коммерческое помещение №${t.value.number} ${t.value.area} м²` : ""),
        te = o(() => R(k.COMMERCIAL.url)),
        {
          siteDomain: ae,
          canonicalUrl: re
        } = Ee();
      return Ae("ld-product", () => t.value ? Be(t.value, L.value, re.value, ae.value) : null), Me(k.COMMERCIAL, L), $(Ve, Z), $(Fe, ee), ye(e => {
        C.value = e ? _.Large : _.Medium
      }, "isDesktop"), (e, r) => (i(), y("div", {
        class: l(["page", e.$style.CommercialDetailPage])
      }, [c("h1", tt, Pe(a(L)), 1), a(t) ? (i(), y("div", {
        key: 0,
        class: l(e.$style.container)
      }, [c("div", at, [c("div", {
        class: l(e.$style.hero)
      }, [I(Re, {
        class: l(e.$style.preview),
        lot: a(t),
        "view-specs": a(X),
        "preview-info": a(A),
        type: "commercial"
      }, null, 8, ["class", "lot", "view-specs", "preview-info"]), I(Ne, {
        lot: a(t),
        "similar-plans": a(N),
        "tags-list": a(Q),
        "business-tags": a(W),
        "preview-info": a(A),
        "project-params": a(G),
        "passport-project": a(F),
        "investment-data": a(x),
        onOpenPassport: r[0] || (r[0] = d => h.value = !0)
      }, null, 8, ["lot", "similar-plans", "tags-list", "business-tags", "preview-info", "project-params", "passport-project",
        "investment-data"
      ])], 2)])], 2)) : g("", !0), a(B).length ? (i(), b(et, {
        key: 1,
        class: l(e.$style.benefits),
        list: a(B)
      }, null, 8, ["class", "list"])) : g("", !0), a(P)?.length ? (i(), b($e, {
        key: 2,
        title: ot,
        slides: a(P),
        "promo-card": a(Ge),
        link: a(te),
        "height-slider": a(_).Large,
        "type-card": a(Se).Lot,
        "type-lot": a(Le).Flat,
        "slider-breakpoints": a(ze),
        "size-button": a(C),
        "has-navigation": ""
      }, null, 8, ["slides", "promo-card", "link", "height-slider", "type-card", "type-lot", "slider-breakpoints", "size-button"])) : g("", !0), a(
        t)?.building?.passport ? (i(), b(Oe, {
        key: 3,
        "model-value": a(h),
        title: rt,
        list: a(t)?.building?.passport,
        type: a(t)?.type,
        onClose: r[1] || (r[1] = d => h.value = !1)
      }, null, 8, ["model-value", "list", "type"])) : g("", !0)], 2))
    }
  }),
  lt = "_CommercialDetailPage_d8syt_15",
  it = "_container_d8syt_19",
  nt = "_hero_d8syt_29",
  ut = "_preview_d8syt_48",
  pt = "_benefits_d8syt_63",
  ct = {
    CommercialDetailPage: lt,
    container: it,
    hero: nt,
    preview: ut,
    benefits: pt
  },
  mt = {
    $style: ct
  },
  Ba = T(st, [
    ["__cssModules", mt]
  ]);
export {
  Ba as
  default
};