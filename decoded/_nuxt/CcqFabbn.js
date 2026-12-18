import {
  g as a
} from "./05mxoqqU.js";
import {
  v as t
} from "./DYg5hYBM.js";

function o(e) {
  const i = t(e.duration || .4),
    r = t(e.heightTo || "auto"),
    u = t(e.heightFrom || 0);

  function h() {
    e.element && (e.isActive ? a.to(e.element, {
      duration: i.value,
      height: r.value
    }) : a.to(e.element, {
      duration: i.value,
      height: u.value
    }))
  }
  return {
    animate: h
  }
}
export {
  o as u
};