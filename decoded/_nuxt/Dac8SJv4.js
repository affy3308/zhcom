import {
  d as H,
  o as t,
  b as s,
  Q as p,
  n as M,
  g as n,
  F as u,
  G as g,
  M as B,
  e as _,
  u as V,
  bu as P,
  h as k,
  i as T
} from "./DYg5hYBM.js";
const L = ["points"],
  S = ["innerHTML"],
  $ = ["points"],
  C = ["id"],
  b = ["points"],
  x = ["innerHTML"],
  z = ["id", "innerHTML"],
  F = H({
    __name: "VisualHover",
    props: {
      item: {},
      highlighting: {},
      fill: {
        type: Boolean
      },
      isMiniplan: {
        type: Boolean
      },
      isSection: {
        type: Boolean
      },
      isHover: {
        type: Boolean
      },
      isTinyStroke: {
        type: Boolean
      },
      active: {
        type: Boolean
      },
      alwaysVisible: {
        type: Boolean
      },
      isOffice: {
        type: Boolean
      },
      isProperty: {
        type: Boolean
      }
    },
    emits: ["hover-polygon-enter", "hover-polygon-move", "hover-polygon-leave", "hover-polygon-enter-target"],
    setup(e, {
      emit: w
    }) {
      const h = w,
        i = V(),
        y = P(),
        v = k(() => [{
          [i._active]: e.active
        }, {
          [i._fill]: e.fill
        }, {
          [i._mini]: e.isMiniplan
        }, {
          [i._section]: e.isSection
        }, {
          [i._hover]: e.isHover
        }, {
          [i._stroke]: e.isTinyStroke
        }, {
          [i._always]: e.alwaysVisible
        }, {
          [i._office]: e.isOffice
        }, {
          [i._property]: e.isProperty
        }]),
        r = k(() => {
          if (!e.highlighting || !e.highlighting.includes(";")) return null;
          const o = e.highlighting.match(/points\s*=\s*["']([^"']+)["']/),
            l = (o ? o[1] : e.highlighting).split(";").map(a => a.trim()).filter(Boolean);
          return l.length > 1 ? l : null
        });

      function f(o) {
        h("hover-polygon-enter", e.item, o), h("hover-polygon-enter-target", o.target)
      }

      function d(o) {
        h("hover-polygon-move", {
          top: o.pageY,
          left: o.pageX
        }, o)
      }

      function m(o) {
        h("hover-polygon-leave", o)
      }
      return (o, c) => e.isTinyStroke ? (t(), s("g", {
        key: 0,
        class: M([
          [n(i).VisualHover, n(v)], "visual__hover"
        ]),
        onClick: c[0] || (c[0] = p(() => {}, ["stop"])),
        onMouseenter: f,
        onMousemove: d,
        onMouseleave: m
      }, [n(r) ? (t(!0), s(u, {
        key: 0
      }, g(n(r), (l, a) => (t(), s("polygon", {
        key: a,
        points: l
      }, null, 8, L))), 128)) : (t(), s("g", {
        key: 1,
        innerHTML: e.highlighting
      }, null, 8, S))], 34)) : (t(), s("g", {
        key: 1,
        class: M([
          [n(i).VisualHover, n(v)], "visual__hover"
        ]),
        style: B({
          "--url": `url(#${n(y)})`
        }),
        onClick: c[1] || (c[1] = p(() => {}, ["stop"])),
        onMouseenter: f,
        onMousemove: d,
        onMouseleave: m
      }, [n(r) ? (t(), s(u, {
        key: 0
      }, [(t(!0), s(u, null, g(n(r), (l, a) => (t(), s("polygon", {
        key: `p-${a}`,
        points: l
      }, null, 8, $))), 128)), _("defs", null, [_("clipPath", {
        id: n(y)
      }, [(t(!0), s(u, null, g(n(r), (l, a) => (t(), s("polygon", {
        key: `clip-${a}`,
        points: l
      }, null, 8, b))), 128))], 8, C)])], 64)) : (t(), s(u, {
        key: 1
      }, [_("g", {
        innerHTML: e.highlighting
      }, null, 8, x), _("defs", null, [_("clipPath", {
        id: n(y),
        innerHTML: e.highlighting
      }, null, 8, z)])], 64))], 38))
    }
  }),
  O = "_VisualHover_114wa_15",
  E = "__stroke_114wa_31",
  G = "__mini_114wa_34",
  I = "__property_114wa_44",
  N = "__active_114wa_47",
  Q = "__hover_114wa_50",
  U = "__section_114wa_72",
  X = "__fill_114wa_80",
  Y = "__always_114wa_102",
  j = "__office_114wa_107",
  q = {
    VisualHover: O,
    _stroke: E,
    _mini: G,
    _property: I,
    _active: N,
    _hover: Q,
    _section: U,
    _fill: X,
    _always: Y,
    _office: j
  },
  A = {
    $style: q
  },
  J = T(F, [
    ["__cssModules", A]
  ]);
export {
  J as V
};