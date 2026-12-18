import {
  I as F,
  h as d
} from "./DYg5hYBM.js";
import {
  n as S
} from "./D3dQrZ17.js";
import {
  u as y,
  a as g
} from "./DKZjhNTj.js";
const n = 12,
  P = {
    category: "",
    projects: [],
    year: [],
    limit: n
  },
  C = {
    dictionaryFunction: S
  };

function w(a = "news", r = !0, o = {}) {
  const {
    $fetchData: u
  } = F(), t = d(() => u[a]), e = {
    ...JSON.parse(JSON.stringify(P)),
    ...o
  }, {
    state: c,
    usedFiltersCount: i,
    onValuesChanged: p,
    onReset: l,
    onAppendResults: f
  } = y(e, t, r, !1, n), {
    fetchDataFromServer: m,
    prepareStates: h
  } = g(e, t.value);

  function A(s) {
    if (!(s instanceof Event)) return p(s)
  }
  return {
    state: c,
    defaultValues: e,
    usedFiltersCount: i,
    fetchDataFromServer: m,
    prepareStates: h,
    applyParams: C,
    onValuesChanged: A,
    onReset: l,
    onAppendResults: f
  }
}
export {
  w as u
};