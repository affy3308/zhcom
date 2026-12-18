import {
  V as u
} from "./DYg5hYBM.js";
let a = null;

function c() {
  return a ??= Promise.all([u(() => import("./05mxoqqU.js").then(t => t.i), [], import.meta.url), u(() => import("./05mxoqqU.js").then(t => t.a), [], import
    .meta.url)]).then(([{
    gsap: t
  }, {
    ScrollToPlugin: e
  }]) => (t.registerPlugin(e), t)), a
}

function f(t = "__nuxt", e = 0, n = !1, o = null) {
  const i = (o || document).getElementById(t);
  if (i) {
    const r = i.getBoundingClientRect().top + window.pageYOffset;
    n ? window.scroll({
      top: r - e,
      left: 0,
      behavior: "instant"
    }) : c().then(s => {
      s.to(window, {
        duration: .5,
        scrollTo: {
          y: r,
          offsetY: e
        }
      })
    })
  }
}

function p(t, e, n) {
  let o;
  return function(...i) {
    const r = this;

    function s() {
      o = void 0, t.apply(r, i)
    }
    window.clearTimeout(o), o = window.setTimeout(s, e)
  }
}

function m(t, e) {
  let n = !1,
    o, l;

  function i(...r) {
    if (n) {
      o = r, l = this;
      return
    }
    t.apply(this, r), n = !0, setTimeout(function() {
      n = !1, o && (i.apply(l, o), o = l = null)
    }, e)
  }
  return i
}

function h(t) {
  return parseFloat(t) * parseFloat(getComputedStyle(document.documentElement).fontSize)
}

function w(t, e) {
  const n = e?.getBoundingClientRect()?.width;
  t && n && (t.scrollLeft = n / 2 - window.innerWidth / 2)
}

function _(t = {}, e = {}) {
  Object.assign(t, JSON.parse(JSON.stringify(e)))
}
export {
  _ as a, w as b, p as d, h as r, f as s, m as t
};