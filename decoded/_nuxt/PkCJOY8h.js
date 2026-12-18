import {
  d as i,
  b as n,
  n as d,
  g as c,
  N as u,
  h as o,
  o as p,
  u as m,
  z,
  aF as f,
  i as v
} from "./DYg5hYBM.js";
const C = i({
    __name: "PromoTable",
    props: {
      size: {
        default: 1
      },
      reverse: {
        type: Boolean,
        default: !1
      },
      reverseFourth: {
        type: Boolean,
        default: !1
      },
      isProject: {
        type: Boolean,
        default: !1
      },
      hasVideoCard: {
        type: Boolean,
        default: !1
      },
      isAnimatedCursor: {
        type: Boolean,
        default: !1
      }
    },
    setup(_) {
      const e = _,
        s = m(),
        r = z("promoCursorAnimated", void 0),
        a = o(() => !!r?.value || e.isAnimatedCursor),
        t = o(() => [{
          [s[`_size-${e.size}`]]: e.size,
          [s._reverse]: e.reverse,
          [s._reverseFourth]: e.reverseFourth,
          [s._project]: e.isProject,
          [s._hasVideoCard]: e.hasVideoCard
        }]);
      return f("promoCursorAnimated", a), (l, F) => (p(), n("div", {
        class: d([c(s).PromoTable, t.value])
      }, [u(l.$slots, "default")], 2))
    }
  }),
  g = "_PromoTable_lg428_15",
  h = "__hasVideoCard_lg428_33",
  P = "__project_lg428_173",
  y = "__reverse_lg428_238",
  B = "__reverseFourth_lg428_287",
  b = {
    PromoTable: g,
    "_size-2": "__size-2_lg428_29",
    _hasVideoCard: h,
    "_size-3": "__size-3_lg428_43",
    "_size-4": "__size-4_lg428_117",
    _project: P,
    _reverse: y,
    _reverseFourth: B,
    "_size-6": "__size-6_lg428_336",
    "_size-5": "__size-5_lg428_492",
    "_size-7": "__size-7_lg428_568",
    "_size-8": "__size-8_lg428_669",
    "_size-9": "__size-9_lg428_778"
  },
  j = {
    $style: b
  },
  T = v(C, [
    ["__cssModules", j]
  ]);
export {
  T as P
};