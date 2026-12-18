import {
  e as K
} from "./tElfz0Pu.js";
import {
  h as v,
  Z as w,
  d as S,
  j as J,
  v as h,
  E as I,
  k as F,
  o as a,
  b as u,
  n as s,
  l as k,
  _ as Q,
  g as o,
  e as c,
  c as E,
  q as U,
  w as M,
  s as $,
  t as _,
  f as b,
  p as G,
  m as H,
  T as Z,
  P as Y,
  i as R,
  a8 as x,
  F as N,
  G as ee,
  a7 as te,
  a4 as se,
  I as oe,
  J as re,
  L as ne,
  K as ae
} from "./DYg5hYBM.js";
import {
  t as ie
} from "./Ddx0zIlr.js";
import {
  g as le
} from "./CGr6UNLw.js";
import {
  C as pe,
  a as ce
} from "./SMnbgzml.js";
import {
  u as me
} from "./bwvCOahy.js";
import {
  S as de
} from "./CMKdtzIs.js";
import {
  S as _e
} from "./VtgBHIuk.js";
import {
  u as ue,
  a as ge
} from "./DKZjhNTj.js";
import {
  u as ye
} from "./BpfvUJn4.js";
import "./05mxoqqU.js";
import "./B6WKjoCW.js";
import "./FFb1ww2e.js";
import "./xajqwHTC.js";
import "./BCMz2uo3.js";
import "./BDPKx9dD.js";
import "./CdAr2hZX.js";
import "./CkhpGIdL.js";
import "./CPvxFMkp.js";
import "./BMM3Vo6i.js";
import "./C_kF9PTb.js";
import "./9svy7Ab5.js";
import "./DFbZ7N5D.js";
import "./BkaYJT2R.js";
import "./CoCZ-Ffj.js";
import "./BSLaN7Kk.js";
import "./C4ukvIDm.js";
import "./Li5BTTQl.js";
import "./D-WPymRQ.js";
import "./BBpftny1.js";
import "./CBzAmvCj.js";
import "./CEhZRjgH.js";
import "./DqLUb6vT.js";
import "./BNnbVc4E.js";
import "./BP6h3vKQ.js";
import "./DUAkSe4l.js";
import "./CetFCjsH.js";
import "./B499eCia.js";
import "./BYvkOuQo.js";
import "./C2cQi9n_.js";

function fe(g, t = 3) {
  function r(l) {
    const e = [...l];
    return (w(g).itemsPromo.sort((m, f) => m.index - f.index) || [])?.forEach(m => {
      e.splice(m.index, 0, m)
    }), e
  }

  function d(l) {
    const e = [...l];
    if (w(g).items.length < w(g).count) {
      let y = e.reduce((m, f) => f.wide ? m + 2 : m + 1, 0);
      y %= t, e.length -= y
    }
    return e
  }
  return {
    list: v(() => {
      const l = w(g)?.items;
      let e = Array.isArray(l) ? [...l] : [];
      return e = r(e), e = d(e), e
    })
  }
}
const ve = "Online-камеры",
  ke = "Читать отчёт",
  $e = S({
    __name: "ProgressListCard",
    props: {
      item: {
        default: () => ({})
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
    setup(g) {
      const t = g,
        {
          withCitySlug: r
        } = J(),
        d = {
          QUARTER: "квартала",
          DATE: "Срок сдачи до"
        },
        i = h(!1),
        l = h(I.Medium),
        e = v(() => r(`${Y.PROGRESS.url}${t.item.slug}/`)),
        y = v(() => t.item.completion_quarter && t.item.completion_year ?
          `${d.DATE} ${ie(t.item.completion_quarter)} ${d.QUARTER} ${t.item.completion_year} года` : ""),
        m = v(() => t.item.last_progress_title || t.item.last_progress_description),
        f = v(() => t.item.last_progress_title && t.item.last_progress_description);
      return F(p => {
        l.value = p ? I.Medium : I.Small
      }, "isDesktop"), (p, P) => {
        const L = Q,
          C = U,
          T = G;
        return a(), u("div", {
          class: s(p.$style.ProgressListCard)
        }, [k(L, {
          to: o(e),
          "aria-label": t.item.name,
          class: s(p.$style.overlayLink)
        }, null, 8, ["to", "aria-label", "class"]), c("div", {
          class: s(p.$style.cardContentWrapper)
        }, [c("div", {
          class: s(p.$style.content)
        }, [c("div", {
          class: s(p.$style.shadow)
        }, null, 2), c("div", {
          class: s(p.$style.cardBtn)
        }, [o(f) ? (a(), E(C, {
          key: 0,
          color: "tertiary",
          theme: "grey",
          class: s(p.$style.reportBtn),
          size: o(l),
          onClick: P[0] || (P[0] = n => i.value = !0)
        }, {
          default: M(() => [$(_(ke))]),
          _: 1
        }, 8, ["class", "size"])) : b("", !0), t.item.online_camera_url ? (a(), E(C, {
          key: 1,
          color: "tertiary",
          theme: "grey",
          size: o(l),
          "prefix-icon": "camera",
          to: t.item.online_camera_url,
          target: "_blank"
        }, {
          default: M(() => [$(_(ve))]),
          _: 1
        }, 8, ["size", "to"])) : b("", !0)], 2), k(T, H({
          image: t.item.image,
          alt: t.item.name,
          width: 670,
          class: p.$style.infoImage
        }, o(le)(t.isFirstScreen, t.isLcp)), null, 16, ["image", "alt", "class"]), o(m) ? (a(), u("div", {
          key: 0,
          class: s(p.$style.cardContent)
        }, [k(pe, {
          title: t.item.last_progress_title,
          subtitle: t.item.last_progress_description
        }, null, 8, ["title", "subtitle"])], 2)) : b("", !0)], 2), c("div", {
          class: s(p.$style.cardInfo)
        }, [c("div", {
          class: s(p.$style.adaptiveCardWrapper)
        }, [t.item.name ? (a(), u("p", {
          key: 0,
          class: s(p.$style.infoTitle)
        }, _(t.item.name), 3)) : b("", !0)], 2), c("div", null, [o(y) ? (a(), u("p", {
          key: 0,
          class: s(p.$style.infoTime)
        }, _(o(y)), 3)) : b("", !0)])], 2)], 2), k(ce, {
          modelValue: o(i),
          "onUpdate:modelValue": P[1] || (P[1] = n => Z(i) ? i.value = n : null),
          title: t.item.last_progress_title,
          subtitle: t.item.last_progress_description
        }, null, 8, ["modelValue", "title", "subtitle"])], 2)
      }
    }
  }),
  be = "_ProgressListCard_1ekkr_15",
  Pe = "_infoImage_1ekkr_28",
  Ee = "_cardContent_1ekkr_31",
  Le = "_overlayLink_1ekkr_36",
  Ce = "_cardContentWrapper_1ekkr_42",
  Ie = "_content_1ekkr_58",
  he = "_shadow_1ekkr_72",
  Te = "_cardBtn_1ekkr_85",
  Be = "_reportBtn_1ekkr_106",
  Me = "_cardInfo_1ekkr_144",
  Se = "_adaptiveCardWrapper_1ekkr_163",
  Re = "_infoTitle_1ekkr_169",
  we = "_infoTime_1ekkr_186",
  Ae = {
    ProgressListCard: be,
    infoImage: Pe,
    cardContent: Ee,
    overlayLink: Le,
    cardContentWrapper: Ce,
    content: Ie,
    shadow: he,
    cardBtn: Te,
    reportBtn: Be,
    cardInfo: Me,
    adaptiveCardWrapper: Se,
    infoTitle: Re,
    infoTime: we
  },
  Fe = {
    $style: Ae
  },
  We = R($e, [
    ["__cssModules", Fe]
  ]),
  D = "Подписаться",
  O = "Подписывайтесь на наш telegram-канал со смыслом",
  Ne = S({
    __name: "FormInvite",
    props: {
      isEven: {
        type: Boolean,
        default: !1
      }
    },
    setup(g) {
      const t = g,
        r = h(!1),
        d = h(I.Large),
        i = {
          SUBSCRIBE: "Подписывайтесь",
          OUR: "на наш",
          TELEGRAM: "telegram-канал",
          MEANING: "со смыслом"
        },
        {
          telegramRedirect: l
        } = me();
      return F(e => {
        r.value = e === "mobile", d.value = e === "desktop" ? I.Large : I.Medium
      }, "device"), (e, y) => {
        const m = G,
          f = U;
        return a(), u("div", {
          class: s(e.$style.FormInvite)
        }, [t.isEven && !o(r) ? (a(), u("div", {
          key: 0,
          class: s(e.$style.adaptiveLink)
        }, [c("p", {
          class: s(e.$style.titleLink)
        }, [$(_(i.SUBSCRIBE) + " " + _(i.OUR) + " ", 1), y[0] || (y[0] = c("br", null, null, -1)), c("span", {
          class: s(e.$style.subTitleLink)
        }, _(i.TELEGRAM) + " " + _(i.MEANING), 3)], 2), k(m, {
          image: "/images/progress/paperPlaneEven.png",
          width: 1360,
          alt: O,
          "no-lazy": "",
          "no-preview": "",
          class: s(e.$style.evenImage)
        }, null, 8, ["class"]), o(l) ? (a(), E(f, {
          key: 0,
          size: o(d),
          color: "secondary",
          "form-type": "subscribe",
          to: o(l),
          target: "_blank"
        }, {
          default: M(() => [$(_(D))]),
          _: 1
        }, 8, ["size", "to"])) : b("", !0)], 2)) : (a(), u("div", {
          key: 1,
          class: s(e.$style.adaptiveFour)
        }, [c("p", {
          class: s(e.$style.titleLink)
        }, [$(_(i.SUBSCRIBE) + " ", 1), c("br", {
          class: s(e.$style.isMobile)
        }, null, 2), $(" " + _(i.OUR) + " ", 1), c("span", {
          class: s(e.$style.subTitleLink)
        }, [$(_(i.TELEGRAM) + " ", 1), c("br", {
          class: s(e.$style.isMobile)
        }, null, 2), $(" " + _(i.MEANING), 1)], 2)], 2), c("div", {
          class: s(e.$style.btnPosition)
        }, [o(l) ? (a(), E(f, {
          key: 0,
          size: o(d),
          color: "secondary",
          "form-type": "subscribe",
          to: o(l),
          target: "_blank"
        }, {
          default: M(() => [$(_(D))]),
          _: 1
        }, 8, ["size", "to"])) : b("", !0)], 2), k(m, {
          image: "/images/progress/paperPlaneNotEven.png",
          width: 660,
          "no-lazy": "",
          "no-preview": "",
          alt: O,
          class: s(e.$style.notEvenImage)
        }, null, 8, ["class"])], 2))], 2)
      }
    }
  }),
  De = "_FormInvite_1baqr_15",
  Oe = "_adaptiveLink_1baqr_19",
  ze = "_evenImage_1baqr_36",
  Ve = "_titleLink_1baqr_47",
  qe = "_subTitleLink_1baqr_72",
  Ue = "_adaptiveFour_1baqr_76",
  Ge = "_btnPosition_1baqr_102",
  je = "_notEvenImage_1baqr_106",
  Xe = "_isMobile_1baqr_112",
  Ke = {
    FormInvite: De,
    adaptiveLink: Oe,
    evenImage: ze,
    titleLink: Ve,
    subTitleLink: qe,
    adaptiveFour: Ue,
    btnPosition: Ge,
    notEvenImage: je,
    isMobile: Xe
  },
  Je = {
    $style: Ke
  },
  z = R(Ne, [
    ["__cssModules", Je]
  ]),
  Qe = S({
    __name: "ProgressPromoCard",
    props: {
      isEven: {
        type: Boolean,
        default: !1
      },
      wide: {
        type: Boolean,
        default: !1
      }
    },
    setup(g) {
      const t = g;
      return (r, d) => t.wide ? (a(), u("div", {
        key: 0,
        class: s([r.$style.ProgressPromoCard, r.$style.promoFullWidth])
      }, [k(z, {
        "is-even": !0
      })], 2)) : (a(), u("div", {
        key: 1,
        class: s([r.$style.ProgressPromoCard, r.$style.promoCard])
      }, [c("div", {
        class: s(r.$style.promoWrapper)
      }, [k(z, {
        "is-even": !1
      })], 2)], 2))
    }
  }),
  He = "_ProgressPromoCard_pm61t_15",
  Ze = "_promoFullWidth_pm61t_35",
  Ye = "_promoCard_pm61t_41",
  xe = "_promoWrapper_pm61t_41",
  et = {
    ProgressPromoCard: He,
    promoFullWidth: Ze,
    promoCard: Ye,
    promoWrapper: xe
  },
  tt = {
    $style: et
  },
  st = R(Qe, [
    ["__cssModules", tt]
  ]),
  ot = S({
    __name: "ProgressList",
    props: {
      isEven: {
        type: Boolean,
        default: !1
      },
      data: {
        default: () => []
      },
      loading: {
        type: Boolean,
        default: !1
      },
      hasNext: {
        type: Boolean,
        default: !1
      }
    },
    emits: ["append"],
    setup(g, {
      emit: t
    }) {
      const r = g,
        d = t,
        i = h(!1);

      function l() {
        d("append")
      }

      function e(n) {
        n[0].isIntersecting && l()
      }
      const y = {
          handler: e,
          threshold: .5
        },
        m = v(() => i.value ? 1 : 2),
        f = v(() => {
          if (i.value) return !1;
          const n = r.data?.length ?? 0;
          return n % 2 === 1 && n <= 3
        }),
        p = v(() => f.value ? r.data?.length ?? 0 : 2),
        P = v(() => !f.value),
        L = v(() => {
          const n = r.data,
            A = n?.length ?? 0;
          return {
            items: n,
            itemsPromo: [{
              id: "promo_callBackForm",
              index: p.value,
              type: "promo",
              wide: P.value
            }],
            count: A
          }
        }),
        C = n => n?.type === "promo",
        {
          list: T
        } = fe(L, m.value);
      return F(n => {
        i.value = !!n
      }, "isMobile"), (n, A) => {
        const j = se,
          X = x("intersect");
        return a(), u("div", {
          class: s(n.$style.ProgressList)
        }, [(a(!0), u(N, null, ee(o(T), (B, W) => (a(), u(N, null, [C(B) ? (a(), E(st, {
          key: `promo-${B.id}`,
          "is-even": !!r.isEven,
          wide: !!B.wide
        }, null, 8, ["is-even", "wide"])) : (a(), E(We, {
          key: `card-${B.id}`,
          item: B,
          "is-even": !!r.isEven,
          "is-first-screen": W < 2,
          "is-lcp": W === 0
        }, null, 8, ["item", "is-even", "is-first-screen", "is-lcp"]))], 64))), 256)), r.hasNext && r.data?.length ? te((a(), u("div", {
          key: 0,
          class: s(n.$style.loading)
        }, [k(j, {
          size: "custom",
          class: s(n.$style.pagination)
        }, null, 8, ["class"])], 2)), [
          [X, y]
        ]) : b("", !0)], 2)
      }
    }
  }),
  rt = "_ProgressList_1h9de_15",
  nt = "_loading_1h9de_31",
  at = "_pagination_1h9de_37",
  it = {
    ProgressList: rt,
    loading: nt,
    pagination: at
  },
  lt = {
    $style: it
  },
  pt = R(ot, [
    ["__cssModules", lt]
  ]),
  ct = "Ход строительства проектов в",
  V = "Ход строительства",
  mt = "в",
  q = 4,
  dt = S({
    __name: "index",
    async setup(g) {
      let t, r;
      const {
        $fetchData: d
      } = oe(), i = h(q), l = {
        limit: q,
        offset: 0
      }, {
        state: e,
        onAppendResults: y
      } = ue(l, d.projectsProgress, !1, !1, i.value, !0), {
        fetchDataFromServer: m,
        prepareStates: f
      } = ge(l, d.projectsProgress, !0), p = ye("getProgress"), {
        data: P,
        error: L
      } = ([t, r] = re(() => ae(p, async () => m(), "$hJXo7KOyiR")), t = await t, r(), t);
      L.value ? ne(L.value, "[fetchProgress/SSR] SSR request error") : f(e, P.value);
      const C = v(() => (e.results?.length ?? 0) % 2 === 0),
        T = v(() => !e.results?.length);
      return (n, A) => (a(), u("div", {
        class: s([n.$style.ProgressPage, "page", "container"])
      }, [c("h1", {
        class: "visually-hidden",
        innerHTML: V
      }), c("div", {
        class: s(n.$style.filterWrapper)
      }, [k(de, {
        size: "small",
        class: s(n.$style.title),
        title: ct,
        "title-mobile": V,
        "title-mobile-two": mt
      }, null, 8, ["class"])], 2), c("div", {
        class: s(n.$style.wrapperObjects)
      }, [k(_e, {
        "is-loading": o(e).flags.isReloading,
        "is-reload": o(e).flags.isReloading,
        "is-empty": o(T),
        "empty-data": o(K),
        background: !1,
        "is-padding": !1,
        "is-reset": !1
      }, {
        default: M(() => [o(e).results?.length ? (a(), E(pt, {
          key: 0,
          data: o(e).results,
          loading: o(e).flags.isReloading,
          "is-even": o(C),
          "has-next": o(e).pageInfo.hasNext,
          onAppend: o(y)
        }, null, 8, ["data", "loading", "is-even", "has-next", "onAppend"])) : b("", !0)]),
        _: 1
      }, 8, ["is-loading", "is-reload", "is-empty", "empty-data"])], 2)], 2))
    }
  }),
  _t = "_ProgressPage_okbyr_15",
  ut = "_filterWrapper_okbyr_30",
  gt = "_title_okbyr_39",
  yt = "_wrapperObjects_okbyr_43",
  ft = "_input_okbyr_57",
  vt = "_isMobile_okbyr_72",
  kt = {
    ProgressPage: _t,
    filterWrapper: ut,
    title: gt,
    wrapperObjects: yt,
    input: ft,
    isMobile: vt
  },
  $t = {
    $style: kt
  },
  is = R(dt, [
    ["__cssModules", $t]
  ]);
export {
  is as
  default
};