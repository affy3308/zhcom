import {
  $ as f,
  v as b,
  P as e,
  O as A,
  k as E,
  h as o,
  d as x,
  b as M,
  n as d,
  g as l,
  l as w,
  w as p,
  o as L,
  e as h,
  t as g,
  u as T,
  i as C
} from "./DYg5hYBM.js";
import I from "./UvsoLgVa.js";

function V(c) {
  const i = f(),
    s = b(!1),
    t = "СМИ",
    u = o(() => [{
      label: e.NEWS.label,
      value: e.NEWS.slug
    }, {
      label: s.value ? t : e.MEDIA.label,
      value: e.MEDIA.slug
    }]),
    n = b(c === e.MEDIA.slug);
  return A(n, a => {
    const r = a ? e.MEDIA.slug : e.NEWS.slug;
    i.push(`/${e.PUBLICATIONS.slug}/${r}/`)
  }), E(a => {
    s.value = !a
  }, "isDesktop"), {
    tabs: u,
    isRightSelected: n
  }
}
const P = x({
    __name: "PublicationsHeader",
    props: {
      isRightSelected: {
        type: Boolean
      },
      tabs: {}
    },
    emits: ["update:isRightSelected"],
    setup(c, {
      emit: i
    }) {
      const s = c,
        t = T(),
        u = i,
        n = o(() => s.tabs?.[0]?.label ?? ""),
        a = o(() => s.tabs?.[1]?.label ?? ""),
        r = o(() => [t.switchText, {
          [t._notActive]: s.isRightSelected
        }]),
        m = o(() => [t.switchText, {
          [t._notActive]: !s.isRightSelected
        }]);

      function v(_) {
        u("update:isRightSelected", _)
      }
      return (_, k) => {
        const S = I;
        return L(), M("div", {
          class: d([l(t).PublicationsHeader, "container"])
        }, [w(S, {
          "model-value": c.isRightSelected,
          "onUpdate:modelValue": v
        }, {
          falseLabel: p(() => [h("span", {
            class: d(l(r))
          }, g(l(n)), 3)]),
          trueLabel: p(() => [h("span", {
            class: d(l(m))
          }, g(l(a)), 3)]),
          _: 1
        }, 8, ["model-value"])], 2)
      }
    }
  }),
  R = "_switchText_17bq8_15",
  D = "__notActive_17bq8_23",
  B = {
    switchText: R,
    _notActive: D
  },
  N = {
    $style: B
  },
  H = C(P, [
    ["__cssModules", N]
  ]);
export {
  H as P, V as u
};