import {
  d as h,
  I as w,
  H as N,
  J as k,
  L as C,
  P as u,
  b,
  l as x,
  g as e,
  c as D,
  f as A,
  n as B,
  v as d,
  K as E,
  u as I,
  o as v,
  h as s,
  i as $
} from "./DYg5hYBM.js";
import {
  c as L
} from "./nuNBjvV0.js";
import {
  S as J
} from "./Cok6S1Qo.js";
import {
  P as M
} from "./C3NyIrw8.js";
import {
  u as R,
  a as T,
  e as W
} from "./B9V6-Dxy.js";
import {
  u as K
} from "./CEGAv01l.js";
import {
  u as U
} from "./Yrb_vb5U.js";
import "./05mxoqqU.js";
import "./ohxVmN6G.js"; /* empty css        */
import "./S6Jkq2uJ.js";
import "./RoJee7PC.js";
import "./CGr6UNLw.js";
import "./B6WKjoCW.js";
import "./CcBGes6l.js";
import "./DrhyrGKP.js";
import "./CCijRdYA.js";
import "./Buiez19i.js";
import "./BCBCw00c.js";
import "./C2cQi9n_.js";
import "./BGn2ZPQ_.js";
import "./Sa9WaGrU.js";
import "./CpkD8FxF.js";
import "./9svy7Ab5.js";
import "./CbqNsXiQ.js";
import "./ByLlojrO.js";
import "./Dac8SJv4.js";
import "./Lri0vWZ2.js";
import "./BRds-034.js";
import "./j5Nkb1Ev.js";
import "./CxVDg4Ni.js";
import "./CH6JMn2Y.js";
import "./CzQPJOoD.js";
import "./EtK0ZoPd.js";
import "./D6vMaDqN.js";
import "./jVrcCeTC.js";
import "./B2Gox_-q.js";
import "./4xPXkeEe.js";
import "./bwvCOahy.js";
import "./DY51sjqO.js";
import "./DF5yIbFE.js";
import "./B_FrSr8r.js";
const V = "Другие новости",
  q = h({
    __name: "index",
    async setup(H) {
      let a, r;
      const {
        $fetchData: l
      } = w(), f = N(), o = s(() => f.params.id.toString()), _ = I(), t = d(null), i = d([]), g = s(() => `getNewsDetail-${o.value}`), {
        data: m,
        error: n
      } = ([a, r] = k(async () => E(g, async () => {
        const [p, c] = await Promise.all([l.news.getNewsById(o.value), l.news.getOtherNewsById(o.value)]);
        return {
          detailPage: p,
          similar: c
        }
      }, "$liWc5X3J1S")), a = await a, r(), a);
      n.value ? C(n.value, "[fetchPublicationDetail/SSR] SSR request error") : (t.value = m.value?.detailPage, i.value = m.value?.similar, K(t.value ||
        null));
      const {
        siteDomain: S,
        canonicalUrl: y
      } = R();
      T("ld-article", () => t.value ? W(t.value, y.value, S.value) : null), U(u.NEWS, () => t.value?.title);
      const P = s(() => `${u.NEWS.url}`);
      return (p, c) => (v(), b("div", {
        class: B([e(_).PublicationDetail, "page"])
      }, [x(M, {
        "detail-page": e(t),
        class: "container",
        "is-direct-button-link": ""
      }, null, 8, ["detail-page"]), e(i)?.length ? (v(), D(J, {
        key: 0,
        title: V,
        slides: e(i),
        link: e(P),
        "promo-card": e(L),
        "has-navigation": ""
      }, null, 8, ["slides", "link", "promo-card"])) : A("", !0)], 2))
    }
  }),
  z = {},
  G = {
    $style: z
  },
  Jt = $(q, [
    ["__cssModules", G]
  ]);
export {
  Jt as
  default
};