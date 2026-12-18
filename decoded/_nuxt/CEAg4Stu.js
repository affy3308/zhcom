import {
  e as x
} from "./tElfz0Pu.js";
import {
  d as W,
  H,
  j as J,
  v as I,
  E as k,
  k as N,
  o as n,
  b,
  n as o,
  e as h,
  g as e,
  c as L,
  q as Q,
  w as F,
  s as V,
  t as w,
  f,
  l as _,
  W as ee,
  p as te,
  m as se,
  T as X,
  h as g,
  P as Y,
  i as j,
  a8 as oe,
  F as ae,
  G as re,
  a7 as ie,
  a4 as ne,
  B as Z,
  a as A,
  I as le,
  J as ce,
  L as de,
  K as me
} from "./DYg5hYBM.js";
import {
  h as pe
} from "./DF5yIbFE.js";
import {
  S as ue
} from "./VtgBHIuk.js";
import {
  C as ge,
  a as _e
} from "./SMnbgzml.js";
import {
  C as fe,
  u as ye
} from "./CZFSRkom.js";
import {
  g as Ce
} from "./CGr6UNLw.js";
import ve from "./CEhZRjgH.js";
import {
  u as he,
  a as be
} from "./C5bOcc33.js";
import {
  R as $e
} from "./BUe94zkF.js";
import {
  u as Pe
} from "./CEGAv01l.js";
import {
  u as ke
} from "./BpfvUJn4.js";
import "./05mxoqqU.js";
import "./B_FrSr8r.js";
import "./DrhyrGKP.js";
import "./CPvxFMkp.js";
import "./BMM3Vo6i.js";
import "./C_kF9PTb.js";
import "./9svy7Ab5.js";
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
import "./DqLUb6vT.js";
import "./BNnbVc4E.js";
import "./BDPKx9dD.js";
import "./BP6h3vKQ.js";
import "./DUAkSe4l.js";
import "./CetFCjsH.js";
import "./B499eCia.js";
import "./BYvkOuQo.js";
import "./D6vMaDqN.js";
import "./B6WKjoCW.js";
import "./CdAr2hZX.js";
import "./j5Nkb1Ev.js";
import "./DKZjhNTj.js";
import "./C2cQi9n_.js";
const we = "фото",
  Be = "Читать отчёт",
  Ie = W({
    __name: "ProgressListItemCard",
    props: {
      item: {},
      count: {
        default: 0
      },
      isAdaptive: {
        type: Boolean,
        default: !1
      },
      isFirstScreen: {
        type: Boolean,
        default: !1
      },
      isLcp: {
        type: Boolean,
        default: !1
      }
    },
    setup(d) {
      const s = d,
        i = H(),
        {
          withCitySlug: y
        } = J(),
        m = I(!1),
        C = I(!1),
        v = I(k.Medium),
        r = g(() => s.item.title || s.item.description),
        S = g(() => s.item.images_count ? `${s.item.images_count} ${we}` : ""),
        T = g(() => s.item.title && s.item.description),
        z = g(() => y(`${Y.PROJECTS.url}${i.params.id.toString()}/`)),
        p = () => {
          m.value = !0
        },
        $ = () => {
          window.open(z.value, "_blank")
        };
      return N(a => {
        v.value = a ? k.Medium : k.Small
      }, "isDesktop"), (a, u) => {
        const M = Q,
          P = ee,
          R = te;
        return n(), b("div", {
          class: o(a.$style.ProgressListItemCard)
        }, [h("div", {
          class: o(a.$style.cardContentWrapper)
        }, [h("div", {
          class: o(a.$style.content)
        }, [h("div", {
          class: o(a.$style.shadow)
        }, null, 2), h("div", {
          class: o(a.$style.cardBtn)
        }, [e(T) ? (n(), L(M, {
          key: 0,
          color: "tertiary",
          theme: "grey",
          class: o(a.$style.reportBtn),
          size: e(v),
          onClick: u[0] || (u[0] = l => C.value = !0)
        }, {
          default: F(() => [V(w(Be))]),
          _: 1
        }, 8, ["class", "size"])) : f("", !0), _(M, {
          color: "tertiary",
          theme: "grey",
          size: e(v),
          equal: "",
          rounded: "",
          onClick: p
        }, {
          default: F(() => [_(P, {
            name: "fullscreen"
          })]),
          _: 1
        }, 8, ["size"])], 2), _(R, se({
          image: d.item.image,
          alt: "Изображение проекта",
          width: 670,
          class: a.$style.infoImage
        }, e(Ce)(s.isFirstScreen, s.isLcp), {
          onClick: p
        }), null, 16, ["image", "class"]), e(r) ? (n(), L(ge, {
          key: 0,
          title: s.item.title,
          subtitle: s.item.description,
          class: o(a.$style.cardContent)
        }, null, 8, ["title", "subtitle", "class"])) : f("", !0)], 2), h("div", {
          class: o(a.$style.cardInfo)
        }, [h("div", {
          class: o(a.$style.adaptiveCardWrapper)
        }, [s.item.month_letter || s.item.year ? (n(), b("p", {
          key: 0,
          class: o(a.$style.infoTitle)
        }, w(s.item.month_letter) + " " + w(s.item.year), 3)) : f("", !0)], 2), h("div", null, [e(S) ? (n(), b("p", {
          key: 0,
          class: o(a.$style.infoTime)
        }, w(e(S)), 3)) : f("", !0)])], 2)], 2), _(_e, {
          modelValue: e(C),
          "onUpdate:modelValue": u[1] || (u[1] = l => X(C) ? C.value = l : null),
          title: s.item.title,
          subtitle: s.item.description
        }, null, 8, ["modelValue", "title", "subtitle"]), _(fe, {
          id: d.item.id,
          modelValue: e(m),
          "onUpdate:modelValue": u[2] || (u[2] = l => X(m) ? m.value = l : null),
          onClick: $
        }, null, 8, ["id", "modelValue"])], 2)
      }
    }
  }),
  Se = "_ProgressListItemCard_o3ktw_15",
  Te = "_cardContentWrapper_o3ktw_26",
  ze = "_cardContent_o3ktw_26",
  Le = "_content_o3ktw_63",
  Me = "_shadow_o3ktw_76",
  Re = "_cardBtn_o3ktw_88",
  Fe = "_reportBtn_o3ktw_108",
  Ee = "_infoImage_o3ktw_116",
  De = "_cardInfo_o3ktw_134",
  Oe = "_infoTitle_o3ktw_152",
  Ve = "_infoTime_o3ktw_168",
  We = "_promoFullWidth_o3ktw_186",
  je = "_promoCard_o3ktw_195",
  Ae = "_promoWrapper_o3ktw_198",
  Ne = "_adaptiveCardWrapper_o3ktw_202",
  qe = {
    ProgressListItemCard: Se,
    cardContentWrapper: Te,
    cardContent: ze,
    content: Le,
    shadow: Me,
    cardBtn: Re,
    reportBtn: Fe,
    infoImage: Ee,
    cardInfo: De,
    infoTitle: Oe,
    infoTime: Ve,
    promoFullWidth: We,
    promoCard: je,
    promoWrapper: Ae,
    adaptiveCardWrapper: Ne
  },
  Ue = {
    $style: qe
  },
  Xe = j(Ie, [
    ["__cssModules", Ue]
  ]),
  Ge = W({
    __name: "ProgressListItem",
    props: {
      data: {},
      loading: {
        type: Boolean,
        default: !1
      }
    },
    emits: ["append"],
    setup(d, {
      emit: s
    }) {
      const i = d,
        y = s,
        m = I(!1),
        C = {
          handler: v,
          threshold: .5
        };

      function v(r) {
        r[0].isIntersecting && y("append")
      }
      return N(r => {
        m.value = !!r
      }, "isMobile"), (r, S) => {
        const T = ne,
          z = oe("intersect");
        return n(), b("div", {
          class: o(r.$style.ProgressListItem)
        }, [(n(!0), b(ae, null, re(i.data.results, (p, $) => (n(), L(Xe, {
          key: p.id,
          item: p,
          count: Number(i.data.count),
          "is-adaptive": e(m),
          "is-first-screen": $ < 2,
          "is-lcp": $ === 0
        }, null, 8, ["item", "count", "is-adaptive", "is-first-screen", "is-lcp"]))), 128)), d.loading ? ie((n(), b("div", {
          key: 0,
          class: o(r.$style.loading)
        }, [_(T)], 2)), [
          [z, C]
        ]) : f("", !0)], 2)
      }
    }
  }),
  Ke = "_ProgressListItem_9q7qd_15",
  He = "_loading_9q7qd_33",
  Je = {
    ProgressListItem: Ke,
    loading: He
  },
  Qe = {
    $style: Je
  },
  Ye = j(Ge, [
    ["__cssModules", Qe]
  ]),
  G = "Назад к проектам",
  Ze = "К проектам",
  K = "Online-камеры",
  xe = W({
    __name: "ProgressFilter",
    props: {
      state: {},
      loading: {
        type: Boolean
      }
    },
    emits: ["change:building", "change:date"],
    setup(d, {
      emit: s
    }) {
      const i = d,
        y = s,
        {
          dates: m
        } = he(i.state),
        {
          withCitySlug: C
        } = J(),
        {
          isRutubeOpen: v,
          activeRutubeUrl: r,
          fetchCameras: S,
          matchCameraEmbed: T,
          openRutube: z
        } = ye(),
        p = I(!1),
        $ = I(G),
        a = I(k.Large),
        u = I(k.Large),
        M = g(() => {
          const t = String(i.state.values.year ?? ""),
            c = String(i.state.values.month ?? "");
          return !t || !c ? null : `${t}-${c.padStart(2,"0")}`
        }),
        P = g(() => i.state.results[0]?.online_camera_url || ""),
        R = g(() => {
          const t = i.state.results[0]?.project;
          return t ? typeof t == "string" ? t : t.name ?? "" : ""
        }),
        l = g(() => {
          const t = i.state.values?.building;
          if (!t) return "";
          const E = (i.state.specs?.building ?? []).find(O => String(O.value) === String(t))?.label ?? "";
          return String(E).match(/\d+/)?.[0] ?? ""
        }),
        B = g(() => T(R.value, l.value));
      N(t => {
        const c = t === "desktop";
        $.value = c ? G : Ze, a.value = c ? k.Large : k.Medium, p.value = !c, u.value = t === "mobile" ? k.Small : k.Large
      }, "device");
      const q = t => {
        "building" in t && y("change:building", t), "date" in t && y("change:date", t)
      };

      function U() {
        z(B.value)
      }
      return Z(S), (t, c) => {
        const E = Q,
          O = ve;
        return n(), b("div", {
          class: o(t.$style.ProgressFilter)
        }, [h("div", {
          class: o(t.$style.buttons)
        }, [_(E, {
          "prefix-icon": "arrow-left-fill",
          size: e(a),
          "full-width": e(p),
          to: e(C)(e(Y).PROGRESS.url),
          color: e(A).Tertiary
        }, {
          default: F(() => [V(w(e($)), 1)]),
          _: 1
        }, 8, ["size", "full-width", "to", "color"]), e(B) || e(P) ? (n(), L(E, {
          key: 0,
          size: e(a),
          "prefix-icon": "camera",
          "full-width": e(p),
          color: e(A).Tertiary,
          class: o(t.$style.camera),
          to: e(B) ? void 0 : e(P),
          target: e(B) ? void 0 : "_blank",
          onClick: U
        }, {
          default: F(() => [V(w(K))]),
          _: 1
        }, 8, ["size", "full-width", "color", "class", "to", "target"])) : f("", !0)], 2), h("div", {
          class: o(t.$style.filter)
        }, [e(m)?.length ? (n(), L(O, {
          key: 0,
          "model-value": e(M),
          specs: e(m),
          placeholder: "Все периоды",
          "reset-label": "Все периоды",
          label: "Период",
          "dropdown-width": "24.4rem",
          "dropdown-height": "22.6rem",
          disabled: i.loading,
          name: "date",
          theme: "light",
          color: "primary",
          border: "",
          "mobile-modal": "",
          "modal-params": {
            title: "Период",
            swipeClose: !0,
            isCloseFooter: !0,
            isClose: !1,
            sizeOption: e(u),
            animation: "slide_bottom",
            align: "bottom"
          },
          class: o([t.$style.select, t.$style.selectDate]),
          "onUpdate:modelValue": c[0] || (c[0] = D => q(D))
        }, null, 8, ["model-value", "specs", "disabled", "modal-params", "class"])) : f("", !0), d.state.specs?.building ? (n(), L(O, {
          key: 1,
          "reset-label": "",
          "model-value": d.state.values?.building,
          specs: d.state.specs?.building,
          placeholder: "Номер дома",
          label: "Номер дома",
          name: "building",
          disabled: i.loading,
          theme: "light",
          color: "primary",
          "dropdown-width": "24.4rem",
          "dropdown-height": "22.6rem",
          "mobile-modal": "",
          border: "",
          "modal-params": {
            title: "Номер дома",
            swipeClose: !0,
            isClose: !1,
            isCloseFooter: !0,
            sizeOption: e(u),
            animation: "slide_bottom",
            align: "bottom"
          },
          class: o([t.$style.select, t.$style.selectBuilding]),
          "onUpdate:modelValue": c[1] || (c[1] = D => q(D))
        }, null, 8, ["model-value", "specs", "disabled", "modal-params", "class"])) : f("", !0), e(B) || e(P) ? (n(), L(E, {
          key: 2,
          size: e(a),
          "prefix-icon": "camera",
          "full-width": e(p),
          color: e(A).Tertiary,
          class: o(t.$style.cameraMobile),
          to: e(B) ? void 0 : e(P),
          target: e(B) ? void 0 : "_blank",
          onClick: U
        }, {
          default: F(() => [V(w(K))]),
          _: 1
        }, 8, ["size", "full-width", "color", "class", "to", "target"])) : f("", !0)], 2), _($e, {
          "model-value": e(v),
          "embed-url": e(r),
          "onUpdate:modelValue": c[2] || (c[2] = D => v.value = D)
        }, null, 8, ["model-value", "embed-url"])], 2)
      }
    }
  }),
  et = "_ProgressFilter_p5ozc_15",
  tt = "_filter_p5ozc_29",
  st = "_buttons_p5ozc_35",
  ot = "_selectDate_p5ozc_41",
  at = "_selectBuilding_p5ozc_45",
  rt = "_select_p5ozc_41",
  it = "_camera_p5ozc_59",
  nt = "_cameraMobile_p5ozc_68",
  lt = {
    ProgressFilter: et,
    filter: tt,
    buttons: st,
    selectDate: ot,
    selectBuilding: at,
    select: rt,
    camera: it,
    cameraMobile: nt
  },
  ct = {
    $style: lt
  },
  dt = j(xe, [
    ["__cssModules", ct]
  ]),
  mt = {
    key: 0,
    class: "visually-hidden"
  },
  pt = 4,
  ut = "Ход строительства",
  gt = W({
    __name: "[id]",
    async setup(d) {
      let s, i;
      const y = H(),
        {
          $fetchData: m
        } = le(),
        C = {
          project: String(y.params.id),
          year: "",
          month: "",
          building: "",
          limit: pt
        },
        {
          fetchInitialData: v,
          state: r,
          onChangeBuilding: S,
          onChangeDate: T,
          onAppendResults: z,
          onReset: p,
          isLoading: $
        } = be(String(y.params.id), {
          defaultValues: C,
          allowAllPeriods: !0,
          autoPickFirstPeriodOnBuildingChange: !1
        }),
        a = g(() => !r.results?.length),
        u = g(() => !r.flags.isReloading && r.pageInfo.hasNext),
        {
          data: M,
          error: P
        } = ([s, i] = ce(() => me(ke("getProgressProject"), () => m.projects.getProject(String(y.params.id)), "$cie2OSPUoM")), s = await s, i(), s);
      P.value && de(P.value, "[Progress Detail Page/SSR]: SSR request error");
      const R = g(() => {
        const l = pe(M.value);
        return l ? `${ut} ${l}` : ""
      });
      return Pe(null), Z(() => {
        v()
      }), (l, B) => (n(), b("div", {
        class: o([l.$style.ProgressPageItem, "page", "container"])
      }, [e(R) ? (n(), b("h1", mt, w(e(R)), 1)) : f("", !0), h("div", {
        class: o(l.$style.headerWrapper)
      }, [e(r).results[0]?.project ? (n(), b("div", {
        key: 0,
        class: o(l.$style.title)
      }, w(e(r).results[0].project), 3)) : f("", !0), _(dt, {
        state: e(r),
        "onChange:building": e(S),
        "onChange:date": e(T)
      }, null, 8, ["state", "onChange:building", "onChange:date"])], 2), _(ue, {
        "is-loading": e($) || e(r).flags.isReloading,
        "is-empty": e(a),
        "is-reload": e(r).flags.isReloading,
        "empty-data": e(x),
        background: !1,
        "is-padding": !1,
        class: o(l.$style.wrapperCards),
        onReset: e(p)
      }, {
        default: F(() => [_(Ye, {
          loading: e(u),
          data: e(r),
          onAppend: e(z)
        }, null, 8, ["loading", "data", "onAppend"])]),
        _: 1
      }, 8, ["is-loading", "is-empty", "is-reload", "empty-data", "class", "onReset"])], 2))
    }
  }),
  _t = "_ProgressPageItem_1qzv2_15",
  ft = "_headerWrapper_1qzv2_15",
  yt = "_title_1qzv2_29",
  Ct = "_wrapperCards_1qzv2_44",
  vt = {
    ProgressPageItem: _t,
    headerWrapper: ft,
    title: yt,
    wrapperCards: Ct
  },
  ht = {
    $style: vt
  },
  ds = j(gt, [
    ["__cssModules", ht]
  ]);
export {
  ds as
  default
};