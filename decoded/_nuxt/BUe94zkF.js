import {
  d as N,
  bD as m,
  O as D,
  D as O,
  c as U,
  a2 as F,
  w as _,
  o as f,
  e as p,
  l as y,
  W as P,
  g as e,
  a as v,
  E as T,
  n as l,
  b as z,
  f as V,
  a4 as W,
  t as b,
  s as M,
  v as h,
  h as B,
  q,
  i as K
} from "./DYg5hYBM.js";
const H = ["rutube.ru", "www.rutube.ru"],
  X = /^[\da-f]{32}$/i,
  g = "https://rutube.ru/play/embed/";

function Y(n) {
  const a = n.match(/\/(?:play\/embed|video(?:\/private)?)\/([\da-f]{32})/i);
  return a ? a[1] : null
}

function ce(n) {
  const a = n?.trim();
  if (!a) return null;
  if (X.test(a)) return `${g}${a}`;
  let t;
  try {
    t = new URL(a)
  } catch {
    return null
  }
  if (!H.includes(t.hostname)) return null;
  const s = Y(t.pathname);
  if (!s) return null;
  const r = t.searchParams.get("p");
  return r ? `${g}${s}?p=${r}` : `${g}${s}`
}
const j = ["src", "title"],
  G = 12e3,
  J = N({
    __name: "RutubeModal",
    props: {
      modelValue: {
        type: Boolean,
        default: !1
      },
      embedUrl: {
        default: ""
      },
      title: {
        default: m.TITLE
      }
    },
    emits: ["update:modelValue"],
    setup(n, {
      emit: a
    }) {
      const t = n,
        s = a,
        r = h("loading"),
        $ = h(0);
      let c = null;
      const i = B(() => {
          if (!t.embedUrl) return "";
          const o = t.embedUrl.includes("?") ? "&" : "?";
          return `${t.embedUrl}${o}autoplay=1`
        }),
        w = B(() => `${i.value}:${$.value}`);

      function u() {
        c !== null && (clearTimeout(c), c = null)
      }

      function R() {
        u(), r.value = "loading", c = setTimeout(() => {
          r.value === "loading" && (r.value = "error")
        }, G)
      }

      function k() {
        u(), r.value = "ready"
      }

      function x() {
        u(), r.value = "error"
      }

      function S() {
        $.value += 1, R()
      }

      function C() {
        s("update:modelValue", !1)
      }
      return D(() => [t.modelValue, i.value], ([o, d]) => {
        o && d ? R() : u()
      }), O(u), (o, d) => {
        const A = P,
          E = q,
          I = W;
        return f(), U(F, {
          "model-value": t.modelValue,
          animation: "scale",
          "onUpdate:modelValue": d[0] || (d[0] = L => s("update:modelValue", L))
        }, {
          default: _(() => [p("div", {
            class: l(o.$style.RutubeModal)
          }, [y(E, {
            class: l(o.$style.close),
            size: e(T).Medium,
            color: e(v).Tertiary,
            theme: "grey",
            rounded: "",
            equal: "",
            onClick: C
          }, {
            default: _(() => [y(A, {
              name: "close",
              size: "sLarge"
            })]),
            _: 1
          }, 8, ["class", "size", "color"]), p("div", {
            class: l(o.$style.stage)
          }, [t.modelValue && e(i) ? (f(), z("iframe", {
            key: e(w),
            src: e(i),
            title: t.title,
            class: l(o.$style.frame),
            allow: "autoplay; fullscreen; picture-in-picture; encrypted-media; clipboard-write",
            allowfullscreen: "",
            referrerpolicy: "strict-origin-when-cross-origin",
            onLoad: k,
            onError: x
          }, null, 42, j)) : V("", !0), e(r) === "loading" ? (f(), U(I, {
            key: 1,
            class: l(o.$style.loader),
            size: e(T).Custom
          }, null, 8, ["class", "size"])) : e(r) === "error" ? (f(), z("div", {
            key: 2,
            class: l(o.$style.error)
          }, [p("p", {
            class: l(o.$style.errorTitle)
          }, b(e(m).ERROR_TITLE), 3), p("div", {
            class: l(o.$style.errorActions)
          }, [y(E, {
            size: e(T).Medium,
            color: e(v).Tertiary,
            theme: "grey",
            onClick: S
          }, {
            default: _(() => [M(b(e(m).RETRY), 1)]),
            _: 1
          }, 8, ["size", "color"]), y(E, {
            size: e(T).Medium,
            to: t.embedUrl,
            target: "_blank"
          }, {
            default: _(() => [M(b(e(m).OPEN_RUTUBE), 1)]),
            _: 1
          }, 8, ["size", "to"])], 2)], 2)) : V("", !0)], 2)], 2)]),
          _: 1
        }, 8, ["model-value"])
      }
    }
  }),
  Q = "_RutubeModal_nx5z4_15",
  Z = "_stage_nx5z4_29",
  ee = "_frame_nx5z4_46",
  te = "_close_nx5z4_53",
  oe = "_loader_nx5z4_60",
  re = "_error_nx5z4_69",
  ae = "_errorTitle_nx5z4_82",
  le = "_errorActions_nx5z4_91",
  se = {
    RutubeModal: Q,
    stage: Z,
    frame: ee,
    close: te,
    loader: oe,
    error: re,
    errorTitle: ae,
    errorActions: le
  },
  ne = {
    $style: se
  },
  ie = K(J, [
    ["__cssModules", ne]
  ]);
export {
  ie as R, ce as g
};