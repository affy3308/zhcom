import {
  u as n,
  a as i,
  c as m
} from "./B9V6-Dxy.js";
import {
  j as c,
  bM as d,
  P as l,
  Z as b
} from "./DYg5hYBM.js";
const h = "Главная";

function C(a, r) {
  const {
    siteDomain: u,
    canonicalUrl: s
  } = n(), {
    withCitySlug: e,
    withCityLink: o
  } = c(), t = d(a.url) ? e(l.MAIN_PAGE.url) : l.MAIN_PAGE.url;
  i("ld-breadcrumbs", () => m([{
    name: h,
    url: `${u.value}${t}`
  }, {
    name: a.label ?? "",
    url: `${u.value}${o(a.url)}`
  }, {
    name: b(r) ?? "",
    url: s.value
  }]))
}
export {
  C as u
};