import {
  I as N,
  h as r,
  d as T,
  J as V,
  L as I,
  k as z,
  b as B,
  e as R,
  t as O,
  l as i,
  n as p,
  g as e,
  T as J,
  w as h,
  K,
  o as U,
  an as q,
  E as H,
  v as G,
  P as W,
  i as Y
} from "./DYg5hYBM.js";
import {
  e as Z,
  m as j
} from "./nuNBjvV0.js";
import {
  F as Q,
  b as X,
  P as ee
} from "./DYe430az.js";
import {
  u as te
} from "./bwvCOahy.js";
import {
  m as se
} from "./D3dQrZ17.js";
import {
  u as ae,
  a as oe
} from "./DKZjhNTj.js";
import {
  u as ie,
  P as re
} from "./C4ToAYRD.js";
import {
  _ as ne
} from "./BMM3Vo6i.js";
import {
  S as le
} from "./VtgBHIuk.js";
import {
  u as pe
} from "./BpfvUJn4.js";
import "./05mxoqqU.js";
import "./DqLUb6vT.js";
import "./BNnbVc4E.js";
import "./BDPKx9dD.js";
import "./CEhZRjgH.js";
import "./CoCZ-Ffj.js";
import "./CdAr2hZX.js";
import "./BRds-034.js";
import "./Buiez19i.js";
import "./BCBCw00c.js";
import "./CCijRdYA.js";
import "./C2cQi9n_.js";
import "./j5Nkb1Ev.js";
import "./B6WKjoCW.js";
import "./4xPXkeEe.js";
import "./DjZMmgTU.js";
import "./CkhpGIdL.js";
import "./CCLFCdBn.js";
import "./DFbZ7N5D.js";
import "./UvsoLgVa.js";
import "./C_kF9PTb.js";
import "./9svy7Ab5.js";
import "./BkaYJT2R.js";
import "./BSLaN7Kk.js";
import "./C4ukvIDm.js";
import "./Li5BTTQl.js";
import "./D-WPymRQ.js";
import "./BBpftny1.js";
import "./CBzAmvCj.js";
import "./BP6h3vKQ.js";
import "./DUAkSe4l.js";
import "./CetFCjsH.js";
import "./B499eCia.js";
import "./BYvkOuQo.js";
import "./CPvxFMkp.js";
const A = 12,
  me = {
    year: [],
    limit: A
  },
  ce = {
    dictionaryFunction: se
  };

function ue(y = "media") {
  const {
    $fetchData: a
  } = N(), n = r(() => a[y]), o = {
    ...JSON.parse(JSON.stringify(me))
  }, {
    state: u,
    usedFiltersCount: d,
    onValuesChanged: l,
    onReset: s,
    onAppendResults: f
  } = ae(o, n, !0, !1, A), {
    fetchDataFromServer: g,
    prepareStates: _
  } = oe(o, n.value);

  function m(c) {
    if (!(c instanceof Event)) return l(c)
  }
  return {
    state: u,
    defaultValues: o,
    usedFiltersCount: d,
    fetchDataFromServer: g,
    prepareStates: _,
    onValuesChanged: m,
    applyParams: ce,
    onReset: s,
    onAppendResults: f
  }
}
const de = "Сми о нас",
  fe = "phone-no-fill",
  ge = T({
    __name: "index",
    async setup(y) {
      let a, n;
      const o = G(!1),
        {
          presentationBlock: u
        } = te(),
        {
          tabs: d,
          isRightSelected: l
        } = ie("media"),
        {
          state: s,
          fetchDataFromServer: f,
          prepareStates: g,
          onValuesChanged: _,
          onReset: m,
          applyParams: c,
          defaultValues: C,
          onAppendResults: M,
          usedFiltersCount: D
        } = ue("media"),
        F = pe("getMediaPageData"),
        {
          data: E,
          error: S
        } = ([a, n] = V(() => K(F, async () => f(), "$1e3zuZSJCC")), a = await a, n(), a);
      S.value ? I(S.value, "[getMediaPageData/SSR] SSR request error") : g(s, E.value);
      const k = r(() => `${W.MEDIA.url}`),
        P = r(() => {
          const t = u;
          return {
            ...j,
            title: t?.title ?? "",
            description: t?.description ?? "",
            link: t?.presentation ?? ""
          }
        }),
        b = r(() => P.value?.link ? [P.value] : []),
        x = r(() => !s.results?.length && !b.value?.length),
        $ = r(() => !s.flags.isReloading && s.pageInfo.hasNext);
      return z(t => {
        o.value = t
      }, "isMobile"), (t, v) => {
        const L = q;
        return U(), B("div", {
          class: p([t.$style.MediaPage, "page"])
        }, [R("h1", {
          class: "visually-hidden"
        }, O(de)), i(re, {
          "is-right-selected": e(l),
          "onUpdate:isRightSelected": v[0] || (v[0] = w => J(l) ? l.value = w : null),
          tabs: e(d),
          class: p([t.$style.header, "container"])
        }, null, 8, ["is-right-selected", "tabs", "class"]), R("div", {
          class: p([t.$style.filter, "container", "containerHeaderMobile"])
        }, [i(Q, {
          "filter-params": e(X),
          state: e(s),
          "default-values": e(C),
          "apply-params": e(c),
          "has-apply": "",
          "used-filters-count": e(D),
          onChange: e(_),
          onReset: e(m)
        }, {
          actions: h(() => [i(L, null, {
            default: h(() => [i(ne, {
              size: e(H).Large,
              "full-width": e(o),
              class: p(t.$style.btn),
              "prefix-icon": fe,
              equal: ""
            }, null, 8, ["size", "full-width", "class"])]),
            _: 1
          })]),
          _: 1
        }, 8, ["filter-params", "state", "default-values", "apply-params", "used-filters-count", "onChange", "onReset"])], 2), i(le, {
          "is-loading": e(s).flags.isReloading,
          "is-empty": e(x),
          "is-reload": e(s).flags.isReloading,
          "empty-data": e(Z),
          onReset: e(m)
        }, {
          default: h(() => [i(ee, {
            class: p([t.$style.list, "container", "_small-padding"]),
            items: e(s).results,
            loading: e($),
            "promo-list": e(b),
            "promo-each": 1,
            "cards-in-row": 5,
            link: e(k),
            onAppend: e(M)
          }, null, 8, ["class", "items", "loading", "promo-list", "link", "onAppend"])]),
          _: 1
        }, 8, ["is-loading", "is-empty", "is-reload", "empty-data", "onReset"])], 2)
      }
    }
  }),
  _e = "_MediaPage_84hex_15",
  he = "_header_84hex_29",
  ye = "_filter_84hex_45",
  Ce = "_btn_84hex_57",
  Se = {
    MediaPage: _e,
    header: he,
    filter: ye,
    btn: Ce
  },
  Pe = {
    $style: Se
  },
  dt = Y(ge, [
    ["__cssModules", Pe]
  ]);
export {
  dt as
  default
};