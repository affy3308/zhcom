import {
  I as ye,
  O as w,
  Z as f,
  v as u,
  h as v,
  d as He,
  H as Ne,
  $ as $e,
  a0 as Je,
  J as qe,
  L as xe,
  X as ae,
  B as Ie,
  b as oe,
  e as ie,
  g as e,
  c as z,
  n as j,
  f as K,
  l as L,
  w as ne,
  a1 as ze,
  a2 as Ke,
  K as he,
  a3 as le,
  o as k,
  E as Qe,
  a4 as Ue,
  m as Ge,
  a5 as ce,
  a6 as Ye,
  i as Xe
} from "./DYg5hYBM.js";
import {
  S as P,
  D as Ze,
  a as We,
  b as et,
  E as tt
} from "./BGn2ZPQ_.js";
import {
  S as st
} from "./BgjGhg8G.js";
import {
  f as rt
} from "./vkXbGbv4.js";
import {
  F as at,
  u as ot
} from "./ByzAW_WL.js";
import {
  u as it,
  F as nt,
  f as ve
} from "./COLPv8E4.js";
import {
  E as l
} from "./DrYileOp.js";
import {
  p as lt
} from "./DFbZ7N5D.js";
import {
  u as ct
} from "./r9UheREj.js";
import {
  b as ut,
  a as pt
} from "./DF5yIbFE.js";
import {
  L as mt
} from "./DG7ezSbQ.js";
import {
  S as dt
} from "./DXaGXnlD.js";
import {
  F as ft
} from "./Bv1z5HB4.js";
import {
  E as gt
} from "./CPvxFMkp.js";
import {
  P as ht
} from "./BGpHwmE5.js";
import {
  d as vt
} from "./C2cQi9n_.js";
import {
  s as yt,
  g as St,
  E as Ct
} from "./9svy7Ab5.js";
import {
  u as bt
} from "./BpfvUJn4.js";
import "./05mxoqqU.js";
import "./Sa9WaGrU.js";
import "./6sh_ssmL.js";
import "./D9SaPWtq.js";
import "./C0yMeL26.js";
import "./B499eCia.js";
import "./CIiAKVbW.js";
import "./C3zEoqvr.js";
import "./BtHtuiNn.js";
import "./CDL1m2HR.js";
import "./D027xuDK.js";
import "./B1DUrTo9.js";
import "./CEhZRjgH.js";
import "./CoCZ-Ffj.js";
import "./CdAr2hZX.js";
import "./BDPKx9dD.js";
import "./BOh68NPo.js";
import "./C_kF9PTb.js";
import "./BkaYJT2R.js";
import "./CkhpGIdL.js";
import "./BSLaN7Kk.js";
import "./C4ukvIDm.js";
import "./Li5BTTQl.js";
import "./D-WPymRQ.js";
import "./BBpftny1.js";
import "./CBzAmvCj.js";
import "./DqLUb6vT.js";
import "./BNnbVc4E.js";
import "./BP6h3vKQ.js";
import "./DUAkSe4l.js";
import "./CetFCjsH.js";
import "./BYvkOuQo.js";
import "./DiW158_u.js";
import "./DD99Eqqq.js";
import "./BGASuuYU.js";
import "./mQ6H4b5o.js";
import "./BCMz2uo3.js";
import "./E5uTuwRy.js";
import "./DKZjhNTj.js";
import "./BCBCw00c.js";
import "./CCijRdYA.js";
import "./DjZMmgTU.js";
import "./CCLFCdBn.js";
import "./Buiez19i.js";
import "./hOlY-xTI.js";
import "./CMKdtzIs.js";
import "./FFb1ww2e.js";
import "./xajqwHTC.js";
import "./B_FrSr8r.js";
import "./DrhyrGKP.js";
import "./RoJee7PC.js";
import "./CGr6UNLw.js";
import "./B6WKjoCW.js";
import "./CcBGes6l.js";
import "./CpkD8FxF.js";
import "./CbqNsXiQ.js";
import "./ByLlojrO.js";
import "./ohxVmN6G.js"; /* empty css        */
import "./S6Jkq2uJ.js";
import "./Dac8SJv4.js";
import "./BSx5z1MT.js";
import "./1vIekQ_K.js";
import "./_k3euvtB.js";
import "./B2Gox_-q.js";
import "./BMM3Vo6i.js";
import "./nuNBjvV0.js";
import "./CcqFabbn.js";
import "./CmqKJOCk.js";
import "./ypSbLUkJ.js";
import "./BUFZ9Mmh.js";
import "./CxVDg4Ni.js";
import "./DY51sjqO.js";
import "./Dz2fExCP.js";
import "./ChTxpRiN.js";

function Et({
  values: g,
  defaultValues: A,
  view: q,
  specs: T,
  onValuesChanged: m
}) {
  const D = u([]),
    R = u(l.PROJECTS),
    i = u(null),
    b = u(null),
    O = u(!1),
    {
      $fetchData: h
    } = ye();
  async function H(s = []) {
    try {
      const {
        order: a,
        ...o
      } = f(g), d = {
        ...o,
        slug: s,
        limit: 20
      }, n = await h.projects.getProjectsChessBoard(d);
      D.value = Array.isArray(n) ? n : n?.results ?? []
    } catch (a) {
      console.error("flats:getProjectForChess/SSR]: SSR request error", a)
    }
  }
  async function F({
    buildings: s,
    project: a
  }) {
    let o = [];
    const d = s.map(n => String(n));
    try {
      const n = await h.properties.getFacets({
        ...f(g),
        project: [a],
        building: []
      });
      o = lt(n?.facets)?.building || []
    } catch (n) {
      console.error("flats:getBuildingsFrom/SSR]: SSR request error", n)
    }
    return d.filter(n => o.includes(n))
  }

  function M(s) {
    const a = s?.sections;
    Array.isArray(a) && a.length && (i.value = a)
  }

  function N(s) {
    const a = s?.sections;
    Array.isArray(a) && a.length && (b.value = a)
  }
  async function Q(s) {
    O.value = !0;
    const {
      project: a,
      limit: o,
      order: d,
      building: n,
      ...E
    } = f(g);
    try {
      const [_, y] = await Promise.all([h.properties.getChessBaseInfo(s.building), h.properties.getChessProperties(s.building, E)]);
      M(_), N(y), R.value = l.SCHEME
    } catch (_) {
      console.error("flats:getCheckerboardData/SSR]: SSR request error", _)
    } finally {
      O.value = !1
    }
  }

  function r(s) {
    R.value = s
  }

  function U() {
    r(l.PROJECTS)
  }
  async function G(s) {
    const a = f(g).building?.[0];
    if (a) return a;
    const d = (f(T)?.project?.find(n => n.value === s)?.buildings ?? []).map(n => n.value);
    return (await F({
      buildings: d,
      project: s
    }))?.[0]
  }
  async function Y() {
    const s = f(g).project ?? [];
    if (s.length !== 1) {
      r(l.PROJECTS);
      return
    }
    const a = await G(s[0]);
    if (!a) {
      r(l.PROJECTS);
      return
    }
    r(l.SCHEME), f(g).building?.length || await m({
      building: [a]
    })
  }
  async function X({
    slug: s,
    building: a
  }) {
    await Q({
      slug: s,
      building: a
    })
  }
  const V = v(() => b.value ? new Set(b.value.flatMap(s => s.floors.flatMap(a => a.properties.map(o => o.id)))) : new Set),
    Z = v(() => {
      const s = i.value,
        a = b.value;
      if (!s || !a) return [];
      const o = V.value;
      return s.map(d => {
        const n = d.floors.reduce((E, _) => {
          let y = 0;
          const $ = [];
          for (const c of _.properties) {
            const S = c.number_on_floor;
            S != null && (S > y && (y = S), $[S] || ($[S] = {
              ...c,
              isFilter: o.has(c.id)
            }))
          }
          if (y === 0) return E;
          const x = new Array(y);
          for (let c = 1; c <= y; c += 1) x[c - 1] = $[c] ?? {
            empty: !0,
            number_on_floor: c
          };
          const I = {
            ..._,
            properties: x
          };
          return E.push(I), E
        }, []);
        return {
          ...d,
          floors: n
        }
      })
    }),
    W = ["project", "limit", "building"],
    ee = v(() => Object.keys(f(g)).filter(s => !W.includes(s)).filter(s => JSON.stringify(f(g)[s]) !== JSON.stringify(A[s])).length);
  return w([() => f(g), () => R.value, () => f(q)], async ([s, a, o]) => {
    if (a === l.PROJECTS && o === "CHEES") {
      await H(s.project);
      return
    }
    a === l.SCHEME && await X({
      slug: s.project,
      building: s.building
    })
  }, {
    deep: !0,
    immediate: !0
  }), {
    getCheckerboardProjectsFilter: H,
    getAvailableBuildingsProjects: F,
    projectsListFilterChess: D,
    currentCheckerBoardStep: R,
    checkerBoardSections: i,
    checkerBoardProperties: b,
    availableProperties: V,
    filteredSections: Z,
    setCheckerboardStep: r,
    countFiltersCheckerboard: ee,
    backToProjectsFilter: U,
    isLoadingCheckerboard: O,
    resolveStepFromFilter: Y
  }
}
const _t = ["innerHTML"],
  jt = He({
    __name: "index",
    async setup(g) {
      let A, q;
      const {
        $fetchData: T
      } = ye(), m = Ne(), D = $e(), R = u(!1), i = u("CARDS"), b = u(m?.query?.view || "CARDS"), O = u([]), h = u([]), H = u(null), F = u(!1), M = u([]),
        N = u(!1), Q = () => {
          m.query.chessStep = l.PROJECTS
        }, {
          state: r,
          fetchDataFromServer: U,
          prepareStates: G,
          onValuesChanged: Y,
          onReset: X,
          defaultValues: V,
          usedFiltersCount: Z,
          onAppendResults: W,
          onResetFilterInLocalStorage: ee
        } = it(P.defaultType, P.defaultType, P.innerDefaultValues, {}, !0, !1, Q), s = Je(), a = vt(() => {
          yt(Ct.ApplyCatalogFilter, St(r.values, s.location?.name, r.specs))
        }, 500);
      async function o(t) {
        N.value = !0, await Y(t), a()
      }
      const d = bt("getFlatsPageData"),
        [{
          data: n,
          error: E
        }, {
          data: _
        }] = ([A, q] = qe(() => Promise.all([he(d, () => U(), "$ZvO9Dyyjmm"), he("getFlatsStories", () => T.stories.getResults(st).catch(() => ({
          results: []
        })))])), A = await A, q(), A);
      E.value ? xe(E.value, "[flats:getFlatsPageData/SSR]: SSR request error") : n.value && G(n.value), ct(ut);
      const {
        data: y
      } = ae("getFlatsPromos", () => T.promos.getResultsOnProperty({
        show_in_flats: !0
      }), {
        server: !1,
        default: () => []
      }), {
        data: $
      } = ae("getFlatsQuestionnaire", () => T.questionnaire.getData({
        type: le.Flat
      }), {
        server: !1,
        default: () => []
      }), {
        data: x
      } = ae("getFlatsProjects", () => T.projects.getResults({
        ...Ze,
        limit: 20
      }), {
        server: !1,
        default: () => ({
          results: []
        })
      });
      w(_, t => {
        h.value = t?.results || []
      }, {
        immediate: !0
      }), w(y, t => {
        O.value = t || []
      }, {
        immediate: !0
      }), w($, t => {
        H.value = t?.[0] || null
      }, {
        immediate: !0
      }), w(x, t => {
        const p = t,
          B = Array.isArray(p) ? p : p?.results ?? [];
        M.value = B || []
      }, {
        immediate: !0
      });
      const {
        getCheckerboardProjectsFilter: I,
        setCheckerboardStep: c,
        checkerBoardProperties: S,
        currentCheckerBoardStep: C,
        projectsListFilterChess: te,
        getAvailableBuildingsProjects: Se,
        filteredSections: Ce,
        backToProjectsFilter: be,
        countFiltersCheckerboard: ue,
        isLoadingCheckerboard: se,
        resolveStepFromFilter: pe
      } = Et({
        values: r.values,
        defaultValues: P.innerDefaultValues,
        view: i,
        specs: () => r.specs,
        onValuesChanged: o
      }), {
        handleCityChanged: Ee,
        isCityChanging: re
      } = ot({
        filterType: P.defaultType,
        innerDefaultValues: P.innerDefaultValues,
        onValuesChanged: o,
        beforeResetEffects: async () => {
          i.value === "CHEES" && C.value === l.SCHEME && c(l.PROJECTS)
        },
        afterNextTickEffects: async () => {
          i.value === "CHEES" && await I(r.values.project)
        },
        awaitNextTickAfterReset: !0,
        finishDelayMs: 200
      }), me = v(() => r.flags.isReloading || r.flags.isAppending || se.value || re.value), _e = v(() => `Квартиры в новостройках в ${pt()}`), je = v(
      () => r.results?.length ? !0 : r.flags.isReloading || r.flags.isAppending ? !1 : i.value === "CHEES" ? se.value || !!te.value?.length || !!S.value
        ?.length : !1), Pe = () => {
        F.value = !0
      }, we = t => {
        o({
          project: t
        })
      }, Re = async t => {
        const p = (await Se({
          buildings: t.building,
          project: t.slug
        }))?.[0];
        p && (c(l.SCHEME), await o({
          project: [t.slug],
          building: [p]
        }))
      };
      async function Fe() {
        await I([]), await o({
          ...r.values,
          project: []
        })
      }
      async function de() {
        be(), await o({
          ...r.values,
          project: [],
          building: []
        })
      }
      async function ke(t) {
        b.value = i.value, i.value = t, b.value === "CHEES" && c(l.PROJECTS), await ce({
          ...r.values,
          view: i.value
        }, D, m, !1)
      }

      function Ae() {
        const t = r.values.order;
        if (C.value === l.SCHEME) {
          o({
            ...P.innerDefaultValues,
            building: r.values.building,
            project: r.values.project,
            order: t
          });
          return
        }
        o({
          ...P.innerDefaultValues,
          order: t
        })
      }

      function Te() {
        c(l.PROJECTS), i.value = "CARDS"
      }
      const De = v(() => i.value === "CHEES"),
        fe = t => ({
          ...t,
          view: i.value,
          ...De.value ? {
            chessStep: C.value
          } : {}
        });
      w(() => m.query, async (t, p) => {
        if (N.value) {
          N.value = !1, await ce(fe(t), D, m, !1);
          return
        }
        const B = Object.keys(V);
        if (B.some(J => J in t && t[J] !== p?.[J])) {
          const J = Object.fromEntries(Object.entries(t).filter(([Le]) => B.includes(Le))),
            Be = Ye(V, J);
          await o(Be);
          return
        }
        await ce(fe(t), D, m, !1)
      }, {
        immediate: !1
      }), w([() => JSON.stringify(r.values.project ?? []), () => JSON.stringify(r.values.building ?? []), () => i.value], () => {
        i.value === "CHEES" && pe()
      }), Ie(async () => {
        m.query?.view && (i.value = m.query?.view), m.query?.chessStep && c(m.query?.chessStep), i.value === "CHEES" && await pe()
      });
      const Oe = v(() => C.value === l.SCHEME ? ue.value : Z.value),
        Me = v(() => C.value === l.SCHEME ? {
          dictionaryFunction: ve,
          exceptions: ["order", "project"]
        } : {
          dictionaryFunction: ve,
          exceptions: ["building"]
        }),
        Ve = v(() => C.value === l.SCHEME ? ["order", "project", "building"] : ["building"]);
      return w(() => r.flags.isReloading, t => {
        t || (R.value = !0, re.value && (re.value = !1))
      }, {
        immediate: !0
      }), (t, p) => {
        const B = Ue;
        return k(), oe("div", {
          class: j([t.$style.FlatsPage, "page"])
        }, [ie("div", {
          class: j([t.$style.top, "container"])
        }, [ie("h1", {
          class: "visually-hidden",
          innerHTML: e(_e)
        }, null, 8, _t), e(h)?.length ? (k(), z(ft, {
          key: 0,
          class: j([t.$style.stories, t.$style._adaptive]),
          list: e(h)
        }, null, 8, ["class", "list"])) : K("", !0), L(nt, {
          class: j([t.$style.filter, "container _full"]),
          "filter-params": e(rt),
          state: e(r),
          "default-values": e(V),
          "apply-params": e(Me),
          exceptions: e(Ve),
          "used-filters-count": e(Oe),
          "current-view": e(i),
          "chessboard-step": e(C),
          "visible-panel": "",
          "has-button-map": !!e(M)?.length,
          "constrain-widths": "",
          "is-city-changing": "",
          onChange: o,
          onReset: Ae,
          onResetRecovery: e(ee),
          onOpenProjects: Pe,
          onCloseTooltip: de,
          onCityChanged: e(Ee)
        }, {
          stories: ne(() => [e(h)?.length ? (k(), z(dt, {
            key: 0,
            class: j(t.$style.stories),
            list: e(h),
            size: e(Qe).Medium,
            "is-small-title": "",
            title: e(We)
          }, null, 8, ["class", "list", "size", "title"])) : K("", !0)]),
          _: 1
        }, 8, ["class", "filter-params", "state", "default-values", "apply-params", "exceptions", "used-filters-count", "current-view",
          "chessboard-step", "has-button-map", "onResetRecovery", "onCityChanged"
        ])], 2), L(ze, {
          name: "fade",
          mode: "out-in"
        }, {
          default: ne(() => [e(je) ? (k(), oe("div", {
            key: 0,
            class: j(t.$style.main)
          }, [ie("div", {
            class: j([t.$style.list, "container"])
          }, [L(at, {
            view: e(i),
            "chess-step": e(C),
            state: e(r),
            "projects-count": e(te)?.length,
            "view-specs": e(et),
            onChangeView: ke,
            onChange: o,
            onBack: de
          }, null, 8, ["view", "chess-step", "state", "projects-count", "view-specs"]), L(mt, {
            items: e(r).results,
            questionnaire: e(H),
            "promo-list": e(O),
            "current-view": e(i),
            count: Number(e(r).count),
            loading: e(r).flags.isReloading,
            "is-loading-chess": e(se),
            "chess-step": e(C),
            "count-filters-checkerboard": e(ue),
            "count-available-projects": e(r).facets?.project?.length,
            "has-next": e(r).pageInfo.hasNext,
            projects: e(te),
            "sections-base": e(Ce),
            "page-type": e(le).Flat,
            "sections-properties": e(S),
            onAppend: e(W),
            "onChange:project": Re,
            "onReset:projects": Fe,
            "onReset:view": Te
          }, null, 8, ["items", "questionnaire", "promo-list", "current-view", "count", "loading", "is-loading-chess",
            "chess-step", "count-filters-checkerboard", "count-available-projects", "has-next", "projects", "sections-base",
            "page-type", "sections-properties", "onAppend"
          ])], 2)], 2)) : e(me) ? (k(), oe("div", {
            key: 1,
            class: j([t.$style.main, t.$style.loader])
          }, [L(B)], 2)) : e(R) && !e(me) ? (k(), z(gt, Ge({
            key: 2,
            class: t.$style.empty
          }, e(tt), {
            onReset: e(X)
          }), null, 16, ["class", "onReset"])) : K("", !0)]),
          _: 1
        }), L(Ke, {
          "model-value": e(F),
          animation: "slide_right",
          "onUpdate:modelValue": p[1] || (p[1] = ge => F.value = !1)
        }, {
          default: ne(() => [e(M)?.length ? (k(), z(ht, {
            key: 0,
            projects: e(M),
            count: Number(e(r).count),
            "selected-projects": e(r).values.project,
            "page-type": e(le).Flat,
            onClose: p[0] || (p[0] = ge => F.value = !1),
            onChangeProjects: we
          }, null, 8, ["projects", "count", "selected-projects", "page-type"])) : K("", !0)]),
          _: 1
        }, 8, ["model-value"])], 2)
      }
    }
  }),
  Pt = "_FlatsPage_kn3ah_15",
  wt = "_title_kn3ah_20",
  Rt = "_stories_kn3ah_28",
  Ft = "__adaptive_kn3ah_28",
  kt = "_filter_kn3ah_46",
  At = "_top_kn3ah_55",
  Tt = "_main_kn3ah_68",
  Dt = "_list_kn3ah_87",
  Ot = "_empty_kn3ah_102",
  Mt = "_loader_kn3ah_115",
  Vt = {
    FlatsPage: Pt,
    title: wt,
    stories: Rt,
    _adaptive: Ft,
    filter: kt,
    top: At,
    main: Tt,
    list: Dt,
    empty: Ot,
    loader: Mt
  },
  Bt = {
    $style: Vt
  },
  Er = Xe(jt, [
    ["__cssModules", Bt]
  ]);
export {
  Er as
  default
};