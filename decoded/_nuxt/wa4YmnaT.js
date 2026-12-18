import {
  d as F,
  J as x,
  L,
  k as M,
  b as z,
  e as g,
  t as B,
  l as a,
  n as o,
  g as e,
  T as V,
  w as l,
  K as I,
  o as K,
  an as O,
  E as q,
  v as G,
  h as r,
  P as H,
  i as W
} from "./DYg5hYBM.js";
import {
  e as J,
  n as U
} from "./nuNBjvV0.js";
import {
  F as j,
  a as Q,
  P as X
} from "./DYe430az.js";
import {
  u as Y
} from "./bwvCOahy.js";
import {
  u as Z
} from "./C_lJVpHR.js";
import {
  u as ee,
  P as te
} from "./C4ToAYRD.js";
import {
  _ as se
} from "./BMM3Vo6i.js";
import {
  S as ae
} from "./VtgBHIuk.js";
import {
  u as oe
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
import "./D3dQrZ17.js";
import "./DKZjhNTj.js";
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
const re = "Новости",
  ie = "phone-no-fill",
  ne = F({
    __name: "index",
    async setup(fe) {
      let i, p;
      const m = G(!1),
        {
          telegramRedirect: y
        } = Y(),
        {
          tabs: h,
          isRightSelected: n
        } = ee("news"),
        {
          state: t,
          fetchDataFromServer: v,
          prepareStates: w,
          onValuesChanged: C,
          onAppendResults: P,
          onReset: u,
          defaultValues: b,
          usedFiltersCount: S,
          applyParams: N
        } = Z("news"),
        R = oe("getNewsPageData"),
        {
          data: k,
          error: c
        } = ([i, p] = x(() => I(R, async () => v(), "$wG4kN-FvTR")), i = await i, p(), i);
      c.value ? L(c.value, "[getNewsPageData/SSR] SSR request error") : w(t, k.value);
      const $ = r(() => `${H.NEWS.url}`),
        d = r(() => ({
          ...U,
          link: y ?? ""
        })),
        f = r(() => d.value?.link ? [d.value] : []),
        D = r(() => !t.results?.length || !f.value?.length),
        E = r(() => !t.flags.isReloading && t.pageInfo.hasNext);
      return M(s => {
        m.value = s
      }, "isMobile"), (s, _) => {
        const A = O;
        return K(), z("div", {
          class: o([s.$style.NewsPage, "page"])
        }, [g("h1", {
          class: "visually-hidden"
        }, B(re)), a(te, {
          "is-right-selected": e(n),
          "onUpdate:isRightSelected": _[0] || (_[0] = T => V(n) ? n.value = T : null),
          tabs: e(h),
          class: o([s.$style.header, "container"])
        }, null, 8, ["is-right-selected", "tabs", "class"]), g("div", {
          class: o([s.$style.filter, "container", "containerHeaderMobile"])
        }, [a(j, {
          class: "container _full _no-padding",
          "filter-params": e(Q),
          state: e(t),
          "has-apply": "",
          "apply-params": e(N),
          "default-values": e(b),
          "used-filters-count": e(S),
          onChange: e(C),
          onReset: e(u)
        }, {
          actions: l(() => [a(A, null, {
            default: l(() => [a(se, {
              size: e(q).Large,
              "full-width": e(m),
              class: o(s.$style.btn),
              "prefix-icon": ie,
              equal: ""
            }, null, 8, ["size", "full-width", "class"])]),
            _: 1
          })]),
          _: 1
        }, 8, ["filter-params", "state", "apply-params", "default-values", "used-filters-count", "onChange", "onReset"])], 2), a(ae, {
          "is-loading": e(t).flags.isReloading,
          "is-empty": e(D),
          "empty-data": e(J),
          onReset: e(u)
        }, {
          default: l(() => [a(X, {
            class: o([s.$style.list, "container", "_small-padding"]),
            items: e(t).results,
            loading: e(E),
            "promo-list": e(f),
            link: e($),
            onAppend: e(P)
          }, null, 8, ["class", "items", "loading", "promo-list", "link", "onAppend"])]),
          _: 1
        }, 8, ["is-loading", "is-empty", "empty-data", "onReset"])], 2)
      }
    }
  }),
  le = "_NewsPage_1e0vy_15",
  pe = "_header_1e0vy_29",
  me = "_filter_1e0vy_45",
  ue = "_btn_1e0vy_61",
  ce = {
    NewsPage: le,
    header: pe,
    filter: me,
    btn: ue
  },
  de = {
    $style: ce
  },
  nt = W(ne, [
    ["__cssModules", de]
  ]);
export {
  nt as
  default
};