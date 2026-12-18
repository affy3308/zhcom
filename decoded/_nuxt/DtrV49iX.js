import {
  d as v,
  I as S,
  H as h,
  j as C,
  J as k,
  L as A,
  b as D,
  l as I,
  g as t,
  c as w,
  f as x,
  n as B,
  v as u,
  K as E,
  u as M,
  o as d,
  h as s,
  P as R,
  i as $
} from "./DYg5hYBM.js";
import {
  a as N
} from "./BncWbtIk.js";
import {
  P as L
} from "./C3NyIrw8.js";
import {
  S as O
} from "./Cok6S1Qo.js";
import {
  u as T
} from "./CEGAv01l.js";
import "./05mxoqqU.js";
import "./Buiez19i.js";
import "./BCBCw00c.js";
import "./CCijRdYA.js";
import "./C2cQi9n_.js";
import "./nuNBjvV0.js";
import "./j5Nkb1Ev.js";
import "./CH6JMn2Y.js";
import "./BRds-034.js";
import "./B6WKjoCW.js";
import "./CzQPJOoD.js";
import "./EtK0ZoPd.js";
import "./CbqNsXiQ.js";
import "./D6vMaDqN.js";
import "./jVrcCeTC.js";
import "./ohxVmN6G.js"; /* empty css        */
import "./S6Jkq2uJ.js";
import "./CGr6UNLw.js";
import "./B2Gox_-q.js";
import "./CxVDg4Ni.js";
import "./Lri0vWZ2.js";
import "./4xPXkeEe.js";
import "./bwvCOahy.js";
import "./RoJee7PC.js";
import "./CcBGes6l.js";
import "./DrhyrGKP.js";
import "./BGn2ZPQ_.js";
import "./Sa9WaGrU.js";
import "./CpkD8FxF.js";
import "./9svy7Ab5.js";
import "./ByLlojrO.js";
import "./Dac8SJv4.js";
import "./DF5yIbFE.js";
import "./B_FrSr8r.js";
const b = "Другие акции",
  q = v({
    __name: "[id]",
    async setup(V) {
      let o, i;
      const {
        $fetchData: m
      } = S(), _ = h(), {
        withCitySlug: g
      } = C(), e = s(() => _.params.id.toString()), P = M(), r = u(null), a = u([]), f = s(() => `getPromoDetail-${e.value}`), {
        data: l,
        error: p
      } = ([o, i] = k(async () => E(f, async () => {
        const [n, c] = await Promise.all([m.promos.getPromoById(e.value), m.promos.getOtherPromosById(e.value)]);
        return {
          detailPage: n,
          similar: c
        }
      }, "$EZqtvHAdNe")), o = await o, i(), o);
      p.value ? A(p.value, "[fetchPromoDetail/SSR] SSR request error") : (r.value = l.value?.detailPage, a.value = l.value?.similar, T(r.value || null));
      const y = s(() => g(R.PROMOS.url));
      return (n, c) => (d(), D("div", {
        class: B([t(P).PromosDetail, "page"])
      }, [I(L, {
        "detail-page": t(r),
        "is-promo": !1,
        class: "container"
      }, null, 8, ["detail-page"]), t(a)?.length ? (d(), w(O, {
        key: 0,
        title: b,
        slides: t(a),
        link: t(y),
        "promo-card": t(N),
        "has-navigation": ""
      }, null, 8, ["slides", "link", "promo-card"])) : x("", !0)], 2))
    }
  }),
  H = {},
  K = {
    $style: H
  },
  Bt = $(q, [
    ["__cssModules", K]
  ]);
export {
  Bt as
  default
};