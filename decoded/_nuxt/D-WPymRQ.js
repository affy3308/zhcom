import {
  d as h,
  b as g,
  e as o,
  t as _,
  g as e,
  n as l,
  l as i,
  W as x,
  o as F,
  u as V,
  h as n,
  i as b
} from "./DYg5hYBM.js";
import {
  g as y,
  a as U
} from "./BBpftny1.js";
import "./05mxoqqU.js";
const k = h({
    __name: "VFileUpload",
    props: {
      file: {},
      size: {
        default: "medium"
      },
      theme: {
        default: "light"
      }
    },
    emits: ["delete"],
    setup(m, {
      emit: d
    }) {
      const s = m,
        u = d,
        t = V(),
        p = n(() => [{
          [t[`_${s.theme}`]]: s.theme,
          [t[`_${s.size}`]]: s.size
        }]),
        r = n(() => y(s.file.name)),
        f = n(() => U(s.file.name));

      function z(a) {
        u("delete", a, s.file)
      }
      return (a, L) => {
        const c = x;
        return F(), g("div", {
          class: l([e(t).VFileUpload, e(p)])
        }, [o("span", {
          class: l(e(t).title)
        }, _(e(r)) + "." + _(e(f)), 3), o("div", {
          class: l(e(t).actions)
        }, [i(c, {
          class: l(e(t).success),
          name: "checkbox"
        }, null, 8, ["class"]), o("button", {
          type: "button",
          class: l(e(t).delete),
          "aria-label": "Удалить файл",
          onClick: z
        }, [i(c, {
          name: "delete-bin"
        })], 2)], 2)], 2)
      }
    }
  }),
  C = "_VFileUpload_348zd_15",
  $ = "__small_348zd_25",
  B = "_title_348zd_29",
  E = "__medium_348zd_35",
  M = "__light_348zd_48",
  N = "_success_348zd_56",
  v = "_actions_348zd_78",
  D = {
    VFileUpload: C,
    _small: $,
    title: B,
    _medium: E,
    _light: M,
    delete: "_delete_348zd_53",
    success: N,
    actions: v
  },
  I = {
    $style: D
  },
  q = b(k, [
    ["__cssModules", I]
  ]);
export {
  q as
  default
};