import {
  P as c
} from "./DYg5hYBM.js";

function a() {
  function o(n, t) {
    const r = Object.values(c).find(u => u.url === n)?.url,
      e = t ? `?project=${t}` : "";
    return r ? `${r}${e}` : ""
  }
  return {
    getLotsPath: o
  }
}
export {
  a as u
};