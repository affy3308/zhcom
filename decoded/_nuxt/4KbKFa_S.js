import {
  d as i,
  b as n,
  n as o,
  g as s,
  e as a,
  f as c,
  o as _,
  u as d,
  h as u,
  i as m
} from "./DYg5hYBM.js";
const f = ["innerHTML"],
  p = ["innerHTML"],
  k = i({
    __name: "InfoCard",
    props: {
      color: {
        default: "grey"
      },
      title: {
        default: ""
      },
      text: {},
      size: {
        default: "large"
      }
    },
    setup(l) {
      const e = l,
        t = d(),
        r = u(() => [{
          [t[`_${e.color}`]]: e.color,
          [t[`_${e.size}`]]: e.size
        }]);
      return (z, H) => (_(), n("div", {
        class: o([s(t).InfoCard, s(r)])
      }, [a("div", {
        class: o(s(t).content)
      }, [e.title ? (_(), n("div", {
        key: 0,
        class: o(s(t).title),
        innerHTML: e.title
      }, null, 10, f)) : c("", !0), e.text ? (_(), n("div", {
        key: 1,
        class: o(s(t).description),
        innerHTML: e.text
      }, null, 10, p)) : c("", !0)], 2)], 2))
    }
  }),
  C = "_InfoCard_1k1l8_15",
  g = "__grey_1k1l8_23",
  y = "__white_1k1l8_26",
  h = "__large_1k1l8_29",
  I = "_title_1k1l8_29",
  M = "__medium_1k1l8_39",
  x = "_content_1k1l8_54",
  L = "_description_1k1l8_83",
  $ = {
    InfoCard: C,
    _grey: g,
    _white: y,
    _large: h,
    title: I,
    _medium: M,
    content: x,
    description: L
  },
  v = {
    $style: $
  },
  w = m(k, [
    ["__cssModules", v]
  ]);
export {
  w as I
};