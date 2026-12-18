import {
  d as i,
  b as n,
  F as h,
  G as d,
  n as c,
  g as a,
  o as e,
  c as k,
  w as I,
  e as f,
  t as o,
  u as x,
  _ as C,
  i as S
} from "./DYg5hYBM.js";
import "./05mxoqqU.js";
const y = i({
    __name: "InputSearchResults",
    props: {
      results: {}
    },
    emits: ["click"],
    setup(r, {
      emit: l
    }) {
      const u = r,
        _ = l,
        t = x();
      return ($, b) => {
        const p = C;
        return e(), n("div", {
          class: c(a(t).InputSearchResults)
        }, [(e(!0), n(h, null, d(u.results, (s, m) => (e(), k(p, {
          key: "search-result-" + m,
          to: s.url,
          target: "_blank",
          class: c(a(t).searchItem),
          onClick: M => _("click", s)
        }, {
          default: I(() => [f("span", null, o(s.number) + ", " + o(s.project), 1)]),
          _: 2
        }, 1032, ["to", "class", "onClick"]))), 128))], 2)
      }
    }
  }),
  R = "_InputSearchResults_1q2q7_15",
  g = "_searchItem_1q2q7_21",
  q = {
    InputSearchResults: R,
    searchItem: g
  },
  B = {
    $style: q
  },
  F = S(y, [
    ["__cssModules", B]
  ]);
export {
  F as
  default
};