import {
  d as k,
  a3 as l,
  v as C,
  E as P,
  j as x,
  a0 as V,
  k as D,
  o as b,
  b as h,
  l as n,
  n as u,
  g as o,
  w as y,
  W as q,
  a as M,
  q as G,
  e as I,
  s as $,
  t as S,
  R as O,
  P as J,
  A as U,
  h as T,
  S as W,
  i as v
} from "./DYg5hYBM.js";
import {
  P as g
} from "./DjZMmgTU.js";
import {
  a as X
} from "./COLPv8E4.js";
import {
  s as H
} from "./DY51sjqO.js";
import {
  T as K
} from "./Dz2fExCP.js";
const Q = "Сбросить всё",
  Y = k({
    __name: "ProjectsFlatMap",
    props: {
      projects: {
        default: () => []
      },
      count: {
        default: 0
      },
      pageType: {
        default: l.Flat
      },
      selectedProjects: {
        default: () => []
      }
    },
    emits: ["close", "change-projects"],
    setup(d, {
      emit: j
    }) {
      const t = d,
        a = j,
        r = C(!1),
        c = C(P.Large),
        m = {
          [l.Flat]: g.flatsAlt,
          [l.Commercial]: g.commercial,
          [l.Parking]: g.parking,
          [l.Storage]: g.storage
        };

      function E(e) {
        const s = e?.slug;
        if (!s) return;
        const f = [...t.selectedProjects ?? []],
          i = t.pageType === l.Parking || t.pageType === l.Storage;
        let p = [];
        if (i) p = f[0] === s ? [] : [s];
        else {
          const _ = new Set(f);
          _.has(s) ? _.delete(s) : _.add(s), p = Array.from(_)
        }
        a("change-projects", p)
      }

      function w() {
        a("change-projects", [])
      }
      const {
        withCitySlug: F
      } = x();

      function z(e) {
        window.open(F(`${J.PROJECTS.url}${e}/`), "_blank")
      }
      const L = U(t, "count"),
        A = X(L),
        {
          location: B
        } = V(),
        N = T(() => {
          const e = H(B?.coords);
          return e || [37.617644, 55.755819]
        }),
        R = T(() => ` ${A.value} ${W(Number(t.count),m[t.pageType])}`);
      return D(e => {
        r.value = e !== "desktop", c.value = e === "mobile" ? P.Medium : P.Large
      }, "device"), (e, s) => {
        const f = q,
          i = G;
        return b(), h("div", {
          class: u(e.$style.ProjectsFlatMap)
        }, [n(K, {
          ref: "map",
          list: t.projects,
          "default-center": o(N),
          class: u(e.$style.map),
          "active-slugs-projects": t.selectedProjects,
          onMarkerClick: E,
          onDetailsClick: z
        }, null, 8, ["list", "default-center", "class", "active-slugs-projects"]), n(i, {
          color: o(M).Secondary,
          equal: "",
          chips: "",
          size: o(c),
          class: u(e.$style.close),
          "aria-label": "Закрыть карту",
          onClick: s[0] || (s[0] = p => a("close"))
        }, {
          default: y(() => [n(f, {
            name: "close"
          })]),
          _: 1
        }, 8, ["color", "size", "class"]), I("div", {
          class: u(e.$style.filter)
        }, [n(i, {
          size: o(c),
          "full-width": o(r),
          onClick: s[1] || (s[1] = p => a("close"))
        }, {
          default: y(() => [$(S(o(R)), 1)]),
          _: 1
        }, 8, ["size", "full-width"]), n(i, {
          theme: o(O).Grey,
          color: o(M).Tertiary,
          size: o(c),
          disabled: t.selectedProjects?.length === 0,
          "full-width": o(r),
          onClick: w
        }, {
          default: y(() => [$(S(Q))]),
          _: 1
        }, 8, ["theme", "color", "size", "disabled", "full-width"])], 2)], 2)
      }
    }
  }),
  Z = "_ProjectsFlatMap_d7cpt_15",
  ee = "_button_d7cpt_22",
  te = "_close_d7cpt_29",
  se = "_filter_d7cpt_46",
  oe = "_map_d7cpt_73",
  ce = {
    ProjectsFlatMap: Z,
    button: ee,
    close: te,
    filter: se,
    map: oe
  },
  le = {
    $style: ce
  },
  ae = v(Y, [
    ["__cssModules", le]
  ]),
  ne = k({
    __name: "ProjectsModal",
    props: {
      projects: {
        default: () => []
      },
      count: {
        default: 0
      },
      pageType: {
        default: l.Flat
      },
      selectedProjects: {
        default: () => []
      }
    },
    emits: ["close", "change-projects"],
    setup(d, {
      emit: j
    }) {
      const t = d,
        a = j;
      return (r, c) => (b(), h("div", {
        class: u(r.$style.ProjectsModal)
      }, [n(ae, {
        projects: d.projects,
        "page-type": t.pageType,
        count: Number(t.count),
        "selected-projects": t.selectedProjects,
        onClose: c[0] || (c[0] = m => a("close")),
        onChangeProjects: c[1] || (c[1] = m => a("change-projects", m))
      }, null, 8, ["projects", "page-type", "count", "selected-projects"])], 2))
    }
  }),
  re = "_ProjectsModal_1dgws_15",
  ie = {
    ProjectsModal: re
  },
  pe = {
    $style: ie
  },
  ge = v(ne, [
    ["__cssModules", pe]
  ]);
export {
  ge as P
};