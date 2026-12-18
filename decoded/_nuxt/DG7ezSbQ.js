const __vite__mapDeps = (i, m = __vite__mapDeps, d = (m.f || (m.f = ["./DgV3LFCd.js", "./DYg5hYBM.js", "./05mxoqqU.js", "./entry.Dqy4xDL9.css", "./DrhyrGKP.js",
  "./CcBGes6l.js", "./CCijRdYA.js", "./TooltipWithModal.iREeAEo8.css", "./Buiez19i.js", "./BCBCw00c.js", "./VTag.BSPcBYkd.css", "./C2cQi9n_.js",
  "./VTags.CnW0etGq.css", "./BGn2ZPQ_.js", "./Sa9WaGrU.js", "./LotCardProjectInfo.CDyn_Xlg.css", "./CpkD8FxF.js", "./9svy7Ab5.js", "./CbqNsXiQ.js",
  "./ShareModal.DzAXkWo1.css", "./LotFavoriteButton.DSZovzqq.css", "./ChTxpRiN.js", "./VZoom.D89yFQWz.css", "./C_kF9PTb.js", "./DFbZ7N5D.js",
  "./BkaYJT2R.js", "./CoCZ-Ffj.js", "./VInfo.dLzQBk-2.css", "./VCheckbox.BB78zCeb.css", "./CkhpGIdL.js", "./BSLaN7Kk.js", "./VRating.ZwUQz1KC.css",
  "./C4ukvIDm.js", "./VTextArea.JNDl3XAo.css", "./Li5BTTQl.js", "./D-WPymRQ.js", "./BBpftny1.js", "./VFileUpload.DTAmwJ_g.css", "./CBzAmvCj.js",
  "./VFile.BnM2kgoz.css", "./CEhZRjgH.js", "./CdAr2hZX.js", "./BDPKx9dD.js", "./VSelect.Be6YuN6m.css", "./DqLUb6vT.js", "./BNnbVc4E.js",
  "./VTab.CkjZDvXk.css", "./VTabBar.CM0gReYU.css", "./BP6h3vKQ.js", "./DUAkSe4l.js", "./InputSearchResults.C1Gntf21.css", "./CetFCjsH.js",
  "./VScrollBox.tW3unK0o.css", "./B499eCia.js", "./VInput.B33AP4eM.css", "./BYvkOuQo.js", "./VCalendarPicker.Cvj_wgN-.css",
  "./BaseFormModal.C3uXTkOB.css", "./BMM3Vo6i.js", "./CvZD_X7p.js", "./DBtzDKvT.js", "./VScrollBar.CGdK5D9k.css", "./COTpNHyp.js",
  "./PanZoom.CBJAjqqE.css", "./CPvxFMkp.js", "./EmptySection.BF5NYXe8.css", "./BoTow-LV.js", "./LotCompass.jLBEierr.css", "./Dac8SJv4.js",
  "./VisualHover.CK9Jbf-A.css", "./ParkingStorageTemplate.D16lkt2e.css"
]))) => i.map(i => d[i]);
import {
  h,
  Z as H,
  d as j,
  I as pt,
  o as a,
  c as w,
  an as mt,
  w as T,
  e as f,
  n as o,
  l as p,
  g as t,
  i as F,
  b as m,
  Y as Tt,
  m as J,
  u as Y,
  k as X,
  f as M,
  p as Q,
  s as G,
  t as z,
  v as V,
  q as U,
  F as N,
  G as q,
  a1 as W,
  H as yt,
  a3 as D,
  j as nt,
  _ as gt,
  P as K,
  E,
  r as rt,
  N as ft,
  y as $t,
  W as Pt,
  U as Ft,
  V as jt,
  R as at,
  a as lt,
  A as Rt,
  B as zt,
  C as Et,
  D as Vt,
  as as xt,
  a0 as At,
  a8 as It,
  a7 as Ot,
  a4 as Dt
} from "./DYg5hYBM.js";
import {
  E as et
} from "./DrYileOp.js";
import {
  L as ht,
  S as vt,
  a as bt,
  b as Nt
} from "./RoJee7PC.js";
import it from "./BSx5z1MT.js";
import {
  h as Z,
  i as qt,
  j as Ht
} from "./C_kF9PTb.js";
import {
  F as Gt
} from "./1vIekQ_K.js";
import {
  M as Wt
} from "./B2Gox_-q.js";
import {
  _ as Ut
} from "./BMM3Vo6i.js";
import {
  t as st,
  l as ot
} from "./nuNBjvV0.js";
import {
  u as ct,
  L as wt,
  a as Lt,
  b as Xt
} from "./CcBGes6l.js";
import {
  _ as Jt
} from "./Buiez19i.js";
import {
  _ as Ct
} from "./CpkD8FxF.js";
import {
  u as Kt
} from "./CcqFabbn.js";
import {
  u as Yt,
  V as Zt
} from "./CmqKJOCk.js";
import {
  u as Qt
} from "./ohxVmN6G.js";
import {
  c as ut
} from "./BGn2ZPQ_.js";
import {
  _ as te,
  C as ee
} from "./ypSbLUkJ.js";
import {
  _ as se
} from "./CkhpGIdL.js";
import {
  E as oe
} from "./CPvxFMkp.js";
import {
  P as ne
} from "./BUFZ9Mmh.js";

function kt(r, s = 3) {
  function e(_, l, i) {
    const v = [];
    for (let n = _; n <= i; n += l) v.push(n);
    return v
  }
  const c = (_, l = 1) => _ ? _.wide ? l : 1 : 0,
    d = () => (H(r).itemsPromo || []).slice().sort((_, l) => Number(_.index ?? 0) - Number(l.index ?? 0)),
    b = (_, l, i) => {
      const v = l * _ + i * _ + 10;
      return _ === 2 ? e(1, 4, v) : []
    };

  function u(_, l) {
    const i = [];
    let v = 0;
    for (let n = 0; n < _.length; n++) v += c(_[n], l), i[n] = v;
    return i
  }

  function y(_, l, i, v) {
    const n = new Map,
      S = (B, k) => {
        const R = n.get(B) || [];
        R.push(k), n.set(B, R)
      };
    for (let B = 0; B < _.length; B++) {
      const k = _[B],
        R = B < i.length ? i[B] : Number(k.index ?? 1 / 0);
      let P = v;
      for (let I = 0; I < l.length; I++)
        if (l[I] >= R) {
          P = I + 1;
          break
        } v > 0 && P === 0 && (P = 1), P < 0 && (P = 0), P > v && (P = v), S(P, k)
    }
    return n
  }

  function $(_) {
    const l = [..._],
      i = d(),
      v = H(s),
      n = b(v, l.length, i.length),
      S = u(l, v),
      B = y(i, S, n, l.length),
      k = [];
    B.has(0) && k.push(...B.get(0));
    for (let R = 0; R < l.length; R++) {
      k.push(l[R]);
      const P = R + 1;
      B.has(P) && k.push(...B.get(P))
    }
    if (l.length === 0) {
      const R = [];
      Array.from(B.keys()).sort((P, I) => P - I).forEach(P => {
        P > 0 && R.push(...B.get(P))
      }), R.length && k.push(...R)
    }
    return k
  }

  function L(_) {
    const l = [..._];
    return d().forEach(v => {
      let n = Number(v.index ?? 0);
      (!Number.isFinite(n) || n < 0) && (n = 0), n > l.length && (n = l.length), l.splice(n, 0, v)
    }), l
  }

  function C(_) {
    const l = [..._],
      i = H(r).items.length,
      v = H(r).count,
      n = H(s);
    if (i < v) {
      let S = l.reduce((B, k) => B + (k.wide ? n : 1), 0);
      S %= n, l.length -= S
    }
    return l
  }
  return {
    list: h(() => {
      const _ = H(r)?.items;
      let l = Array.isArray(_) ? [..._] : [];
      return l = H(s) === 2 ? $(l) : L(l), l = C(l), l
    })
  }
}
const ae = j({
    __name: "LotCardSkeleton",
    setup(r) {
      const {
        $device: s
      } = pt();
      return (e, c) => {
        const d = it,
          b = mt;
        return a(), w(b, null, {
          default: T(() => [f("div", {
            class: o(e.$style.LotCardSkeleton)
          }, [f("div", {
            class: o(e.$style.header)
          }, [p(d, {
            width: "80%",
            height: t(s).isDesktop ? "1.6rem" : "1.8rem"
          }, null, 8, ["height"])], 2), f("div", {
            class: o(e.$style.price)
          }, [p(d, {
            width: "50%",
            height: (t(s).isDesktop, "2.8rem")
          }, null, 8, ["height"]), f("div", {
            class: o(e.$style.mortgage)
          }, [p(d, {
            width: "60%",
            height: (t(s).isDesktop, "3rem")
          }, null, 8, ["height"])], 2)], 2), f("div", {
            class: o(e.$style.slider)
          }, [p(d, {
            width: "100%",
            height: "100%"
          })], 2), f("div", {
            class: o(e.$style.content)
          }, [f("div", {
            class: o(e.$style.title)
          }, [p(d, {
            width: "80%",
            height: t(s).isDesktop ? "2.5rem" : "2rem"
          }, null, 8, ["height"]), p(d, {
            width: "30%",
            height: t(s).isDesktop ? "2.5rem" : "2rem"
          }, null, 8, ["height"])], 2)], 2)], 2)]),
          _: 1
        })
      }
    }
  }),
  le = "_LotCardSkeleton_ywlnw_15",
  re = "_header_ywlnw_34",
  ie = "_mortgage_ywlnw_40",
  ce = "_slider_ywlnw_44",
  ue = "_title_ywlnw_49",
  de = "_info_ywlnw_62",
  _e = {
    LotCardSkeleton: le,
    header: re,
    mortgage: ie,
    slider: ce,
    title: ue,
    info: de
  },
  pe = {
    $style: _e
  },
  me = F(ae, [
    ["__cssModules", pe]
  ]),
  ye = j({
    __name: "LotCardBase",
    props: {
      data: {},
      loading: {
        type: Boolean
      },
      isCompare: {
        type: Boolean
      },
      row: {
        type: Boolean
      },
      noLazy: {
        type: Boolean
      },
      isLcp: {
        type: Boolean
      },
      type: {},
      isTooltip: {
        type: Boolean
      }
    },
    setup(r) {
      const s = r;
      return (e, c) => (a(), m("div", {
        class: o(e.$style.LotCardBase)
      }, [s.loading ? (a(), w(me, {
        key: 1,
        class: o(e.$style.skeleton)
      }, null, 8, ["class"])) : (a(), w(ht, Tt(J({
        key: 0
      }, e.$props)), null, 16))], 2))
    }
  }),
  ge = "_LotCardBase_1ni2b_15",
  fe = {
    LotCardBase: ge
  },
  $e = {
    $style: fe
  },
  dt = F(ye, [
    ["__cssModules", $e]
  ]),
  he = ["innerHTML"],
  ve = ["innerHTML"],
  be = j({
    __name: "LotFormStatus",
    props: {
      status: {
        default: null
      },
      row: {
        type: Boolean,
        default: !1
      }
    },
    emits: ["reset"],
    setup(r, {
      emit: s
    }) {
      const e = r,
        c = Y(),
        d = s,
        b = {
          title: "Спасибо за участие в опросе!",
          description: "Это помогает нам улучшать опыт взаимодействия с&nbsp;сайтом и делать его ещё удобнее и информативнее.",
          image: "/images/form/success.png",
          button_text: ""
        },
        u = {
          title: "Техническая ошибка",
          description: "Извините, произошла ошибка на стороне сервера. Пожалуйста, попробуйте пройти опрос ещё раз.",
          image: "/images/form/error.png",
          button_text: "Попробовать ещё раз"
        },
        y = {
          [Z.success]: b,
          [Z.error]: u
        },
        $ = V("large"),
        L = h(() => y[e.status]),
        C = h(() => [{
          [c._row]: e.row,
          [c[`_${e.status}`]]: e.status
        }]);
      return X(g => {
        $.value = g === "tablet" ? "medium" : g === "mobile" ? "small" : "large"
      }, "device"), (g, _) => {
        const l = Q,
          i = U;
        return a(), m("div", {
          class: o([t(c).LotFormStatus, t(C)])
        }, [f("div", {
          class: o(t(c).top)
        }, [t(L).title ? (a(), m("div", {
          key: 0,
          class: o(t(c).title),
          innerHTML: t(L).title
        }, null, 10, he)) : M("", !0), t(L).description ? (a(), m("div", {
          key: 1,
          class: o(t(c).description),
          innerHTML: t(L).description
        }, null, 10, ve)) : M("", !0)], 2), t(L).image ? (a(), m("div", {
          key: 0,
          class: o(t(c).wrapperImage)
        }, [p(l, {
          class: o(t(c).image),
          image: t(L).image,
          width: 400,
          height: 400,
          alt: t(L).title,
          "no-lazy": "",
          "no-preview": ""
        }, null, 8, ["class", "image", "alt"])], 2)) : M("", !0), e.status === t(Z).error && t(L)?.button_text ? (a(), w(i, {
          key: 1,
          class: o(t(c).button),
          size: t($),
          "full-width": "",
          onClick: _[0] || (_[0] = v => d("reset"))
        }, {
          default: T(() => [G(z(t(L)?.button_text), 1)]),
          _: 1
        }, 8, ["class", "size"])) : M("", !0)], 2)
      }
    }
  }),
  we = "_LotFormStatus_1m4vx_15",
  Le = "__row_1m4vx_22",
  Ce = "__error_1m4vx_25",
  ke = "_top_1m4vx_31",
  Be = "_button_1m4vx_34",
  Se = "_description_1m4vx_38",
  Me = "_wrapperImage_1m4vx_41",
  Te = "_title_1m4vx_50",
  Pe = "_image_1m4vx_61",
  Fe = {
    LotFormStatus: we,
    _row: Le,
    _error: Ce,
    top: ke,
    button: Be,
    description: Se,
    wrapperImage: Me,
    title: Te,
    image: Pe
  },
  je = {
    $style: Fe
  },
  Re = F(be, [
    ["__cssModules", je]
  ]),
  ze = ["innerHTML"],
  Ee = j({
    __name: "LotForm",
    props: {
      data: {},
      row: {
        type: Boolean,
        default: !1
      }
    },
    setup(r) {
      const s = r,
        {
          $fetchData: e
        } = pt(),
        c = Y(),
        d = V(null),
        {
          state: b,
          loading: u,
          submit: y,
          resetForm: $
        } = qt({
          rules: {},
          initialState: {},
          name: "LotForm"
        });
      async function L(l) {
        b.answer = l.id, await y(C, () => d.value = Z.success, () => d.value = Z.error)
      }
      async function C(l) {
        const i = Ht(l, b);
        await e.requests.sendFormAnswer(i)
      }

      function g() {
        d.value = null, $()
      }
      const _ = h(() => [{
        [c._row]: s.row
      }]);
      return (l, i) => {
        const v = U;
        return a(), m("div", {
          class: o([t(c).LotForm, t(_)])
        }, [p(W, {
          name: "fade",
          mode: "out-in"
        }, {
          default: T(() => [t(d) ? (a(), w(Re, {
            key: 1,
            status: t(d),
            row: s.row,
            onReset: g
          }, null, 8, ["status", "row"])) : (a(), m("div", {
            key: 0,
            class: o(t(c).wrapper)
          }, [s.data?.text ? (a(), m("div", {
            key: 0,
            class: o(t(c).title),
            innerHTML: s.data.text
          }, null, 10, ze)) : M("", !0), s.data?.answers?.length ? (a(), m("div", {
            key: 1,
            class: o(t(c).answers)
          }, [(a(!0), m(N, null, q(s.data.answers, n => (a(), w(v, {
            key: `answers-${n.id}`,
            class: o(t(c).button),
            disabled: t(u),
            theme: "light",
            color: "tertiary",
            size: "large",
            "full-width": "",
            onClick: S => L(n)
          }, {
            default: T(() => [G(z(n.text), 1)]),
            _: 2
          }, 1032, ["class", "disabled", "onClick"]))), 128))], 2)) : M("", !0), s.data?.answers?.length ? (a(), m("div", {
            key: 2,
            class: o([t(c).answers, t(c)._adaptive])
          }, [(a(!0), m(N, null, q(s.data.answers, n => (a(), w(v, {
            key: `answers-${n.id}`,
            class: o(t(c).button),
            disabled: t(u),
            theme: "light",
            color: "tertiary",
            "full-width": "",
            onClick: S => L(n)
          }, {
            default: T(() => [G(z(n.text), 1)]),
            _: 2
          }, 1032, ["class", "disabled", "onClick"]))), 128))], 2)) : M("", !0)], 2))]),
          _: 1
        })], 2)
      }
    }
  }),
  Ve = "_LotForm_192jh_15",
  xe = "__row_192jh_24",
  Ae = "_wrapper_192jh_28",
  Ie = "_answers_192jh_33",
  Oe = "_button_192jh_36",
  De = "_title_192jh_47",
  Ne = "__adaptive_192jh_62",
  qe = {
    LotForm: Ve,
    _row: xe,
    wrapper: Ae,
    answers: Ie,
    button: Oe,
    title: De,
    _adaptive: Ne
  },
  He = {
    $style: qe
  },
  Bt = F(Ee, [
    ["__cssModules", He]
  ]),
  Ge = ["innerHTML"],
  We = "/video/background-footer-form.mp4",
  Ue = j({
    __name: "FormConsultationBanner",
    props: {
      title: {
        default: ""
      },
      buttonText: {
        default: ""
      },
      row: {
        type: Boolean,
        default: !1
      }
    },
    setup(r) {
      const s = r,
        e = Y(),
        c = h(() => [{
          [e._row]: s.row
        }]);
      return (d, b) => (a(), m("div", {
        class: o([t(e).FormConsultationBanner, t(c)])
      }, [f("div", {
        class: o(t(e).wrapperVideo)
      }, [p(Wt, {
        class: o(t(e).video),
        video: We,
        loop: "",
        "is-lazy-video": ""
      }, null, 8, ["class"])], 2), f("div", {
        class: o(t(e).content)
      }, [s.title ? (a(), m("div", {
        key: 0,
        class: o(t(e).title),
        innerHTML: s.title
      }, null, 10, Ge)) : M("", !0), p(Ut, {
        label: s.buttonText,
        theme: "accent",
        color: "tertiary"
      }, null, 8, ["label"])], 2)], 2))
    }
  }),
  Xe = "_FormConsultationBanner_4r0or_15",
  Je = "__row_4r0or_22",
  Ke = "_content_4r0or_25",
  Ye = "_wrapperVideo_4r0or_28",
  Ze = "_video_4r0or_36",
  Qe = "_title_4r0or_54",
  ts = {
    FormConsultationBanner: Xe,
    _row: Je,
    content: Ke,
    wrapperVideo: Ye,
    video: Ze,
    title: Qe
  },
  es = {
    $style: ts
  },
  ss = F(Ue, [
    ["__cssModules", es]
  ]),
  _t = "Поможем с подбором <br> помещения",
  os = "Поможем с подбором квартиры мечты",
  ns = j({
    __name: "LotFormConsultation",
    setup(r) {
      const s = yt(),
        e = h(() => s.path.startsWith(`/${D.Commercial}`)),
        c = h(() => e.value ? _t : os),
        d = h(() => ({
          title: c.value,
          buttonText: "Оставить заявку"
        })),
        b = h(() => e.value ? _t : "");
      return (u, y) => (a(), m("div", {
        class: o(u.$style.LotFormConsultation)
      }, [p(Gt, {
        class: o(u.$style.desktop),
        title: t(b)
      }, null, 8, ["class", "title"]), p(ss, J({
        class: u.$style.adaptive
      }, t(d)), null, 16, ["class"])], 2))
    }
  }),
  as = "_LotFormConsultation_dissb_15",
  ls = "_adaptive_dissb_15",
  rs = "_desktop_dissb_19",
  is = {
    LotFormConsultation: as,
    adaptive: ls,
    desktop: rs
  },
  cs = {
    $style: is
  },
  St = F(ns, [
    ["__cssModules", cs]
  ]),
  us = ["innerHTML"],
  ds = ["innerHTML"],
  _s = "Подробнее",
  ps = j({
    __name: "LotPromoCard",
    props: {
      data: {},
      row: {
        type: Boolean,
        default: !1
      },
      noLazy: {
        type: Boolean,
        default: !1
      }
    },
    setup(r) {
      const s = r,
        e = Y(),
        {
          withCitySlug: c
        } = nt(),
        d = h(() => s.data?.button_url || c(`${K.PROMOS.url}${s.data?.id}/`)),
        b = h(() => s.row ? s.data?.horizontal_image || s.data?.vertical_image : s.data?.vertical_image || s.data?.horizontal_image),
        u = h(() => [{
          [e._hasButtonText]: s.data?.button_text,
          [e._hasDescription]: s.data?.text && s.data?.button_url,
          [e._row]: s.row
        }]);
      return (y, $) => {
        const L = Q,
          C = U,
          g = gt;
        return a(), w(g, {
          class: o([t(e).LotPromoCard, t(u)]),
          to: t(d),
          target: "_blank"
        }, {
          default: T(() => [t(b) ? (a(), w(L, {
            key: 0,
            class: o(t(e).image),
            image: t(b),
            alt: s.data?.title || s.data?.text,
            "no-lazy": s.noLazy,
            "no-preview": s.noLazy,
            sizes: "mobile:100vw tablet:60vw laptop:40vw desktop:40vw",
            cover: ""
          }, null, 8, ["class", "image", "alt", "no-lazy", "no-preview"])) : M("", !0), f("div", {
            class: o(t(e).content)
          }, [s.data?.title ? (a(), m("div", {
            key: 0,
            class: o(t(e).title),
            innerHTML: s.data.title
          }, null, 10, us)) : M("", !0), f("div", {
            class: o(t(e).bottom)
          }, [s.data?.text && s.data?.button_url ? (a(), m("div", {
            key: 0,
            class: o(t(e).description),
            innerHTML: s.data.text
          }, null, 10, ds)) : M("", !0), s.data?.button_url ? (a(), w(C, {
            key: 1,
            class: o(t(e).button),
            equal: !s.data?.button_text,
            "prefix-icon": s.data?.button_text ? null : "arrow-right-fill",
            theme: "accent",
            color: "tertiary",
            tag: "span"
          }, {
            default: T(() => [G(z(s.data?.button_text), 1)]),
            _: 1
          }, 8, ["class", "equal", "prefix-icon"])) : (a(), w(C, {
            key: 2,
            class: o(t(e).button),
            theme: "accent",
            color: "tertiary",
            tag: "span"
          }, {
            default: T(() => [G(z(_s))]),
            _: 1
          }, 8, ["class"]))], 2)], 2)]),
          _: 1
        }, 8, ["class", "to"])
      }
    }
  }),
  ms = "_LotPromoCard_meoo2_15",
  ys = "__hasDescription_meoo2_24",
  gs = "_bottom_meoo2_24",
  fs = "__hasButtonText_meoo2_24",
  $s = "__row_meoo2_27",
  hs = "_content_meoo2_30",
  vs = "_image_meoo2_46",
  bs = "_title_meoo2_61",
  ws = "_description_meoo2_95",
  Ls = "_button_meoo2_102",
  Cs = {
    LotPromoCard: ms,
    _hasDescription: ys,
    bottom: gs,
    _hasButtonText: fs,
    _row: $s,
    content: hs,
    image: vs,
    title: bs,
    description: ws,
    button: Ls
  },
  ks = {
    $style: Cs
  },
  Mt = F(ps, [
    ["__cssModules", ks]
  ]),
  Bs = j({
    __name: "LotsCardsList",
    props: {
      items: {},
      loading: {
        type: Boolean,
        default: !1
      },
      promoList: {
        default: () => []
      },
      isFavorites: {
        type: Boolean,
        default: !1
      },
      count: {
        default: 0
      },
      questionnaire: {
        default: null
      },
      type: {
        default: "flat"
      }
    },
    setup(r) {
      const s = r,
        e = V(!1),
        c = V(E.Medium),
        d = V(E.Medium),
        b = h(() => st[s.type] || st.flat),
        u = h(() => ot[s.type] || ot.flat),
        y = h(() => ({
          title: "Перейдите в подбор,<br> чтобы пополнить избранное",
          preview: "/images/promo/promo-discount.png",
          textBtn: `Выбрать ${b.value}`,
          link: u.value,
          typeCard: "promo"
        })),
        $ = h(() => e.value ? 2 : 3),
        L = h(() => {
          const i = (s.promoList ?? []).map(_);
          return s.items?.length > 8 && i.push({
            id: 9999,
            index: 6,
            type_card: "form",
            wide: !0
          }), s.questionnaire?.answers?.length && i.push({
            ...s.questionnaire,
            index: 10,
            type_card: "survey"
          }), i
        }),
        C = h(() => ({
          items: s.items,
          itemsPromo: L.value,
          count: s.count
        })),
        {
          list: g
        } = kt(C, $);

      function _(i, v) {
        return {
          ...i,
          index: v * 9,
          type_card: "promo"
        }
      }

      function l(i) {
        return i ? i === "form" ? St : i === "survey" ? Bt : i === "promo" ? Mt : dt : dt
      }
      return X(i => {
        e.value = i, c.value = i ? E.Medium : E.Large, d.value = i ? E.Small : E.Medium
      }, "isMobile"), (i, v) => (a(), m("div", {
        class: o(i.$style.LotsCardsList)
      }, [f("div", {
        class: o(i.$style.list)
      }, [(a(!0), m(N, null, q(t(g), (n, S) => (a(), w(rt(l(n.type_card || null)), {
        id: `groups-${n.type_card||"card"}-${n.id}`,
        key: `item_card_${n.id}_${S}`,
        class: o([i.$style.card, {
          [i.$style._wide]: n?.wide,
          [i.$style[`_${n.type_card}`]]: n?.type_card
        }]),
        loading: s.loading,
        "no-lazy": S <= 3,
        "is-lcp": S === 0 && !n.type_card ? !0 : void 0,
        data: n,
        type: r.type
      }, null, 8, ["id", "class", "loading", "no-lazy", "is-lcp", "data", "type"]))), 128)), s.isFavorites ? (a(), w(vt, {
        key: 0,
        class: o([i.$style.card, i.$style._isFavorites]),
        item: t(y),
        "size-button": t(c),
        "size-title": t(d)
      }, null, 8, ["class", "item", "size-button", "size-title"])) : M("", !0)], 2), ft(i.$slots, "loading")], 2))
    }
  }),
  Ss = "_LotsCardsList_18ki5_15",
  Ms = "_list_18ki5_15",
  Ts = "_card_18ki5_34",
  Ps = "__wide_18ki5_38",
  Fs = "__form_18ki5_42",
  js = "__promo_18ki5_65",
  Rs = "__survey_18ki5_68",
  zs = "__isFavorites_18ki5_71",
  Es = {
    LotsCardsList: Ss,
    list: Ms,
    card: Ts,
    _wide: Ps,
    _form: Fs,
    _promo: js,
    _survey: Rs,
    _isFavorites: zs
  },
  Vs = {
    $style: Es
  },
  xs = F(Bs, [
    ["__cssModules", Vs]
  ]),
  As = j({
    __name: "LotRowImageTooltip",
    props: {
      image: {
        default: ""
      },
      title: {
        default: "Планировка"
      }
    },
    setup(r) {
      const s = r;
      return (e, c) => {
        const d = Q;
        return a(), m("div", {
          class: o(e.$style.LotRowImageTooltip)
        }, [s.image ? (a(), w(d, {
          key: 0,
          class: o(e.$style.image),
          image: s.image,
          alt: s.title,
          sizes: "mobile:100vw tablet:100vw laptop:500px desktop:500px",
          contain: ""
        }, null, 8, ["class", "image", "alt"])) : M("", !0)], 2)
      }
    }
  }),
  Is = "_LotRowImageTooltip_9czvq_15",
  Os = "_image_9czvq_24",
  Ds = {
    LotRowImageTooltip: Is,
    image: Os
  },
  Ns = {
    $style: Ds
  },
  qs = F(As, [
    ["__cssModules", Ns]
  ]),
  Hs = j({
    __name: "LotRowContent",
    props: {
      data: {},
      loading: {
        type: Boolean
      },
      isCompare: {
        type: Boolean
      },
      row: {
        type: Boolean
      },
      noLazy: {
        type: Boolean
      },
      isLcp: {
        type: Boolean
      },
      type: {},
      isTooltip: {
        type: Boolean
      }
    },
    setup(r) {
      const s = r,
        e = {
          price: "Стоимость",
          mortgage: "В ипотеку",
          pricePerMeter: "Цена за м²"
        },
        {
          title: c,
          area: d
        } = ct(s.data),
        {
          getTagsName: b
        } = Xt(),
        u = h(() => s.data.type === D.Flat ? e.mortgage : e.pricePerMeter),
        y = h(() => b(s.data?.tags));
      return ($, L) => {
        const C = Jt;
        return a(), m("div", {
          class: o($.$style.LotRowContent)
        }, [f("p", {
          class: o($.$style.title)
        }, z(t(c)) + " " + z(t(d)), 3), f("div", {
          class: o($.$style.bottom)
        }, [f("div", {
          class: o($.$style.prices)
        }, [f("div", {
          class: o($.$style.row)
        }, [f("p", {
          class: o($.$style.text)
        }, z(e.price), 3), p(wt, {
          data: s.data,
          size: "small"
        }, null, 8, ["data"])], 2), f("div", {
          class: o($.$style.row)
        }, [s.data.price_per_meter || s.data.mortgage_payment ? (a(), m("p", {
          key: 0,
          class: o($.$style.text)
        }, z(t(u)), 3)) : M("", !0), p(bt, {
          data: s.data,
          "with-title": !1
        }, null, 8, ["data"])], 2)], 2), f("span", {
          class: o($.$style.separator)
        }, null, 2), f("div", {
          class: o($.$style.info)
        }, [p(Lt, {
          data: s.data,
          "with-tags": !1
        }, null, 8, ["data"])], 2), f("span", {
          class: o($.$style.separator)
        }, null, 2), t(y)?.length ? (a(), m("div", {
          key: 0,
          class: o($.$style.tags)
        }, [p(C, {
          items: t(y),
          visible: 4,
          color: "grey",
          size: "small"
        }, null, 8, ["items"])], 2)) : M("", !0)], 2)], 2)
      }
    }
  }),
  Gs = "_LotRowContent_bz973_15",
  Ws = "_title_bz973_21",
  Us = "_bottom_bz973_28",
  Xs = "_prices_bz973_34",
  Js = "_row_bz973_40",
  Ks = "_text_bz973_45",
  Ys = "_info_bz973_55",
  Zs = "_tags_bz973_58",
  Qs = "_separator_bz973_61",
  to = {
    LotRowContent: Gs,
    title: Ws,
    bottom: Us,
    prices: Xs,
    row: Js,
    text: Ks,
    info: Ys,
    tags: Zs,
    separator: Qs
  },
  eo = {
    $style: to
  },
  so = F(Hs, [
    ["__cssModules", eo]
  ]),
  oo = "/images/plan/plan-sale-default.png",
  no = j({
    __name: "LotRow",
    props: {
      data: {},
      loading: {
        type: Boolean
      },
      isCompare: {
        type: Boolean
      },
      row: {
        type: Boolean
      },
      noLazy: {
        type: Boolean
      },
      isLcp: {
        type: Boolean
      },
      type: {},
      isTooltip: {
        type: Boolean
      }
    },
    setup(r) {
      const s = r,
        e = {
          flat: K.FLATS.url,
          commercial: K.COMMERCIAL.url
        },
        {
          title: c
        } = ct(s.data),
        {
          withCitySlug: d
        } = nt(),
        b = h(() => s.data.type ? d(`${e[s.data.type]}${s.data.id}/`) : d(`${e[s.type]}${s.data.id}/`)),
        u = h(() => s.data.plan_png || oo);
      return (y, $) => {
        const L = Q,
          C = U,
          g = gt;
        return a(), w(g, {
          to: t(b),
          class: o(y.$style.LotRow),
          target: "_blank"
        }, {
          default: T(() => [f("div", {
            class: o(y.$style.imageWrapper)
          }, [p(L, {
            class: o(y.$style.image),
            image: t(u),
            alt: t(c),
            sizes: "mobile:100vw tablet:100vw laptop:500px desktop:500px",
            contain: ""
          }, null, 8, ["class", "image", "alt"]), p(C, {
            tag: "span",
            class: o(y.$style.imageButton),
            "prefix-icon": "fullscreen",
            size: "small",
            color: "secondary",
            "aria-hidden": "true",
            equal: ""
          }, null, 8, ["class"]), t(u) ? (a(), w(qs, {
            key: 0,
            class: o(y.$style.tooltip),
            image: t(u),
            title: t(c)
          }, null, 8, ["class", "image", "title"])) : M("", !0)], 2), p(so, {
            data: s.data
          }, null, 8, ["data"]), f("div", {
            class: o(y.$style.fav)
          }, [p(Ct, {
            data: r.data
          }, null, 8, ["data"])], 2)]),
          _: 1
        }, 8, ["to", "class"])
      }
    }
  }),
  ao = "_LotRow_ua8an_15",
  lo = "_imageWrapper_ua8an_28",
  ro = "_image_ua8an_28",
  io = "_imageButton_ua8an_39",
  co = "_tooltip_ua8an_48",
  uo = {
    LotRow: ao,
    imageWrapper: lo,
    image: ro,
    imageButton: io,
    tooltip: co
  },
  _o = {
    $style: uo
  },
  po = F(no, [
    ["__cssModules", _o]
  ]),
  mo = j({
    __name: "LotRowMobile",
    props: {
      data: {},
      loading: {
        type: Boolean
      },
      isCompare: {
        type: Boolean
      },
      row: {
        type: Boolean
      },
      noLazy: {
        type: Boolean
      },
      isLcp: {
        type: Boolean
      },
      type: {},
      isTooltip: {
        type: Boolean
      }
    },
    setup(r) {
      const s = r,
        e = Y(),
        c = {
          flat: "Смотреть квартиру",
          commercial: "Смотреть помещение"
        },
        d = {
          flat: K.FLATS.url,
          commercial: K.COMMERCIAL.url
        },
        b = $t("content"),
        u = V(!1),
        y = V("medium"),
        {
          title: $,
          area: L,
          completionShort: C
        } = ct(s.data),
        {
          withCitySlug: g
        } = nt();

      function _(n) {
        n !== u.value && (u.value = n);
        const {
          animate: S
        } = Kt({
          element: b.value,
          isActive: u.value
        });
        S()
      }
      const l = h(() => s.data.type ? g(`${d[s.data.type]}${s.data.id}/`) : g(`${d[s.type]}${s.data.id}/`)),
        i = h(() => c[s.data.type || D.Flat]),
        v = h(() => [{
          [e._open]: u.value
        }]);
      return X(n => {
        y.value = n ? "small" : "medium"
      }, "isMobile"), (n, S) => {
        const B = Q,
          k = Ct,
          R = U,
          P = Pt;
        return a(), m("div", {
          class: o([t(e).LotRowMobile, t(v)])
        }, [f("div", {
          class: o(t(e).top)
        }, [f("div", {
          class: o(t(e).text)
        }, [f("p", {
          class: o(t(e).title)
        }, z(t($)) + " " + z(t(L)), 3), p(wt, {
          data: s.data,
          size: "small"
        }, null, 8, ["data"])], 2), p(W, {
          name: "fade",
          mode: "out-in"
        }, {
          default: T(() => [s.data?.plan_png && !t(u) ? (a(), w(B, {
            key: 0,
            class: o(t(e).image),
            image: s.data.plan_png,
            width: 100,
            height: 100,
            alt: "Изображение",
            contain: ""
          }, null, 8, ["class", "image"])) : (a(), w(k, {
            key: 1,
            data: s.data
          }, null, 8, ["data"]))]),
          _: 1
        })], 2), f("div", {
          ref: "content",
          class: o(t(e).content)
        }, [f("div", {
          class: o(t(e).more)
        }, [p(Nt, {
          class: o(t(e).slider),
          data: s.data,
          type: "list"
        }, null, 8, ["class", "data"]), p(bt, {
          class: o(t(e).mortgage),
          data: s.data,
          color: "secondary"
        }, null, 8, ["class", "data"]), p(Lt, {
          data: s.data,
          "params-tag": {
            visible: "all"
          }
        }, null, 8, ["data"])], 2)], 2), f("div", {
          class: o(t(e).bottom)
        }, [p(W, {
          name: "fade",
          mode: "out-in"
        }, {
          default: T(() => [t(u) ? (a(), w(R, {
            key: 1,
            to: t(l),
            size: t(y),
            color: "tertiary",
            "full-width": "",
            target: "_blank"
          }, {
            default: T(() => [G(z(t(i)), 1)]),
            _: 1
          }, 8, ["to", "size"])) : (a(), m("div", {
            key: 0,
            class: o(t(e).info)
          }, [s.data?.project?.name ? (a(), m("p", {
            key: 0,
            class: o(t(e).project)
          }, z(s.data.project.name), 3)) : M("", !0), t(C) ? (a(), m("p", {
            key: 1,
            class: o(t(e).completion)
          }, z(t(C)), 3)) : M("", !0)], 2))]),
          _: 1
        }), p(R, {
          class: o(t(e).button),
          color: "tertiary",
          "aria-label": t(u) ? "Свернуть" : "Развернуть",
          "aria-expanded": t(u),
          equal: "",
          onClick: S[0] || (S[0] = I => _(!t(u)))
        }, {
          default: T(() => [p(P, {
            class: o(t(e).icon),
            name: "arrow-down-fill"
          }, null, 8, ["class"])]),
          _: 1
        }, 8, ["class", "aria-label", "aria-expanded"]), p(R, {
          class: o([t(e).button, t(e)._mobile]),
          color: "tertiary",
          size: "small",
          "aria-label": t(u) ? "Свернуть" : "Развернуть",
          "aria-expanded": t(u),
          equal: "",
          onClick: S[1] || (S[1] = I => _(!t(u)))
        }, {
          default: T(() => [p(P, {
            class: o(t(e).icon),
            name: "arrow-down-fill"
          }, null, 8, ["class"])]),
          _: 1
        }, 8, ["class", "aria-label", "aria-expanded"])], 2)], 2)
      }
    }
  }),
  yo = "_LotRowMobile_w92a6_15",
  go = "__open_w92a6_25",
  fo = "_icon_w92a6_25",
  $o = "_top_w92a6_28",
  ho = "_text_w92a6_34",
  vo = "_title_w92a6_39",
  bo = "_image_w92a6_46",
  wo = "_content_w92a6_51",
  Lo = "_bottom_w92a6_55",
  Co = "_info_w92a6_63",
  ko = "_project_w92a6_68",
  Bo = "_completion_w92a6_77",
  So = "_more_w92a6_89",
  Mo = "_mortgage_w92a6_92",
  To = "_button_w92a6_95",
  Po = "__mobile_w92a6_98",
  Fo = {
    LotRowMobile: yo,
    _open: go,
    icon: fo,
    top: $o,
    text: ho,
    title: vo,
    image: bo,
    content: wo,
    bottom: Lo,
    info: Co,
    project: ko,
    completion: Bo,
    more: So,
    mortgage: Mo,
    button: To,
    _mobile: Po
  },
  jo = {
    $style: Fo
  },
  Ro = F(mo, [
    ["__cssModules", jo]
  ]),
  zo = "_LotCardSkeleton_urrmd_15",
  Eo = "_desktop_urrmd_20",
  Vo = "_main_urrmd_25",
  xo = "_bottom_urrmd_31",
  Ao = "_adaptive_urrmd_35",
  Io = "_wrapper_urrmd_51",
  Oo = {
    LotCardSkeleton: zo,
    desktop: Eo,
    main: Vo,
    bottom: xo,
    adaptive: Ao,
    wrapper: Io
  },
  Do = {};

function No(r, s) {
  const e = it,
    c = mt;
  return a(), w(c, null, {
    default: T(() => [f("div", {
      class: o(r.$style.LotCardSkeleton)
    }, [f("div", {
      class: o(r.$style.desktop)
    }, [p(e, {
      width: "10rem"
    }), f("div", {
      class: o(r.$style.main)
    }, [p(e, {
      width: "24.8rem"
    }), f("div", {
      class: o(r.$style.bottom)
    }, [p(e, {
      width: "100%"
    }), p(e, {
      width: "100%"
    }), p(e, {
      width: "100%"
    })], 2)], 2)], 2), f("div", {
      class: o(r.$style.adaptive)
    }, [f("div", {
      class: o(r.$style.wrapper)
    }, [p(e, {
      width: "40%"
    }), p(e, {
      width: "6rem"
    })], 2), p(e, {
      width: "10rem"
    })], 2)], 2)]),
    _: 1
  })
}
const qo = {
    $style: Oo
  },
  Ho = F(Do, [
    ["render", No],
    ["__cssModules", qo]
  ]),
  Go = j({
    __name: "LotRowBase",
    props: {
      data: {},
      loading: {
        type: Boolean
      },
      isCompare: {
        type: Boolean
      },
      row: {
        type: Boolean
      },
      noLazy: {
        type: Boolean
      },
      isLcp: {
        type: Boolean
      },
      type: {},
      isTooltip: {
        type: Boolean
      }
    },
    setup(r) {
      const s = r;
      return (e, c) => (a(), m("div", {
        class: o(e.$style.LotRowBase)
      }, [s.loading ? (a(), w(Ho, {
        key: 1,
        class: o(e.$style.skeleton)
      }, null, 8, ["class"])) : (a(), m(N, {
        key: 0
      }, [p(po, J({
        class: e.$style.desktop
      }, e.$props), null, 16, ["class"]), p(Ro, J({
        class: e.$style.adaptive
      }, e.$props), null, 16, ["class"])], 64))], 2))
    }
  }),
  Wo = "_LotRowBase_ma6d3_15",
  Uo = "_adaptive_ma6d3_18",
  Xo = "_desktop_ma6d3_22",
  Jo = {
    LotRowBase: Wo,
    adaptive: Uo,
    desktop: Xo
  },
  Ko = {
    $style: Jo
  },
  Yo = F(Go, [
    ["__cssModules", Ko]
  ]),
  Zo = j({
    __name: "LotsRowsList",
    props: {
      items: {},
      loading: {
        type: Boolean,
        default: !1
      },
      promoList: {
        default: () => []
      },
      count: {
        default: 0
      },
      questionnaire: {
        default: null
      },
      type: {
        default: D.Flat
      },
      isFavorites: {
        type: Boolean,
        default: !1
      },
      pageType: {
        default: D.Flat
      }
    },
    setup(r) {
      const s = Ft(() => jt(() => import("./DgV3LFCd.js").then(n => n.d), __vite__mapDeps([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18,
          19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51, 52, 53,
          54, 55, 56, 57, 58, 59, 60, 61, 62, 63, 64, 65, 66, 67, 68, 69, 70
        ]), import.meta.url)),
        e = r,
        c = V(!1),
        d = V(!1),
        b = V(E.Medium),
        u = V(E.Medium),
        y = V("list"),
        $ = h(() => st[e.type] || st.flat),
        L = h(() => ot[e.type] || ot.flat),
        C = h(() => ({
          title: "Перейдите в подбор,<br> чтобы пополнить избранное",
          preview: c.value ? "/images/promo/promo-discount.png" : d.value ? "/images/promo/promo-discount-list-tablet.png" :
            "/images/promo/promo-discount-list.png",
          textBtn: `Выбрать ${$.value}`,
          link: L.value,
          typeCard: "promo"
        })),
        g = h(() => {
          const n = (e.promoList ?? []).map(i);
          return e.items?.length > 8 && n.push({
            id: 9999,
            index: 6,
            type_card: "form"
          }), e.questionnaire?.answers?.length && n.push({
            ...e.questionnaire,
            index: 10,
            type_card: "survey"
          }), n
        }),
        _ = h(() => ({
          items: e.items,
          itemsPromo: g.value,
          count: e.count
        })),
        {
          list: l
        } = kt(_, 1);

      function i(n, S) {
        return {
          ...n,
          index: S * 9,
          type_card: "promo"
        }
      }

      function v(n) {
        return n === "form" ? St : n === "survey" ? Bt : n === "promo" ? Mt : e.isFavorites && (e.type === D.Parking || e.type === D.Storage) ? s : Yo
      }
      return X(n => {
        d.value = !!n
      }, "isTablet"), X(n => {
        b.value = n ? E.Medium : E.Large, u.value = n ? E.Small : E.Medium
      }, "isMobileOrTablet"), X(n => {
        c.value = !!n, y.value = n ? "card" : "list"
      }, "isMobile"), (n, S) => (a(), m("div", {
        class: o(n.$style.LotsRowsList)
      }, [f("div", {
        class: o(n.$style.list)
      }, [(a(!0), m(N, null, q(t(l), (B, k) => (a(), w(rt(v(B.type_card || null)), {
        key: `item_${B.id}_${k}`,
        class: o([n.$style.card, {
          [n.$style[`_${B.type_card}`]]: B?.type_card
        }]),
        loading: r.loading,
        data: B,
        row: "",
        type: r.pageType
      }, null, 8, ["class", "loading", "data", "type"]))), 128)), e.isFavorites ? (a(), w(vt, {
        key: 0,
        class: o([n.$style.card, n.$style._isFavorites]),
        item: t(C),
        "size-button": t(b),
        "size-title": t(u),
        type: t(y)
      }, null, 8, ["class", "item", "size-button", "size-title", "type"])) : M("", !0)], 2), ft(n.$slots, "loading")], 2))
    }
  }),
  Qo = "_LotsRowsList_du3g3_15",
  tn = "_list_du3g3_15",
  en = "_card_du3g3_19",
  sn = "__form_du3g3_27",
  on = "__isFavorites_du3g3_31",
  nn = {
    LotsRowsList: Qo,
    list: tn,
    card: en,
    _form: sn,
    _isFavorites: on
  },
  an = {
    $style: nn
  },
  ln = F(Zo, [
    ["__cssModules", an]
  ]),
  rn = j({
    __name: "ChessboardSection",
    props: {
      section: {},
      countFiltersCheckerboard: {}
    },
    emits: ["flat-mouse-enter", "flat-mouse-leave"],
    setup(r, {
      emit: s
    }) {
      const e = r,
        c = s,
        {
          withCitySlug: d
        } = nt(),
        b = h(() => `Секция ${e.section.number}`);

      function u(g) {
        return g.empty === !0
      }

      function y(g, _, l) {
        return u(g) ? `empty-${_}-${g.number_on_floor}-${l}` : g.id
      }

      function $(g, _, l) {
        u(g) || c("flat-mouse-enter", {
          sectionId: e.section.id,
          floorId: _,
          propertyId: g.id
        }, l.target)
      }

      function L(g, _ = !1) {
        !g || _ || window.open(d(`${K.FLATS.url}${g}/`), "_blank")
      }
      const C = h(() => e.section.floors.filter(g => g.properties.every(_ => _?.status === ut.SALE)).map(g => g.number));
      return (g, _) => (a(), m("div", {
        class: o(g.$style.ChessboardSection)
      }, [f("h2", {
        class: o(g.$style.title)
      }, z(t(b)), 3), f("ul", {
        class: o(g.$style.floors)
      }, [(a(!0), m(N, null, q(r.section.floors, l => (a(), m("li", {
        key: l.id,
        class: o(g.$style.floor)
      }, [f("h3", {
        class: o([g.$style.number, t(C).includes(l.number) ? g.$style._sold : ""])
      }, z(l.number), 3), f("ul", {
        class: o(g.$style.flats)
      }, [(a(!0), m(N, null, q(l.properties, (i, v) => (a(), m("li", {
        key: y(i, l.id, v),
        class: o(g.$style.flat)
      }, [(a(), w(te, {
        key: `visual-key-${y(i,l.id,v)}-${u(i)?"empty":i.isFilter}`,
        empty: u(i),
        "is-discount": u(i) ? !1 : i.has_superdiscount,
        rooms: u(i) ? null : i.rooms,
        status: u(i) ? "" : i.status,
        "count-filter": r.countFiltersCheckerboard,
        "is-filter": u(i) ? !0 : i.isFilter,
        onMouseover: n => $(i, l.id, n),
        onMouseout: n => !u(i) && c("flat-mouse-leave"),
        onClick: n => L(i?.id, i?.status === t(ut).SALE_SOON)
      }, null, 8, ["empty", "is-discount", "rooms", "status", "count-filter", "is-filter", "onMouseover",
        "onMouseout", "onClick"
      ]))], 2))), 128))], 2)], 2))), 128))], 2)], 2))
    }
  }),
  cn = "_title_g3816_15",
  un = "_floors_g3816_24",
  dn = "_floor_g3816_24",
  _n = "_number_g3816_36",
  pn = "__sold_g3816_49",
  mn = "_flats_g3816_53",
  yn = "_flat_g3816_53",
  gn = {
    title: cn,
    floors: un,
    floor: dn,
    number: _n,
    _sold: pn,
    flats: mn,
    flat: yn
  },
  fn = {
    $style: gn
  },
  $n = F(rn, [
    ["__cssModules", fn]
  ]),
  hn = j({
    __name: "ChessboardSkeleton",
    props: {
      countFloors: {},
      length: {}
    },
    setup(r) {
      const s = r,
        e = h(() => s.countFloors ? `${s.countFloors*3.2+.2*s.countFloors-1}rem` : "0");
      return (c, d) => {
        const b = it;
        return a(), m("div", {
          class: o(c.$style.ChessboardSkeleton)
        }, [(a(!0), m(N, null, q(r.length, u => (a(), w(b, {
          key: `item_${u}`,
          "is-loading": "",
          height: t(e),
          class: o(c.$style.item)
        }, null, 8, ["height", "class"]))), 128))], 2)
      }
    }
  }),
  vn = "_ChessboardSkeleton_1d2tm_15",
  bn = "_item_1d2tm_20",
  wn = {
    ChessboardSkeleton: vn,
    item: bn
  },
  Ln = {
    $style: wn
  },
  Cn = F(hn, [
    ["__cssModules", Ln]
  ]),
  kn = {
    class: "swiper-wrapper"
  },
  Bn = j({
    __name: "Chessboard",
    props: {
      sectionsBase: {},
      sectionsProperties: {},
      loading: {
        type: Boolean,
        default: !1
      },
      countFiltersCheckerboard: {
        default: 0
      },
      availablePropertiesChess: {
        default: () => new Set
      }
    },
    setup(r) {
      const s = r,
        e = $t("sliderRef"),
        c = V(null),
        d = V(null),
        b = {
          title: "Скоро здесь появится <br> шахматка",
          image: "/images/plan/plan-sale-default.png",
          isReset: !1,
          isForm: !1,
          background: !1,
          buttonBackText: "Смотреть квартиры",
          isBack: !0,
          buttonOption: {
            color: lt.Primary,
            theme: at.Light
          },
          description: "Шахматка находится в работе, в скором времени мы <br> добавим ее на сайт. А пока вы можете перейти к <br> просмотру списка квартир выбранного дома"
        },
        {
          position: u,
          visible: y,
          hoveredObject: $,
          handleObjectMouseEnter: L,
          handleObjectMouseLeave: C,
          handleTooltipMouseEnter: g,
          handleTooltipMouseLeave: _
        } = Yt({
          parentRef: d,
          tooltipRef: c,
          offset: 12,
          preferredPlacement: "right",
          hideDelay: 150,
          containerPadding: [-40, 40, 60, 40]
        }),
        l = {
          slidesPerView: 2,
          spaceBetween: 144,
          allowTouchMove: !1,
          simulateTouch: !1,
          loop: !1,
          observer: !0,
          observeParents: !0,
          observeSlideChildren: !0,
          updateOnWindowResize: !0
        },
        {
          handleInitSlider: i,
          destroySlider: v,
          changeSlide: n,
          activeIndex: S,
          isReady: B
        } = Qt(Rt(() => s.sectionsBase), {
          sliderRef: e
        }, l),
        k = Y();

      function R(x, O) {
        const tt = s.sectionsProperties?.find(A => A.id === x.sectionId)?.floors?.find(A => A.id === x.floorId)?.properties?.find(A => A.id === x.propertyId);
        L(tt, O)
      }
      const P = h(() => s.sectionsBase.map(x => ({
          ...x,
          floors: x?.floors?.filter(O => O?.properties?.length > 0) || []
        })).filter(x => x.floors.length > 0 && x?.property_count)),
        I = h(() => {
          const x = l.slidesPerView ?? 1;
          return S.value >= P.value?.length - x
        });
      return zt(async () => {
        await Et(), i()
      }), Vt(() => {
        v()
      }), (x, O) => {
        const tt = U;
        return a(), m("div", {
          ref_key: "containerRef",
          ref: d,
          class: o(t(k).Chessboard)
        }, [p(W, {
          mode: "out-in",
          name: "fade"
        }, {
          default: T(() => [!t(P)?.length && !r.loading ? (a(), w(oe, J({
            key: 0
          }, b, {
            class: t(k).empty,
            onBack: O[0] || (O[0] = A => x.$emit("reset:view"))
          }), null, 16, ["class"])) : (a(), m("div", {
            key: 1,
            class: o(t(k).wrapper)
          }, [p(ee, {
            class: o(t(k).legend),
            "count-filters-checkerboard": r.countFiltersCheckerboard
          }, null, 8, ["class", "count-filters-checkerboard"]), p(se, {
            appear: "",
            disappear: ""
          }, {
            default: T(() => [r.loading && !t(B) ? (a(), w(Cn, {
              key: 0,
              length: l.slidesPerView,
              "count-floors": r.sectionsBase?.[0]?.floors?.length || 0
            }, null, 8, ["length", "count-floors"])) : (a(), m("div", {
              key: 1,
              class: o(t(k).sliderContainer)
            }, [f("div", {
                ref_key: "sliderRef",
                ref: e,
                class: o([t(k).slider, "swiper-container"])
              }, [f("div", kn, [(a(!0), m(N, null, q(t(P), A => (a(), m("div", {
                key: A.id,
                class: o(["swiper-slide", t(k).slide])
              }, [p($n, {
                section: A,
                class: o(t(k).itemSection),
                "count-filters-checkerboard": r.countFiltersCheckerboard,
                onFlatMouseEnter: R,
                onFlatMouseLeave: t(C)
              }, null, 8, ["section", "class", "count-filters-checkerboard", "onFlatMouseLeave"])], 2))), 128))])], 2), t(
              S) !== 0 ? (a(), w(tt, {
                key: 0,
                "prefix-icon": "arrow-left-fill",
                equal: "",
                class: o([t(k).button, t(k)._left]),
                theme: t(at).Light,
                color: t(lt).Tertiary,
                size: t(E).Large,
                "aria-label": "Предыдущие секции",
                onClick: O[1] || (O[1] = A => t(n)(!0))
              }, null, 8, ["class", "theme", "color", "size"])) : M("", !0), t(I) ? M("", !0) : (a(), w(tt, {
                key: 1,
                "prefix-icon": "arrow-right-fill",
                equal: "",
                theme: t(at).Light,
                color: t(lt).Tertiary,
                size: t(E).Large,
                class: o([t(k).button, t(k)._right]),
                "aria-label": "Следующие секции",
                onClick: O[2] || (O[2] = A => t(n)(!1))
              }, null, 8, ["theme", "color", "size", "class"]))
            ], 2))]),
            _: 1
          }), t($) ? (a(), w(Zt, {
            ref_key: "tooltipRef",
            ref: c,
            key: t($).id,
            visible: t(y),
            position: t(u),
            class: o(t(k).tooltipTemplate),
            onMouseenter: t(g),
            onMouseleave: t(_)
          }, {
            default: T(() => [p(ht, {
              data: t($),
              type: t(D).Flat,
              "is-tooltip": "",
              class: o(t(k).tooltip)
            }, null, 8, ["data", "type", "class"])]),
            _: 1
          }, 8, ["visible", "position", "class", "onMouseenter", "onMouseleave"])) : M("", !0)], 2))]),
          _: 1
        })], 2)
      }
    }
  }),
  Sn = "_Chessboard_19u0a_15",
  Mn = "_empty_19u0a_22",
  Tn = "_wrapper_19u0a_31",
  Pn = "_slider_19u0a_35",
  Fn = "_slide_19u0a_35",
  jn = "_itemSection_19u0a_47",
  Rn = "_legend_19u0a_51",
  zn = "_sliderContainer_19u0a_55",
  En = "_box_19u0a_63",
  Vn = "_tooltipTemplate_19u0a_71",
  xn = "_tooltip_19u0a_71",
  An = "_button_19u0a_85",
  In = "__left_19u0a_91",
  On = "__right_19u0a_94",
  Dn = {
    Chessboard: Sn,
    empty: Mn,
    wrapper: Tn,
    slider: Pn,
    slide: Fn,
    itemSection: jn,
    legend: Rn,
    sliderContainer: zn,
    box: En,
    tooltipTemplate: Vn,
    tooltip: xn,
    button: An,
    _left: In,
    _right: On
  },
  Nn = {
    $style: Dn
  },
  qn = F(Bn, [
    ["__cssModules", Nn]
  ]),
  Hn = "Смотреть все проекты",
  Gn = "Сначала выберите проект:",
  Wn = j({
    __name: "ChessboardProjectsStep",
    props: {
      projects: {},
      countAvailableProjects: {},
      isGenPlan: {
        type: Boolean
      }
    },
    emits: ["change:project", "change:project:genPlan", "reset:projects"],
    setup(r, {
      emit: s
    }) {
      const e = r,
        c = s,
        d = yt(),
        b = h(() => {
          const y = d.query?.project;
          return y ? (Array.isArray(y) ? y.flatMap(C => String(C).split(",")) : String(y).split(",")).map(C => C.trim()).filter(Boolean).length < e
            .countAvailableProjects : !1
        });

      function u(y) {
        if (e.isGenPlan) {
          c("change:project:genPlan", {
            project: y
          });
          return
        }
        c("change:project", {
          building: y.buildings,
          slug: y.slug
        })
      }
      return (y, $) => {
        const L = U;
        return a(), m("div", {
          class: o(y.$style.ChessboardProjectsStep)
        }, [f("h2", {
          class: o(y.$style.head)
        }, z(Gn), 2), r.projects?.length ? (a(), w(xt, {
          key: 0,
          class: o(y.$style.list),
          tag: "div",
          name: "list"
        }, {
          default: T(() => [(a(!0), m(N, null, q(r.projects, C => (a(), w(ne, {
            key: `key-card-${C.slug}`,
            project: C,
            type: t(D).Flat,
            class: o(y.$style.project),
            onClick: g => u(C)
          }, null, 8, ["project", "type", "class", "onClick"]))), 128))]),
          _: 1
        }, 8, ["class"])) : M("", !0), p(W, null, {
          default: T(() => [t(b) ? (a(), m("div", {
            key: 0,
            class: o(y.$style.bottom)
          }, [p(L, {
            size: t(E).Large,
            onClick: $[0] || ($[0] = C => c("reset:projects"))
          }, {
            default: T(() => [G(z(Hn))]),
            _: 1
          }, 8, ["size"])], 2)) : M("", !0)]),
          _: 1
        })], 2)
      }
    }
  }),
  Un = "_ChessboardProjectsStep_13s1m_15",
  Xn = "_list_13s1m_19",
  Jn = "_bottom_13s1m_26",
  Kn = "_head_13s1m_32",
  Yn = "_project_13s1m_40",
  Zn = {
    ChessboardProjectsStep: Un,
    list: Xn,
    bottom: Jn,
    head: Kn,
    project: Yn
  },
  Qn = {
    $style: Zn
  },
  ta = F(Wn, [
    ["__cssModules", Qn]
  ]),
  ea = j({
    __name: "ChessboardView",
    props: {
      sectionsBase: {},
      sectionsProperties: {},
      chessStep: {
        default: et.PROJECTS
      },
      projects: {},
      countAvailableProjects: {
        default: 0
      },
      loading: {
        type: Boolean,
        default: !1
      },
      countFiltersCheckerboard: {
        default: 0
      },
      availablePropertiesChess: {
        default: () => new Set
      }
    },
    emits: ["change:project", "reset:projects", "reset:view"],
    setup(r, {
      emit: s
    }) {
      const e = s;
      return (c, d) => {
        const b = qn;
        return a(), m("div", {
          class: o(c.$style.ChessboardView)
        }, [p(W, {
          name: "fade",
          mode: "out-in"
        }, {
          default: T(() => [r.chessStep === t(et).PROJECTS ? (a(), w(ta, {
            key: 0,
            projects: r.projects,
            "count-available-projects": r.countAvailableProjects,
            "onChange:project": d[0] || (d[0] = u => e("change:project", u)),
            "onReset:projects": d[1] || (d[1] = u => e("reset:projects"))
          }, null, 8, ["projects", "count-available-projects"])) : (a(), w(b, {
            key: `key-${r.loading}`,
            loading: r.loading,
            "available-properties-chess": r.availablePropertiesChess,
            "sections-properties": r.sectionsProperties,
            "sections-base": r.sectionsBase,
            "count-filters-checkerboard": r.countFiltersCheckerboard,
            "onReset:view": d[2] || (d[2] = u => e("reset:view"))
          }, null, 8, ["loading", "available-properties-chess", "sections-properties", "sections-base", "count-filters-checkerboard"]))]),
          _: 1
        })], 2)
      }
    }
  }),
  sa = {},
  oa = {
    $style: sa
  },
  na = F(ea, [
    ["__cssModules", oa]
  ]),
  aa = j({
    __name: "LotsList",
    props: {
      items: {},
      loading: {
        type: Boolean
      },
      genplanStep: {
        default: "projects"
      },
      promoList: {
        default: () => []
      },
      currentView: {
        default: () => "CARDS"
      },
      chessStep: {
        default: et.PROJECTS
      },
      isFavorites: {
        type: Boolean
      },
      hasNext: {
        type: Boolean
      },
      count: {
        default: 0
      },
      questionnaire: {
        default: null
      },
      pageType: {
        default: D.Flat
      },
      projects: {
        default: () => []
      },
      sectionsBase: {
        default: () => []
      },
      sectionsProperties: {
        default: () => []
      },
      countAvailableProjects: {
        default: 0
      },
      countFiltersCheckerboard: {
        default: 0
      },
      isLoadingChess: {
        type: Boolean,
        default: !1
      },
      availablePropertiesChess: {
        default: () => new Set
      },
      dataGenplan: {
        default: () => ({})
      },
      filterValues: {
        default: () => ({})
      }
    },
    emits: ["append", "change:project", "reset:projects", "reset:view", "change:project:genPlan"],
    setup(r, {
      emit: s
    }) {
      const e = r,
        c = s,
        d = At(),
        b = {
          CARDS: xs,
          LIST: ln,
          CHEES: na
        },
        u = h(() => b[e.currentView]),
        y = h(() => ({
          sectionsBase: e.sectionsBase,
          sectionsProperties: e.sectionsProperties,
          chessStep: e.chessStep,
          projects: [...e.projects],
          countAvailableProjects: e.countAvailableProjects,
          loading: e.chessStep === et.SCHEME ? e.isLoadingChess : e.loading,
          countFiltersCheckerboard: e.countFiltersCheckerboard,
          key: `key-chess-${e.currentView}-${d.location}`,
          availablePropertiesChess: e.availablePropertiesChess
        })),
        $ = h(() => e.currentView === "CHEES" ? y.value : {
          items: e.items,
          questionnaire: e.questionnaire,
          count: e.count,
          type: e.pageType,
          isFavorites: e.isFavorites,
          promoList: e.promoList,
          isLoading: e.loading
        });

      function L() {
        c("append")
      }

      function C(_) {
        _[0].isIntersecting && L()
      }
      const g = {
        handler: C,
        threshold: .5
      };
      return (_, l) => {
        const i = Dt,
          v = It("intersect");
        return a(), m("div", {
          class: o(_.$style.LotsList)
        }, [p(W, {
          name: "fade",
          mode: "out-in"
        }, {
          default: T(() => [(a(), w(rt(t(u)), J(t($), {
            "page-type": e.pageType,
            "onChange:project": l[0] || (l[0] = n => c("change:project", n)),
            "onReset:projects": l[1] || (l[1] = n => c("reset:projects")),
            "onChange:project:genPlan": l[2] || (l[2] = n => c("change:project:genPlan", n)),
            "onReset:view": l[3] || (l[3] = n => c("reset:view"))
          }), {
            loading: T(() => [e.hasNext && e.items?.length ? Ot((a(), m("div", {
              key: 0,
              class: o(_.$style.pagination)
            }, [p(i, {
              class: o(_.$style.loading),
              size: "custom"
            }, null, 8, ["class"])], 2)), [
              [v, g]
            ]) : M("", !0)]),
            _: 1
          }, 16, ["page-type"]))]),
          _: 1
        })], 2)
      }
    }
  }),
  la = "_LotsList_xaeh0_15",
  ra = "_pagination_xaeh0_19",
  ia = "_loading_xaeh0_25",
  ca = {
    LotsList: la,
    pagination: ra,
    loading: ia
  },
  ua = {
    $style: ca
  },
  Fa = F(aa, [
    ["__cssModules", ua]
  ]);
export {
  ta as C, Fa as L
};