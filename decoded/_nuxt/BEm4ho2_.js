import {
  I as V,
  h as o,
  d as $,
  j as M,
  J as N,
  L as x,
  b as O,
  e as P,
  t as h,
  n as i,
  l,
  w as c,
  g as t,
  K as I,
  o as z,
  an as B,
  E as j,
  s as J,
  P as K,
  i as U
} from "./DYg5hYBM.js";
import {
  n as H
} from "./nuNBjvV0.js";
import {
  F as q,
  f as G,
  P as W
} from "./DYe430az.js";
import {
  e as X
} from "./BncWbtIk.js";
import {
  p as Y
} from "./D3dQrZ17.js";
import {
  u as Q,
  a as Z
} from "./DKZjhNTj.js";
import {
  u as tt
} from "./bwvCOahy.js";
import {
  _ as et
} from "./BMM3Vo6i.js";
import {
  S as st
} from "./VtgBHIuk.js";
import {
  u as ot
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
const D = 12,
  at = {
    category: [],
    projects: [],
    unlimited: null,
    city: null,
    limit: D
  },
  rt = {
    dictionaryFunction: Y
  };

function nt(S = "promos") {
  const {
    $fetchData: s
  } = V(), a = o(() => s[S]), r = {
    ...JSON.parse(JSON.stringify(at))
  }, {
    state: u,
    usedFiltersCount: e,
    onValuesChanged: d,
    onReset: f,
    onAppendResults: _
  } = Q(r, a, !0, !1, D), {
    fetchDataFromServer: p,
    prepareStates: g
  } = Z(r, a.value);

  function y(m) {
    if (!(m instanceof Event)) return d(m)
  }
  return {
    state: u,
    defaultValues: r,
    usedFiltersCount: e,
    fetchDataFromServer: p,
    prepareStates: g,
    applyParams: rt,
    onValuesChanged: y,
    onReset: f,
    onAppendResults: _
  }
}
const A = "Акции",
  it = "Заказать консультацию",
  lt = $({
    __name: "index",
    async setup(S) {
      let s, a;
      const {
        withCitySlug: r
      } = M(), {
        telegramRedirect: u
      } = tt(), {
        state: e,
        fetchDataFromServer: d,
        prepareStates: f,
        onValuesChanged: _,
        onReset: p,
        applyParams: g,
        defaultValues: y,
        onAppendResults: m,
        usedFiltersCount: C
      } = nt("promos"), F = ot("getPromosPageData"), {
        data: k,
        error: v
      } = ([s, a] = N(() => I(F, async () => d(), "$HPiD9ibjtc")), s = await s, a(), s);
      v.value ? x(v.value, "[getMediaPageData/SSR] SSR request error") : f(e, k.value);
      const w = o(() => !e.flags.isReloading && e.pageInfo.hasNext),
        E = o(() => r(K.PROMOS.url)),
        R = o(() => ({
          ...H,
          link: u ?? ""
        })),
        b = o(() => R.value?.link ? [R.value] : []),
        L = o(() => !e.results.length);
      return (n, _t) => {
        const T = B;
        return z(), O("div", {
          class: i([n.$style.PromoPage, "page"])
        }, [P("h1", {
          class: "visually-hidden"
        }, h(A)), P("div", {
          class: i([n.$style.filter, "container", "containerHeaderMobile"])
        }, [P("h2", {
          class: i(n.$style.title)
        }, h(A), 2), l(q, {
          "filter-params": t(G),
          state: t(e),
          "default-values": t(y),
          "apply-params": t(g),
          "has-apply": "",
          "used-filters-count": t(C),
          onChange: t(_),
          onReset: t(p)
        }, {
          actions: c(() => [l(T, null, {
            default: c(() => [l(et, {
              size: t(j).Large,
              class: i(n.$style.btn)
            }, {
              default: c(() => [J(h(it))]),
              _: 1
            }, 8, ["size", "class"])]),
            _: 1
          })]),
          _: 1
        }, 8, ["filter-params", "state", "default-values", "apply-params", "used-filters-count", "onChange", "onReset"])], 2), l(st, {
          "is-loading": t(e).flags.isReloading,
          "is-empty": t(L),
          "empty-data": t(X),
          onReset: t(p)
        }, {
          default: c(() => [l(W, {
            class: i([n.$style.list, "container", "_small-padding"]),
            items: t(e).results,
            loading: t(w),
            "promo-list": t(b),
            link: t(E),
            onAppend: t(m)
          }, null, 8, ["class", "items", "loading", "promo-list", "link", "onAppend"])]),
          _: 1
        }, 8, ["is-loading", "is-empty", "empty-data", "onReset"])], 2)
      }
    }
  }),
  pt = "_PromoPage_4nkvw_15",
  mt = "_title_4nkvw_29",
  ct = "_filter_4nkvw_51",
  ut = "_btn_4nkvw_69",
  dt = {
    PromoPage: pt,
    title: mt,
    filter: ct,
    btn: ut
  },
  ft = {
    $style: dt
  },
  ne = U(lt, [
    ["__cssModules", ft]
  ]);
export {
  ne as
  default
};