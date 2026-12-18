import {
  h as $,
  d as O,
  b as d,
  n as e,
  F as R,
  G as U,
  o as i,
  c as z,
  w as M,
  e as o,
  s as C,
  t as L,
  l as h,
  W as ne,
  g as t,
  E as w,
  a as Y,
  R as Q,
  aI as Ne,
  i as F,
  a0 as de,
  z as B,
  B as be,
  D as ct,
  N as ue,
  v as V,
  O as pe,
  k as J,
  f as k,
  q as ae,
  C as qe,
  bE as rt,
  ao as ut,
  M as re,
  m as se,
  a1 as ee,
  a2 as Ue,
  p as _e,
  y as pt,
  r as Ie,
  u as Le,
  ae as te,
  _ as We,
  Q as De,
  a3 as Z,
  j as dt,
  a7 as _t,
  a8 as mt
} from "./DYg5hYBM.js";
import yt from "./DqLUb6vT.js";
import $t from "./CEhZRjgH.js";
import {
  E as Ge,
  g as vt,
  C as Be
} from "./C_kF9PTb.js";
import {
  _ as Ke
} from "./CpkD8FxF.js";
import {
  C as ft,
  D as Ye
} from "./DNWIJ6Eg.js";
import {
  P as me,
  F as ye,
  K as $e,
  L as ke
} from "./K1zWWdLc.js";
import gt from "./ChTxpRiN.js";
import {
  P as ht
} from "./COTpNHyp.js";
import {
  M as Xe,
  a as Ze,
  D as ge
} from "./PAwitM3H.js";
import {
  _ as Qe
} from "./BMM3Vo6i.js";
import {
  L as Ae
} from "./BoTow-LV.js";
import {
  I as Je
} from "./B6WKjoCW.js";
import kt from "./BC6SpXNi.js";
import {
  _ as xe
} from "./Buiez19i.js";
import {
  g as he
} from "./DrhyrGKP.js";
import {
  u as bt
} from "./CcqFabbn.js";
import {
  T as et
} from "./CCijRdYA.js";
import tt from "./BkaYJT2R.js";
import {
  r as Lt,
  s as Pt
} from "./C2cQi9n_.js";

function wt(m) {
  const a = l => (l % 360 + 360) % 360,
    s = $(() => {
      const l = typeof m == "number" ? m : m?.value ?? 0;
      return a(l)
    });
  return {
    sunPathOptions: $(() => {
      const l = {
          start: 65,
          end: 295,
          morning: 90,
          daytime: 180,
          evening: 270
        },
        u = s.value || 0;
      return {
        startAngle: l.start + u,
        endAngle: l.end + u,
        morningAngle: l.morning + u,
        daytimeAngle: l.daytime + u,
        eveningAngle: l.evening + u
      }
    })
  }
}
const St = "Тариф УК",
  Mt = O({
    __name: "LotPreviewInfo",
    props: {
      list: {
        default: () => []
      }
    },
    setup(m) {
      const a = m,
        s = {
          borderRadius: 24
        };
      return (n, l) => {
        const u = ne,
          y = Ne;
        return i(), d("div", {
          class: e(n.$style.LotPreviewInfo)
        }, [(i(!0), d(R, null, U(a.list, c => (i(), d("div", {
          key: c.id,
          class: e(n.$style.item)
        }, [c.informer ? (i(), z(et, {
          key: 0,
          "modal-title": St
        }, {
          content: M(() => [o("div", {
            class: e(n.$style.list)
          }, [o("p", {
            class: e(n.$style.tooltipTitle)
          }, [...l[3] || (l[3] = [C(" Ежемесячный тариф* ", -1), o("br", null, null, -1), C(" за обслуживание дома ", -
            1)])], 2), o("div", {
            class: e(n.$style.tooltipContent)
          }, [o("div", {
            class: e(n.$style.tooltipItem)
          }, [o("p", {
            class: e(n.$style.tooltipLabel)
          }, "Услуги консьержа", 2), o("p", {
            class: e(n.$style.tooltipValue)
          }, "6 ₽ / м²", 2)], 2), o("div", {
            class: e(n.$style.tooltipItem)
          }, [o("p", {
            class: e(n.$style.tooltipLabel)
          }, "Услуги по охране", 2), o("p", {
            class: e(n.$style.tooltipValue)
          }, "10.2 ₽ / м²", 2)], 2), o("div", {
            class: e(n.$style.separator)
          }, null, 2), o("div", {
            class: e(n.$style.tooltipItem)
          }, [o("p", {
            class: e(n.$style.tooltipLabel)
          }, "Содержание и эксплуатация", 2), o("p", {
            class: e(n.$style.tooltipValue)
          }, "111.7 ₽ / м²", 2)], 2), o("p", {
            class: e(n.$style.tooltipDescription)
          }, [...l[4] || (l[4] = [C(" Включает в себя работы по техническому обслуживанию инженерных систем ", -1), o(
            "br", null, null, -1), C(" и работу персонала ", -1)])], 2), o("div", {
            class: e(n.$style.separator)
          }, null, 2), o("div", {
            class: e(n.$style.tooltipItem)
          }, [o("p", {
            class: e(n.$style.tooltipLabel)
          }, "Итого:", 2), o("p", {
            class: e(n.$style.tooltipValue)
          }, "121.7 ₽ / м²", 2)], 2)], 2), o("div", {
            class: e(n.$style.tooltipSummary)
          }, [o("div", {
            class: e(n.$style.tooltipItem)
          }, [o("p", {
            class: e(n.$style.tooltipSummaryLabel)
          }, "Итого за 64.4 м²:", 2), o("div", {
            class: e(n.$style.tooltipSummaryValueBlock)
          }, [o("p", {
            class: e(n.$style.tooltipSummaryValue)
          }, "5 621.95", 2), o("p", {
            class: e(n.$style.tooltipSummaryValuePer)
          }, "₽ / мес.", 2)], 2)], 2), o("p", {
            class: e(n.$style.tooltipDisclaimer)
          }, [...l[5] || (l[5] = [C(" * Прогнозируемый тариф может измениться ", -1), o("br", null, null, -1), C(
            " к моменту заселения. ", -1)])], 2)], 2)], 2)]),
          default: M(() => [o("div", {
            class: e(n.$style.label)
          }, [C(L(c.label) + " ", 1), h(y, {
            theme: t(Q).Light,
            color: t(Y).Primary,
            "hint-props": s,
            hoverable: ""
          }, {
            activator: M(() => [h(u, {
              name: "mock-information",
              size: t(w).Medium,
              class: e(n.$style.icon)
            }, null, 8, ["size", "class"])]),
            hintContent: M(() => [o("div", {
              class: e(n.$style.list)
            }, [o("p", {
              class: e(n.$style.tooltipTitle)
            }, [...l[0] || (l[0] = [C(" Ежемесячный тариф* ", -1), o("br", null, null, -1), C(
              " за обслуживание дома ", -1)])], 2), o("div", {
              class: e(n.$style.tooltipContent)
            }, [o("div", {
              class: e(n.$style.tooltipItem)
            }, [o("p", {
              class: e(n.$style.tooltipLabel)
            }, "Услуги консьержа", 2), o("p", {
              class: e(n.$style.tooltipValue)
            }, "6 ₽ / м²", 2)], 2), o("div", {
              class: e(n.$style.tooltipItem)
            }, [o("p", {
              class: e(n.$style.tooltipLabel)
            }, "Услуги по охране", 2), o("p", {
              class: e(n.$style.tooltipValue)
            }, "10.2 ₽ / м²", 2)], 2), o("div", {
              class: e(n.$style.separator)
            }, null, 2), o("div", {
              class: e(n.$style.tooltipItem)
            }, [o("p", {
              class: e(n.$style.tooltipLabel)
            }, " Содержание и эксплуатация ", 2), o("p", {
              class: e(n.$style.tooltipValue)
            }, "111.7 ₽ / м²", 2)], 2), o("p", {
              class: e(n.$style.tooltipDescription)
            }, [...l[1] || (l[1] = [C(
              " Включает в себя работы по техническому обслуживанию инженерных систем ", -1), o(
              "br", null, null, -1), C(" и работу персонала ", -1)])], 2), o("div", {
              class: e(n.$style.separator)
            }, null, 2), o("div", {
              class: e(n.$style.tooltipItem)
            }, [o("p", {
              class: e(n.$style.tooltipLabel)
            }, "Итого:", 2), o("p", {
              class: e(n.$style.tooltipValue)
            }, "121.7 ₽ / м²", 2)], 2)], 2), o("div", {
              class: e(n.$style.tooltipSummary)
            }, [o("div", {
              class: e(n.$style.tooltipItem)
            }, [o("p", {
              class: e(n.$style.tooltipSummaryLabel)
            }, " Итого за 64.4 м²: ", 2), o("div", {
              class: e(n.$style.tooltipSummaryValueBlock)
            }, [o("p", {
              class: e(n.$style.tooltipSummaryValue)
            }, "5 621.95", 2), o("p", {
              class: e(n.$style.tooltipSummaryValuePer)
            }, " ₽ / мес. ", 2)], 2)], 2), o("p", {
              class: e(n.$style.tooltipDisclaimer)
            }, [...l[2] || (l[2] = [C(" * Прогнозируемый тариф может измениться ", -1), o("br", null,
              null, -1), C(" к моменту заселения. ", -1)])], 2)], 2)], 2)]),
            _: 1
          }, 8, ["theme", "color"])], 2)]),
          _: 2
        }, 1024)) : (i(), d("div", {
          key: 1,
          class: e(n.$style.label)
        }, L(c.label), 3)), o("p", {
          class: e(n.$style.value)
        }, L(c.value), 3)], 2))), 128))], 2)
      }
    }
  }),
  zt = "_LotPreviewInfo_7q5tw_15",
  Tt = "_item_7q5tw_29",
  Ct = "_label_7q5tw_61",
  It = "_icon_7q5tw_79",
  Dt = "_value_7q5tw_83",
  Bt = "_list_7q5tw_101",
  At = "_tooltipTitle_7q5tw_120",
  Vt = "_tooltipContent_7q5tw_147",
  Et = "_tooltipSummary_7q5tw_148",
  jt = "_tooltipItem_7q5tw_166",
  Ot = "_tooltipLabel_7q5tw_173",
  Ft = "_tooltipValue_7q5tw_203",
  Ht = "_separator_7q5tw_233",
  Rt = "_tooltipDescription_7q5tw_250",
  Nt = "_tooltipDisclaimer_7q5tw_251",
  qt = "_tooltipSummaryLabel_7q5tw_272",
  Ut = "_tooltipSummaryValue_7q5tw_273",
  Wt = "_tooltipSummaryValueBlock_7q5tw_290",
  Gt = "_tooltipSummaryValuePer_7q5tw_296",
  Kt = {
    LotPreviewInfo: zt,
    item: Tt,
    label: Ct,
    icon: It,
    value: Dt,
    list: Bt,
    tooltipTitle: At,
    tooltipContent: Vt,
    tooltipSummary: Et,
    tooltipItem: jt,
    tooltipLabel: Ot,
    tooltipValue: Ft,
    separator: Ht,
    tooltipDescription: Rt,
    tooltipDisclaimer: Nt,
    tooltipSummaryLabel: qt,
    tooltipSummaryValue: Ut,
    tooltipSummaryValueBlock: Wt,
    tooltipSummaryValuePer: Gt
  },
  Yt = {
    $style: Kt
  },
  st = F(Mt, [
    ["__cssModules", Yt]
  ]),
  Xt = "Скопировать ссылку",
  Zt = "Ссылка скопирована",
  Qt = "Скачать PDF лота",
  Jt = O({
    __name: "LotControls",
    props: {
      lot: {},
      type: {
        default: "flats"
      }
    },
    setup(m) {
      const a = m,
        s = B("fullUrl") || "",
        n = B("siteDomain") || "",
        l = B("lotId") || "",
        u = B(me),
        y = B(ye, $(() => "")),
        c = B($e, $(() => "")),
        P = de(),
        S = $(() => {
          const p = P.location?.slug,
            r = p ? `/${p}` : "",
            v = `${n}/pdf${r}/${a.type}/print/?format=a4&landscape=0&id=${l}&price=${u.value.rawPrice}`,
            b = `&finishing=${encodeURIComponent(y.value)}`,
            f = `&kitchen=${encodeURIComponent(c.value)}`,
            _ = `&city=${P.cityId}`;
          return `${v}${b}${f}${_}&waitUntil=5`
        });
      return (p, r) => (i(), d("div", {
        class: e(p.$style.LotControls)
      }, [h(Ke, {
        data: a.lot,
        size: t(w).Medium,
        "size-icon": t(w).Medium,
        type: "button"
      }, null, 8, ["data", "size", "size-icon"]), h(ft, {
        size: t(w).Medium,
        "size-icon": t(w).Medium,
        type: "button",
        text: Xt,
        "text-copied": Zt,
        link: t(s)
      }, null, 8, ["size", "size-icon", "link"]), h(Ye, {
        size: t(w).Medium,
        "size-icon": t(w).Medium,
        type: "button",
        text: Qt,
        link: t(S)
      }, null, 8, ["size", "size-icon", "link"])], 2))
    }
  }),
  xt = "_LotControls_1fq3u_15",
  es = {
    LotControls: xt
  },
  ts = {
    $style: es
  },
  ss = F(Jt, [
    ["__cssModules", ts]
  ]),
  os = O({
    __name: "PanzoomContainer",
    props: {
      options: {
        default: () => ({
          maxScale: Ze,
          minScale: Xe
        })
      },
      zoomWithWheel: {
        type: Boolean,
        default: !1
      },
      enableDragging: {
        type: Boolean,
        default: !0
      },
      centerOnDoubleClick: {
        type: Boolean,
        default: !0
      },
      disablePan: {
        type: Boolean,
        default: !1
      }
    },
    emits: ["scale-change"],
    setup(m, {
      expose: a,
      emit: s
    }) {
      const n = m,
        l = s,
        u = V(null);
      let y = null;
      return be(() => {
        u.value && (y = ht(u.value, {
          ...n.options,
          disablePan: n.disablePan,
          cursor: n.disablePan ? "default" : "move"
        }), u.value.addEventListener("panzoomchange", () => {
          const _ = y?.getScale();
          _ !== void 0 && l("scale-change", _)
        }), n.zoomWithWheel && u.value.parentElement?.addEventListener("wheel", _ => {
          _.preventDefault(), y?.zoomWithWheel(_)
        }))
      }), ct(() => {
        y?.destroy()
      }), a({
        zoomIn: () => y?.zoomIn(),
        zoomOut: () => y?.zoomOut(),
        reset: () => y?.reset(),
        setScale: _ => y?.zoom(_),
        move: (_, D) => y?.pan(_, D),
        getScale: () => y?.getScale(),
        getPan: () => y?.getPan(),
        setDisablePan: _ => y?.setOptions({
          disablePan: _,
          cursor: _ ? "default" : "move"
        })
      }), (_, D) => (i(), d("div", {
        ref_key: "containerRef",
        ref: u,
        class: e([_.$style.PanzoomContainer, "panzoom"])
      }, [ue(_.$slots, "default")], 2))
    }
  }),
  ls = "_PanzoomContainer_n16pn_15",
  ns = {
    PanzoomContainer: ls
  },
  as = {
    $style: ns
  },
  is = F(os, [
    ["__cssModules", as]
  ]),
  cs = ["innerHTML"],
  rs = O({
    __name: "PanzoomModal",
    props: {
      currentView: {
        default: 0
      },
      description: {
        default: ""
      },
      options: {},
      zoomWithWheel: {
        type: Boolean
      },
      enableDragging: {
        type: Boolean
      },
      centerOnDoubleClick: {
        type: Boolean
      }
    },
    emits: ["close"],
    setup(m, {
      emit: a
    }) {
      const s = m,
        n = a,
        l = V(w.Large),
        u = V(null),
        y = V(ge),
        c = $(() => ({
          in: y.value >= Ze,
          out: y.value <= Xe
        })),
        P = $(() => y.value === ge);

      function S() {
        u.value?.zoomIn(), r()
      }

      function p() {
        u.value?.zoomOut(), r()
      }

      function r() {
        y.value = u.value?.getScale() || ge, u.value?.setDisablePan(P.value)
      }

      function v(b) {
        y.value = b
      }
      return be(() => {
        qe(() => {
          u.value?.setDisablePan(P.value)
        })
      }), pe(P, b => {
        u.value?.setDisablePan(b)
      }), J(b => {
        l.value = b ? w.Medium : w.Large
      }, "isMobile"), (b, f) => {
        const _ = ne,
          D = ae,
          N = gt;
        return i(), d("div", {
          class: e(b.$style.PanzoomModal)
        }, [o("div", {
          class: e(b.$style.head)
        }, [b.$slots.tabs ? (i(), d("div", {
          key: 0,
          class: e(b.$style.tabs)
        }, [ue(b.$slots, "tabs")], 2)) : k("", !0), b.$slots.buttons ? (i(), d("div", {
          key: 1,
          class: e(b.$style.buttons)
        }, [ue(b.$slots, "buttons")], 2)) : k("", !0), h(D, {
          color: t(Y).Tertiary,
          size: t(l),
          equal: "",
          "aria-label": "Закрыть",
          onClick: f[0] || (f[0] = X => n("close"))
        }, {
          default: M(() => [h(_, {
            name: "close"
          })]),
          _: 1
        }, 8, ["color", "size"])], 2), o("div", {
          class: e(b.$style.content)
        }, [h(is, {
          ref_key: "panzoomRef",
          ref: u,
          "zoom-with-wheel": s.zoomWithWheel,
          onScaleChange: v
        }, {
          default: M(() => [ue(b.$slots, "default")]),
          _: 3
        }, 8, ["zoom-with-wheel"]), h(N, {
          class: e(b.$style.controls),
          theme: t(Q).Dark,
          "disable-in": t(c).in,
          "disable-out": t(c).out,
          onZoomIn: S,
          onZoomOut: p
        }, null, 8, ["class", "theme", "disable-in", "disable-out"])], 2), s.description ? (i(), d("div", {
          key: 0,
          class: e(b.$style.description),
          innerHTML: s.description
        }, null, 10, cs)) : k("", !0)], 2)
      }
    }
  }),
  us = "_PanzoomModal_1jax4_15",
  ps = "_head_1jax4_32",
  ds = "_buttons_1jax4_51",
  _s = "_tabs_1jax4_57",
  ms = "_content_1jax4_61",
  ys = "_controls_1jax4_77",
  $s = "_description_1jax4_85",
  vs = {
    PanzoomModal: us,
    head: ps,
    buttons: ds,
    tabs: _s,
    content: ms,
    controls: ys,
    description: $s
  },
  fs = {
    $style: vs
  },
  gs = F(rs, [
    ["__cssModules", fs]
  ]),
  hs = {
    viewBox: "0 0 40 40",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  },
  ks = O({
    __name: "SunPathIcon",
    setup(m) {
      return (a, s) => (i(), d("svg", hs, [...s[0] || (s[0] = [rt(
        '<g stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><line x1="20" y1="2" x2="20" y2="7"></line><line x1="20" y1="33" x2="20" y2="38"></line><line x1="2" y1="20" x2="7" y2="20"></line><line x1="33" y1="20" x2="38" y2="20"></line><line x1="7.76" y1="7.76" x2="10.59" y2="10.59"></line><line x1="29.41" y1="29.41" x2="32.24" y2="32.24"></line><line x1="7.76" y1="32.24" x2="10.59" y2="29.41"></line><line x1="29.41" y1="10.59" x2="32.24" y2="7.76"></line></g><circle cx="20" cy="20" r="6.5" fill="currentColor"></circle>',
        2)])]))
    }
  }),
  bs = {},
  Ls = {
    $style: bs
  },
  Ps = F(ks, [
    ["__cssModules", Ls]
  ]),
  ws = ["viewBox"],
  Ss = ["x1", "y1", "x2", "y2"],
  Ms = ["points"],
  zs = ["stroke", "stroke-width", "d"],
  Ts = ["cx", "cy", "fill"],
  Cs = ["points", "transform", "fill"],
  Is = "Восход",
  Ds = "Закат",
  Ve = -2,
  Ee = 23,
  Bs = O({
    __name: "SunPath",
    props: {
      padding: {
        default: 24
      },
      stroke: {
        default: 2
      },
      color: {
        default: "#F6D004"
      },
      startAngle: {},
      endAngle: {},
      animated: {
        type: Boolean,
        default: !0
      },
      duration: {
        default: 5e3
      }
    },
    setup(m) {
      const a = m,
        s = V(null),
        n = V(0),
        l = V(!1),
        u = V(a.startAngle);
      let y = null,
        c = 0;

      function P(T) {
        return (T % 360 + 360) % 360
      }

      function S(T, A) {
        const q = P(T);
        return (P(A) - q + 360) % 360
      }
      const p = $(() => S(a.startAngle, a.endAngle)),
        r = $(() => Math.max(0, (n.value - a.padding * 2) / 2)),
        v = $(() => ({
          x: n.value / 2,
          y: n.value / 2
        })),
        b = $(() => a.animated ? u.value : a.startAngle),
        f = $(() => oe(a.startAngle)),
        _ = $(() => oe(a.endAngle)),
        D = $(() => oe(b.value)),
        N = $(() => {
          const T = p.value > 180 ? "1" : "0";
          return ["M", f.value.x, f.value.y, "A", r.value, r.value, 0, T, 1, _.value.x, _.value.y].join(" ")
        }),
        X = $(() => `rotate(${a.endAngle+90} ${_.value.x} ${_.value.y})`),
        g = $(() => {
          if (!r.value) return "";
          const T = D.value.x,
            A = D.value.y,
            q = v.value.x - T,
            K = v.value.y - A,
            le = Math.hypot(q, K);
          if (!le) return "";
          const ie = q / le,
            we = K / le,
            Se = r.value * .95,
            ce = r.value * .5,
            Me = T + ie * Se,
            ze = A + we * Se,
            Te = -we,
            Ce = ie,
            lt = Me + Te * ce,
            nt = ze + Ce * ce,
            at = Me - Te * ce,
            it = ze - Ce * ce;
          return `${T},${A} ${lt},${nt} ${at},${it}`
        }),
        I = $(() => {
          if (!r.value) return v.value;
          const T = v.value.x - D.value.x,
            A = v.value.y - D.value.y,
            q = Math.hypot(T, A);
          if (!q) return v.value;
          const K = r.value * .95;
          return {
            x: D.value.x + T / q * K,
            y: D.value.y + A / q * K
          }
        }),
        j = $(() => n.value ? {
          height: `${n.value}px`,
          width: `${n.value}px`
        } : {
          height: "100%",
          width: "100%"
        }),
        W = $(() => ({
          color: a.color,
          left: `${v.value.x}px`,
          top: `${v.value.y}px`,
          transform: `translate(-50%, -50%)
          rotate(${b.value}deg)
          translateY(-${r.value}px)
          rotate(${-b.value}deg)`
        })),
        G = $(() => oe(a.startAngle, r.value + Ve)),
        E = $(() => oe(a.endAngle, r.value + Ve)),
        x = $(() => ({
          left: `${G.value.x}px`,
          top: `${G.value.y+Ee}px`
        })),
        H = $(() => ({
          left: `${E.value.x}px`,
          top: `${E.value.y+Ee}px`
        }));

      function oe(T, A = r.value) {
        const q = (T - 90) * Math.PI / 180;
        return {
          x: v.value.x + A * Math.cos(q),
          y: v.value.y + A * Math.sin(q)
        }
      }

      function ot() {
        l.value = !1, s.value?.offsetWidth && s.value?.offsetHeight ? n.value = Math.min(s.value.offsetWidth, s.value.offsetHeight) : n.value = 0, setTimeout(
          () => l.value = !0, 100)
      }

      function Pe(T) {
        c || (c = T);
        const A = Math.max(16, a.duration),
          q = A * 2,
          K = (T - c) % q / A,
          le = K <= 1 ? K : 2 - K,
          ie = .5 - .5 * Math.cos(Math.PI * le);
        u.value = P(a.startAngle + p.value * ie), y = requestAnimationFrame(Pe)
      }

      function ve() {
        y === null && (c = 0, u.value = P(a.startAngle), y = requestAnimationFrame(Pe))
      }

      function fe() {
        y !== null && (cancelAnimationFrame(y), y = null), c = 0
      }
      return be(() => {
        qe(() => {
          ot(), a.animated && ve()
        })
      }), ut(() => {
        fe()
      }), pe(() => a.animated, T => {
        T ? ve() : fe()
      }), pe(() => [a.startAngle, a.endAngle, a.duration], () => {
        if (!a.animated) {
          u.value = P(a.startAngle);
          return
        }
        fe(), ve()
      }), (T, A) => (i(), d("div", {
        ref_key: "main",
        ref: s,
        class: e(T.$style.SunPath)
      }, [o("div", {
        class: e(T.$style.wrapper),
        style: re(t(j))
      }, [(i(), d("svg", {
        class: e(T.$style.svg),
        viewBox: `0 0 ${t(n)} ${t(n)}`
      }, [o("defs", null, [o("linearGradient", {
        id: "sunConeGradient",
        x1: t(D).x,
        y1: t(D).y,
        x2: t(I).x,
        y2: t(I).y,
        gradientUnits: "userSpaceOnUse"
      }, [...A[0] || (A[0] = [o("stop", {
        offset: "0",
        "stop-color": "#FABF84",
        "stop-opacity": "0.9"
      }, null, -1), o("stop", {
        offset: "1",
        "stop-color": "#FFB300",
        "stop-opacity": "0"
      }, null, -1)])], 8, Ss), A[1] || (A[1] = o("filter", {
        id: "sunConeBlur",
        x: "-50%",
        y: "-50%",
        width: "200%",
        height: "200%"
      }, [o("feGaussianBlur", {
        stdDeviation: "10"
      })], -1))]), t(g) ? (i(), d("polygon", {
        key: 0,
        points: t(g),
        fill: "url(#sunConeGradient)",
        filter: "url(#sunConeBlur)"
      }, null, 8, Ms)) : k("", !0), o("path", {
        fill: "none",
        stroke: m.color,
        "stroke-width": m.stroke,
        "stroke-dasharray": "8 8",
        "stroke-linecap": "round",
        d: t(N)
      }, null, 8, zs), o("circle", {
        cx: t(f).x,
        cy: t(f).y,
        r: "5.5",
        fill: m.color
      }, null, 8, Ts), o("polygon", {
        points: `${t(_).x-7},${t(_).y} ${t(_).x+7},${t(_).y} ${t(_).x},${t(_).y-16}`,
        transform: t(X),
        fill: m.color
      }, null, 8, Cs)], 10, ws)), o("span", {
        class: e([T.$style.label, T.$style.labelStart]),
        style: re(t(x))
      }, L(Is), 6), o("span", {
        class: e([T.$style.label, T.$style.labelEnd]),
        style: re(t(H))
      }, L(Ds), 6), h(Ps, {
        class: e([T.$style.icon, {
          [T.$style._loaded]: t(l) && !a.animated
        }]),
        style: re(t(W))
      }, null, 8, ["class", "style"])], 6)], 2))
    }
  }),
  As = "_SunPath_mciyy_15",
  Vs = "_wrapper_mciyy_24",
  Es = "_svg_mciyy_28",
  js = "_label_mciyy_34",
  Os = "_labelStart_mciyy_57",
  Fs = "_labelEnd_mciyy_61",
  Hs = "_icon_mciyy_65",
  Rs = "__loaded_mciyy_71",
  Ns = {
    SunPath: As,
    wrapper: Vs,
    svg: Es,
    label: js,
    labelStart: Os,
    labelEnd: Fs,
    icon: Hs,
    _loaded: Rs
  },
  qs = {
    $style: Ns
  },
  je = F(Bs, [
    ["__cssModules", qs]
  ]),
  Us = ["viewBox"],
  Ws = ["points"],
  Gs = ["innerHTML"],
  Ks = O({
    __name: "LotPlanHoverOverlay",
    props: {
      highlighting: {},
      width: {},
      height: {}
    },
    setup(m) {
      const a = $(() => {
        if (!m.highlighting || !m.highlighting.includes(";")) return null;
        const s = m.highlighting.match(/points\s*=\s*["']([^"']+)["']/),
          l = (s ? s[1] : m.highlighting).split(";").map(u => u.trim()).filter(Boolean);
        return l.length > 1 ? l : null
      });
      return (s, n) => (i(), d("svg", {
        class: e(s.$style.LotPlanHoverOverlay),
        xmlns: "http://www.w3.org/2000/svg",
        viewBox: `0 0 ${m.width} ${m.height}`,
        preserveAspectRatio: "xMidYMid meet",
        "aria-hidden": "true"
      }, [t(a) ? (i(!0), d(R, {
        key: 0
      }, U(t(a), (l, u) => (i(), d("polygon", {
        key: u,
        points: l
      }, null, 8, Ws))), 128)) : (i(), d("g", {
        key: 1,
        innerHTML: m.highlighting
      }, null, 8, Gs))], 10, Us))
    }
  }),
  Ys = "_LotPlanHoverOverlay_1bq77_15",
  Xs = {
    LotPlanHoverOverlay: Ys
  },
  Zs = {
    $style: Xs
  },
  Oe = F(Ks, [
    ["__cssModules", Zs]
  ]),
  Qs = "3D-тур",
  Js = "Заказать консультацию",
  xs = "Для изменения масштаба<br> вы также можете использовать колесо мыши",
  eo = "Скачать PDF лота",
  to = O({
    __name: "LotPreview",
    props: {
      lot: {},
      type: {
        default: "flats"
      },
      previewInfo: {
        default: () => []
      },
      viewSpecs: {
        default: () => []
      }
    },
    setup(m) {
      const a = m,
        s = V(!1),
        n = V(!1),
        l = V(a.viewSpecs[0]?.value ?? 1),
        u = {
          title: "Отображение",
          align: "bottom",
          animation: "slide_bottom",
          swipeClose: !0,
          isClose: !1,
          isCloseFooter: !0
        },
        y = B("siteDomain") || "",
        c = B("lotId") || "",
        P = B(me),
        S = B(ye, $(() => "")),
        p = B($e, $(() => "")),
        r = de(),
        {
          sunPathOptions: v
        } = wt(a.lot?.compass_degree || 0),
        b = $(() => l.value === 5),
        f = $(() => l.value === 3 && !!a.lot.building?.plan_hover && !!a.lot.project?.genplan_width && !!a.lot.project?.genplan_height),
        _ = $(() => s.value ? w.Small : w.Medium),
        D = $(() => a.viewSpecs.length ? a.viewSpecs.find(g => g.value === l.value) : null),
        N = $(() => {
          const g = r.location?.slug,
            I = g ? `/${g}` : "",
            j = `${y}/pdf${I}/${a.type}/print/?format=a4&landscape=0&id=${c}&price=${P.value.rawPrice}`,
            W = `&finishing=${encodeURIComponent(S.value)}`,
            G = `&kitchen=${encodeURIComponent(p.value)}`,
            E = `&city=${r.cityId}`;
          return `${j}${W}${G}${E}&waitUntil=5`
        }),
        X = () => {
          s.value || (n.value = !0)
        };
      return J(g => {
        s.value = !g
      }, "isDesktop"), (g, I) => {
        const j = ae,
          W = _e,
          G = ne,
          E = yt,
          x = $t;
        return i(), d("div", {
          class: e(g.$style.LotPreview)
        }, [h(ke, {
          class: e(g.$style.title),
          lot: a.lot,
          discount: a.lot.discount,
          type: "full"
        }, null, 8, ["class", "lot", "discount"]), o("div", {
          class: e(g.$style.plan)
        }, [o("div", {
          class: e(g.$style.head)
        }, [h(Ae, {
          class: e([g.$style.compass, g.$style._mobile]),
          degree: m.lot.compass_degree || 0
        }, null, 8, ["class", "degree"]), o("div", {
          class: e(g.$style.buttons)
        }, [a.lot.tour_3d_url ? (i(), z(j, {
          key: 0,
          theme: t(Q).Light,
          color: t(Y).Tertiary,
          size: t(w).Medium,
          class: e(g.$style.tour),
          to: a.lot.tour_3d_url,
          target: "_blank"
        }, {
          default: M(() => [C(L(Qs))]),
          _: 1
        }, 8, ["theme", "color", "size", "class", "to"])) : k("", !0), h(Ye, {
          class: e(g.$style.download),
          size: t(w).Medium,
          "size-icon": t(w).Medium,
          type: "button",
          text: eo,
          link: t(N)
        }, null, 8, ["class", "size", "size-icon", "link"])], 2)], 2), o("div", {
          class: e(g.$style.image)
        }, [(i(), z(W, se({
          key: t(l),
          class: g.$style.image,
          image: t(D).image,
          alt: a.lot.name,
          quality: 100,
          sizes: "mobile:100vw tablet:100vw laptop:666px desktop:666px",
          contain: ""
        }, t(Je).priority), null, 16, ["class", "image", "alt"])), o("div", {
          class: e(g.$style.fullscreenWrapper),
          onClick: X
        }, [h(j, {
          theme: t(Q).Light,
          color: t(Y).Secondary,
          size: t(w).Medium,
          class: e(g.$style.fullscreen),
          "aria-label": "Открыть планировку на весь экран",
          equal: ""
        }, {
          default: M(() => [h(G, {
            name: "fullscreen",
            size: t(w).Medium
          }, null, 8, ["size"])]),
          _: 1
        }, 8, ["theme", "color", "size", "class"])], 2), h(ss, {
          class: e(g.$style.controls),
          lot: a.lot,
          type: a.type
        }, null, 8, ["class", "lot", "type"]), h(ee, {
          name: "fade",
          mode: "out-in"
        }, {
          default: M(() => [t(b) ? (i(), z(je, se({
            key: 0,
            class: g.$style.sunPath
          }, t(v), {
            animated: "",
            duration: 6e3
          }), null, 16, ["class"])) : k("", !0)]),
          _: 1
        }), h(ee, {
          name: "fade",
          mode: "out-in"
        }, {
          default: M(() => [t(f) ? (i(), z(Oe, {
            key: 0,
            class: e(g.$style.genplanHover),
            highlighting: a.lot.building.plan_hover ?? "",
            width: a.lot.project.genplan_width ?? 0,
            height: a.lot.project.genplan_height ?? 0
          }, null, 8, ["class", "highlighting", "width", "height"])) : k("", !0)]),
          _: 1
        })], 2), o("div", {
          class: e(g.$style.views)
        }, [a.viewSpecs.length ? (i(), z(E, {
          key: 0,
          class: e(g.$style.tabs),
          "model-value": t(l),
          specs: a.viewSpecs,
          size: t(w).Small,
          "bg-color": "white",
          border: "",
          "onUpdate:modelValue": I[0] || (I[0] = H => l.value = H)
        }, null, 8, ["class", "model-value", "specs", "size"])) : k("", !0), a.viewSpecs.length ? (i(), z(x, {
          key: 1,
          class: e(g.$style.select),
          specs: a.viewSpecs,
          "model-value": t(l),
          "mobile-modal": "",
          "modal-params": u,
          placeholder: a.viewSpecs[0].label,
          size: t(w).Small,
          "aria-label": "Вид планировки",
          required: "",
          "onUpdate:modelValue": I[1] || (I[1] = H => l.value = H)
        }, null, 8, ["class", "specs", "model-value", "placeholder", "size"])) : k("", !0), h(Ae, {
          class: e([g.$style.compass, g.$style._desktop]),
          degree: m.lot.compass_degree || 0
        }, null, 8, ["class", "degree"])], 2)], 2), a.previewInfo.length ? (i(), z(st, {
          key: 0,
          class: e(g.$style.info),
          list: a.previewInfo
        }, null, 8, ["class", "list"])) : k("", !0), h(Ue, {
          "model-value": t(n),
          align: "top",
          "onUpdate:modelValue": I[5] || (I[5] = H => n.value = !1)
        }, {
          default: M(() => [h(gs, {
            description: xs,
            "zoom-with-wheel": "",
            onClose: I[4] || (I[4] = H => n.value = !1)
          }, {
            tabs: M(() => [m.viewSpecs.length ? (i(), z(E, {
              key: 0,
              class: e(g.$style.tabs),
              "model-value": t(l),
              specs: m.viewSpecs,
              size: t(_),
              "bg-color": "white",
              border: "",
              "onUpdate:modelValue": I[2] || (I[2] = H => l.value = H)
            }, null, 8, ["class", "model-value", "specs", "size"])) : k("", !0), m.viewSpecs.length ? (i(), z(x, {
              key: 1,
              class: e(g.$style.select),
              specs: m.viewSpecs,
              "model-value": t(l),
              "mobile-modal": t(s),
              "modal-params": u,
              "aria-label": "Вид планировки",
              placeholder: m.viewSpecs[0].label,
              required: "",
              "onUpdate:modelValue": I[3] || (I[3] = H => l.value = H)
            }, null, 8, ["class", "specs", "model-value", "mobile-modal", "placeholder"])) : k("", !0)]),
            buttons: M(() => [h(Qe, {
              "form-type": t(Ge).callback,
              size: t(w).Large,
              lot: a.lot
            }, {
              default: M(() => [C(L(Js))]),
              _: 1
            }, 8, ["form-type", "size", "lot"])]),
            default: M(() => [(i(), z(W, {
              key: t(l),
              class: e([g.$style.image, g.$style._fullscreen]),
              image: t(D).image,
              alt: a.lot.name,
              quality: 100,
              sizes: "mobile:100vw tablet:100vw laptop:666px desktop:666px",
              contain: "",
              "no-preview": ""
            }, null, 8, ["class", "image", "alt"])), h(ee, {
              name: "fade",
              mode: "out-in"
            }, {
              default: M(() => [t(b) ? (i(), z(je, se({
                key: 0,
                class: [g.$style.sunPath, g.$style._fullscreen]
              }, t(v), {
                animated: "",
                duration: 6e3
              }), null, 16, ["class"])) : k("", !0)]),
              _: 1
            }), h(ee, {
              name: "fade",
              mode: "out-in"
            }, {
              default: M(() => [t(f) ? (i(), z(Oe, {
                key: 0,
                class: e([g.$style.genplanHover, g.$style._fullscreen]),
                highlighting: a.lot.building.plan_hover ?? "",
                width: a.lot.project.genplan_width ?? 0,
                height: a.lot.project.genplan_height ?? 0
              }, null, 8, ["class", "highlighting", "width", "height"])) : k("", !0)]),
              _: 1
            })]),
            _: 1
          })]),
          _: 1
        }, 8, ["model-value"])], 2)
      }
    }
  }),
  so = "_LotPreview_tr45p_15",
  oo = "_title_tr45p_31",
  lo = "_head_tr45p_48",
  no = "_buttons_tr45p_54",
  ao = "_download_tr45p_60",
  io = "_plan_tr45p_69",
  co = "_info_tr45p_84",
  ro = "_tour_tr45p_99",
  uo = "_image_tr45p_108",
  po = "__fullscreen_tr45p_113",
  _o = "_fullscreen_tr45p_118",
  mo = "_fullscreenWrapper_tr45p_134",
  yo = "_controls_tr45p_151",
  $o = "_views_tr45p_164",
  vo = "_tabs_tr45p_172",
  fo = "_select_tr45p_181",
  go = "_compass_tr45p_191",
  ho = "__mobile_tr45p_198",
  ko = "__desktop_tr45p_202",
  bo = "_sunPath_tr45p_219",
  Lo = "_genplanHover_tr45p_240",
  Po = {
    LotPreview: so,
    title: oo,
    head: lo,
    buttons: no,
    download: ao,
    plan: io,
    info: co,
    tour: ro,
    image: uo,
    _fullscreen: po,
    fullscreen: _o,
    fullscreenWrapper: mo,
    controls: yo,
    views: $o,
    tabs: vo,
    select: fo,
    compass: go,
    _mobile: ho,
    _desktop: ko,
    sunPath: bo,
    genplanHover: Lo
  },
  wo = {
    $style: Po
  },
  Qa = F(to, [
    ["__cssModules", wo]
  ]),
  So = "Квартиры такой же планировки,",
  Mo = "но с другой ценой и на другом этаже",
  zo = "вы смотрите",
  To = O({
    __name: "SimilarPlans",
    props: {
      lot: {},
      list: {
        default: () => []
      }
    },
    setup(m) {
      const a = m,
        s = Le(),
        n = pt("contentRef"),
        l = V(!1),
        u = p => {
          p !== l.value && (l.value = p);
          const {
            animate: r
          } = bt({
            element: n.value,
            isActive: l.value
          });
          r()
        },
        y = $(() => [{
          [s._active]: l.value
        }]),
        c = p => {
          const {
            price: r,
            oldPrice: v
          } = he(p);
          return {
            price: `${te(r)} ₽`,
            discount: v !== null,
            oldPrice: v !== null ? `${te(v)} ₽` : ""
          }
        },
        P = p => {
          const r = Math.floor(he(a.lot).price),
            v = Math.floor(he(p).price),
            b = a.lot.id === p.id ? "current" : r > v ? "less" : "more",
            f = r - v;
          return {
            diff: b,
            diffPrice: f < 0 ? `+ ${te(Math.abs(f))} ₽` : `- ${te(Math.abs(f))} ₽`
          }
        },
        S = p => ({
          is: a.lot.id === p.id ? "div" : We,
          to: P(p).diff === "current" ? null : `/flats/${p.id}/`
        });
      return (p, r) => {
        const v = _e,
          b = ne,
          f = Ke;
        return i(), d("div", {
          class: e([t(s).SimilarPlans, t(y)])
        }, [o("div", {
          class: e(t(s).banner),
          onClick: r[0] || (r[0] = _ => u(!t(l)))
        }, [o("div", {
          class: e(t(s).background)
        }, [h(v, {
          class: e(t(s).image),
          image: "/images/mock/lot/mock_similar_lots.png",
          sizes: "mobile:100vw tablet:100vw laptop:114px desktop:114px",
          "no-preview": "",
          alt: "Квартиры такой же планировки",
          "no-lazy": ""
        }, null, 8, ["class"])], 2), o("div", {
          class: e(t(s).text)
        }, [o("p", {
          class: e(t(s).title)
        }, L(So), 2), o("p", {
          class: e(t(s).description)
        }, L(Mo), 2)], 2), h(b, {
          class: e(t(s).icon),
          size: t(w).LMedium,
          name: "arrow-right-fill"
        }, null, 8, ["class", "size"])], 2), o("div", {
          ref_key: "contentRef",
          ref: n,
          class: e(t(s).content)
        }, [(i(!0), d(R, null, U(a.list, _ => (i(), z(Ie(S(_).is), {
          key: _.id,
          to: S(_).to,
          class: e(t(s).plan)
        }, {
          default: M(() => [h(f, {
            data: _,
            "size-icon": t(w).Medium,
            type: "icon"
          }, null, 8, ["data", "size-icon"]), o("div", {
            class: e(t(s).parameters)
          }, [o("p", {
            class: e([t(s).planParameter, t(s)._floor])
          }, L(`${_.floor} эт.`), 3), o("p", {
            class: e([t(s).planParameter, t(s)._area])
          }, L(`${_.area} м²`), 3), (i(), z(Ie(c(_).discount ? "div" : "p"), {
            class: e([t(s).planParameter, t(s)._price, {
              [t(s)._new]: c(_).discount
            }])
          }, {
            default: M(() => [c(_).discount ? (i(), d(R, {
              key: 0
            }, [o("p", {
              class: e([t(s).price, t(s)._old])
            }, L(c(_).oldPrice), 3), o("p", {
              class: e([t(s).price, t(s)._new])
            }, L(c(_).price), 3)], 64)) : (i(), d(R, {
              key: 1
            }, [C(L(c(_).price), 1)], 64))]),
            _: 2
          }, 1032, ["class"])), o("p", {
            class: e([t(s).priceDiff, {
              [t(s)[`_${P(_).diff}`]]: P(_).diff
            }])
          }, [P(_).diff === "current" ? (i(), d(R, {
            key: 0
          }, [C(L(zo))], 64)) : (i(), d(R, {
            key: 1
          }, [C(L(P(_).diffPrice), 1)], 64))], 2)], 2)]),
          _: 2
        }, 1032, ["to", "class"]))), 128))], 2)], 2)
      }
    }
  }),
  Co = "_SimilarPlans_1mluk_15",
  Io = "__active_1mluk_19",
  Do = "_banner_1mluk_19",
  Bo = "_background_1mluk_22",
  Ao = "_icon_1mluk_25",
  Vo = "_image_1mluk_61",
  Eo = "_text_1mluk_71",
  jo = "_title_1mluk_76",
  Oo = "_description_1mluk_92",
  Fo = "_content_1mluk_113",
  Ho = "_plan_1mluk_126",
  Ro = "_parameters_1mluk_165",
  No = "_planParameter_1mluk_173",
  qo = "__floor_1mluk_180",
  Uo = "__area_1mluk_183",
  Wo = "__price_1mluk_186",
  Go = "__new_1mluk_189",
  Ko = "_price_1mluk_217",
  Yo = "__old_1mluk_223",
  Xo = "_priceDiff_1mluk_251",
  Zo = "__less_1mluk_261",
  Qo = "__more_1mluk_264",
  Jo = "__current_1mluk_267",
  xo = {
    SimilarPlans: Co,
    _active: Io,
    banner: Do,
    background: Bo,
    icon: Ao,
    image: Vo,
    text: Eo,
    title: jo,
    description: Oo,
    content: Fo,
    plan: Ho,
    parameters: Ro,
    planParameter: No,
    _floor: qo,
    _area: Uo,
    _price: Wo,
    _new: Go,
    price: Ko,
    _old: Yo,
    priceDiff: Xo,
    _less: Zo,
    _more: Qo,
    _current: Jo
  },
  el = {
    $style: xo
  },
  tl = F(To, [
    ["__cssModules", el]
  ]),
  sl = ["onClick"],
  ol = ["onClick"],
  ll = O({
    __name: "LotPaymentMethods",
    props: {
      currentPaymentMethod: {
        default: 0
      },
      orientation: {
        default: "vertical"
      },
      list: {
        default: () => []
      }
    },
    emits: ["changePaymentMethod"],
    setup(m, {
      emit: a
    }) {
      const s = m,
        n = a,
        l = Le(),
        u = $(() => [{
          [l[`_${s.orientation}`]]: s.orientation
        }]),
        y = $(() => s.list.find(S => S.id === s.currentPaymentMethod)?.type),
        c = S => {
          n("changePaymentMethod", S.id)
        },
        P = S => {
          const p = Lt("9.8");
          Pt(S, p)
        };
      return (S, p) => {
        const r = tt;
        return i(), d("div", {
          class: e([t(l).LotPaymentMethods, t(u)])
        }, [(i(!0), d(R, null, U(s.list, v => (i(), d("div", {
          key: v.id,
          class: e([t(l).card, {
            [t(l)._active]: t(y) === v.type
          }]),
          onClick: b => c(v)
        }, [h(r, {
          class: e(t(l).checkbox),
          "model-value": t(y),
          "true-value": v.type,
          "aria-label": v.title,
          radio: ""
        }, null, 8, ["class", "model-value", "true-value", "aria-label"]), o("p", {
          class: e(t(l).title)
        }, L(v.title), 3), o("div", {
          class: e(t(l).content)
        }, [o("p", {
          class: e(t(l).description)
        }, L(v.description), 3), h(ee, {
          name: "fade",
          mode: "out-in"
        }, {
          default: M(() => [v.anchor && v.anchorTitle && t(y) === v.type && s.orientation === "vertical" ? (i(), d("div", {
            key: 0,
            class: e(t(l).anchor),
            onClick: b => P(v.anchor)
          }, L(v.anchorTitle), 11, ol)) : k("", !0)]),
          _: 2
        }, 1024)], 2)], 10, sl))), 128))], 2)
      }
    }
  }),
  nl = "_LotPaymentMethods_1rizm_15",
  al = "__vertical_1rizm_19",
  il = "__horizontal_1rizm_23",
  cl = "_card_1rizm_30",
  rl = "__active_1rizm_55",
  ul = "_checkbox_1rizm_66",
  pl = "_title_1rizm_78",
  dl = "_content_1rizm_94",
  _l = "_description_1rizm_100",
  ml = "_anchor_1rizm_110",
  yl = {
    LotPaymentMethods: nl,
    _vertical: al,
    _horizontal: il,
    card: cl,
    _active: rl,
    checkbox: ul,
    title: pl,
    content: dl,
    description: _l,
    anchor: ml
  },
  $l = {
    $style: yl
  },
  vl = F(ll, [
    ["__cssModules", $l]
  ]),
  fl = ["onClick"],
  gl = ["onClick"],
  hl = ["onClick"],
  kl = "Улучшить",
  bl = "Узнать подробнее",
  Fe = "Включена",
  Ll = O({
    __name: "LotFinishing",
    props: {
      list: {
        default: () => []
      },
      lot: {},
      viewSpecs: {
        default: () => []
      },
      finishingSpecs: {
        default: () => []
      },
      compareFinishingSpecs: {},
      currentFinishing: {
        default: 0
      }
    },
    emits: ["openConstructor", "toggleCard"],
    setup(m, {
      emit: a
    }) {
      const s = m,
        n = a,
        l = V(s.list ? s.list.filter(c => c.included || c.active).map(c => c.type) : []),
        u = V(new Set(l.value)),
        y = c => {
          if (c.disabled) return;
          const P = l.value.includes(c.type);
          if (c.type === "kitchen" && !u.value.has("kitchen")) {
            n("openConstructor", c.type);
            return
          }
          if (c.locked && P) return;
          const S = l.value.indexOf(c.type),
            p = S === -1;
          p ? l.value.push(c.type) : l.value.splice(S, 1), n("toggleCard", {
            type: c.type,
            enabled: p
          })
        };
      return pe(() => s.list, c => {
        for (const P of c) P.active && !l.value.includes(P.type) && (l.value.push(P.type), u.value.add(P.type))
      }, {
        deep: !0
      }), (c, P) => {
        const S = _e,
          p = tt;
        return i(), d("div", {
          class: e(c.$style.LotFinishing)
        }, [(i(!0), d(R, null, U(s.list, r => (i(), d("div", {
          key: r.id,
          class: e([c.$style.card, {
            [c.$style._active]: t(l).includes(r.type),
            [c.$style._disabled]: r.disabled
          }]),
          onClick: v => y(r)
        }, [r.image ? (i(), z(S, {
          key: 0,
          class: e(c.$style.image),
          image: r.image,
          alt: r.title,
          "no-preview": "",
          "no-lazy": "",
          width: 300
        }, null, 8, ["class", "image", "alt"])) : k("", !0), h(p, {
          class: e(c.$style.checkbox),
          "model-value": t(l),
          "true-value": r.type,
          disabled: r.disabled,
          "aria-label": r.title
        }, null, 8, ["class", "model-value", "true-value", "disabled", "aria-label"]), o("div", {
          class: e(c.$style.content)
        }, [o("p", {
          class: e(c.$style.title)
        }, L(r.title), 3), r.disabled ? k("", !0) : (i(), d("div", {
          key: 0,
          class: e(c.$style.text)
        }, [r.description ? (i(), d("p", {
          key: 0,
          class: e(c.$style.description)
        }, L(r.description), 3)) : k("", !0), h(ee, {
          name: "fade",
          mode: "out-in"
        }, {
          default: M(() => [t(l).includes(r.type) ? (i(), d("div", {
            key: 0,
            class: e(c.$style.priceBlock)
          }, [r.included ? (i(), d("p", {
            key: 0,
            class: e(c.$style.price)
          }, " + " + L(t(te)(r.price || 0)) + " ₽ ", 3)) : k("", !0), r.included ? (i(), d("p", {
            key: 1,
            class: e(c.$style.includedLabel)
          }, L(Fe), 2)) : r.price ? (i(), d("p", {
            key: 2,
            class: e(c.$style.price)
          }, " + " + L(t(te)(r.price)) + " ₽ ", 3)) : k("", !0), o("p", {
            class: e(c.$style.change),
            onClick: De(v => n("openConstructor", r.type), ["prevent", "stop"])
          }, L(kl), 10, gl)], 2)) : k("", !0)]),
          _: 2
        }, 1024)], 2)), r.disabled ? (i(), d("div", {
          key: 1,
          class: e(c.$style.included)
        }, [C(L(Fe) + " "), o("p", {
          class: e(c.$style.change),
          onClick: De(v => n("openConstructor", r.type), ["prevent", "stop"])
        }, L(bl), 10, hl)], 2)) : k("", !0)], 2)], 10, fl))), 128))], 2)
      }
    }
  }),
  Pl = "_LotFinishing_mn7ng_15",
  wl = "_card_mn7ng_34",
  Sl = "_content_mn7ng_41",
  Ml = "__active_mn7ng_50",
  zl = "__disabled_mn7ng_53",
  Tl = "_image_mn7ng_61",
  Cl = "_checkbox_mn7ng_75",
  Il = "_title_mn7ng_108",
  Dl = "_text_mn7ng_124",
  Bl = "_priceBlock_mn7ng_135",
  Al = "_price_mn7ng_135",
  Vl = "_description_mn7ng_151",
  El = "_includedLabel_mn7ng_164",
  jl = "_change_mn7ng_174",
  Ol = "_included_mn7ng_164",
  Fl = {
    LotFinishing: Pl,
    card: wl,
    content: Sl,
    _active: Ml,
    _disabled: zl,
    image: Tl,
    checkbox: Cl,
    title: Il,
    text: Dl,
    priceBlock: Bl,
    price: Al,
    description: Vl,
    includedLabel: El,
    change: jl,
    included: Ol
  },
  Hl = {
    $style: Fl
  },
  Rl = F(Ll, [
    ["__cssModules", Hl]
  ]),
  Nl = "Паспорт проекта",
  ql = "Смотреть целиком",
  Ul = "Скачать PDF",
  Wl = O({
    __name: "PassportProject",
    props: {
      list: {
        default: () => []
      },
      type: {
        default: Z.Flat
      }
    },
    emits: ["openModal"],
    setup(m, {
      emit: a
    }) {
      const s = m,
        n = a,
        l = B("siteDomain") || "",
        u = B("lotId") || "",
        y = B(me),
        c = B(ye, $(() => "")),
        P = B($e, $(() => "")),
        S = V(!1),
        p = de(),
        r = $(() => S.value ? w.Small : w.Medium),
        v = $(() => {
          const f = p.location?.slug,
            _ = f ? `/${f}` : "",
            D = s.type === Z.Flat ? "/flats/" : `/${s.type}/`,
            N = `${l}/pdf${_}${D}print/?format=a4&landscape=0&id=${u}&price=${y.value.rawPrice}`,
            X = `&finishing=${encodeURIComponent(c.value)}`,
            g = `&kitchen=${encodeURIComponent(P.value)}`,
            I = `&city=${p.cityId}`;
          return `${N}${X}${g}${I}&waitUntil=5`
        }),
        b = $(() => s.list?.length > 3 ? s.list.slice(0, 3) : s.list);
      return J(f => {
        S.value = !f
      }, "isDesktop"), (f, _) => {
        const D = ae;
        return i(), d("div", {
          class: e(f.$style.PassportProject)
        }, [o("p", {
          class: e(f.$style.title)
        }, L(Nl), 2), o("div", {
          class: e(f.$style.list)
        }, [(i(!0), d(R, null, U(t(b), N => (i(), d("div", {
          key: N.id,
          class: e(f.$style.item)
        }, [o("p", {
          class: e(f.$style.label)
        }, L(N.title), 3), o("p", {
          class: e(f.$style.value)
        }, L(N.value), 3)], 2))), 128))], 2), o("div", {
          class: e(f.$style.actions)
        }, [h(D, {
          color: t(Y).Tertiary,
          size: t(r),
          "full-width": "",
          onClick: _[0] || (_[0] = N => n("openModal"))
        }, {
          default: M(() => [C(L(ql))]),
          _: 1
        }, 8, ["color", "size"]), h(D, {
          color: t(Y).Tertiary,
          size: t(r),
          to: t(v),
          target: "_blank",
          "prefix-icon": "download",
          "full-width": ""
        }, {
          default: M(() => [C(L(Ul))]),
          _: 1
        }, 8, ["color", "size", "to"])], 2)], 2)
      }
    }
  }),
  Gl = "_PassportProject_paipy_15",
  Kl = "_title_paipy_35",
  Yl = "_list_paipy_51",
  Xl = "_item_paipy_62",
  Zl = "_label_paipy_69",
  Ql = "_value_paipy_80",
  Jl = "_actions_paipy_91",
  xl = {
    PassportProject: Gl,
    title: Kl,
    list: Yl,
    item: Xl,
    label: Zl,
    value: Ql,
    actions: Jl
  },
  en = {
    $style: xl
  },
  tn = F(Wl, [
    ["__cssModules", en]
  ]),
  sn = O({
    __name: "LotCommercialBanners",
    props: {
      list: {
        default: () => []
      }
    },
    setup(m) {
      const a = m;
      return (s, n) => {
        const l = _e,
          u = ae,
          y = We;
        return i(), d("div", {
          class: e(s.$style.LotCommercialBanners)
        }, [(i(!0), d(R, null, U(a.list, c => (i(), z(y, {
          key: c.id,
          class: e(s.$style.card),
          to: c.link,
          target: "_blank"
        }, {
          default: M(() => [o("div", {
            class: e(s.$style.background)
          }, [c.image ? (i(), z(l, se({
            key: 0,
            ref_for: !0
          }, t(Je).lazy, {
            class: s.$style.image,
            image: c.image,
            alt: c.title,
            sizes: "mobile:100vw tablet:100vw laptop:212px desktop:212px"
          }), null, 16, ["class", "image", "alt"])) : k("", !0)], 2), o("div", {
            class: e(s.$style.content)
          }, [o("p", {
            class: e(s.$style.title)
          }, L(c.title), 3), o("p", {
            class: e(s.$style.description)
          }, L(c.description), 3), h(u, {
            class: e(s.$style.button),
            theme: t(Q).Accent,
            color: t(Y).Tertiary,
            size: t(w).Medium,
            equal: "",
            rounded: "",
            tag: "span",
            "prefix-icon": "arrow-right-fill",
            "aria-hidden": "true"
          }, null, 8, ["class", "theme", "color", "size"])], 2)]),
          _: 2
        }, 1032, ["class", "to"]))), 128))], 2)
      }
    }
  }),
  on = "_LotCommercialBanners_1yylg_15",
  ln = "_card_1yylg_25",
  nn = "_button_1yylg_35",
  an = "_background_1yylg_52",
  cn = "_image_1yylg_67",
  rn = "_content_1yylg_72",
  un = "_title_1yylg_86",
  pn = "_description_1yylg_102",
  dn = {
    LotCommercialBanners: on,
    card: ln,
    button: nn,
    background: an,
    image: cn,
    content: rn,
    title: un,
    description: pn
  },
  _n = {
    $style: dn
  },
  mn = F(sn, [
    ["__cssModules", _n]
  ]),
  yn = "Подходит для типа бизнеса",
  $n = O({
    __name: "LotBusiness",
    props: {
      list: {
        default: () => []
      }
    },
    setup(m) {
      const a = m,
        s = V(!1),
        n = $(() => s.value ? w.Small : w.Medium);
      return J(l => {
        s.value = !l
      }, "isDesktopOrTablet"), (l, u) => {
        const y = xe;
        return i(), d("div", {
          class: e(l.$style.LotBusiness)
        }, [o("p", {
          class: e(l.$style.title)
        }, L(yn), 2), a.list.length ? (i(), z(y, {
          key: 0,
          size: t(n),
          color: "grey",
          visible: "all",
          items: a.list
        }, null, 8, ["size", "items"])) : k("", !0)], 2)
      }
    }
  }),
  vn = "_LotBusiness_fnuca_15",
  fn = "_title_fnuca_35",
  gn = {
    LotBusiness: vn,
    title: fn
  },
  hn = {
    $style: gn
  },
  kn = F($n, [
    ["__cssModules", hn]
  ]),
  bn = ["innerHTML"],
  Ln = ["innerHTML"],
  Pn = ["innerHTML"],
  wn = ["innerHTML"],
  Sn = ["innerHTML"],
  He = "Инвестиционные показатели",
  Mn = O({
    __name: "LotInvestment",
    props: {
      list: {
        default: () => []
      },
      hint: {}
    },
    setup(m) {
      const a = m,
        s = V(!1),
        n = {
          borderRadius: 16
        },
        l = $(() => s.value ? w.SMedium : w.Medium);
      return J(u => {
        s.value = !u
      }, "isDesktop"), (u, y) => {
        const c = ne,
          P = Ne;
        return i(), d("div", {
          class: e(u.$style.LotInvestment)
        }, [h(et, {
          "modal-title": He,
          "is-close-footer": ""
        }, {
          content: M(() => [o("div", {
            class: e(u.$style.hint)
          }, [a.hint.description ? (i(), d("p", {
            key: 0,
            class: e(u.$style.hintDescription),
            innerHTML: a.hint.description
          }, null, 10, Pn)) : k("", !0)], 2)]),
          default: M(() => [o("div", {
            class: e(u.$style.title)
          }, [C(L(He) + " "), h(P, {
            theme: t(Q).Light,
            color: t(Y).Primary,
            "hint-props": n,
            disabled: t(s),
            "max-width": "30.8rem",
            hoverable: ""
          }, {
            activator: M(() => [h(c, {
              name: "mock-information",
              size: t(l),
              class: e(u.$style.icon)
            }, null, 8, ["size", "class"])]),
            hintContent: M(() => [o("div", {
              class: e(u.$style.hint)
            }, [a.hint.title ? (i(), d("p", {
              key: 0,
              class: e(u.$style.hintTitle),
              innerHTML: a.hint.title
            }, null, 10, bn)) : k("", !0), a.hint.description ? (i(), d("p", {
              key: 1,
              class: e(u.$style.hintDescription),
              innerHTML: a.hint.description
            }, null, 10, Ln)) : k("", !0)], 2)]),
            _: 1
          }, 8, ["theme", "color", "disabled"])], 2)]),
          _: 1
        }), a.list ? (i(), d("div", {
          key: 0,
          class: e(u.$style.list)
        }, [(i(!0), d(R, null, U(a.list, S => (i(), d("div", {
          key: S.id,
          class: e(u.$style.item)
        }, [o("p", {
          class: e(u.$style.label),
          innerHTML: S.label
        }, null, 10, wn), o("p", {
          class: e(u.$style.value),
          innerHTML: S.value
        }, null, 10, Sn)], 2))), 128))], 2)) : k("", !0)], 2)
      }
    }
  }),
  zn = "_LotInvestment_kncun_15",
  Tn = "_title_kncun_30",
  Cn = "_icon_kncun_49",
  In = "_hint_kncun_53",
  Dn = "_hintTitle_kncun_71",
  Bn = "_hintDescription_kncun_79",
  An = "_list_kncun_87",
  Vn = "_item_kncun_97",
  En = "_label_kncun_115",
  jn = "_value_kncun_125",
  On = {
    LotInvestment: zn,
    title: Tn,
    icon: Cn,
    hint: In,
    hintTitle: Dn,
    hintDescription: Bn,
    list: An,
    item: Vn,
    label: En,
    value: jn
  },
  Fn = {
    $style: On
  },
  Re = F(Mn, [
    ["__cssModules", Fn]
  ]),
  Hn = "Заказать консультацию",
  Rn = "Консультация",
  Nn = O({
    __name: "LotInfo",
    props: {
      lot: {},
      similarPlans: {},
      projectParams: {
        default: () => []
      },
      paymentMethods: {
        default: () => []
      },
      finishingList: {
        default: () => []
      },
      tagsList: {
        default: () => []
      },
      businessTags: {
        default: () => []
      },
      previewInfo: {
        default: () => []
      },
      passportProject: {
        default: () => []
      },
      fullPassportProject: {},
      commercialBanners: {
        default: () => []
      },
      investmentData: {},
      viewSpecs: {
        default: () => []
      },
      finishingSpecs: {
        default: () => []
      },
      compareFinishingSpecs: {
        default: () => []
      },
      currentFinishing: {
        default: 0
      },
      currentPaymentMethod: {
        default: 0
      }
    },
    emits: ["changePaymentMethod", "openConstructor", "openPassport", "toggleFinishingCard"],
    setup(m, {
      emit: a
    }) {
      const s = m,
        n = a,
        l = V(!1),
        {
          withCitySlug: u
        } = dt(),
        y = $(() => s.lot?.project ? {
          title: s.lot.project.name,
          link: u(`/projects/${s.lot.project.slug}/`)
        } : null),
        c = $(() => l.value ? Rn : Hn),
        P = $(() => l.value ? w.Medium : w.Large),
        S = $(() => {
          const p = s.lot.type === Z.Commercial ? 1 : 2;
          return l.value ? "auto" : p
        });
      return J(p => {
        l.value = !p
      }, "isDesktop"), (p, r) => {
        const v = kt,
          b = xe;
        return i(), d("div", {
          class: e(p.$style.LotInfo)
        }, [s.similarPlans?.length > 1 ? (i(), z(tl, {
          key: 0,
          lot: s.lot,
          list: s.similarPlans
        }, null, 8, ["lot", "list"])) : k("", !0), o("div", {
          class: e(p.$style.content)
        }, [o("div", {
            class: e(p.$style.project)
          }, [t(y) ? (i(), z(v, {
            key: 0,
            class: e(p.$style.link),
            to: t(y).link,
            size: t(P),
            target: "_blank",
            icon: "arrow-right-fill"
          }, {
            default: M(() => [C(L(t(y).title), 1)]),
            _: 1
          }, 8, ["class", "to", "size"])) : k("", !0), s.projectParams.length ? (i(), d("div", {
            key: 1,
            class: e(p.$style.params)
          }, [(i(!0), d(R, null, U(s.projectParams, f => (i(), d("p", {
            key: f.id,
            class: e(p.$style.parameter)
          }, L(f.label), 3))), 128))], 2)) : k("", !0)], 2), o("div", {
            class: e(p.$style.separator)
          }, null, 2), s.tagsList?.length ? (i(), z(b, {
            key: 0,
            class: e(p.$style.tags),
            size: t(w).Small,
            color: "grey",
            visible: t(S),
            items: s.tagsList
          }, null, 8, ["class", "size", "visible", "items"])) : k("", !0), s.previewInfo.length ? (i(), z(st, {
            key: 1,
            class: e(p.$style.info),
            list: s.previewInfo
          }, null, 8, ["class", "list"])) : k("", !0), h(ke, {
            class: e([p.$style.title, p.$style._desktop]),
            lot: s.lot,
            discount: s.lot.discount,
            type: "full",
            "with-informer": ""
          }, null, 8, ["class", "lot", "discount"]), s.finishingList?.length ? (i(), z(Rl, {
            key: 2,
            class: e(p.$style.finishing),
            list: s.finishingList,
            lot: s.lot,
            "view-specs": s.viewSpecs,
            "finishing-specs": s.finishingSpecs,
            "compare-finishing-specs": s.compareFinishingSpecs,
            "current-finishing": s.currentFinishing,
            onOpenConstructor: r[0] || (r[0] = f => n("openConstructor", f)),
            onToggleCard: r[1] || (r[1] = f => n("toggleFinishingCard", f))
          }, null, 8, ["class", "list", "lot", "view-specs", "finishing-specs", "compare-finishing-specs", "current-finishing"])) : k("", !0), s
          .paymentMethods?.length ? (i(), z(vl, {
            key: 3,
            class: e(p.$style.payment),
            list: s.paymentMethods,
            "current-payment-method": m.currentPaymentMethod,
            orientation: "vertical",
            onChangePaymentMethod: r[2] || (r[2] = f => n("changePaymentMethod", f))
          }, null, 8, ["class", "list", "current-payment-method"])) : k("", !0), h(ke, {
            class: e([p.$style.title, p.$style._mobile]),
            lot: s.lot,
            discount: s.lot.discount,
            type: "short",
            "with-informer": ""
          }, null, 8, ["class", "lot", "discount"]), s.lot.type === t(Z).Commercial && s.investmentData ? (i(), z(Re, se({
            key: 4,
            class: [p.$style.investment, p.$style._desktop]
          }, s.investmentData), null, 16, ["class"])) : k("", !0), o("div", {
            class: e(p.$style.actions)
          }, [h(Qe, {
            "form-type": t(Ge).callback,
            color: t(Y).Primary,
            size: t(w).Medium,
            "project-id": s.lot.project.id,
            lot: s.lot,
            "init-project-id": "",
            "full-width": ""
          }, {
            default: M(() => [C(L(t(c)), 1)]),
            _: 1
          }, 8, ["form-type", "color", "size", "project-id", "lot"])], 2)
        ], 2), s.lot.type === t(Z).Commercial && s.investmentData ? (i(), z(Re, se({
          key: 1,
          class: [p.$style.investment, p.$style._mobile]
        }, s.investmentData), null, 16, ["class"])) : k("", !0), s.lot.type === t(Z).Commercial && s.businessTags?.length ? (i(), z(kn, {
          key: 2,
          list: s.businessTags
        }, null, 8, ["list"])) : k("", !0), s.passportProject.length ? (i(), z(tn, {
          key: 3,
          list: s.passportProject,
          type: s.lot.type,
          onOpenModal: r[3] || (r[3] = f => n("openPassport"))
        }, null, 8, ["list", "type"])) : k("", !0), s.commercialBanners?.length ? (i(), z(mn, {
          key: 4,
          list: s.commercialBanners
        }, null, 8, ["list"])) : k("", !0)], 2)
      }
    }
  }),
  qn = "_LotInfo_7ooxj_15",
  Un = "_content_7ooxj_32",
  Wn = "_project_7ooxj_50",
  Gn = "_link_7ooxj_56",
  Kn = "_params_7ooxj_60",
  Yn = "_parameter_7ooxj_71",
  Xn = "_separator_7ooxj_98",
  Zn = "_tags_7ooxj_111",
  Qn = "_info_7ooxj_120",
  Jn = "_title_7ooxj_130",
  xn = "__mobile_7ooxj_130",
  ea = "__desktop_7ooxj_134",
  ta = "_payment_7ooxj_148",
  sa = "_finishing_7ooxj_149",
  oa = "_investment_7ooxj_165",
  la = "_actions_7ooxj_181",
  na = {
    LotInfo: qn,
    content: Un,
    project: Wn,
    link: Gn,
    params: Kn,
    parameter: Yn,
    separator: Xn,
    tags: Zn,
    info: Qn,
    title: Jn,
    _mobile: xn,
    _desktop: ea,
    payment: ta,
    finishing: sa,
    investment: oa,
    actions: la
  },
  aa = {
    $style: na
  },
  Ja = F(Nn, [
    ["__cssModules", aa]
  ]),
  ia = ["innerHTML"],
  ca = ["innerHTML"],
  ra = ["innerHTML"],
  ua = ["innerHTML"],
  pa = "Скачать PDF",
  da = O({
    __name: "PassportProjectModal",
    props: {
      modelValue: {
        type: Boolean,
        default: !1
      },
      title: {
        default: ""
      },
      list: {
        default: () => []
      },
      type: {
        default: Z.Flat
      }
    },
    emits: ["close"],
    setup(m, {
      emit: a
    }) {
      const s = m,
        n = a,
        l = Le(),
        u = B("siteDomain") || "",
        y = B("lotId") || "",
        c = B(me),
        P = B(ye, $(() => "")),
        S = B($e, $(() => "")),
        p = V(!1),
        {
          scrollRef: r,
          hasScroll: v,
          atBottom: b,
          onScroll: f,
          updateHasScroll: _
        } = vt(),
        D = de(),
        N = $(() => [{
          [l._hasScroll]: v.value && !b.value
        }]),
        X = $(() => {
          const I = s.type === Z.Flat ? "/flats/" : `/${s.type}/`,
            j = `${u}/pdf${I}print/?format=a4&landscape=0&id=${y}&price=${c.value.rawPrice}`,
            W = `&finishing=${encodeURIComponent(P.value)}`,
            G = `&kitchen=${encodeURIComponent(S.value)}`,
            E = `&city=${D.cityId}`;
          return `${j}${W}${G}${E}&waitUntil=5`
        }),
        g = $(() => p.value ? w.Medium : w.Large);
      return J(I => {
        p.value = !!I
      }, "isMobile"), (I, j) => {
        const W = ae,
          G = mt("resize");
        return i(), z(Ue, {
          "model-value": s.modelValue,
          animation: "scale",
          align: "center",
          "onUpdate:modelValue": j[3] || (j[3] = E => n("close", !1))
        }, {
          default: M(() => [o("div", {
            class: e([t(l).PassportProjectModal, t(N)])
          }, [h(Be, {
            class: e([t(l).close, t(l)._desktop]),
            onClose: j[0] || (j[0] = E => n("close", !1))
          }, null, 8, ["class"]), o("div", {
            class: e(t(l).main)
          }, [o("div", {
            class: e(t(l).head)
          }, [o("div", {
            class: e(t(l).title),
            innerHTML: s.title
          }, null, 10, ia), h(Be, {
            class: e([t(l).close, t(l)._mobile]),
            theme: t(Q).Light,
            onClose: j[1] || (j[1] = E => n("close", !1))
          }, null, 8, ["class", "theme"])], 2), _t((i(), d("div", {
            ref_key: "scrollRef",
            ref: r,
            class: e([t(l).content, "custom-scrollbar"]),
            "data-scroll-lock-scrollable": "",
            onScrollPassive: j[2] || (j[2] = (...E) => t(f) && t(f)(...E))
          }, [(i(!0), d(R, null, U(s.list, (E, x) => (i(), d("div", {
            key: x,
            class: e(t(l).category)
          }, [o("div", {
            class: e(t(l).categoryTitle),
            innerHTML: E.category
          }, null, 10, ca), E.items ? (i(), d("div", {
            key: 0,
            class: e(t(l).list)
          }, [(i(!0), d(R, null, U(E.items, H => (i(), d("div", {
            key: H.id,
            class: e(t(l).item)
          }, [o("div", {
            class: e(t(l).label),
            innerHTML: H.title
          }, null, 10, ra), o("div", {
            class: e(t(l).value),
            innerHTML: H.value
          }, null, 10, ua)], 2))), 128))], 2)) : k("", !0)], 2))), 128))], 34)), [
            [G, t(_)]
          ]), o("div", {
            class: e(t(l).footer)
          }, [h(W, {
            theme: t(Q).Grey,
            color: t(Y).Secondary,
            size: t(g),
            to: t(X),
            target: "_blank",
            "full-width": ""
          }, {
            default: M(() => [C(L(pa))]),
            _: 1
          }, 8, ["theme", "color", "size", "to"])], 2)], 2)], 2)]),
          _: 1
        }, 8, ["model-value"])
      }
    }
  }),
  _a = "_PassportProjectModal_6d0kf_15",
  ma = "_main_6d0kf_41",
  ya = "_close_6d0kf_49",
  $a = "__mobile_6d0kf_54",
  va = "__desktop_6d0kf_58",
  fa = "_head_6d0kf_67",
  ga = "_title_6d0kf_86",
  ha = "_content_6d0kf_108",
  ka = "_category_6d0kf_130",
  ba = "_categoryTitle_6d0kf_141",
  La = "_list_6d0kf_168",
  Pa = "_item_6d0kf_173",
  wa = "_label_6d0kf_187",
  Sa = "_value_6d0kf_198",
  Ma = "_footer_6d0kf_209",
  za = "__hasScroll_6d0kf_219",
  Ta = {
    PassportProjectModal: _a,
    main: ma,
    close: ya,
    _mobile: $a,
    _desktop: va,
    head: fa,
    title: ga,
    content: ha,
    category: ka,
    categoryTitle: ba,
    list: La,
    item: Pa,
    label: wa,
    value: Sa,
    footer: Ma,
    _hasScroll: za
  },
  Ca = {
    $style: Ta
  },
  xa = F(da, [
    ["__cssModules", Ca]
  ]),
  ei = {
    desktop: {
      slidesPerView: 3,
      spaceBetween: 15
    },
    tablet: {
      slidesPerView: 2,
      spaceBetween: 12
    },
    mobile: {
      slidesPerView: 1,
      spaceBetween: 12
    }
  };
export {
  vl as L, xa as P, ei as S, ss as a, Qa as b, Ja as c
};