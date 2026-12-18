import {
  d as p,
  b as i,
  n,
  g as o,
  l as r,
  a1 as m,
  w as _,
  o as s,
  a4 as g,
  c as y,
  N as f,
  u as k,
  h as B,
  i as S
} from "./DYg5hYBM.js";
import {
  E as b
} from "./CPvxFMkp.js";
const E = p({
    __name: "SectionWrapper",
    props: {
      isEmpty: {
        type: Boolean,
        default: !1
      },
      isLoading: {
        type: Boolean,
        default: !1
      },
      emptyData: {},
      isReload: {
        type: Boolean,
        default: !1
      },
      background: {
        type: Boolean,
        default: !0
      },
      isPadding: {
        type: Boolean,
        default: !0
      },
      isReset: {
        type: Boolean,
        default: !0
      }
    },
    emits: ["reset"],
    setup(e) {
      const a = e,
        t = k(),
        d = B(() => [{
          [t._content]: !a.isEmpty && a.isPadding,
          [t._background]: a.background,
          [t._reload]: a.isReload && a.isLoading
        }]);
      return (l, c) => {
        const u = g;
        return s(), i("section", {
          class: n([o(t).SectionWrapper, o(d)])
        }, [r(m, {
          name: "fade",
          mode: "out-in"
        }, {
          default: _(() => [e.isLoading ? (s(), i("div", {
            key: 0,
            class: n(o(t).pagination)
          }, [r(u, {
            size: "custom",
            class: n(o(t).loading)
          }, null, 8, ["class"])], 2)) : e.isEmpty ? (s(), y(b, {
            key: 1,
            title: e.emptyData.title,
            "is-reset": e.isReset,
            description: e.emptyData.description,
            image: e.emptyData?.image,
            onReset: c[0] || (c[0] = x => l.$emit("reset"))
          }, null, 8, ["title", "is-reset", "description", "image"])) : (s(), i("div", {
            key: 2,
            class: n(o(t).wrapper)
          }, [f(l.$slots, "default")], 2))]),
          _: 3
        })], 2)
      }
    }
  }),
  W = "_SectionWrapper_1nuom_15",
  $ = "__content_1nuom_19",
  L = "__reload_1nuom_34",
  R = "__background_1nuom_42",
  C = "_pagination_1nuom_52",
  D = "_loading_1nuom_60",
  v = {
    SectionWrapper: W,
    _content: $,
    _reload: L,
    _background: R,
    pagination: C,
    loading: D
  },
  w = {
    $style: v
  },
  N = S(E, [
    ["__cssModules", w]
  ]);
export {
  N as S
};