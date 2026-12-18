import {
  d as W,
  u as k,
  v as c,
  E as r,
  k as H,
  o as _,
  c as y,
  w as a,
  l,
  ab as $,
  n as s,
  g as o,
  e as b,
  b as w,
  F as L,
  G as P,
  q as S,
  a as g,
  W as X,
  s as u,
  t as v,
  a2 as O,
  h as M,
  i as U
} from "./DYg5hYBM.js";
import {
  H as D
} from "./BVhzqpIR.js";
import {
  _ as I
} from "./BMM3Vo6i.js";
import "./05mxoqqU.js";
import "./BncWbtIk.js";
import "./D6vMaDqN.js";
import "./VjzkVr2w.js";
import "./BC6SpXNi.js";
import "./CcqFabbn.js";
import "./C2cQi9n_.js";
import "./SXF5MnoY.js";
import "./gAH66b7x.js";
import "./BSx5z1MT.js";
import "./fIDibAZn.js";
import "./CmqKJOCk.js";
import "./DBtzDKvT.js";
import "./Dac8SJv4.js";
import "./BCBCw00c.js";
import "./CCijRdYA.js";
import "./DjZMmgTU.js";
import "./ohxVmN6G.js"; /* empty css        */
import "./S6Jkq2uJ.js";
import "./B2Gox_-q.js";
import "./CxVDg4Ni.js";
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
import "./4KbKFa_S.js";
import "./L7L0zSgD.js";
import "./PkCJOY8h.js";
import "./n_S_lExT.js";
import "./CQnCLBmU.js";
import "./u0WIFOQS.js";
import "./D1AdRILP.js";
import "./Sa9WaGrU.js";
import "./CGr6UNLw.js";
import "./B6WKjoCW.js";
import "./CmMuPYtx.js";
import "./Cok6S1Qo.js";
import "./RoJee7PC.js";
import "./CcBGes6l.js";
import "./DrhyrGKP.js";
import "./Buiez19i.js";
import "./BGn2ZPQ_.js";
import "./CpkD8FxF.js";
import "./CbqNsXiQ.js";
import "./ByLlojrO.js";
import "./Lri0vWZ2.js";
import "./BRds-034.js";
import "./j5Nkb1Ev.js";
const T = "Заказать консультацию",
  q = "Консультация",
  A = "Назад",
  G = "Далее",
  R = W({
    __name: "HistoryModal",
    props: {
      modelValue: {
        type: Boolean,
        default: !1
      },
      images: {},
      selectedPeriod: {},
      hasPrev: {
        type: Boolean,
        default: !1
      },
      hasNext: {
        type: Boolean,
        default: !1
      }
    },
    emits: ["update:modelValue", "prev", "next"],
    setup(d, {
      emit: C
    }) {
      const p = d,
        m = C,
        e = k(),
        B = c(r.Large),
        n = c(r.Medium),
        f = c(T),
        N = M(() => [{
          [e._nextVisible]: !p.hasNext,
          [e._prevVisible]: !p.hasPrev
        }]),
        E = M(() => `${p.selectedPeriod.period_display} год`);
      return H(x => {
        const t = x === "mobile";
        B.value = t ? r.Medium : r.Large, n.value = t ? r.Small : r.Medium, f.value = t ? q : T
      }, "device"), (x, t) => {
        const V = X,
          z = S;
        return _(), y(O, {
          "model-value": p.modelValue,
          animation: "slide_bottom",
          "onUpdate:modelValue": t[3] || (t[3] = i => m("update:modelValue", i))
        }, {
          default: a(() => [l($, {
            "is-close": "",
            "padding-size": o(r).Xs,
            "padding-footer-size": o(r).Small,
            title: o(E),
            "size-title": o(r).Large,
            size: o(r).Small,
            class: s([o(e).HistoryModal, o(N)]),
            onClose: t[2] || (t[2] = i => m("update:modelValue", !1))
          }, {
            footer: a(() => [b("div", {
              class: s(o(e).modalFooterWrapper)
            }, [l(z, {
              color: o(g).Tertiary,
              size: o(n),
              class: s(o(e).prev),
              onClick: t[0] || (t[0] = i => m("prev"))
            }, {
              default: a(() => [l(V, {
                size: "custom",
                class: s(o(e).iconNav),
                name: "arrow-left-fill"
              }, null, 8, ["class"]), u(" " + v(A))]),
              _: 1
            }, 8, ["color", "size", "class"]), l(I, {
              size: o(n),
              class: s(o(e).btnForm)
            }, {
              default: a(() => [u(v(o(f)), 1)]),
              _: 1
            }, 8, ["size", "class"]), l(z, {
              color: o(g).Tertiary,
              size: o(n),
              class: s(o(e).next),
              onClick: t[1] || (t[1] = i => m("next"))
            }, {
              default: a(() => [u(v(G) + " "), l(V, {
                size: "custom",
                class: s(o(e).iconNav),
                name: "arrow-right-fill"
              }, null, 8, ["class"])]),
              _: 1
            }, 8, ["color", "size", "class"])], 2)]),
            default: a(() => [b("div", {
              class: s(o(e).modalContentWrapper)
            }, [(_(!0), w(L, null, P(d.images, (i, F) => (_(), y(D, {
              key: i.id,
              period: d.selectedPeriod,
              slide: i,
              idx: F,
              "is-desktop": !1,
              "logo-class": o(e)._logo_small
            }, null, 8, ["period", "slide", "idx", "logo-class"]))), 128))], 2)]),
            _: 1
          }, 8, ["padding-size", "padding-footer-size", "title", "size-title", "size", "class"])]),
          _: 1
        }, 8, ["model-value"])
      }
    }
  }),
  h = "_HistoryModal_14u2r_15",
  j = "__nextVisible_14u2r_15",
  J = "_next_14u2r_15",
  K = "__prevVisible_14u2r_19",
  Q = "_prev_14u2r_19",
  Y = "_modalContentWrapper_14u2r_24",
  Z = "_wrapper_14u2r_45",
  oo = "_modalFooterWrapper_14u2r_70",
  to = "_iconNav_14u2r_93",
  eo = "_btnForm_14u2r_107",
  ro = {
    HistoryModal: h,
    _nextVisible: j,
    next: J,
    _prevVisible: K,
    prev: Q,
    modalContentWrapper: Y,
    wrapper: Z,
    modalFooterWrapper: oo,
    iconNav: to,
    btnForm: eo
  },
  so = {
    $style: ro
  },
  gt = U(R, [
    ["__cssModules", so]
  ]);
export {
  gt as
  default
};