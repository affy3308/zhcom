import G from "./DqLUb6vT.js";
import {
  d as H,
  v as r,
  E as d,
  O as J,
  k as Q,
  B as Y,
  D as Z,
  o as g,
  b as O,
  e as m,
  n as c,
  g as t,
  a7 as tt,
  c as et,
  f as R,
  l as k,
  w as S,
  s as z,
  t as L,
  aX as x,
  q as at,
  az as st,
  a as ot,
  W as nt,
  N as lt,
  u as ct,
  h as V,
  a8 as it,
  C as E,
  i as rt
} from "./DYg5hYBM.js";
import {
  u as ut
} from "./L7L0zSgD.js";
import {
  _ as I
} from "./BMM3Vo6i.js";
const dt = 900,
  _t = H({
    __name: "ModalAdvantagesTemplate",
    props: {
      tabsSpecs: {},
      initialTab: {},
      isNaturalTabs: {
        type: Boolean,
        default: !1
      },
      hideAdaptiveButton: {
        type: Boolean,
        default: !1
      },
      isFollowActiveTab: {
        type: Boolean,
        default: !1
      }
    },
    emits: ["close"],
    setup(v, {
      emit: $
    }) {
      const s = v,
        U = $,
        o = ct(),
        y = r(d.Medium),
        T = r(d.Large),
        C = r(null),
        b = r(null),
        B = r(0),
        M = r(!1),
        {
          isSlider: A,
          checkOffsetWidthTabs: W
        } = ut(),
        i = r(s.tabsSpecs[0]?.value || ""),
        h = r(!1);
      let f = null;
      const D = V(() => !s.tabsSpecs?.length || !i.value ? !1 : s.tabsSpecs[s.tabsSpecs.length - 1]?.value === i.value),
        F = V(() => !s.tabsSpecs?.length || !i.value ? !1 : s.tabsSpecs[0]?.value === i.value);

      function w(e) {
        if (!M.value || !b.value) return;
        const n = b.value.querySelector(`[data-value="${e}"]`);
        if (!n) return;
        const a = b.value,
          l = a.getBoundingClientRect(),
          _ = n.getBoundingClientRect(),
          u = _.left - l.left + a.scrollLeft,
          p = _.width,
          P = a.clientWidth,
          j = 16,
          N = a.scrollLeft;
        u >= N && u + p <= N + P || a.scrollTo({
          left: Math.max(0, u - j),
          behavior: "smooth"
        })
      }
      async function X(e, n = 0) {
        await E();
        const a = document.getElementById(e);
        if (!a) return;
        const l = a.closest("[data-scroll-lock-scrollable]");
        if (!l) return;
        const _ = a.getBoundingClientRect(),
          u = l.getBoundingClientRect().top,
          p = _.top - u + l.scrollTop - n;
        l.scrollTo({
          top: p,
          left: 0,
          behavior: "smooth"
        })
      }
      const K = {
        handler: e => {
          if (h.value) return;
          const n = e.filter(a => a.isIntersecting).sort((a, l) => l.intersectionRatio - a.intersectionRatio)[0];
          n && (i.value = n.target.id, s.isFollowActiveTab && w(i.value))
        },
        options: {
          threshold: [.3],
          rootMargin: "-80px 0px -30% 0px"
        }
      };
      async function q(e) {
        i.value = e, h.value = !0, f && clearTimeout(f), w(e), await X(e, B.value), f = window.setTimeout(() => {
          h.value = !1
        }, dt)
      }
      return J(() => s.initialTab, async e => {
        e && (await E(), q(e))
      }, {
        immediate: !0
      }), Q(e => {
        y.value = e === "mobile" ? d.Small : d.Medium, T.value = e === "mobile" ? d.Medium : d.Large, B.value = 0, M.value = e !== "desktop"
      }, "device"), Y(() => {
        s.isNaturalTabs || W(C, b)
      }), Z(() => {
        f && clearTimeout(f)
      }), (e, n) => {
        const a = G,
          l = nt,
          _ = at,
          u = it("dragscroll");
        return g(), O("div", {
          class: c([t(o).ModalAdvantagesTemplate, {
            [t(o)._naturalTabs]: s.isNaturalTabs,
            [t(o)._noAdaptiveButton]: s.hideAdaptiveButton
          }])
        }, [m("div", {
          class: c(t(o).main)
        }, [m("div", {
          class: c([t(o).head, {
            [t(o)._noShadow]: t(F)
          }])
        }, [v.tabsSpecs?.length ? tt((g(), O("div", {
          key: 0,
          ref_key: "tabsContainerRef",
          ref: b,
          class: c(t(o).tabsContainer)
        }, [v.tabsSpecs?.length > 1 ? (g(), et(a, {
          key: 0,
          ref_key: "tabsRef",
          ref: C,
          border: "",
          class: c(t(o).tabs),
          size: t(y),
          slider: s.isNaturalTabs || t(A),
          "full-width": !s.isNaturalTabs && !t(A),
          specs: v.tabsSpecs,
          "model-value": t(i),
          "onUpdate:modelValue": q
        }, null, 8, ["class", "size", "slider", "full-width", "specs", "model-value"])) : R("", !0)], 2)), [
          [u]
        ]) : R("", !0), m("div", {
          class: c([t(o).controls, {
            [t(o)._noShadow]: t(D)
          }])
        }, [k(I, {
          class: c(t(o).button),
          size: t(T)
        }, {
          default: S(() => [z(L(t(x).CONSULTATION), 1)]),
          _: 1
        }, 8, ["class", "size"]), k(_, {
          rounded: "",
          equal: "",
          border: "",
          size: t(T),
          color: t(ot).Tertiary,
          "aria-label": t(st).CLOSE,
          onClick: n[0] || (n[0] = p => U("close"))
        }, {
          default: S(() => [k(l, {
            name: "close",
            size: t(d).LMedium
          }, null, 8, ["size"])]),
          _: 1
        }, 8, ["size", "color", "aria-label"])], 2)], 2), m("div", {
          class: c(t(o).content),
          "data-scroll-lock-scrollable": ""
        }, [lt(e.$slots, "default", {
          observerOptions: K
        })], 2), m("div", {
          class: c(t(o).footer)
        }, [k(I, {
          size: t(T)
        }, {
          default: S(() => [z(L(t(x).CONSULTATION), 1)]),
          _: 1
        }, 8, ["size"])], 2)], 2)], 2)
      }
    }
  }),
  bt = "_ModalAdvantagesTemplate_1qkyk_15",
  ft = "__naturalTabs_1qkyk_22",
  mt = "_tabs_1qkyk_22",
  vt = "_tabsContainer_1qkyk_26",
  Tt = "_head_1qkyk_33",
  pt = "_controls_1qkyk_34",
  kt = "__noAdaptiveButton_1qkyk_38",
  ht = "_footer_1qkyk_38",
  gt = "_main_1qkyk_42",
  St = "__noShadow_1qkyk_75",
  yt = "_content_1qkyk_92",
  Ct = "_list_1qkyk_159",
  Bt = "_button_1qkyk_181",
  Mt = {
    ModalAdvantagesTemplate: bt,
    _naturalTabs: ft,
    tabs: mt,
    tabsContainer: vt,
    head: Tt,
    controls: pt,
    _noAdaptiveButton: kt,
    footer: ht,
    main: gt,
    _noShadow: St,
    content: yt,
    list: Ct,
    button: Bt
  },
  At = {
    $style: Mt
  },
  Lt = rt(_t, [
    ["__cssModules", At]
  ]);
export {
  Lt as M
};