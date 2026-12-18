import {
  u as c
} from "./D1AdRILP.js";
import {
  d as v,
  B as u,
  k as m,
  o as C,
  b as _,
  n as r,
  e as y,
  y as t,
  v as d,
  i as p
} from "./DYg5hYBM.js";
const f = v({
    __name: "CometCursorOverlay",
    setup($) {
      const s = t("overlay"),
        a = t("canvas"),
        o = d(null),
        {
          start: n,
          stop: l
        } = c(o, a);
      return u(() => {
        o.value = s.value?.parentElement ?? null
      }), m(e => {
        e ? n() : l()
      }, "isDesktop"), (e, M) => (C(), _("div", {
        ref_key: "overlay",
        ref: s,
        class: r(e.$style.CometCursorOverlay),
        "aria-hidden": "true"
      }, [y("canvas", {
        ref_key: "canvas",
        ref: a,
        class: r(e.$style.canvas)
      }, null, 2)], 2))
    }
  }),
  i = "_CometCursorOverlay_1ddkv_15",
  k = "_canvas_1ddkv_27",
  O = {
    CometCursorOverlay: i,
    canvas: k
  },
  B = {
    $style: O
  },
  D = p(f, [
    ["__cssModules", B]
  ]);
export {
  D as C
};