import {
  d as f,
  v as r,
  E as g,
  B as b,
  k as T,
  b as p,
  n as a,
  g as t,
  e as y,
  c as A,
  w,
  f as M,
  y as z,
  o as m,
  s as Q,
  t as S,
  a as W,
  u as k,
  h as _,
  C as B,
  i as H,
  l as E
} from "./DYg5hYBM.js";
import D from "./BC6SpXNi.js";
import {
  u as N
} from "./CcqFabbn.js";
import {
  r as P
} from "./C2cQi9n_.js";
const I = ["innerHTML"],
  R = f({
    __name: "VTextAccordion",
    props: {
      text: {},
      maxTextLength: {},
      maxTextHeight: {}
    },
    setup(c) {
      const s = c,
        o = k(),
        e = z("textRef"),
        n = r(!0),
        l = r(!0),
        u = r(!1),
        x = r(g.Large),
        L = _(() => s.text.replace(/<[^>]*>/g, "").length),
        d = _(() => L.value > s.maxTextLength || u.value),
        $ = _(() => [{
          [o._noMargin]: d.value,
          [o._rotateIcon]: n.value
        }]);

      function v() {
        if (!e.value) return;
        const {
          animate: i
        } = N({
          element: e.value,
          duration: .4,
          heightFrom: `${s.maxTextHeight}rem`,
          isActive: !n.value
        });
        n.value = !n.value, i(), setTimeout(() => {
          e.value && !d.value && (e.value.style.height = "auto")
        }, 420)
      }

      function C() {
        if (e.value && e.value?.scrollHeight) {
          const i = Math.round(P(`${s.maxTextHeight}rem`)),
            h = (parseFloat(getComputedStyle(e.value).lineHeight) || 0) / 2;
          u.value = e.value.scrollHeight > i + h && !l.value
        }
      }
      return b(async () => {
        await B(), C(), v()
      }), T(i => {
        l.value = !i, x.value = i ? g.Large : g.Medium
      }, "isDesktop"), (i, V) => {
        const h = D;
        return m(), p("div", {
          class: a([t(o).VTextAccordion, t($)])
        }, [y("div", {
          ref_key: "textRef",
          ref: e,
          class: a([t(o).text, "v-accordion-text"]),
          innerHTML: s.text
        }, null, 10, I), t(d) ? (m(), A(h, {
          key: 0,
          class: a(t(o).link),
          size: t(x),
          color: t(W).Secondary,
          icon: "arrow-down-fill",
          tag: "button",
          "always-interacting": "",
          onClick: v
        }, {
          default: w(() => [Q(S(t(n) ? "Свернуть описание " : "Развернуть описание"), 1)]),
          _: 1
        }, 8, ["class", "size", "color"])) : M("", !0)], 2)
      }
    }
  }),
  F = "_VTextAccordion_1r07o_15",
  O = "__rotateIcon_1r07o_15",
  G = "_link_1r07o_15",
  X = "_text_1r07o_19",
  j = "__noMargin_1r07o_19",
  q = {
    VTextAccordion: F,
    _rotateIcon: O,
    link: G,
    text: X,
    _noMargin: j
  },
  J = {
    $style: q
  },
  K = H(R, [
    ["__cssModules", J]
  ]),
  U = ["innerHTML"],
  Y = 290,
  Z = f({
    __name: "Quote",
    props: {
      title: {},
      description: {},
      titleSize: {
        default: "medium"
      },
      maxWidth: {
        type: Boolean,
        default: !1
      }
    },
    setup(c) {
      const s = c,
        o = k(),
        e = r(8.5),
        n = _(() => [{
          [o[`_${s.titleSize}`]]: s.titleSize,
          [o._maxWidth]: s.maxWidth
        }]);
      return T(l => {
        l === "desktop" ? e.value = 8 : l === "mobile" ? e.value = 12.5 : e.value = 4.4
      }, "device"), (l, u) => (m(), p("section", {
        class: a([t(o).Quote, "container", "containerMobile", t(n)])
      }, [c.title ? (m(), p("div", {
        key: 0,
        class: a(t(o).title),
        innerHTML: c.title
      }, null, 10, U)) : M("", !0), y("div", {
        class: a(t(o).description)
      }, [E(K, {
        class: a(t(o).textAccordion),
        text: c.description,
        "max-text-length": Y,
        "max-text-height": t(e)
      }, null, 8, ["class", "text", "max-text-height"])], 2)], 2))
    }
  }),
  ee = "_Quote_m7ryi_15",
  te = "__medium_m7ryi_28",
  oe = "_title_m7ryi_28",
  se = "__large_m7ryi_50",
  ne = "_description_m7ryi_73",
  ie = "__maxWidth_m7ryi_77",
  ae = {
    Quote: ee,
    _medium: te,
    title: oe,
    _large: se,
    description: ne,
    _maxWidth: ie
  },
  ce = {
    $style: ae
  },
  me = H(Z, [
    ["__cssModules", ce]
  ]);
export {
  me as Q
};