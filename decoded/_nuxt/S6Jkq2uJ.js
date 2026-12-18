function fe(e) {
  return e !== null && typeof e == "object" && "constructor" in e && e.constructor === Object
}

function de(e = {}, s = {}) {
  const t = ["__proto__", "constructor", "prototype"];
  Object.keys(s).filter(i => t.indexOf(i) < 0).forEach(i => {
    typeof e[i] > "u" ? e[i] = s[i] : fe(s[i]) && fe(e[i]) && Object.keys(s[i]).length > 0 && de(e[i], s[i])
  })
}
const ye = {
  body: {},
  addEventListener() {},
  removeEventListener() {},
  activeElement: {
    blur() {},
    nodeName: ""
  },
  querySelector() {
    return null
  },
  querySelectorAll() {
    return []
  },
  getElementById() {
    return null
  },
  createEvent() {
    return {
      initEvent() {}
    }
  },
  createElement() {
    return {
      children: [],
      childNodes: [],
      style: {},
      setAttribute() {},
      getElementsByTagName() {
        return []
      }
    }
  },
  createElementNS() {
    return {}
  },
  importNode() {
    return null
  },
  location: {
    hash: "",
    host: "",
    hostname: "",
    href: "",
    origin: "",
    pathname: "",
    protocol: "",
    search: ""
  }
};

function H() {
  const e = typeof document < "u" ? document : {};
  return de(e, ye), e
}
const Oe = {
  document: ye,
  navigator: {
    userAgent: ""
  },
  location: {
    hash: "",
    host: "",
    hostname: "",
    href: "",
    origin: "",
    pathname: "",
    protocol: "",
    search: ""
  },
  history: {
    replaceState() {},
    pushState() {},
    go() {},
    back() {}
  },
  CustomEvent: function() {
    return this
  },
  addEventListener() {},
  removeEventListener() {},
  getComputedStyle() {
    return {
      getPropertyValue() {
        return ""
      }
    }
  },
  Image() {},
  Date() {},
  screen: {},
  setTimeout() {},
  clearTimeout() {},
  matchMedia() {
    return {}
  },
  requestAnimationFrame(e) {
    return typeof setTimeout > "u" ? (e(), null) : setTimeout(e, 0)
  },
  cancelAnimationFrame(e) {
    typeof setTimeout > "u" || clearTimeout(e)
  }
};

function V() {
  const e = typeof window < "u" ? window : {};
  return de(e, Oe), e
}

function Ae(e = "") {
  return e.trim().split(" ").filter(s => !!s.trim())
}

function ke(e) {
  const s = e;
  Object.keys(s).forEach(t => {
    try {
      s[t] = null
    } catch {}
    try {
      delete s[t]
    } catch {}
  })
}

function ce(e, s = 0) {
  return setTimeout(e, s)
}

function U() {
  return Date.now()
}

function ze(e) {
  const s = V();
  let t;
  return s.getComputedStyle && (t = s.getComputedStyle(e, null)), !t && e.currentStyle && (t = e.currentStyle), t || (t = e.style), t
}

function De(e, s = "x") {
  const t = V();
  let i, r, n;
  const l = ze(e);
  return t.WebKitCSSMatrix ? (r = l.transform || l.webkitTransform, r.split(",").length > 6 && (r = r.split(", ").map(o => o.replace(",", ".")).join(", ")), n =
    new t.WebKitCSSMatrix(r === "none" ? "" : r)) : (n = l.MozTransform || l.OTransform || l.MsTransform || l.msTransform || l.transform || l
    .getPropertyValue("transform").replace("translate(", "matrix(1, 0, 0, 1,"), i = n.toString().split(",")), s === "x" && (t.WebKitCSSMatrix ? r = n.m41 : i
    .length === 16 ? r = parseFloat(i[12]) : r = parseFloat(i[4])), s === "y" && (t.WebKitCSSMatrix ? r = n.m42 : i.length === 16 ? r = parseFloat(i[13]) :
    r = parseFloat(i[5])), r || 0
}

function Y(e) {
  return typeof e == "object" && e !== null && e.constructor && Object.prototype.toString.call(e).slice(8, -1) === "Object"
}

function Ge(e) {
  return typeof window < "u" && typeof window.HTMLElement < "u" ? e instanceof HTMLElement : e && (e.nodeType === 1 || e.nodeType === 11)
}

function $(...e) {
  const s = Object(e[0]);
  for (let t = 1; t < e.length; t += 1) {
    const i = e[t];
    if (i != null && !Ge(i)) {
      const r = Object.keys(Object(i)).filter(n => n !== "__proto__" && n !== "constructor" && n !== "prototype");
      for (let n = 0, l = r.length; n < l; n += 1) {
        const o = r[n],
          a = Object.getOwnPropertyDescriptor(i, o);
        a !== void 0 && a.enumerable && (Y(s[o]) && Y(i[o]) ? i[o].__swiper__ ? s[o] = i[o] : $(s[o], i[o]) : !Y(s[o]) && Y(i[o]) ? (s[o] = {}, i[o]
          .__swiper__ ? s[o] = i[o] : $(s[o], i[o])) : s[o] = i[o])
      }
    }
  }
  return s
}

function W(e, s, t) {
  e.style.setProperty(s, t)
}

function Se({
  swiper: e,
  targetPosition: s,
  side: t
}) {
  const i = V(),
    r = -e.translate;
  let n = null,
    l;
  const o = e.params.speed;
  e.wrapperEl.style.scrollSnapType = "none", i.cancelAnimationFrame(e.cssModeFrameID);
  const a = s > r ? "next" : "prev",
    d = (c, y) => a === "next" && c >= y || a === "prev" && c <= y,
    m = () => {
      l = new Date().getTime(), n === null && (n = l);
      const c = Math.max(Math.min((l - n) / o, 1), 0),
        y = .5 - Math.cos(c * Math.PI) / 2;
      let f = r + y * (s - r);
      if (d(f, s) && (f = s), e.wrapperEl.scrollTo({
          [t]: f
        }), d(f, s)) {
        e.wrapperEl.style.overflow = "hidden", e.wrapperEl.style.scrollSnapType = "", setTimeout(() => {
          e.wrapperEl.style.overflow = "", e.wrapperEl.scrollTo({
            [t]: f
          })
        }), i.cancelAnimationFrame(e.cssModeFrameID);
        return
      }
      e.cssModeFrameID = i.requestAnimationFrame(m)
    };
  m()
}

function Te(e) {
  return e.querySelector(".swiper-slide-transform") || e.shadowRoot && e.shadowRoot.querySelector(".swiper-slide-transform") || e
}

function N(e, s = "") {
  const t = V(),
    i = [...e.children];
  return t.HTMLSlotElement && e instanceof HTMLSlotElement && i.push(...e.assignedElements()), s ? i.filter(r => r.matches(s)) : i
}

function Be(e, s) {
  const t = [s];
  for (; t.length > 0;) {
    const i = t.shift();
    if (e === i) return !0;
    t.push(...i.children, ...i.shadowRoot ? i.shadowRoot.children : [], ...i.assignedElements ? i.assignedElements() : [])
  }
}

function Ve(e, s) {
  const t = V();
  let i = s.contains(e);
  return !i && t.HTMLSlotElement && s instanceof HTMLSlotElement && (i = [...s.assignedElements()].includes(e), i || (i = Be(e, s))), i
}

function K(e) {
  try {
    console.warn(e);
    return
  } catch {}
}

function Q(e, s = []) {
  const t = document.createElement(e);
  return t.classList.add(...Array.isArray(s) ? s : Ae(s)), t
}

function $e(e, s) {
  const t = [];
  for (; e.previousElementSibling;) {
    const i = e.previousElementSibling;
    s ? i.matches(s) && t.push(i) : t.push(i), e = i
  }
  return t
}

function Fe(e, s) {
  const t = [];
  for (; e.nextElementSibling;) {
    const i = e.nextElementSibling;
    s ? i.matches(s) && t.push(i) : t.push(i), e = i
  }
  return t
}

function q(e, s) {
  return V().getComputedStyle(e, null).getPropertyValue(s)
}

function Z(e) {
  let s = e,
    t;
  if (s) {
    for (t = 0;
      (s = s.previousSibling) !== null;) s.nodeType === 1 && (t += 1);
    return t
  }
}

function be(e, s) {
  const t = [];
  let i = e.parentElement;
  for (; i;) s ? i.matches(s) && t.push(i) : t.push(i), i = i.parentElement;
  return t
}

function xe(e, s) {
  function t(i) {
    i.target === e && (s.call(e, i), e.removeEventListener("transitionend", t))
  }
  s && e.addEventListener("transitionend", t)
}

function ae(e, s, t) {
  const i = V();
  return e[s === "width" ? "offsetWidth" : "offsetHeight"] + parseFloat(i.getComputedStyle(e, null).getPropertyValue(s === "width" ? "margin-right" :
    "margin-top")) + parseFloat(i.getComputedStyle(e, null).getPropertyValue(s === "width" ? "margin-left" : "margin-bottom"))
}

function B(e) {
  return (Array.isArray(e) ? e : [e]).filter(s => !!s)
}

function le(e, s = "") {
  typeof trustedTypes < "u" ? e.innerHTML = trustedTypes.createPolicy("html", {
    createHTML: t => t
  }).createHTML(s) : e.innerHTML = s
}
let J;

function _e() {
  const e = V(),
    s = H();
  return {
    smoothScroll: s.documentElement && s.documentElement.style && "scrollBehavior" in s.documentElement.style,
    touch: !!("ontouchstart" in e || e.DocumentTouch && s instanceof e.DocumentTouch)
  }
}

function Ee() {
  return J || (J = _e()), J
}
let ee;

function Ne({
  userAgent: e
} = {}) {
  const s = Ee(),
    t = V(),
    i = t.navigator.platform,
    r = e || t.navigator.userAgent,
    n = {
      ios: !1,
      android: !1
    },
    l = t.screen.width,
    o = t.screen.height,
    a = r.match(/(Android);?[\s\/]+([\d.]+)?/);
  let d = r.match(/(iPad)(?!\1).*OS\s([\d_]+)/);
  const m = r.match(/(iPod)(.*OS\s([\d_]+))?/),
    c = !d && r.match(/(iPhone\sOS|iOS)\s([\d_]+)/),
    y = i === "Win32";
  let f = i === "MacIntel";
  const h = ["1024x1366", "1366x1024", "834x1194", "1194x834", "834x1112", "1112x834", "768x1024", "1024x768", "820x1180", "1180x820", "810x1080", "1080x810"];
  return !d && f && s.touch && h.indexOf(`${l}x${o}`) >= 0 && (d = r.match(/(Version)\/([\d.]+)/), d || (d = [0, 1, "13_0_0"]), f = !1), a && !y && (n.os =
    "android", n.android = !0), (d || c || m) && (n.os = "ios", n.ios = !0), n
}

function Ce(e = {}) {
  return ee || (ee = Ne(e)), ee
}
let te;

function He() {
  const e = V(),
    s = Ce();
  let t = !1;

  function i() {
    const o = e.navigator.userAgent.toLowerCase();
    return o.indexOf("safari") >= 0 && o.indexOf("chrome") < 0 && o.indexOf("android") < 0
  }
  if (i()) {
    const o = String(e.navigator.userAgent);
    if (o.includes("Version/")) {
      const [a, d] = o.split("Version/")[1].split(" ")[0].split(".").map(m => Number(m));
      t = a < 16 || a === 16 && d < 2
    }
  }
  const r = /(iPhone|iPod|iPad).*AppleWebKit(?!.*Safari)/i.test(e.navigator.userAgent),
    n = i(),
    l = n || r && s.ios;
  return {
    isSafari: t || n,
    needPerspectiveFix: t,
    need3dFix: l,
    isWebView: r
  }
}

function we() {
  return te || (te = He()), te
}

function Re({
  swiper: e,
  on: s,
  emit: t
}) {
  const i = V();
  let r = null,
    n = null;
  const l = () => {
      !e || e.destroyed || !e.initialized || (t("beforeResize"), t("resize"))
    },
    o = () => {
      !e || e.destroyed || !e.initialized || (r = new ResizeObserver(m => {
        n = i.requestAnimationFrame(() => {
          const {
            width: c,
            height: y
          } = e;
          let f = c,
            h = y;
          m.forEach(({
            contentBoxSize: g,
            contentRect: b,
            target: u
          }) => {
            u && u !== e.el || (f = b ? b.width : (g[0] || g).inlineSize, h = b ? b.height : (g[0] || g).blockSize)
          }), (f !== c || h !== y) && l()
        })
      }), r.observe(e.el))
    },
    a = () => {
      n && i.cancelAnimationFrame(n), r && r.unobserve && e.el && (r.unobserve(e.el), r = null)
    },
    d = () => {
      !e || e.destroyed || !e.initialized || t("orientationchange")
    };
  s("init", () => {
    if (e.params.resizeObserver && typeof i.ResizeObserver < "u") {
      o();
      return
    }
    i.addEventListener("resize", l), i.addEventListener("orientationchange", d)
  }), s("destroy", () => {
    a(), i.removeEventListener("resize", l), i.removeEventListener("orientationchange", d)
  })
}

function qe({
  swiper: e,
  extendParams: s,
  on: t,
  emit: i
}) {
  const r = [],
    n = V(),
    l = (d, m = {}) => {
      const c = n.MutationObserver || n.WebkitMutationObserver,
        y = new c(f => {
          if (e.__preventObserver__) return;
          if (f.length === 1) {
            i("observerUpdate", f[0]);
            return
          }
          const h = function() {
            i("observerUpdate", f[0])
          };
          n.requestAnimationFrame ? n.requestAnimationFrame(h) : n.setTimeout(h, 0)
        });
      y.observe(d, {
        attributes: typeof m.attributes > "u" ? !0 : m.attributes,
        childList: e.isElement || (typeof m.childList > "u" ? !0 : m).childList,
        characterData: typeof m.characterData > "u" ? !0 : m.characterData
      }), r.push(y)
    },
    o = () => {
      if (e.params.observer) {
        if (e.params.observeParents) {
          const d = be(e.hostEl);
          for (let m = 0; m < d.length; m += 1) l(d[m])
        }
        l(e.hostEl, {
          childList: e.params.observeSlideChildren
        }), l(e.wrapperEl, {
          attributes: !1
        })
      }
    },
    a = () => {
      r.forEach(d => {
        d.disconnect()
      }), r.splice(0, r.length)
    };
  s({
    observer: !1,
    observeParents: !1,
    observeSlideChildren: !1
  }), t("init", o), t("destroy", a)
}
var We = {
  on(e, s, t) {
    const i = this;
    if (!i.eventsListeners || i.destroyed || typeof s != "function") return i;
    const r = t ? "unshift" : "push";
    return e.split(" ").forEach(n => {
      i.eventsListeners[n] || (i.eventsListeners[n] = []), i.eventsListeners[n][r](s)
    }), i
  },
  once(e, s, t) {
    const i = this;
    if (!i.eventsListeners || i.destroyed || typeof s != "function") return i;

    function r(...n) {
      i.off(e, r), r.__emitterProxy && delete r.__emitterProxy, s.apply(i, n)
    }
    return r.__emitterProxy = s, i.on(e, r, t)
  },
  onAny(e, s) {
    const t = this;
    if (!t.eventsListeners || t.destroyed || typeof e != "function") return t;
    const i = s ? "unshift" : "push";
    return t.eventsAnyListeners.indexOf(e) < 0 && t.eventsAnyListeners[i](e), t
  },
  offAny(e) {
    const s = this;
    if (!s.eventsListeners || s.destroyed || !s.eventsAnyListeners) return s;
    const t = s.eventsAnyListeners.indexOf(e);
    return t >= 0 && s.eventsAnyListeners.splice(t, 1), s
  },
  off(e, s) {
    const t = this;
    return !t.eventsListeners || t.destroyed || !t.eventsListeners || e.split(" ").forEach(i => {
      typeof s > "u" ? t.eventsListeners[i] = [] : t.eventsListeners[i] && t.eventsListeners[i].forEach((r, n) => {
        (r === s || r.__emitterProxy && r.__emitterProxy === s) && t.eventsListeners[i].splice(n, 1)
      })
    }), t
  },
  emit(...e) {
    const s = this;
    if (!s.eventsListeners || s.destroyed || !s.eventsListeners) return s;
    let t, i, r;
    return typeof e[0] == "string" || Array.isArray(e[0]) ? (t = e[0], i = e.slice(1, e.length), r = s) : (t = e[0].events, i = e[0].data, r = e[0].context ||
      s), i.unshift(r), (Array.isArray(t) ? t : t.split(" ")).forEach(l => {
      s.eventsAnyListeners && s.eventsAnyListeners.length && s.eventsAnyListeners.forEach(o => {
        o.apply(r, [l, ...i])
      }), s.eventsListeners && s.eventsListeners[l] && s.eventsListeners[l].forEach(o => {
        o.apply(r, i)
      })
    }), s
  }
};

function je() {
  const e = this;
  let s, t;
  const i = e.el;
  typeof e.params.width < "u" && e.params.width !== null ? s = e.params.width : s = i.clientWidth, typeof e.params.height < "u" && e.params.height !== null ?
    t = e.params.height : t = i.clientHeight, !(s === 0 && e.isHorizontal() || t === 0 && e.isVertical()) && (s = s - parseInt(q(i, "padding-left") || 0, 10) -
      parseInt(q(i, "padding-right") || 0, 10), t = t - parseInt(q(i, "padding-top") || 0, 10) - parseInt(q(i, "padding-bottom") || 0, 10), Number.isNaN(s) && (
        s = 0), Number.isNaN(t) && (t = 0), Object.assign(e, {
        width: s,
        height: t,
        size: e.isHorizontal() ? s : t
      }))
}

function Ye() {
  const e = this;

  function s(E, C) {
    return parseFloat(E.getPropertyValue(e.getDirectionLabel(C)) || 0)
  }
  const t = e.params,
    {
      wrapperEl: i,
      slidesEl: r,
      rtlTranslate: n,
      wrongRTL: l
    } = e,
    o = e.virtual && t.virtual.enabled,
    a = o ? e.virtual.slides.length : e.slides.length,
    d = N(r, `.${e.params.slideClass}, swiper-slide`),
    m = o ? e.virtual.slides.length : d.length;
  let c = [];
  const y = [],
    f = [];
  let h = t.slidesOffsetBefore;
  typeof h == "function" && (h = t.slidesOffsetBefore.call(e));
  let g = t.slidesOffsetAfter;
  typeof g == "function" && (g = t.slidesOffsetAfter.call(e));
  const b = e.snapGrid.length,
    u = e.slidesGrid.length,
    p = e.size - h - g;
  let v = t.spaceBetween,
    S = -h,
    x = 0,
    L = 0;
  if (typeof p > "u") return;
  typeof v == "string" && v.indexOf("%") >= 0 ? v = parseFloat(v.replace("%", "")) / 100 * p : typeof v == "string" && (v = parseFloat(v)), e.virtualSize = -v -
    h - g, d.forEach(E => {
      n ? E.style.marginLeft = "" : E.style.marginRight = "", E.style.marginBottom = "", E.style.marginTop = ""
    }), t.centeredSlides && t.cssMode && (W(i, "--swiper-centered-offset-before", ""), W(i, "--swiper-centered-offset-after", "")), t.cssMode && (W(i,
      "--swiper-slides-offset-before", `${h}px`), W(i, "--swiper-slides-offset-after", `${g}px`));
  const P = t.grid && t.grid.rows > 1 && e.grid;
  P ? e.grid.initSlides(d) : e.grid && e.grid.unsetSlides();
  let T;
  const A = t.slidesPerView === "auto" && t.breakpoints && Object.keys(t.breakpoints).filter(E => typeof t.breakpoints[E].slidesPerView < "u").length > 0;
  for (let E = 0; E < m; E += 1) {
    T = 0;
    const C = d[E];
    if (!(C && (P && e.grid.updateSlide(E, C, d), q(C, "display") === "none"))) {
      if (o && t.slidesPerView === "auto") t.virtual.slidesPerViewAutoSlideSize && (T = t.virtual.slidesPerViewAutoSlideSize), T && C && (t.roundLengths && (T =
        Math.floor(T)), C.style[e.getDirectionLabel("width")] = `${T}px`);
      else if (t.slidesPerView === "auto") {
        A && (C.style[e.getDirectionLabel("width")] = "");
        const w = getComputedStyle(C),
          I = C.style.transform,
          k = C.style.webkitTransform;
        if (I && (C.style.transform = "none"), k && (C.style.webkitTransform = "none"), t.roundLengths) T = e.isHorizontal() ? ae(C, "width") : ae(C, "height");
        else {
          const D = s(w, "width"),
            _ = s(w, "padding-left"),
            O = s(w, "padding-right"),
            M = s(w, "margin-left"),
            z = s(w, "margin-right"),
            G = w.getPropertyValue("box-sizing");
          if (G && G === "border-box") T = D + M + z;
          else {
            const {
              clientWidth: R,
              offsetWidth: Ie
            } = C;
            T = D + _ + O + M + z + (Ie - R)
          }
        }
        I && (C.style.transform = I), k && (C.style.webkitTransform = k), t.roundLengths && (T = Math.floor(T))
      } else T = (p - (t.slidesPerView - 1) * v) / t.slidesPerView, t.roundLengths && (T = Math.floor(T)), C && (C.style[e.getDirectionLabel("width")] =
        `${T}px`);
      C && (C.swiperSlideSize = T), f.push(T), t.centeredSlides ? (S = S + T / 2 + x / 2 + v, x === 0 && E !== 0 && (S = S - p / 2 - v), E === 0 && (S = S - p /
        2 - v), Math.abs(S) < 1 / 1e3 && (S = 0), t.roundLengths && (S = Math.floor(S)), L % t.slidesPerGroup === 0 && c.push(S), y.push(S)) : (t
        .roundLengths && (S = Math.floor(S)), (L - Math.min(e.params.slidesPerGroupSkip, L)) % e.params.slidesPerGroup === 0 && c.push(S), y.push(S), S = S +
        T + v), e.virtualSize += T + v, x = T, L += 1
    }
  }
  if (e.virtualSize = Math.max(e.virtualSize, p) + g, n && l && (t.effect === "slide" || t.effect === "coverflow") && (i.style.width = `${e.virtualSize+v}px`),
    t.setWrapperSize && (i.style[e.getDirectionLabel("width")] = `${e.virtualSize+v}px`), P && e.grid.updateWrapperSize(T, c), !t.centeredSlides) {
    const E = t.slidesPerView !== "auto" && t.slidesPerView % 1 !== 0,
      C = t.snapToSlideEdge && !t.loop && (t.slidesPerView === "auto" || E);
    let w = c.length;
    if (C) {
      let k;
      if (t.slidesPerView === "auto") {
        k = 1;
        let D = 0;
        for (let _ = f.length - 1; _ >= 0 && (D += f[_] + (_ < f.length - 1 ? v : 0), D <= p); _ -= 1) k = f.length - _
      } else k = Math.floor(t.slidesPerView);
      w = Math.max(m - k, 0)
    }
    const I = [];
    for (let k = 0; k < c.length; k += 1) {
      let D = c[k];
      t.roundLengths && (D = Math.floor(D)), C ? k <= w && I.push(D) : c[k] <= e.virtualSize - p && I.push(D)
    }
    c = I, Math.floor(e.virtualSize - p) - Math.floor(c[c.length - 1]) > 1 && (C || c.push(e.virtualSize - p))
  }
  if (o && t.loop) {
    const E = f[0] + v;
    if (t.slidesPerGroup > 1) {
      const C = Math.ceil((e.virtual.slidesBefore + e.virtual.slidesAfter) / t.slidesPerGroup),
        w = E * t.slidesPerGroup;
      for (let I = 0; I < C; I += 1) c.push(c[c.length - 1] + w)
    }
    for (let C = 0; C < e.virtual.slidesBefore + e.virtual.slidesAfter; C += 1) t.slidesPerGroup === 1 && c.push(c[c.length - 1] + E), y.push(y[y.length - 1] +
      E), e.virtualSize += E
  }
  if (c.length === 0 && (c = [0]), v !== 0) {
    const E = e.isHorizontal() && n ? "marginLeft" : e.getDirectionLabel("marginRight");
    d.filter((C, w) => !t.cssMode || t.loop ? !0 : w !== d.length - 1).forEach(C => {
      C.style[E] = `${v}px`
    })
  }
  if (t.centeredSlides && t.centeredSlidesBounds) {
    let E = 0;
    f.forEach(w => {
      E += w + (v || 0)
    }), E -= v;
    const C = E > p ? E - p : 0;
    c = c.map(w => w <= 0 ? -h : w > C ? C + g : w)
  }
  if (t.centerInsufficientSlides) {
    let E = 0;
    if (f.forEach(C => {
        E += C + (v || 0)
      }), E -= v, E < p) {
      const C = (p - E) / 2;
      c.forEach((w, I) => {
        c[I] = w - C
      }), y.forEach((w, I) => {
        y[I] = w + C
      })
    }
  }
  if (Object.assign(e, {
      slides: d,
      snapGrid: c,
      slidesGrid: y,
      slidesSizesGrid: f
    }), t.centeredSlides && t.cssMode && !t.centeredSlidesBounds) {
    W(i, "--swiper-centered-offset-before", `${-c[0]}px`), W(i, "--swiper-centered-offset-after", `${e.size/2-f[f.length-1]/2}px`);
    const E = -e.snapGrid[0],
      C = -e.slidesGrid[0];
    e.snapGrid = e.snapGrid.map(w => w + E), e.slidesGrid = e.slidesGrid.map(w => w + C)
  }
  if (m !== a && e.emit("slidesLengthChange"), c.length !== b && (e.params.watchOverflow && e.checkOverflow(), e.emit("snapGridLengthChange")), y.length !==
    u && e.emit("slidesGridLengthChange"), t.watchSlidesProgress && e.updateSlidesOffset(), e.emit("slidesUpdated"), !o && !t.cssMode && (t.effect ===
      "slide" || t.effect === "fade")) {
    const E = `${t.containerModifierClass}backface-hidden`,
      C = e.el.classList.contains(E);
    m <= t.maxBackfaceHiddenSlides ? C || e.el.classList.add(E) : C && e.el.classList.remove(E)
  }
}

function Xe(e) {
  const s = this,
    t = [],
    i = s.virtual && s.params.virtual.enabled;
  let r = 0,
    n;
  typeof e == "number" ? s.setTransition(e) : e === !0 && s.setTransition(s.params.speed);
  const l = o => i ? s.slides[s.getSlideIndexByData(o)] : s.slides[o];
  if (s.params.slidesPerView !== "auto" && s.params.slidesPerView > 1)
    if (s.params.centeredSlides)(s.visibleSlides || []).forEach(o => {
      t.push(o)
    });
    else
      for (n = 0; n < Math.ceil(s.params.slidesPerView); n += 1) {
        const o = s.activeIndex + n;
        if (o > s.slides.length && !i) break;
        t.push(l(o))
      } else t.push(l(s.activeIndex));
  for (n = 0; n < t.length; n += 1)
    if (typeof t[n] < "u") {
      const o = t[n].offsetHeight;
      r = o > r ? o : r
    }(r || r === 0) && (s.wrapperEl.style.height = `${r}px`)
}

function Ue() {
  const e = this,
    s = e.slides,
    t = e.isElement ? e.isHorizontal() ? e.wrapperEl.offsetLeft : e.wrapperEl.offsetTop : 0;
  for (let i = 0; i < s.length; i += 1) s[i].swiperSlideOffset = (e.isHorizontal() ? s[i].offsetLeft : s[i].offsetTop) - t - e.cssOverflowAdjustment()
}
const ue = (e, s, t) => {
  s && !e.classList.contains(t) ? e.classList.add(t) : !s && e.classList.contains(t) && e.classList.remove(t)
};

function Ke(e = this && this.translate || 0) {
  const s = this,
    t = s.params,
    {
      slides: i,
      rtlTranslate: r,
      snapGrid: n
    } = s;
  if (i.length === 0) return;
  typeof i[0].swiperSlideOffset > "u" && s.updateSlidesOffset();
  let l = -e;
  r && (l = e), s.visibleSlidesIndexes = [], s.visibleSlides = [];
  let o = t.spaceBetween;
  typeof o == "string" && o.indexOf("%") >= 0 ? o = parseFloat(o.replace("%", "")) / 100 * s.size : typeof o == "string" && (o = parseFloat(o));
  for (let a = 0; a < i.length; a += 1) {
    const d = i[a];
    let m = d.swiperSlideOffset;
    t.cssMode && t.centeredSlides && (m -= i[0].swiperSlideOffset);
    const c = (l + (t.centeredSlides ? s.minTranslate() : 0) - m) / (d.swiperSlideSize + o),
      y = (l - n[0] + (t.centeredSlides ? s.minTranslate() : 0) - m) / (d.swiperSlideSize + o),
      f = -(l - m),
      h = f + s.slidesSizesGrid[a],
      g = f >= 0 && f <= s.size - s.slidesSizesGrid[a],
      b = f >= 0 && f < s.size - 1 || h > 1 && h <= s.size || f <= 0 && h >= s.size;
    b && (s.visibleSlides.push(d), s.visibleSlidesIndexes.push(a)), ue(d, b, t.slideVisibleClass), ue(d, g, t.slideFullyVisibleClass), d.progress = r ? -c : c,
      d.originalProgress = r ? -y : y
  }
}

function Qe(e) {
  const s = this;
  if (typeof e > "u") {
    const m = s.rtlTranslate ? -1 : 1;
    e = s && s.translate && s.translate * m || 0
  }
  const t = s.params,
    i = s.maxTranslate() - s.minTranslate();
  let {
    progress: r,
    isBeginning: n,
    isEnd: l,
    progressLoop: o
  } = s;
  const a = n,
    d = l;
  if (i === 0) r = 0, n = !0, l = !0;
  else {
    r = (e - s.minTranslate()) / i;
    const m = Math.abs(e - s.minTranslate()) < 1,
      c = Math.abs(e - s.maxTranslate()) < 1;
    n = m || r <= 0, l = c || r >= 1, m && (r = 0), c && (r = 1)
  }
  if (t.loop) {
    const m = s.getSlideIndexByData(0),
      c = s.getSlideIndexByData(s.slides.length - 1),
      y = s.slidesGrid[m],
      f = s.slidesGrid[c],
      h = s.slidesGrid[s.slidesGrid.length - 1],
      g = Math.abs(e);
    g >= y ? o = (g - y) / h : o = (g + h - f) / h, o > 1 && (o -= 1)
  }
  Object.assign(s, {
    progress: r,
    progressLoop: o,
    isBeginning: n,
    isEnd: l
  }), (t.watchSlidesProgress || t.centeredSlides && t.autoHeight) && s.updateSlidesProgress(e), n && !a && s.emit("reachBeginning toEdge"), l && !d && s.emit(
    "reachEnd toEdge"), (a && !n || d && !l) && s.emit("fromEdge"), s.emit("progress", r)
}
const se = (e, s, t) => {
  s && !e.classList.contains(t) ? e.classList.add(t) : !s && e.classList.contains(t) && e.classList.remove(t)
};

function Ze() {
  const e = this,
    {
      slides: s,
      params: t,
      slidesEl: i,
      activeIndex: r
    } = e,
    n = e.virtual && t.virtual.enabled,
    l = e.grid && t.grid && t.grid.rows > 1,
    o = c => N(i, `.${t.slideClass}${c}, swiper-slide${c}`)[0];
  let a, d, m;
  if (n)
    if (t.loop) {
      let c = r - e.virtual.slidesBefore;
      c < 0 && (c = e.virtual.slides.length + c), c >= e.virtual.slides.length && (c -= e.virtual.slides.length), a = o(`[data-swiper-slide-index="${c}"]`)
    } else a = o(`[data-swiper-slide-index="${r}"]`);
  else l ? (a = s.find(c => c.column === r), m = s.find(c => c.column === r + 1), d = s.find(c => c.column === r - 1)) : a = s[r];
  a && (l || (m = Fe(a, `.${t.slideClass}, swiper-slide`)[0], t.loop && !m && (m = s[0]), d = $e(a, `.${t.slideClass}, swiper-slide`)[0], t.loop && !d === 0 &&
    (d = s[s.length - 1]))), s.forEach(c => {
    se(c, c === a, t.slideActiveClass), se(c, c === m, t.slideNextClass), se(c, c === d, t.slidePrevClass)
  }), e.emitSlidesClasses()
}
const X = (e, s) => {
    if (!e || e.destroyed || !e.params) return;
    const t = () => e.isElement ? "swiper-slide" : `.${e.params.slideClass}`,
      i = s.closest(t());
    if (i) {
      let r = i.querySelector(`.${e.params.lazyPreloaderClass}`);
      !r && e.isElement && (i.shadowRoot ? r = i.shadowRoot.querySelector(`.${e.params.lazyPreloaderClass}`) : requestAnimationFrame(() => {
        i.shadowRoot && (r = i.shadowRoot.querySelector(`.${e.params.lazyPreloaderClass}`), r && !r.lazyPreloaderManaged && r.remove())
      })), r && !r.lazyPreloaderManaged && r.remove()
    }
  },
  ie = (e, s) => {
    if (!e.slides[s]) return;
    const t = e.slides[s].querySelector('[loading="lazy"]');
    t && t.removeAttribute("loading")
  },
  oe = e => {
    if (!e || e.destroyed || !e.params) return;
    let s = e.params.lazyPreloadPrevNext;
    const t = e.slides.length;
    if (!t || !s || s < 0) return;
    s = Math.min(s, t);
    const i = e.params.slidesPerView === "auto" ? e.slidesPerViewDynamic() : Math.ceil(e.params.slidesPerView),
      r = e.activeIndex;
    if (e.params.grid && e.params.grid.rows > 1) {
      const l = r,
        o = [l - s];
      o.push(...Array.from({
        length: s
      }).map((a, d) => l + i + d)), e.slides.forEach((a, d) => {
        o.includes(a.column) && ie(e, d)
      });
      return
    }
    const n = r + i - 1;
    if (e.params.rewind || e.params.loop)
      for (let l = r - s; l <= n + s; l += 1) {
        const o = (l % t + t) % t;
        (o < r || o > n) && ie(e, o)
      } else
        for (let l = Math.max(r - s, 0); l <= Math.min(n + s, t - 1); l += 1) l !== r && (l > n || l < r) && ie(e, l)
  };

function Je(e) {
  const {
    slidesGrid: s,
    params: t
  } = e, i = e.rtlTranslate ? e.translate : -e.translate;
  let r;
  for (let n = 0; n < s.length; n += 1) typeof s[n + 1] < "u" ? i >= s[n] && i < s[n + 1] - (s[n + 1] - s[n]) / 2 ? r = n : i >= s[n] && i < s[n + 1] && (r =
    n + 1) : i >= s[n] && (r = n);
  return t.normalizeSlideIndex && (r < 0 || typeof r > "u") && (r = 0), r
}

function et(e) {
  const s = this,
    t = s.rtlTranslate ? s.translate : -s.translate,
    {
      snapGrid: i,
      params: r,
      activeIndex: n,
      realIndex: l,
      snapIndex: o
    } = s;
  let a = e,
    d;
  const m = f => {
    let h = f - s.virtual.slidesBefore;
    return h < 0 && (h = s.virtual.slides.length + h), h >= s.virtual.slides.length && (h -= s.virtual.slides.length), h
  };
  if (typeof a > "u" && (a = Je(s)), i.indexOf(t) >= 0) d = i.indexOf(t);
  else {
    const f = Math.min(r.slidesPerGroupSkip, a);
    d = f + Math.floor((a - f) / r.slidesPerGroup)
  }
  if (d >= i.length && (d = i.length - 1), a === n && !s.params.loop) {
    d !== o && (s.snapIndex = d, s.emit("snapIndexChange"));
    return
  }
  if (a === n && s.params.loop && s.virtual && s.params.virtual.enabled) {
    s.realIndex = m(a);
    return
  }
  const c = s.grid && r.grid && r.grid.rows > 1;
  let y;
  if (s.virtual && r.virtual.enabled) r.loop ? y = m(a) : y = a;
  else if (c) {
    const f = s.slides.find(g => g.column === a);
    let h = parseInt(f.getAttribute("data-swiper-slide-index"), 10);
    Number.isNaN(h) && (h = Math.max(s.slides.indexOf(f), 0)), y = Math.floor(h / r.grid.rows)
  } else if (s.slides[a]) {
    const f = s.slides[a].getAttribute("data-swiper-slide-index");
    f ? y = parseInt(f, 10) : y = a
  } else y = a;
  Object.assign(s, {
    previousSnapIndex: o,
    snapIndex: d,
    previousRealIndex: l,
    realIndex: y,
    previousIndex: n,
    activeIndex: a
  }), s.initialized && oe(s), s.emit("activeIndexChange"), s.emit("snapIndexChange"), (s.initialized || s.params.runCallbacksOnInit) && (l !== y && s.emit(
    "realIndexChange"), s.emit("slideChange"))
}

function tt(e, s) {
  const t = this,
    i = t.params;
  let r = e.closest(`.${i.slideClass}, swiper-slide`);
  !r && t.isElement && s && s.length > 1 && s.includes(e) && [...s.slice(s.indexOf(e) + 1, s.length)].forEach(o => {
    !r && o.matches && o.matches(`.${i.slideClass}, swiper-slide`) && (r = o)
  });
  let n = !1,
    l;
  if (r) {
    for (let o = 0; o < t.slides.length; o += 1)
      if (t.slides[o] === r) {
        n = !0, l = o;
        break
      }
  }
  if (r && n) t.clickedSlide = r, t.virtual && t.params.virtual.enabled ? t.clickedIndex = parseInt(r.getAttribute("data-swiper-slide-index"), 10) : t
    .clickedIndex = l;
  else {
    t.clickedSlide = void 0, t.clickedIndex = void 0;
    return
  }
  i.slideToClickedSlide && t.clickedIndex !== void 0 && t.clickedIndex !== t.activeIndex && t.slideToClickedSlide()
}
var st = {
  updateSize: je,
  updateSlides: Ye,
  updateAutoHeight: Xe,
  updateSlidesOffset: Ue,
  updateSlidesProgress: Ke,
  updateProgress: Qe,
  updateSlidesClasses: Ze,
  updateActiveIndex: et,
  updateClickedSlide: tt
};

function it(e = this.isHorizontal() ? "x" : "y") {
  const s = this,
    {
      params: t,
      rtlTranslate: i,
      translate: r,
      wrapperEl: n
    } = s;
  if (t.virtualTranslate) return i ? -r : r;
  if (t.cssMode) return r;
  let l = De(n, e);
  return l += s.cssOverflowAdjustment(), i && (l = -l), l || 0
}

function nt(e, s) {
  const t = this,
    {
      rtlTranslate: i,
      params: r,
      wrapperEl: n,
      progress: l
    } = t;
  let o = 0,
    a = 0;
  const d = 0;
  t.isHorizontal() ? o = i ? -e : e : a = e, r.roundLengths && (o = Math.floor(o), a = Math.floor(a)), t.previousTranslate = t.translate, t.translate = t
    .isHorizontal() ? o : a, r.cssMode ? n[t.isHorizontal() ? "scrollLeft" : "scrollTop"] = t.isHorizontal() ? -o : -a : r.virtualTranslate || (t
    .isHorizontal() ? o -= t.cssOverflowAdjustment() : a -= t.cssOverflowAdjustment(), n.style.transform = `translate3d(${o}px, ${a}px, ${d}px)`);
  let m;
  const c = t.maxTranslate() - t.minTranslate();
  c === 0 ? m = 0 : m = (e - t.minTranslate()) / c, m !== l && t.updateProgress(e), t.emit("setTranslate", t.translate, s)
}

function rt() {
  return -this.snapGrid[0]
}

function at() {
  return -this.snapGrid[this.snapGrid.length - 1]
}

function lt(e = 0, s = this.params.speed, t = !0, i = !0, r) {
  const n = this,
    {
      params: l,
      wrapperEl: o
    } = n;
  if (n.animating && l.preventInteractionOnTransition) return !1;
  const a = n.minTranslate(),
    d = n.maxTranslate();
  let m;
  if (i && e > a ? m = a : i && e < d ? m = d : m = e, n.updateProgress(m), l.cssMode) {
    const c = n.isHorizontal();
    if (s === 0) o[c ? "scrollLeft" : "scrollTop"] = -m;
    else {
      if (!n.support.smoothScroll) return Se({
        swiper: n,
        targetPosition: -m,
        side: c ? "left" : "top"
      }), !0;
      o.scrollTo({
        [c ? "left" : "top"]: -m,
        behavior: "smooth"
      })
    }
    return !0
  }
  return s === 0 ? (n.setTransition(0), n.setTranslate(m), t && (n.emit("beforeTransitionStart", s, r), n.emit("transitionEnd"))) : (n.setTransition(s), n
    .setTranslate(m), t && (n.emit("beforeTransitionStart", s, r), n.emit("transitionStart")), n.animating || (n.animating = !0, n
      .onTranslateToWrapperTransitionEnd || (n.onTranslateToWrapperTransitionEnd = function(y) {
        !n || n.destroyed || y.target === this && (n.wrapperEl.removeEventListener("transitionend", n.onTranslateToWrapperTransitionEnd), n
          .onTranslateToWrapperTransitionEnd = null, delete n.onTranslateToWrapperTransitionEnd, n.animating = !1, t && n.emit("transitionEnd"))
      }), n.wrapperEl.addEventListener("transitionend", n.onTranslateToWrapperTransitionEnd))), !0
}
var ot = {
  getTranslate: it,
  setTranslate: nt,
  minTranslate: rt,
  maxTranslate: at,
  translateTo: lt
};

function dt(e, s) {
  const t = this;
  t.params.cssMode || (t.wrapperEl.style.transitionDuration = `${e}ms`, t.wrapperEl.style.transitionDelay = e === 0 ? "0ms" : ""), t.emit("setTransition", e, s)
}

function Me({
  swiper: e,
  runCallbacks: s,
  direction: t,
  step: i
}) {
  const {
    activeIndex: r,
    previousIndex: n
  } = e;
  let l = t;
  l || (r > n ? l = "next" : r < n ? l = "prev" : l = "reset"), e.emit(`transition${i}`), s && l === "reset" ? e.emit(`slideResetTransition${i}`) : s && r !==
    n && (e.emit(`slideChangeTransition${i}`), l === "next" ? e.emit(`slideNextTransition${i}`) : e.emit(`slidePrevTransition${i}`))
}

function ct(e = !0, s) {
  const t = this,
    {
      params: i
    } = t;
  i.cssMode || (i.autoHeight && t.updateAutoHeight(), Me({
    swiper: t,
    runCallbacks: e,
    direction: s,
    step: "Start"
  }))
}

function ft(e = !0, s) {
  const t = this,
    {
      params: i
    } = t;
  t.animating = !1, !i.cssMode && (t.setTransition(0), Me({
    swiper: t,
    runCallbacks: e,
    direction: s,
    step: "End"
  }))
}
var ut = {
  setTransition: dt,
  transitionStart: ct,
  transitionEnd: ft
};

function pt(e = 0, s, t = !0, i, r) {
  typeof e == "string" && (e = parseInt(e, 10));
  const n = this;
  let l = e;
  l < 0 && (l = 0);
  const {
    params: o,
    snapGrid: a,
    slidesGrid: d,
    previousIndex: m,
    activeIndex: c,
    rtlTranslate: y,
    wrapperEl: f,
    enabled: h
  } = n;
  if (!h && !i && !r || n.destroyed || n.animating && o.preventInteractionOnTransition) return !1;
  typeof s > "u" && (s = n.params.speed);
  const g = Math.min(n.params.slidesPerGroupSkip, l);
  let b = g + Math.floor((l - g) / n.params.slidesPerGroup);
  b >= a.length && (b = a.length - 1);
  const u = -a[b];
  if (o.normalizeSlideIndex)
    for (let P = 0; P < d.length; P += 1) {
      const T = -Math.floor(u * 100),
        A = Math.floor(d[P] * 100),
        E = Math.floor(d[P + 1] * 100);
      typeof d[P + 1] < "u" ? T >= A && T < E - (E - A) / 2 ? l = P : T >= A && T < E && (l = P + 1) : T >= A && (l = P)
    }
  if (n.initialized && l !== c && (!n.allowSlideNext && (y ? u > n.translate && u > n.minTranslate() : u < n.translate && u < n.minTranslate()) || !n
      .allowSlidePrev && u > n.translate && u > n.maxTranslate() && (c || 0) !== l)) return !1;
  l !== (m || 0) && t && n.emit("beforeSlideChangeStart"), n.updateProgress(u);
  let p;
  l > c ? p = "next" : l < c ? p = "prev" : p = "reset";
  const v = n.virtual && n.params.virtual.enabled;
  if (!(v && r) && (y && -u === n.translate || !y && u === n.translate)) return n.updateActiveIndex(l), o.autoHeight && n.updateAutoHeight(), n
    .updateSlidesClasses(), o.effect !== "slide" && n.setTranslate(u), p !== "reset" && (n.transitionStart(t, p), n.transitionEnd(t, p)), !1;
  if (o.cssMode) {
    const P = n.isHorizontal(),
      T = y ? u : -u;
    if (s === 0) v && (n.wrapperEl.style.scrollSnapType = "none", n._immediateVirtual = !0), v && !n._cssModeVirtualInitialSet && n.params.initialSlide > 0 ? (n
      ._cssModeVirtualInitialSet = !0, requestAnimationFrame(() => {
        f[P ? "scrollLeft" : "scrollTop"] = T
      })) : f[P ? "scrollLeft" : "scrollTop"] = T, v && requestAnimationFrame(() => {
      n.wrapperEl.style.scrollSnapType = "", n._immediateVirtual = !1
    });
    else {
      if (!n.support.smoothScroll) return Se({
        swiper: n,
        targetPosition: T,
        side: P ? "left" : "top"
      }), !0;
      f.scrollTo({
        [P ? "left" : "top"]: T,
        behavior: "smooth"
      })
    }
    return !0
  }
  const L = we().isSafari;
  return v && !r && L && n.isElement && n.virtual.update(!1, !1, l), n.setTransition(s), n.setTranslate(u), n.updateActiveIndex(l), n.updateSlidesClasses(), n
    .emit("beforeTransitionStart", s, i), n.transitionStart(t, p), s === 0 ? n.transitionEnd(t, p) : n.animating || (n.animating = !0, n
      .onSlideToWrapperTransitionEnd || (n.onSlideToWrapperTransitionEnd = function(T) {
        !n || n.destroyed || T.target === this && (n.wrapperEl.removeEventListener("transitionend", n.onSlideToWrapperTransitionEnd), n
          .onSlideToWrapperTransitionEnd = null, delete n.onSlideToWrapperTransitionEnd, n.transitionEnd(t, p))
      }), n.wrapperEl.addEventListener("transitionend", n.onSlideToWrapperTransitionEnd)), !0
}

function mt(e = 0, s, t = !0, i) {
  typeof e == "string" && (e = parseInt(e, 10));
  const r = this;
  if (r.destroyed) return;
  typeof s > "u" && (s = r.params.speed);
  const n = r.grid && r.params.grid && r.params.grid.rows > 1;
  let l = e;
  if (r.params.loop)
    if (r.virtual && r.params.virtual.enabled) l = l + r.virtual.slidesBefore;
    else {
      let o;
      if (n) {
        const g = l * r.params.grid.rows;
        o = r.slides.find(b => b.getAttribute("data-swiper-slide-index") * 1 === g).column
      } else o = r.getSlideIndexByData(l);
      const a = n ? Math.ceil(r.slides.length / r.params.grid.rows) : r.slides.length,
        {
          centeredSlides: d,
          slidesOffsetBefore: m,
          slidesOffsetAfter: c
        } = r.params,
        y = d || !!m || !!c;
      let f = r.params.slidesPerView;
      f === "auto" ? f = r.slidesPerViewDynamic() : (f = Math.ceil(parseFloat(r.params.slidesPerView, 10)), y && f % 2 === 0 && (f = f + 1));
      let h = a - o < f;
      if (y && (h = h || o < Math.ceil(f / 2)), i && y && r.params.slidesPerView !== "auto" && !n && (h = !1), h) {
        const g = y ? o < r.activeIndex ? "prev" : "next" : o - r.activeIndex - 1 < r.params.slidesPerView ? "next" : "prev";
        r.loopFix({
          direction: g,
          slideTo: !0,
          activeSlideIndex: g === "next" ? o + 1 : o - a + 1,
          slideRealIndex: g === "next" ? r.realIndex : void 0
        })
      }
      if (n) {
        const g = l * r.params.grid.rows;
        l = r.slides.find(b => b.getAttribute("data-swiper-slide-index") * 1 === g).column
      } else l = r.getSlideIndexByData(l)
    } return requestAnimationFrame(() => {
    r.slideTo(l, s, t, i)
  }), r
}

function ht(e, s = !0, t) {
  const i = this,
    {
      enabled: r,
      params: n,
      animating: l
    } = i;
  if (!r || i.destroyed) return i;
  typeof e > "u" && (e = i.params.speed);
  let o = n.slidesPerGroup;
  n.slidesPerView === "auto" && n.slidesPerGroup === 1 && n.slidesPerGroupAuto && (o = Math.max(i.slidesPerViewDynamic("current", !0), 1));
  const a = i.activeIndex < n.slidesPerGroupSkip ? 1 : o,
    d = i.virtual && n.virtual.enabled;
  if (n.loop) {
    if (l && !d && n.loopPreventsSliding) return !1;
    if (i.loopFix({
        direction: "next"
      }), i._clientLeft = i.wrapperEl.clientLeft, i.activeIndex === i.slides.length - 1 && n.cssMode) return requestAnimationFrame(() => {
      i.slideTo(i.activeIndex + a, e, s, t)
    }), !0
  }
  return n.rewind && i.isEnd ? i.slideTo(0, e, s, t) : i.slideTo(i.activeIndex + a, e, s, t)
}

function gt(e, s = !0, t) {
  const i = this,
    {
      params: r,
      snapGrid: n,
      slidesGrid: l,
      rtlTranslate: o,
      enabled: a,
      animating: d
    } = i;
  if (!a || i.destroyed) return i;
  typeof e > "u" && (e = i.params.speed);
  const m = i.virtual && r.virtual.enabled;
  if (r.loop) {
    if (d && !m && r.loopPreventsSliding) return !1;
    i.loopFix({
      direction: "prev"
    }), i._clientLeft = i.wrapperEl.clientLeft
  }
  const c = o ? i.translate : -i.translate;

  function y(p) {
    return p < 0 ? -Math.floor(Math.abs(p)) : Math.floor(p)
  }
  const f = y(c),
    h = n.map(p => y(p)),
    g = r.freeMode && r.freeMode.enabled;
  let b = n[h.indexOf(f) - 1];
  if (typeof b > "u" && (r.cssMode || g)) {
    let p;
    n.forEach((v, S) => {
      f >= v && (p = S)
    }), typeof p < "u" && (b = g ? n[p] : n[p > 0 ? p - 1 : p])
  }
  let u = 0;
  if (typeof b < "u" && (u = l.indexOf(b), u < 0 && (u = i.activeIndex - 1), r.slidesPerView === "auto" && r.slidesPerGroup === 1 && r.slidesPerGroupAuto && (
      u = u - i.slidesPerViewDynamic("previous", !0) + 1, u = Math.max(u, 0))), r.rewind && i.isBeginning) {
    const p = i.params.virtual && i.params.virtual.enabled && i.virtual ? i.virtual.slides.length - 1 : i.slides.length - 1;
    return i.slideTo(p, e, s, t)
  } else if (r.loop && i.activeIndex === 0 && r.cssMode) return requestAnimationFrame(() => {
    i.slideTo(u, e, s, t)
  }), !0;
  return i.slideTo(u, e, s, t)
}

function vt(e, s = !0, t) {
  const i = this;
  if (!i.destroyed) return typeof e > "u" && (e = i.params.speed), i.slideTo(i.activeIndex, e, s, t)
}

function yt(e, s = !0, t, i = .5) {
  const r = this;
  if (r.destroyed) return;
  typeof e > "u" && (e = r.params.speed);
  let n = r.activeIndex;
  const l = Math.min(r.params.slidesPerGroupSkip, n),
    o = l + Math.floor((n - l) / r.params.slidesPerGroup),
    a = r.rtlTranslate ? r.translate : -r.translate;
  if (a >= r.snapGrid[o]) {
    const d = r.snapGrid[o],
      m = r.snapGrid[o + 1];
    a - d > (m - d) * i && (n += r.params.slidesPerGroup)
  } else {
    const d = r.snapGrid[o - 1],
      m = r.snapGrid[o];
    a - d <= (m - d) * i && (n -= r.params.slidesPerGroup)
  }
  return n = Math.max(n, 0), n = Math.min(n, r.slidesGrid.length - 1), r.slideTo(n, e, s, t)
}

function St() {
  const e = this;
  if (e.destroyed) return;
  const {
    params: s,
    slidesEl: t
  } = e, i = s.slidesPerView === "auto" ? e.slidesPerViewDynamic() : s.slidesPerView;
  let r = e.getSlideIndexWhenGrid(e.clickedIndex),
    n;
  const l = e.isElement ? "swiper-slide" : `.${s.slideClass}`,
    o = e.grid && e.params.grid && e.params.grid.rows > 1;
  if (s.loop) {
    if (e.animating) return;
    n = parseInt(e.clickedSlide.getAttribute("data-swiper-slide-index"), 10), s.centeredSlides ? e.slideToLoop(n) : r > (o ? (e.slides.length - i) / 2 - (e
      .params.grid.rows - 1) : e.slides.length - i) ? (e.loopFix(), r = e.getSlideIndex(N(t, `${l}[data-swiper-slide-index="${n}"]`)[0]), ce(() => {
      e.slideTo(r)
    })) : e.slideTo(r)
  } else e.slideTo(r)
}
var Tt = {
  slideTo: pt,
  slideToLoop: mt,
  slideNext: ht,
  slidePrev: gt,
  slideReset: vt,
  slideToClosest: yt,
  slideToClickedSlide: St
};

function bt(e, s) {
  const t = this,
    {
      params: i,
      slidesEl: r
    } = t;
  if (!i.loop || t.virtual && t.params.virtual.enabled) return;
  const n = () => {
      N(r, `.${i.slideClass}, swiper-slide`).forEach((h, g) => {
        h.setAttribute("data-swiper-slide-index", g)
      })
    },
    l = () => {
      const f = N(r, `.${i.slideBlankClass}`);
      f.forEach(h => {
        h.remove()
      }), f.length > 0 && (t.recalcSlides(), t.updateSlides())
    },
    o = t.grid && i.grid && i.grid.rows > 1;
  i.loopAddBlankSlides && (i.slidesPerGroup > 1 || o) && l();
  const a = i.slidesPerGroup * (o ? i.grid.rows : 1),
    d = t.slides.length % a !== 0,
    m = o && t.slides.length % i.grid.rows !== 0,
    c = f => {
      for (let h = 0; h < f; h += 1) {
        const g = t.isElement ? Q("swiper-slide", [i.slideBlankClass]) : Q("div", [i.slideClass, i.slideBlankClass]);
        t.slidesEl.append(g)
      }
    };
  if (d) {
    if (i.loopAddBlankSlides) {
      const f = a - t.slides.length % a;
      c(f), t.recalcSlides(), t.updateSlides()
    } else K(
      "Swiper Loop Warning: The number of slides is not even to slidesPerGroup, loop mode may not function properly. You need to add more slides (or make duplicates, or empty slides)"
      );
    n()
  } else if (m) {
    if (i.loopAddBlankSlides) {
      const f = i.grid.rows - t.slides.length % i.grid.rows;
      c(f), t.recalcSlides(), t.updateSlides()
    } else K(
      "Swiper Loop Warning: The number of slides is not even to grid.rows, loop mode may not function properly. You need to add more slides (or make duplicates, or empty slides)"
      );
    n()
  } else n();
  const y = i.centeredSlides || !!i.slidesOffsetBefore || !!i.slidesOffsetAfter;
  t.loopFix({
    slideRealIndex: e,
    direction: y ? void 0 : "next",
    initial: s
  })
}

function xt({
  slideRealIndex: e,
  slideTo: s = !0,
  direction: t,
  setTranslate: i,
  activeSlideIndex: r,
  initial: n,
  byController: l,
  byMousewheel: o
} = {}) {
  const a = this;
  if (!a.params.loop) return;
  a.emit("beforeLoopFix");
  const {
    slides: d,
    allowSlidePrev: m,
    allowSlideNext: c,
    slidesEl: y,
    params: f
  } = a, {
    centeredSlides: h,
    slidesOffsetBefore: g,
    slidesOffsetAfter: b,
    initialSlide: u
  } = f, p = h || !!g || !!b;
  if (a.allowSlidePrev = !0, a.allowSlideNext = !0, a.virtual && f.virtual.enabled) {
    s && (!p && a.snapIndex === 0 ? a.slideTo(a.virtual.slides.length, 0, !1, !0) : p && a.snapIndex < f.slidesPerView ? a.slideTo(a.virtual.slides.length + a
        .snapIndex, 0, !1, !0) : a.snapIndex === a.snapGrid.length - 1 && a.slideTo(a.virtual.slidesBefore, 0, !1, !0)), a.allowSlidePrev = m, a
      .allowSlideNext = c, a.emit("loopFix");
    return
  }
  let v = f.slidesPerView;
  v === "auto" ? v = a.slidesPerViewDynamic() : (v = Math.ceil(parseFloat(f.slidesPerView, 10)), p && v % 2 === 0 && (v = v + 1));
  const S = f.slidesPerGroupAuto ? v : f.slidesPerGroup;
  let x = p ? Math.max(S, Math.ceil(v / 2)) : S;
  x % S !== 0 && (x += S - x % S), x += f.loopAdditionalSlides, a.loopedSlides = x;
  const L = a.grid && f.grid && f.grid.rows > 1;
  d.length < v + x || a.params.effect === "cards" && d.length < v + x * 2 ? K(
    "Swiper Loop Warning: The number of slides is not enough for loop mode, it will be disabled or not function properly. You need to add more slides (or make duplicates) or lower the values of slidesPerView and slidesPerGroup parameters"
    ) : L && f.grid.fill === "row" && K("Swiper Loop Warning: Loop mode is not compatible with grid.fill = `row`");
  const P = [],
    T = [],
    A = L ? Math.ceil(d.length / f.grid.rows) : d.length,
    E = n && A - u < v && !p;
  let C = E ? u : a.activeIndex;
  typeof r > "u" ? r = a.getSlideIndex(d.find(M => M.classList.contains(f.slideActiveClass))) : C = r;
  const w = t === "next" || !t,
    I = t === "prev" || !t;
  let k = 0,
    D = 0;
  const O = (L ? d[r].column : r) + (p && typeof i > "u" ? -v / 2 + .5 : 0);
  if (O < x) {
    k = Math.max(x - O, S);
    for (let M = 0; M < x - O; M += 1) {
      const z = M - Math.floor(M / A) * A;
      if (L) {
        const G = A - z - 1;
        for (let R = d.length - 1; R >= 0; R -= 1) d[R].column === G && P.push(R)
      } else P.push(A - z - 1)
    }
  } else if (O + v > A - x) {
    D = Math.max(O - (A - x * 2), S), E && (D = Math.max(D, v - A + u + 1));
    for (let M = 0; M < D; M += 1) {
      const z = M - Math.floor(M / A) * A;
      L ? d.forEach((G, R) => {
        G.column === z && T.push(R)
      }) : T.push(z)
    }
  }
  if (a.__preventObserver__ = !0, requestAnimationFrame(() => {
      a.__preventObserver__ = !1
    }), a.params.effect === "cards" && d.length < v + x * 2 && (T.includes(r) && T.splice(T.indexOf(r), 1), P.includes(r) && P.splice(P.indexOf(r), 1)), I && P
    .forEach(M => {
      d[M].swiperLoopMoveDOM = !0, y.prepend(d[M]), d[M].swiperLoopMoveDOM = !1
    }), w && T.forEach(M => {
      d[M].swiperLoopMoveDOM = !0, y.append(d[M]), d[M].swiperLoopMoveDOM = !1
    }), a.recalcSlides(), f.slidesPerView === "auto" ? a.updateSlides() : L && (P.length > 0 && I || T.length > 0 && w) && a.slides.forEach((M, z) => {
      a.grid.updateSlide(z, M, a.slides)
    }), f.watchSlidesProgress && a.updateSlidesOffset(), s) {
    if (P.length > 0 && I) {
      if (typeof e > "u") {
        const M = a.slidesGrid[C],
          G = a.slidesGrid[C + k] - M;
        o ? a.setTranslate(a.translate - G) : (a.slideTo(C + Math.ceil(k), 0, !1, !0), i && (a.touchEventsData.startTranslate = a.touchEventsData
          .startTranslate - G, a.touchEventsData.currentTranslate = a.touchEventsData.currentTranslate - G))
      } else if (i) {
        const M = L ? P.length / f.grid.rows : P.length;
        a.slideTo(a.activeIndex + M, 0, !1, !0), a.touchEventsData.currentTranslate = a.translate
      }
    } else if (T.length > 0 && w)
      if (typeof e > "u") {
        const M = a.slidesGrid[C],
          G = a.slidesGrid[C - D] - M;
        o ? a.setTranslate(a.translate - G) : (a.slideTo(C - D, 0, !1, !0), i && (a.touchEventsData.startTranslate = a.touchEventsData.startTranslate - G, a
          .touchEventsData.currentTranslate = a.touchEventsData.currentTranslate - G))
      } else {
        const M = L ? T.length / f.grid.rows : T.length;
        a.slideTo(a.activeIndex - M, 0, !1, !0)
      }
  }
  if (a.allowSlidePrev = m, a.allowSlideNext = c, a.controller && a.controller.control && !l) {
    const M = {
      slideRealIndex: e,
      direction: t,
      setTranslate: i,
      activeSlideIndex: r,
      byController: !0
    };
    Array.isArray(a.controller.control) ? a.controller.control.forEach(z => {
      !z.destroyed && z.params.loop && z.loopFix({
        ...M,
        slideTo: z.params.slidesPerView === f.slidesPerView ? s : !1
      })
    }) : a.controller.control instanceof a.constructor && a.controller.control.params.loop && a.controller.control.loopFix({
      ...M,
      slideTo: a.controller.control.params.slidesPerView === f.slidesPerView ? s : !1
    })
  }
  a.emit("loopFix")
}

function Et() {
  const e = this,
    {
      params: s,
      slidesEl: t
    } = e;
  if (!s.loop || !t || e.virtual && e.params.virtual.enabled) return;
  e.recalcSlides();
  const i = [];
  e.slides.forEach(r => {
    const n = typeof r.swiperSlideIndex > "u" ? r.getAttribute("data-swiper-slide-index") * 1 : r.swiperSlideIndex;
    i[n] = r
  }), e.slides.forEach(r => {
    r.removeAttribute("data-swiper-slide-index")
  }), i.forEach(r => {
    t.append(r)
  }), e.recalcSlides(), e.slideTo(e.realIndex, 0)
}
var Ct = {
  loopCreate: bt,
  loopFix: xt,
  loopDestroy: Et
};

function wt(e) {
  const s = this;
  if (!s.params.simulateTouch || s.params.watchOverflow && s.isLocked || s.params.cssMode) return;
  const t = s.params.touchEventsTarget === "container" ? s.el : s.wrapperEl;
  s.isElement && (s.__preventObserver__ = !0), t.style.cursor = "move", t.style.cursor = e ? "grabbing" : "grab", s.isElement && requestAnimationFrame(() => {
    s.__preventObserver__ = !1
  })
}

function Mt() {
  const e = this;
  e.params.watchOverflow && e.isLocked || e.params.cssMode || (e.isElement && (e.__preventObserver__ = !0), e[e.params.touchEventsTarget === "container" ?
    "el" : "wrapperEl"].style.cursor = "", e.isElement && requestAnimationFrame(() => {
    e.__preventObserver__ = !1
  }))
}
var Pt = {
  setGrabCursor: wt,
  unsetGrabCursor: Mt
};

function Lt(e, s = this) {
  function t(i) {
    if (!i || i === H() || i === V()) return null;
    i.assignedSlot && (i = i.assignedSlot);
    const r = i.closest(e);
    return !r && !i.getRootNode ? null : r || t(i.getRootNode().host)
  }
  return t(s)
}

function pe(e, s, t) {
  const i = V(),
    {
      params: r
    } = e,
    n = r.edgeSwipeDetection,
    l = r.edgeSwipeThreshold;
  return n && (t <= l || t >= i.innerWidth - l) ? n === "prevent" ? (s.preventDefault(), !0) : !1 : !0
}

function It(e) {
  const s = this,
    t = H();
  let i = e;
  i.originalEvent && (i = i.originalEvent);
  const r = s.touchEventsData;
  if (i.type === "pointerdown") {
    if (r.pointerId !== null && r.pointerId !== i.pointerId) return;
    r.pointerId = i.pointerId
  } else i.type === "touchstart" && i.targetTouches.length === 1 && (r.touchId = i.targetTouches[0].identifier);
  if (i.type === "touchstart") {
    pe(s, i, i.targetTouches[0].pageX);
    return
  }
  const {
    params: n,
    touches: l,
    enabled: o
  } = s;
  if (!o || !n.simulateTouch && i.pointerType === "mouse" || s.animating && n.preventInteractionOnTransition) return;
  !s.animating && n.cssMode && n.loop && s.loopFix();
  let a = i.target;
  if (n.touchEventsTarget === "wrapper" && !Ve(a, s.wrapperEl) || "which" in i && i.which === 3 || "button" in i && i.button > 0 || r.isTouched && r.isMoved)
    return;
  const d = !!n.noSwipingClass && n.noSwipingClass !== "",
    m = i.composedPath ? i.composedPath() : i.path;
  d && i.target && i.target.shadowRoot && m && (a = m[0]);
  const c = n.noSwipingSelector ? n.noSwipingSelector : `.${n.noSwipingClass}`,
    y = !!(i.target && i.target.shadowRoot);
  if (n.noSwiping && (y ? Lt(c, a) : a.closest(c))) {
    s.allowClick = !0;
    return
  }
  if (n.swipeHandler && !a.closest(n.swipeHandler)) return;
  l.currentX = i.pageX, l.currentY = i.pageY;
  const f = l.currentX,
    h = l.currentY;
  if (!pe(s, i, f)) return;
  Object.assign(r, {
    isTouched: !0,
    isMoved: !1,
    allowTouchCallbacks: !0,
    isScrolling: void 0,
    startMoving: void 0
  }), l.startX = f, l.startY = h, r.touchStartTime = U(), s.allowClick = !0, s.updateSize(), s.swipeDirection = void 0, n.threshold > 0 && (r
    .allowThresholdMove = !1);
  let g = !0;
  a.matches(r.focusableElements) && (g = !1, a.nodeName === "SELECT" && (r.isTouched = !1)), t.activeElement && t.activeElement.matches(r.focusableElements) &&
    t.activeElement !== a && (i.pointerType === "mouse" || i.pointerType !== "mouse" && !a.matches(r.focusableElements)) && t.activeElement.blur();
  const b = g && s.allowTouchMove && n.touchStartPreventDefault;
  (n.touchStartForcePreventDefault || b) && !a.isContentEditable && i.preventDefault(), n.freeMode && n.freeMode.enabled && s.freeMode && s.animating && !n
    .cssMode && s.freeMode.onTouchStart(), s.emit("touchStart", i)
}

function Ot(e) {
  const s = H(),
    t = this,
    i = t.touchEventsData,
    {
      params: r,
      touches: n,
      rtlTranslate: l,
      enabled: o
    } = t;
  if (!o || !r.simulateTouch && e.pointerType === "mouse") return;
  let a = e;
  if (a.originalEvent && (a = a.originalEvent), a.type === "pointermove" && (i.touchId !== null || a.pointerId !== i.pointerId)) return;
  let d;
  if (a.type === "touchmove") {
    if (d = [...a.changedTouches].find(x => x.identifier === i.touchId), !d || d.identifier !== i.touchId) return
  } else d = a;
  if (!i.isTouched) {
    i.startMoving && i.isScrolling && t.emit("touchMoveOpposite", a);
    return
  }
  const m = d.pageX,
    c = d.pageY;
  if (a.preventedByNestedSwiper) {
    n.startX = m, n.startY = c;
    return
  }
  if (!t.allowTouchMove) {
    a.target.matches(i.focusableElements) || (t.allowClick = !1), i.isTouched && (Object.assign(n, {
      startX: m,
      startY: c,
      currentX: m,
      currentY: c
    }), i.touchStartTime = U());
    return
  }
  if (r.touchReleaseOnEdges && !r.loop)
    if (t.isVertical()) {
      if (c < n.startY && t.translate <= t.maxTranslate() || c > n.startY && t.translate >= t.minTranslate()) {
        i.isTouched = !1, i.isMoved = !1;
        return
      }
    } else {
      if (l && (m > n.startX && -t.translate <= t.maxTranslate() || m < n.startX && -t.translate >= t.minTranslate())) return;
      if (!l && (m < n.startX && t.translate <= t.maxTranslate() || m > n.startX && t.translate >= t.minTranslate())) return
    } if (s.activeElement && s.activeElement.matches(i.focusableElements) && s.activeElement !== a.target && a.pointerType !== "mouse" && s.activeElement
  .blur(), s.activeElement && a.target === s.activeElement && a.target.matches(i.focusableElements)) {
    i.isMoved = !0, t.allowClick = !1;
    return
  }
  i.allowTouchCallbacks && t.emit("touchMove", a), n.previousX = n.currentX, n.previousY = n.currentY, n.currentX = m, n.currentY = c;
  const y = n.currentX - n.startX,
    f = n.currentY - n.startY;
  if (t.params.threshold && Math.sqrt(y ** 2 + f ** 2) < t.params.threshold) return;
  if (typeof i.isScrolling > "u") {
    let x;
    t.isHorizontal() && n.currentY === n.startY || t.isVertical() && n.currentX === n.startX ? i.isScrolling = !1 : y * y + f * f >= 25 && (x = Math.atan2(Math
      .abs(f), Math.abs(y)) * 180 / Math.PI, i.isScrolling = t.isHorizontal() ? x > r.touchAngle : 90 - x > r.touchAngle)
  }
  if (i.isScrolling && t.emit("touchMoveOpposite", a), typeof i.startMoving > "u" && (n.currentX !== n.startX || n.currentY !== n.startY) && (i.startMoving = !
      0), i.isScrolling || a.type === "touchmove" && i.preventTouchMoveFromPointerMove) {
    i.isTouched = !1;
    return
  }
  if (!i.startMoving) return;
  t.allowClick = !1, !r.cssMode && a.cancelable && a.preventDefault(), r.touchMoveStopPropagation && !r.nested && a.stopPropagation();
  let h = t.isHorizontal() ? y : f,
    g = t.isHorizontal() ? n.currentX - n.previousX : n.currentY - n.previousY;
  r.oneWayMovement && (h = Math.abs(h) * (l ? 1 : -1), g = Math.abs(g) * (l ? 1 : -1)), n.diff = h, h *= r.touchRatio, l && (h = -h, g = -g);
  const b = t.touchesDirection;
  t.swipeDirection = h > 0 ? "prev" : "next", t.touchesDirection = g > 0 ? "prev" : "next";
  const u = t.params.loop && !r.cssMode,
    p = t.touchesDirection === "next" && t.allowSlideNext || t.touchesDirection === "prev" && t.allowSlidePrev;
  if (!i.isMoved) {
    if (u && p && t.loopFix({
        direction: t.swipeDirection
      }), i.startTranslate = t.getTranslate(), t.setTransition(0), t.animating) {
      const x = new window.CustomEvent("transitionend", {
        bubbles: !0,
        cancelable: !0,
        detail: {
          bySwiperTouchMove: !0
        }
      });
      t.wrapperEl.dispatchEvent(x)
    }
    i.allowMomentumBounce = !1, r.grabCursor && (t.allowSlideNext === !0 || t.allowSlidePrev === !0) && t.setGrabCursor(!0), t.emit("sliderFirstMove", a)
  }
  if (new Date().getTime(), r._loopSwapReset !== !1 && i.isMoved && i.allowThresholdMove && b !== t.touchesDirection && u && p && Math.abs(h) >= 1) {
    Object.assign(n, {
      startX: m,
      startY: c,
      currentX: m,
      currentY: c,
      startTranslate: i.currentTranslate
    }), i.loopSwapReset = !0, i.startTranslate = i.currentTranslate;
    return
  }
  t.emit("sliderMove", a), i.isMoved = !0, i.currentTranslate = h + i.startTranslate;
  let v = !0,
    S = r.resistanceRatio;
  if (r.touchReleaseOnEdges && (S = 0), h > 0 ? (u && p && i.allowThresholdMove && i.currentTranslate > (r.centeredSlides ? t.minTranslate() - t
      .slidesSizesGrid[t.activeIndex + 1] - (r.slidesPerView !== "auto" && t.slides.length - r.slidesPerView >= 2 ? t.slidesSizesGrid[t.activeIndex + 1] + t
        .params.spaceBetween : 0) - t.params.spaceBetween : t.minTranslate()) && t.loopFix({
      direction: "prev",
      setTranslate: !0,
      activeSlideIndex: 0
    }), i.currentTranslate > t.minTranslate() && (v = !1, r.resistance && (i.currentTranslate = t.minTranslate() - 1 + (-t.minTranslate() + i.startTranslate +
      h) ** S))) : h < 0 && (u && p && i.allowThresholdMove && i.currentTranslate < (r.centeredSlides ? t.maxTranslate() + t.slidesSizesGrid[t.slidesSizesGrid
      .length - 1] + t.params.spaceBetween + (r.slidesPerView !== "auto" && t.slides.length - r.slidesPerView >= 2 ? t.slidesSizesGrid[t.slidesSizesGrid
      .length - 1] + t.params.spaceBetween : 0) : t.maxTranslate()) && t.loopFix({
      direction: "next",
      setTranslate: !0,
      activeSlideIndex: t.slides.length - (r.slidesPerView === "auto" ? t.slidesPerViewDynamic() : Math.ceil(parseFloat(r.slidesPerView, 10)))
    }), i.currentTranslate < t.maxTranslate() && (v = !1, r.resistance && (i.currentTranslate = t.maxTranslate() + 1 - (t.maxTranslate() - i.startTranslate -
      h) ** S))), v && (a.preventedByNestedSwiper = !0), !t.allowSlideNext && t.swipeDirection === "next" && i.currentTranslate < i.startTranslate && (i
      .currentTranslate = i.startTranslate), !t.allowSlidePrev && t.swipeDirection === "prev" && i.currentTranslate > i.startTranslate && (i.currentTranslate =
      i.startTranslate), !t.allowSlidePrev && !t.allowSlideNext && (i.currentTranslate = i.startTranslate), r.threshold > 0)
    if (Math.abs(h) > r.threshold || i.allowThresholdMove) {
      if (!i.allowThresholdMove) {
        i.allowThresholdMove = !0, n.startX = n.currentX, n.startY = n.currentY, i.currentTranslate = i.startTranslate, n.diff = t.isHorizontal() ? n.currentX -
          n.startX : n.currentY - n.startY;
        return
      }
    } else {
      i.currentTranslate = i.startTranslate;
      return
    }! r.followFinger || r.cssMode || ((r.freeMode && r.freeMode.enabled && t.freeMode || r.watchSlidesProgress) && (t.updateActiveIndex(), t
      .updateSlidesClasses()), r.freeMode && r.freeMode.enabled && t.freeMode && t.freeMode.onTouchMove(), t.updateProgress(i.currentTranslate), t
    .setTranslate(i.currentTranslate))
}

function At(e) {
  const s = this,
    t = s.touchEventsData;
  let i = e;
  i.originalEvent && (i = i.originalEvent);
  let r;
  if (i.type === "touchend" || i.type === "touchcancel") {
    if (r = [...i.changedTouches].find(x => x.identifier === t.touchId), !r || r.identifier !== t.touchId) return
  } else {
    if (t.touchId !== null || i.pointerId !== t.pointerId) return;
    r = i
  }
  if (["pointercancel", "pointerout", "pointerleave", "contextmenu"].includes(i.type) && !(["pointercancel", "contextmenu"].includes(i.type) && (s.browser
      .isSafari || s.browser.isWebView))) return;
  t.pointerId = null, t.touchId = null;
  const {
    params: l,
    touches: o,
    rtlTranslate: a,
    slidesGrid: d,
    enabled: m
  } = s;
  if (!m || !l.simulateTouch && i.pointerType === "mouse") return;
  if (t.allowTouchCallbacks && s.emit("touchEnd", i), t.allowTouchCallbacks = !1, !t.isTouched) {
    t.isMoved && l.grabCursor && s.setGrabCursor(!1), t.isMoved = !1, t.startMoving = !1;
    return
  }
  l.grabCursor && t.isMoved && t.isTouched && (s.allowSlideNext === !0 || s.allowSlidePrev === !0) && s.setGrabCursor(!1);
  const c = U(),
    y = c - t.touchStartTime;
  if (s.allowClick) {
    const x = i.path || i.composedPath && i.composedPath();
    s.updateClickedSlide(x && x[0] || i.target, x), s.emit("tap click", i), y < 300 && c - t.lastClickTime < 300 && s.emit("doubleTap doubleClick", i)
  }
  if (t.lastClickTime = U(), ce(() => {
      s.destroyed || (s.allowClick = !0)
    }), !t.isTouched || !t.isMoved || !s.swipeDirection || o.diff === 0 && !t.loopSwapReset || t.currentTranslate === t.startTranslate && !t.loopSwapReset) {
    t.isTouched = !1, t.isMoved = !1, t.startMoving = !1;
    return
  }
  t.isTouched = !1, t.isMoved = !1, t.startMoving = !1;
  let f;
  if (l.followFinger ? f = a ? s.translate : -s.translate : f = -t.currentTranslate, l.cssMode) return;
  if (l.freeMode && l.freeMode.enabled) {
    s.freeMode.onTouchEnd({
      currentPos: f
    });
    return
  }
  const h = f >= -s.maxTranslate() && !s.params.loop;
  let g = 0,
    b = s.slidesSizesGrid[0];
  for (let x = 0; x < d.length; x += x < l.slidesPerGroupSkip ? 1 : l.slidesPerGroup) {
    const L = x < l.slidesPerGroupSkip - 1 ? 1 : l.slidesPerGroup;
    typeof d[x + L] < "u" ? (h || f >= d[x] && f < d[x + L]) && (g = x, b = d[x + L] - d[x]) : (h || f >= d[x]) && (g = x, b = d[d.length - 1] - d[d.length -
      2])
  }
  let u = null,
    p = null;
  l.rewind && (s.isBeginning ? p = l.virtual && l.virtual.enabled && s.virtual ? s.virtual.slides.length - 1 : s.slides.length - 1 : s.isEnd && (u = 0));
  const v = (f - d[g]) / b,
    S = g < l.slidesPerGroupSkip - 1 ? 1 : l.slidesPerGroup;
  if (y > l.longSwipesMs) {
    if (!l.longSwipes) {
      s.slideTo(s.activeIndex);
      return
    }
    s.swipeDirection === "next" && (v >= l.longSwipesRatio ? s.slideTo(l.rewind && s.isEnd ? u : g + S) : s.slideTo(g)), s.swipeDirection === "prev" && (v > 1 -
      l.longSwipesRatio ? s.slideTo(g + S) : p !== null && v < 0 && Math.abs(v) > l.longSwipesRatio ? s.slideTo(p) : s.slideTo(g))
  } else {
    if (!l.shortSwipes) {
      s.slideTo(s.activeIndex);
      return
    }
    s.navigation && (i.target === s.navigation.nextEl || i.target === s.navigation.prevEl) ? i.target === s.navigation.nextEl ? s.slideTo(g + S) : s.slideTo(
      g) : (s.swipeDirection === "next" && s.slideTo(u !== null ? u : g + S), s.swipeDirection === "prev" && s.slideTo(p !== null ? p : g))
  }
}

function me() {
  const e = this,
    {
      params: s,
      el: t
    } = e;
  if (t && t.offsetWidth === 0) return;
  s.breakpoints && e.setBreakpoint();
  const {
    allowSlideNext: i,
    allowSlidePrev: r,
    snapGrid: n
  } = e, l = e.virtual && e.params.virtual.enabled;
  e.allowSlideNext = !0, e.allowSlidePrev = !0, e.updateSize(), e.updateSlides(), e.updateSlidesClasses();
  const o = l && s.loop;
  if ((s.slidesPerView === "auto" || s.slidesPerView > 1) && e.isEnd && !e.isBeginning && !e.params.centeredSlides && !o) {
    const a = l ? e.virtual.slides : e.slides;
    e.slideTo(a.length - 1, 0, !1, !0)
  } else e.params.loop && !l ? e.slideToLoop(e.realIndex, 0, !1, !0) : e.slideTo(e.activeIndex, 0, !1, !0);
  e.autoplay && e.autoplay.running && e.autoplay.paused && (clearTimeout(e.autoplay.resizeTimeout), e.autoplay.resizeTimeout = setTimeout(() => {
    e.autoplay && e.autoplay.running && e.autoplay.paused && e.autoplay.resume()
  }, 500)), e.allowSlidePrev = r, e.allowSlideNext = i, e.params.watchOverflow && n !== e.snapGrid && e.checkOverflow()
}

function kt(e) {
  const s = this;
  s.enabled && (s.allowClick || (s.params.preventClicks && e.preventDefault(), s.params.preventClicksPropagation && s.animating && (e.stopPropagation(), e
    .stopImmediatePropagation())))
}

function zt() {
  const e = this,
    {
      wrapperEl: s,
      rtlTranslate: t,
      enabled: i
    } = e;
  if (!i) return;
  e.previousTranslate = e.translate, e.isHorizontal() ? e.translate = -s.scrollLeft : e.translate = -s.scrollTop, e.translate === 0 && (e.translate = 0), e
    .updateActiveIndex(), e.updateSlidesClasses();
  let r;
  const n = e.maxTranslate() - e.minTranslate();
  n === 0 ? r = 0 : r = (e.translate - e.minTranslate()) / n, r !== e.progress && e.updateProgress(t ? -e.translate : e.translate), e.emit("setTranslate", e
    .translate, !1)
}

function Dt(e) {
  const s = this;
  X(s, e.target), !(s.params.cssMode || s.params.slidesPerView !== "auto" && !s.params.autoHeight) && s.update()
}

function Gt() {
  const e = this;
  e.documentTouchHandlerProceeded || (e.documentTouchHandlerProceeded = !0, e.params.touchReleaseOnEdges && (e.el.style.touchAction = "auto"))
}
const Pe = (e, s) => {
  const t = H(),
    {
      params: i,
      el: r,
      wrapperEl: n,
      device: l
    } = e,
    o = !!i.nested,
    a = s === "on" ? "addEventListener" : "removeEventListener",
    d = s;
  !r || typeof r == "string" || (t[a]("touchstart", e.onDocumentTouchStart, {
      passive: !1,
      capture: o
    }), r[a]("touchstart", e.onTouchStart, {
      passive: !1
    }), r[a]("pointerdown", e.onTouchStart, {
      passive: !1
    }), t[a]("touchmove", e.onTouchMove, {
      passive: !1,
      capture: o
    }), t[a]("pointermove", e.onTouchMove, {
      passive: !1,
      capture: o
    }), t[a]("touchend", e.onTouchEnd, {
      passive: !0
    }), t[a]("pointerup", e.onTouchEnd, {
      passive: !0
    }), t[a]("pointercancel", e.onTouchEnd, {
      passive: !0
    }), t[a]("touchcancel", e.onTouchEnd, {
      passive: !0
    }), t[a]("pointerout", e.onTouchEnd, {
      passive: !0
    }), t[a]("pointerleave", e.onTouchEnd, {
      passive: !0
    }), t[a]("contextmenu", e.onTouchEnd, {
      passive: !0
    }), (i.preventClicks || i.preventClicksPropagation) && r[a]("click", e.onClick, !0), i.cssMode && n[a]("scroll", e.onScroll), i.updateOnWindowResize ?
    e[d](l.ios || l.android ? "resize orientationchange observerUpdate" : "resize observerUpdate", me, !0) : e[d]("observerUpdate", me, !0), r[a]("load", e
      .onLoad, {
        capture: !0
      }))
};

function Bt() {
  const e = this,
    {
      params: s
    } = e;
  e.onTouchStart = It.bind(e), e.onTouchMove = Ot.bind(e), e.onTouchEnd = At.bind(e), e.onDocumentTouchStart = Gt.bind(e), s.cssMode && (e.onScroll = zt.bind(
    e)), e.onClick = kt.bind(e), e.onLoad = Dt.bind(e), Pe(e, "on")
}

function Vt() {
  Pe(this, "off")
}
var $t = {
  attachEvents: Bt,
  detachEvents: Vt
};
const he = (e, s) => e.grid && s.grid && s.grid.rows > 1;

function Ft() {
  const e = this,
    {
      realIndex: s,
      initialized: t,
      params: i,
      el: r
    } = e,
    n = i.breakpoints;
  if (!n || n && Object.keys(n).length === 0) return;
  const l = H(),
    o = i.breakpointsBase === "window" || !i.breakpointsBase ? i.breakpointsBase : "container",
    a = ["window", "container"].includes(i.breakpointsBase) || !i.breakpointsBase ? e.el : l.querySelector(i.breakpointsBase),
    d = e.getBreakpoint(n, o, a);
  if (!d || e.currentBreakpoint === d) return;
  const c = (d in n ? n[d] : void 0) || e.originalParams,
    y = he(e, i),
    f = he(e, c),
    h = e.params.grabCursor,
    g = c.grabCursor,
    b = i.enabled;
  y && !f ? (r.classList.remove(`${i.containerModifierClass}grid`, `${i.containerModifierClass}grid-column`), e.emitContainerClasses()) : !y && f && (r
    .classList.add(`${i.containerModifierClass}grid`), (c.grid.fill && c.grid.fill === "column" || !c.grid.fill && i.grid.fill === "column") && r.classList
    .add(`${i.containerModifierClass}grid-column`), e.emitContainerClasses()), h && !g ? e.unsetGrabCursor() : !h && g && e.setGrabCursor(), ["navigation",
    "pagination", "scrollbar"
  ].forEach(L => {
    if (typeof c[L] > "u") return;
    const P = i[L] && i[L].enabled,
      T = c[L] && c[L].enabled;
    P && !T && e[L].disable(), !P && T && e[L].enable()
  });
  const u = c.direction && c.direction !== i.direction,
    p = i.loop && (c.slidesPerView !== i.slidesPerView || u),
    v = i.loop;
  u && t && e.changeDirection(), $(e.params, c);
  const S = e.params.enabled,
    x = e.params.loop;
  Object.assign(e, {
    allowTouchMove: e.params.allowTouchMove,
    allowSlideNext: e.params.allowSlideNext,
    allowSlidePrev: e.params.allowSlidePrev
  }), b && !S ? e.disable() : !b && S && e.enable(), e.currentBreakpoint = d, e.emit("_beforeBreakpoint", c), t && (p ? (e.loopDestroy(), e.loopCreate(s), e
    .updateSlides()) : !v && x ? (e.loopCreate(s), e.updateSlides()) : v && !x && e.loopDestroy()), e.emit("breakpoint", c)
}

function _t(e, s = "window", t) {
  if (!e || s === "container" && !t) return;
  let i = !1;
  const r = V(),
    n = s === "window" ? r.innerHeight : t.clientHeight,
    l = Object.keys(e).map(o => {
      if (typeof o == "string" && o.indexOf("@") === 0) {
        const a = parseFloat(o.substr(1));
        return {
          value: n * a,
          point: o
        }
      }
      return {
        value: o,
        point: o
      }
    });
  l.sort((o, a) => parseInt(o.value, 10) - parseInt(a.value, 10));
  for (let o = 0; o < l.length; o += 1) {
    const {
      point: a,
      value: d
    } = l[o];
    s === "window" ? r.matchMedia(`(min-width: ${d}px)`).matches && (i = a) : d <= t.clientWidth && (i = a)
  }
  return i || "max"
}
var Nt = {
  setBreakpoint: Ft,
  getBreakpoint: _t
};

function Ht(e, s) {
  const t = [];
  return e.forEach(i => {
    typeof i == "object" ? Object.keys(i).forEach(r => {
      i[r] && t.push(s + r)
    }) : typeof i == "string" && t.push(s + i)
  }), t
}

function Rt() {
  const e = this,
    {
      classNames: s,
      params: t,
      rtl: i,
      el: r,
      device: n
    } = e,
    l = Ht(["initialized", t.direction, {
      "free-mode": e.params.freeMode && t.freeMode.enabled
    }, {
      autoheight: t.autoHeight
    }, {
      rtl: i
    }, {
      grid: t.grid && t.grid.rows > 1
    }, {
      "grid-column": t.grid && t.grid.rows > 1 && t.grid.fill === "column"
    }, {
      android: n.android
    }, {
      ios: n.ios
    }, {
      "css-mode": t.cssMode
    }, {
      centered: t.cssMode && t.centeredSlides
    }, {
      "watch-progress": t.watchSlidesProgress
    }], t.containerModifierClass);
  s.push(...l), r.classList.add(...s), e.emitContainerClasses()
}

function qt() {
  const e = this,
    {
      el: s,
      classNames: t
    } = e;
  !s || typeof s == "string" || (s.classList.remove(...t), e.emitContainerClasses())
}
var Wt = {
  addClasses: Rt,
  removeClasses: qt
};

function jt() {
  const e = this,
    {
      isLocked: s,
      params: t
    } = e,
    {
      slidesOffsetBefore: i
    } = t;
  if (i) {
    const r = e.slides.length - 1,
      n = e.slidesGrid[r] + e.slidesSizesGrid[r] + i * 2;
    e.isLocked = e.size > n
  } else e.isLocked = e.snapGrid.length === 1;
  t.allowSlideNext === !0 && (e.allowSlideNext = !e.isLocked), t.allowSlidePrev === !0 && (e.allowSlidePrev = !e.isLocked), s && s !== e.isLocked && (e
    .isEnd = !1), s !== e.isLocked && e.emit(e.isLocked ? "lock" : "unlock")
}
var Yt = {
    checkOverflow: jt
  },
  ge = {
    init: !0,
    direction: "horizontal",
    oneWayMovement: !1,
    swiperElementNodeName: "SWIPER-CONTAINER",
    touchEventsTarget: "wrapper",
    initialSlide: 0,
    speed: 300,
    cssMode: !1,
    updateOnWindowResize: !0,
    resizeObserver: !0,
    nested: !1,
    createElements: !1,
    eventsPrefix: "swiper",
    enabled: !0,
    focusableElements: "input, select, option, textarea, button, video, label",
    width: null,
    height: null,
    preventInteractionOnTransition: !1,
    userAgent: null,
    url: null,
    edgeSwipeDetection: !1,
    edgeSwipeThreshold: 20,
    autoHeight: !1,
    setWrapperSize: !1,
    virtualTranslate: !1,
    effect: "slide",
    breakpoints: void 0,
    breakpointsBase: "window",
    spaceBetween: 0,
    slidesPerView: 1,
    slidesPerGroup: 1,
    slidesPerGroupSkip: 0,
    slidesPerGroupAuto: !1,
    centeredSlides: !1,
    centeredSlidesBounds: !1,
    slidesOffsetBefore: 0,
    slidesOffsetAfter: 0,
    normalizeSlideIndex: !0,
    centerInsufficientSlides: !1,
    snapToSlideEdge: !1,
    watchOverflow: !0,
    roundLengths: !1,
    touchRatio: 1,
    touchAngle: 45,
    simulateTouch: !0,
    shortSwipes: !0,
    longSwipes: !0,
    longSwipesRatio: .5,
    longSwipesMs: 300,
    followFinger: !0,
    allowTouchMove: !0,
    threshold: 5,
    touchMoveStopPropagation: !1,
    touchStartPreventDefault: !0,
    touchStartForcePreventDefault: !1,
    touchReleaseOnEdges: !1,
    uniqueNavElements: !0,
    resistance: !0,
    resistanceRatio: .85,
    watchSlidesProgress: !1,
    grabCursor: !1,
    preventClicks: !0,
    preventClicksPropagation: !0,
    slideToClickedSlide: !1,
    loop: !1,
    loopAddBlankSlides: !0,
    loopAdditionalSlides: 0,
    loopPreventsSliding: !0,
    rewind: !1,
    allowSlidePrev: !0,
    allowSlideNext: !0,
    swipeHandler: null,
    noSwiping: !0,
    noSwipingClass: "swiper-no-swiping",
    noSwipingSelector: null,
    passiveListeners: !0,
    maxBackfaceHiddenSlides: 10,
    containerModifierClass: "swiper-",
    slideClass: "swiper-slide",
    slideBlankClass: "swiper-slide-blank",
    slideActiveClass: "swiper-slide-active",
    slideVisibleClass: "swiper-slide-visible",
    slideFullyVisibleClass: "swiper-slide-fully-visible",
    slideNextClass: "swiper-slide-next",
    slidePrevClass: "swiper-slide-prev",
    wrapperClass: "swiper-wrapper",
    lazyPreloaderClass: "swiper-lazy-preloader",
    lazyPreloadPrevNext: 0,
    runCallbacksOnInit: !0,
    _emitClasses: !1
  };

function Xt(e, s) {
  return function(i = {}) {
    const r = Object.keys(i)[0],
      n = i[r];
    if (typeof n != "object" || n === null) {
      $(s, i);
      return
    }
    if (e[r] === !0 && (e[r] = {
        enabled: !0
      }), r === "navigation" && e[r] && e[r].enabled && !e[r].prevEl && !e[r].nextEl && (e[r].auto = !0), ["pagination", "scrollbar"].indexOf(r) >= 0 && e[
      r] && e[r].enabled && !e[r].el && (e[r].auto = !0), !(r in e && "enabled" in n)) {
      $(s, i);
      return
    }
    typeof e[r] == "object" && !("enabled" in e[r]) && (e[r].enabled = !0), e[r] || (e[r] = {
      enabled: !1
    }), $(s, i)
  }
}
const ne = {
    eventsEmitter: We,
    update: st,
    translate: ot,
    transition: ut,
    slide: Tt,
    loop: Ct,
    grabCursor: Pt,
    events: $t,
    breakpoints: Nt,
    checkOverflow: Yt,
    classes: Wt
  },
  re = {};
class F {
  constructor(...s) {
    let t, i;
    s.length === 1 && s[0].constructor && Object.prototype.toString.call(s[0]).slice(8, -1) === "Object" ? i = s[0] : [t, i] = s, i || (i = {}), i = $({}, i),
      t && !i.el && (i.el = t);
    const r = H();
    if (i.el && typeof i.el == "string" && r.querySelectorAll(i.el).length > 1) {
      const a = [];
      return r.querySelectorAll(i.el).forEach(d => {
        const m = $({}, i, {
          el: d
        });
        a.push(new F(m))
      }), a
    }
    const n = this;
    n.__swiper__ = !0, n.support = Ee(), n.device = Ce({
        userAgent: i.userAgent
      }), n.browser = we(), n.eventsListeners = {}, n.eventsAnyListeners = [], n.modules = [...n.__modules__], i.modules && Array.isArray(i.modules) && i
      .modules.forEach(a => {
        typeof a == "function" && n.modules.indexOf(a) < 0 && n.modules.push(a)
      });
    const l = {};
    n.modules.forEach(a => {
      a({
        params: i,
        swiper: n,
        extendParams: Xt(i, l),
        on: n.on.bind(n),
        once: n.once.bind(n),
        off: n.off.bind(n),
        emit: n.emit.bind(n)
      })
    });
    const o = $({}, ge, l);
    return n.params = $({}, o, re, i), n.originalParams = $({}, n.params), n.passedParams = $({}, i), n.params && n.params.on && Object.keys(n.params.on)
      .forEach(a => {
        n.on(a, n.params.on[a])
      }), n.params && n.params.onAny && n.onAny(n.params.onAny), Object.assign(n, {
        enabled: n.params.enabled,
        el: t,
        classNames: [],
        slides: [],
        slidesGrid: [],
        snapGrid: [],
        slidesSizesGrid: [],
        isHorizontal() {
          return n.params.direction === "horizontal"
        },
        isVertical() {
          return n.params.direction === "vertical"
        },
        activeIndex: 0,
        realIndex: 0,
        isBeginning: !0,
        isEnd: !1,
        translate: 0,
        previousTranslate: 0,
        progress: 0,
        velocity: 0,
        animating: !1,
        cssOverflowAdjustment() {
          return Math.trunc(this.translate / 2 ** 23) * 2 ** 23
        },
        allowSlideNext: n.params.allowSlideNext,
        allowSlidePrev: n.params.allowSlidePrev,
        touchEventsData: {
          isTouched: void 0,
          isMoved: void 0,
          allowTouchCallbacks: void 0,
          touchStartTime: void 0,
          isScrolling: void 0,
          currentTranslate: void 0,
          startTranslate: void 0,
          allowThresholdMove: void 0,
          focusableElements: n.params.focusableElements,
          lastClickTime: 0,
          clickTimeout: void 0,
          velocities: [],
          allowMomentumBounce: void 0,
          startMoving: void 0,
          pointerId: null,
          touchId: null
        },
        allowClick: !0,
        allowTouchMove: n.params.allowTouchMove,
        touches: {
          startX: 0,
          startY: 0,
          currentX: 0,
          currentY: 0,
          diff: 0
        },
        imagesToLoad: [],
        imagesLoaded: 0
      }), n.emit("_swiper"), n.params.init && n.init(), n
  }
  getDirectionLabel(s) {
    return this.isHorizontal() ? s : {
      width: "height",
      "margin-top": "margin-left",
      "margin-bottom ": "margin-right",
      "margin-left": "margin-top",
      "margin-right": "margin-bottom",
      "padding-left": "padding-top",
      "padding-right": "padding-bottom",
      marginRight: "marginBottom"
    } [s]
  }
  getSlideIndex(s) {
    const {
      slidesEl: t,
      params: i
    } = this, r = N(t, `.${i.slideClass}, swiper-slide`), n = Z(r[0]);
    return Z(s) - n
  }
  getSlideIndexByData(s) {
    return this.getSlideIndex(this.slides.find(t => t.getAttribute("data-swiper-slide-index") * 1 === s))
  }
  getSlideIndexWhenGrid(s) {
    return this.grid && this.params.grid && this.params.grid.rows > 1 && (this.params.grid.fill === "column" ? s = Math.floor(s / this.params.grid.rows) :
      this.params.grid.fill === "row" && (s = s % Math.ceil(this.slides.length / this.params.grid.rows))), s
  }
  recalcSlides() {
    const s = this,
      {
        slidesEl: t,
        params: i
      } = s;
    s.slides = N(t, `.${i.slideClass}, swiper-slide`)
  }
  enable() {
    const s = this;
    s.enabled || (s.enabled = !0, s.params.grabCursor && s.setGrabCursor(), s.emit("enable"))
  }
  disable() {
    const s = this;
    s.enabled && (s.enabled = !1, s.params.grabCursor && s.unsetGrabCursor(), s.emit("disable"))
  }
  setProgress(s, t) {
    const i = this;
    s = Math.min(Math.max(s, 0), 1);
    const r = i.minTranslate(),
      l = (i.maxTranslate() - r) * s + r;
    i.translateTo(l, typeof t > "u" ? 0 : t), i.updateActiveIndex(), i.updateSlidesClasses()
  }
  emitContainerClasses() {
    const s = this;
    if (!s.params._emitClasses || !s.el) return;
    const t = s.el.className.split(" ").filter(i => i.indexOf("swiper") === 0 || i.indexOf(s.params.containerModifierClass) === 0);
    s.emit("_containerClasses", t.join(" "))
  }
  getSlideClasses(s) {
    const t = this;
    return t.destroyed ? "" : s.className.split(" ").filter(i => i.indexOf("swiper-slide") === 0 || i.indexOf(t.params.slideClass) === 0).join(" ")
  }
  emitSlidesClasses() {
    const s = this;
    if (!s.params._emitClasses || !s.el) return;
    const t = [];
    s.slides.forEach(i => {
      const r = s.getSlideClasses(i);
      t.push({
        slideEl: i,
        classNames: r
      }), s.emit("_slideClass", i, r)
    }), s.emit("_slideClasses", t)
  }
  slidesPerViewDynamic(s = "current", t = !1) {
    const i = this,
      {
        params: r,
        slides: n,
        slidesGrid: l,
        slidesSizesGrid: o,
        size: a,
        activeIndex: d
      } = i;
    let m = 1;
    if (typeof r.slidesPerView == "number") return r.slidesPerView;
    if (r.centeredSlides) {
      let c = n[d] ? Math.ceil(n[d].swiperSlideSize) : 0,
        y;
      for (let f = d + 1; f < n.length; f += 1) n[f] && !y && (c += Math.ceil(n[f].swiperSlideSize), m += 1, c > a && (y = !0));
      for (let f = d - 1; f >= 0; f -= 1) n[f] && !y && (c += n[f].swiperSlideSize, m += 1, c > a && (y = !0))
    } else if (s === "current")
      for (let c = d + 1; c < n.length; c += 1)(t ? l[c] + o[c] - l[d] < a : l[c] - l[d] < a) && (m += 1);
    else
      for (let c = d - 1; c >= 0; c -= 1) l[d] - l[c] < a && (m += 1);
    return m
  }
  update() {
    const s = this;
    if (!s || s.destroyed) return;
    const {
      snapGrid: t,
      params: i
    } = s;
    i.breakpoints && s.setBreakpoint(), [...s.el.querySelectorAll('[loading="lazy"]')].forEach(l => {
      l.complete && X(s, l)
    }), s.updateSize(), s.updateSlides(), s.updateProgress(), s.updateSlidesClasses();

    function r() {
      const l = s.rtlTranslate ? s.translate * -1 : s.translate,
        o = Math.min(Math.max(l, s.maxTranslate()), s.minTranslate());
      s.setTranslate(o), s.updateActiveIndex(), s.updateSlidesClasses()
    }
    let n;
    if (i.freeMode && i.freeMode.enabled && !i.cssMode) r(), i.autoHeight && s.updateAutoHeight();
    else {
      if ((i.slidesPerView === "auto" || i.slidesPerView > 1) && s.isEnd && !i.centeredSlides) {
        const l = s.virtual && i.virtual.enabled ? s.virtual.slides : s.slides;
        n = s.slideTo(l.length - 1, 0, !1, !0)
      } else n = s.slideTo(s.activeIndex, 0, !1, !0);
      n || r()
    }
    i.watchOverflow && t !== s.snapGrid && s.checkOverflow(), s.emit("update")
  }
  changeDirection(s, t = !0) {
    const i = this,
      r = i.params.direction;
    return s || (s = r === "horizontal" ? "vertical" : "horizontal"), s === r || s !== "horizontal" && s !== "vertical" || (i.el.classList.remove(
        `${i.params.containerModifierClass}${r}`), i.el.classList.add(`${i.params.containerModifierClass}${s}`), i.emitContainerClasses(), i.params
      .direction = s, i.slides.forEach(n => {
        s === "vertical" ? n.style.width = "" : n.style.height = ""
      }), i.emit("changeDirection"), t && i.update()), i
  }
  changeLanguageDirection(s) {
    const t = this;
    t.rtl && s === "rtl" || !t.rtl && s === "ltr" || (t.rtl = s === "rtl", t.rtlTranslate = t.params.direction === "horizontal" && t.rtl, t.rtl ? (t.el
      .classList.add(`${t.params.containerModifierClass}rtl`), t.el.dir = "rtl") : (t.el.classList.remove(`${t.params.containerModifierClass}rtl`), t.el
      .dir = "ltr"), t.update())
  }
  mount(s) {
    const t = this;
    if (t.mounted) return !0;
    let i = s || t.params.el;
    if (typeof i == "string" && (i = document.querySelector(i)), !i) return !1;
    i.swiper = t, i.parentNode && i.parentNode.host && i.parentNode.host.nodeName === t.params.swiperElementNodeName.toUpperCase() && (t.isElement = !0);
    const r = () => `.${(t.params.wrapperClass||"").trim().split(" ").join(".")}`;
    let l = i && i.shadowRoot && i.shadowRoot.querySelector ? i.shadowRoot.querySelector(r()) : N(i, r())[0];
    return !l && t.params.createElements && (l = Q("div", t.params.wrapperClass), i.append(l), N(i, `.${t.params.slideClass}`).forEach(o => {
      l.append(o)
    })), Object.assign(t, {
      el: i,
      wrapperEl: l,
      slidesEl: t.isElement && !i.parentNode.host.slideSlots ? i.parentNode.host : l,
      hostEl: t.isElement ? i.parentNode.host : i,
      mounted: !0,
      rtl: i.dir.toLowerCase() === "rtl" || q(i, "direction") === "rtl",
      rtlTranslate: t.params.direction === "horizontal" && (i.dir.toLowerCase() === "rtl" || q(i, "direction") === "rtl"),
      wrongRTL: q(l, "display") === "-webkit-box"
    }), !0
  }
  init(s) {
    const t = this;
    if (t.initialized || t.mount(s) === !1) return t;
    t.emit("beforeInit"), t.params.breakpoints && t.setBreakpoint(), t.addClasses(), t.updateSize(), t.updateSlides(), t.params.watchOverflow && t
      .checkOverflow(), t.params.grabCursor && t.enabled && t.setGrabCursor(), t.params.loop && t.virtual && t.params.virtual.enabled ? t.slideTo(t.params
        .initialSlide + t.virtual.slidesBefore, 0, t.params.runCallbacksOnInit, !1, !0) : t.slideTo(t.params.initialSlide, 0, t.params.runCallbacksOnInit, !1,
        !0), t.params.loop && t.loopCreate(void 0, !0), t.attachEvents();
    const r = [...t.el.querySelectorAll('[loading="lazy"]')];
    return t.isElement && r.push(...t.hostEl.querySelectorAll('[loading="lazy"]')), r.forEach(n => {
      n.complete ? X(t, n) : n.addEventListener("load", l => {
        X(t, l.target)
      })
    }), oe(t), t.initialized = !0, oe(t), t.emit("init"), t.emit("afterInit"), t
  }
  destroy(s = !0, t = !0) {
    const i = this,
      {
        params: r,
        el: n,
        wrapperEl: l,
        slides: o
      } = i;
    return typeof i.params > "u" || i.destroyed || (i.emit("beforeDestroy"), i.initialized = !1, i.detachEvents(), r.loop && i.loopDestroy(), t && (i
      .removeClasses(), n && typeof n != "string" && n.removeAttribute("style"), l && l.removeAttribute("style"), o && o.length && o.forEach(a => {
        a.classList.remove(r.slideVisibleClass, r.slideFullyVisibleClass, r.slideActiveClass, r.slideNextClass, r.slidePrevClass), a.removeAttribute(
          "style"), a.removeAttribute("data-swiper-slide-index")
      })), i.emit("destroy"), Object.keys(i.eventsListeners).forEach(a => {
      i.off(a)
    }), s !== !1 && (i.el && typeof i.el != "string" && (i.el.swiper = null), ke(i)), i.destroyed = !0), null
  }
  static extendDefaults(s) {
    $(re, s)
  }
  static get extendedDefaults() {
    return re
  }
  static get defaults() {
    return ge
  }
  static installModule(s) {
    F.prototype.__modules__ || (F.prototype.__modules__ = []);
    const t = F.prototype.__modules__;
    typeof s == "function" && t.indexOf(s) < 0 && t.push(s)
  }
  static use(s) {
    return Array.isArray(s) ? (s.forEach(t => F.installModule(t)), F) : (F.installModule(s), F)
  }
}
Object.keys(ne).forEach(e => {
  Object.keys(ne[e]).forEach(s => {
    F.prototype[s] = ne[e][s]
  })
});
F.use([Re, qe]);

function Le(e, s, t, i) {
  return e.params.createElements && Object.keys(i).forEach(r => {
    if (!t[r] && t.auto === !0) {
      let n = N(e.el, `.${i[r]}`)[0];
      n || (n = Q("div", i[r]), n.className = i[r], e.el.append(n)), t[r] = n, s[r] = n
    }
  }), t
}
const ve =
  '<svg class="swiper-navigation-icon" width="11" height="20" viewBox="0 0 11 20" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M0.38296 20.0762C0.111788 19.805 0.111788 19.3654 0.38296 19.0942L9.19758 10.2796L0.38296 1.46497C0.111788 1.19379 0.111788 0.754138 0.38296 0.482966C0.654131 0.211794 1.09379 0.211794 1.36496 0.482966L10.4341 9.55214C10.8359 9.9539 10.8359 10.6053 10.4341 11.007L1.36496 20.0762C1.09379 20.3474 0.654131 20.3474 0.38296 20.0762Z" fill="currentColor"/></svg>';

function Zt({
  swiper: e,
  extendParams: s,
  on: t,
  emit: i
}) {
  s({
    navigation: {
      nextEl: null,
      prevEl: null,
      addIcons: !0,
      hideOnClick: !1,
      disabledClass: "swiper-button-disabled",
      hiddenClass: "swiper-button-hidden",
      lockClass: "swiper-button-lock",
      navigationDisabledClass: "swiper-navigation-disabled"
    }
  }), e.navigation = {
    nextEl: null,
    prevEl: null,
    arrowSvg: ve
  };

  function r(f) {
    let h;
    return f && typeof f == "string" && e.isElement && (h = e.el.querySelector(f) || e.hostEl.querySelector(f), h) ? h : (f && (typeof f == "string" && (h = [
        ...document.querySelectorAll(f)
      ]), e.params.uniqueNavElements && typeof f == "string" && h && h.length > 1 && e.el.querySelectorAll(f).length === 1 ? h = e.el.querySelector(f) :
      h && h.length === 1 && (h = h[0])), f && !h ? f : h)
  }

  function n(f, h) {
    const g = e.params.navigation;
    f = B(f), f.forEach(b => {
      b && (b.classList[h ? "add" : "remove"](...g.disabledClass.split(" ")), b.tagName === "BUTTON" && (b.disabled = h), e.params.watchOverflow && e
        .enabled && b.classList[e.isLocked ? "add" : "remove"](g.lockClass))
    })
  }

  function l() {
    const {
      nextEl: f,
      prevEl: h
    } = e.navigation;
    if (e.params.loop) {
      n(h, !1), n(f, !1);
      return
    }
    n(h, e.isBeginning && !e.params.rewind), n(f, e.isEnd && !e.params.rewind)
  }

  function o(f) {
    f.preventDefault(), !(e.isBeginning && !e.params.loop && !e.params.rewind) && (e.slidePrev(), i("navigationPrev"))
  }

  function a(f) {
    f.preventDefault(), !(e.isEnd && !e.params.loop && !e.params.rewind) && (e.slideNext(), i("navigationNext"))
  }

  function d() {
    const f = e.params.navigation;
    if (e.params.navigation = Le(e, e.originalParams.navigation, e.params.navigation, {
        nextEl: "swiper-button-next",
        prevEl: "swiper-button-prev"
      }), !(f.nextEl || f.prevEl)) return;
    let h = r(f.nextEl),
      g = r(f.prevEl);
    Object.assign(e.navigation, {
      nextEl: h,
      prevEl: g
    }), h = B(h), g = B(g);
    const b = (u, p) => {
      if (u) {
        if (f.addIcons && u.matches(".swiper-button-next,.swiper-button-prev") && !u.querySelector("svg")) {
          const v = document.createElement("div");
          le(v, ve), u.appendChild(v.querySelector("svg")), v.remove()
        }
        u.addEventListener("click", p === "next" ? a : o)
      }!e.enabled && u && u.classList.add(...f.lockClass.split(" "))
    };
    h.forEach(u => b(u, "next")), g.forEach(u => b(u, "prev"))
  }

  function m() {
    let {
      nextEl: f,
      prevEl: h
    } = e.navigation;
    f = B(f), h = B(h);
    const g = (b, u) => {
      b.removeEventListener("click", u === "next" ? a : o), b.classList.remove(...e.params.navigation.disabledClass.split(" "))
    };
    f.forEach(b => g(b, "next")), h.forEach(b => g(b, "prev"))
  }
  t("init", () => {
    e.params.navigation.enabled === !1 ? y() : (d(), l())
  }), t("toEdge fromEdge lock unlock", () => {
    l()
  }), t("destroy", () => {
    m()
  }), t("enable disable", () => {
    let {
      nextEl: f,
      prevEl: h
    } = e.navigation;
    if (f = B(f), h = B(h), e.enabled) {
      l();
      return
    } [...f, ...h].filter(g => !!g).forEach(g => g.classList.add(e.params.navigation.lockClass))
  }), t("click", (f, h) => {
    let {
      nextEl: g,
      prevEl: b
    } = e.navigation;
    g = B(g), b = B(b);
    const u = h.target;
    let p = b.includes(u) || g.includes(u);
    if (e.isElement && !p) {
      const v = h.path || h.composedPath && h.composedPath();
      v && (p = v.find(S => g.includes(S) || b.includes(S)))
    }
    if (e.params.navigation.hideOnClick && !p) {
      if (e.pagination && e.params.pagination && e.params.pagination.clickable && (e.pagination.el === u || e.pagination.el.contains(u))) return;
      let v;
      g.length ? v = g[0].classList.contains(e.params.navigation.hiddenClass) : b.length && (v = b[0].classList.contains(e.params.navigation.hiddenClass)),
        i(v === !0 ? "navigationShow" : "navigationHide"), [...g, ...b].filter(S => !!S).forEach(S => S.classList.toggle(e.params.navigation.hiddenClass))
    }
  });
  const c = () => {
      e.el.classList.remove(...e.params.navigation.navigationDisabledClass.split(" ")), d(), l()
    },
    y = () => {
      e.el.classList.add(...e.params.navigation.navigationDisabledClass.split(" ")), m()
    };
  Object.assign(e.navigation, {
    enable: c,
    disable: y,
    update: l,
    init: d,
    destroy: m
  })
}

function j(e = "") {
  return `.${e.trim().replace(/([\.:!+\/()[\]#>~*^$|=,'"@{}\\])/g,"\\$1").replace(/ /g,".")}`
}

function Jt({
  swiper: e,
  extendParams: s,
  on: t,
  emit: i
}) {
  const r = "swiper-pagination";
  s({
    pagination: {
      el: null,
      bulletElement: "span",
      clickable: !1,
      hideOnClick: !1,
      renderBullet: null,
      renderProgressbar: null,
      renderFraction: null,
      renderCustom: null,
      progressbarOpposite: !1,
      type: "bullets",
      dynamicBullets: !1,
      dynamicMainBullets: 1,
      formatFractionCurrent: u => u,
      formatFractionTotal: u => u,
      bulletClass: `${r}-bullet`,
      bulletActiveClass: `${r}-bullet-active`,
      modifierClass: `${r}-`,
      currentClass: `${r}-current`,
      totalClass: `${r}-total`,
      hiddenClass: `${r}-hidden`,
      progressbarFillClass: `${r}-progressbar-fill`,
      progressbarOppositeClass: `${r}-progressbar-opposite`,
      clickableClass: `${r}-clickable`,
      lockClass: `${r}-lock`,
      horizontalClass: `${r}-horizontal`,
      verticalClass: `${r}-vertical`,
      paginationDisabledClass: `${r}-disabled`
    }
  }), e.pagination = {
    el: null,
    bullets: []
  };
  let n, l = 0;

  function o() {
    return !e.params.pagination.el || !e.pagination.el || Array.isArray(e.pagination.el) && e.pagination.el.length === 0
  }

  function a(u, p) {
    const {
      bulletActiveClass: v
    } = e.params.pagination;
    u && (u = u[`${p==="prev"?"previous":"next"}ElementSibling`], u && (u.classList.add(`${v}-${p}`), u = u[`${p==="prev"?"previous":"next"}ElementSibling`],
      u && u.classList.add(`${v}-${p}-${p}`)))
  }

  function d(u, p, v) {
    if (u = u % v, p = p % v, p === u + 1) return "next";
    if (p === u - 1) return "previous"
  }

  function m(u) {
    const p = u.target.closest(j(e.params.pagination.bulletClass));
    if (!p) return;
    u.preventDefault();
    const v = Z(p) * e.params.slidesPerGroup;
    if (e.params.loop) {
      if (e.realIndex === v) return;
      const S = d(e.realIndex, v, e.slides.length);
      S === "next" ? e.slideNext() : S === "previous" ? e.slidePrev() : e.slideToLoop(v)
    } else e.slideTo(v)
  }

  function c() {
    const u = e.rtl,
      p = e.params.pagination;
    if (o()) return;
    let v = e.pagination.el;
    v = B(v);
    let S, x;
    const L = e.virtual && e.params.virtual.enabled ? e.virtual.slides.length : e.slides.length,
      P = e.params.loop ? Math.ceil(L / e.params.slidesPerGroup) : e.snapGrid.length;
    if (e.params.loop ? (x = e.previousRealIndex || 0, S = e.params.slidesPerGroup > 1 ? Math.floor(e.realIndex / e.params.slidesPerGroup) : e.realIndex) :
      typeof e.snapIndex < "u" ? (S = e.snapIndex, x = e.previousSnapIndex) : (x = e.previousIndex || 0, S = e.activeIndex || 0), p.type === "bullets" && e
      .pagination.bullets && e.pagination.bullets.length > 0) {
      const T = e.pagination.bullets;
      let A, E, C;
      if (p.dynamicBullets && (n = ae(T[0], e.isHorizontal() ? "width" : "height"), v.forEach(w => {
            w.style[e.isHorizontal() ? "width" : "height"] = `${n*(p.dynamicMainBullets+4)}px`
          }), p.dynamicMainBullets > 1 && x !== void 0 && (l += S - (x || 0), l > p.dynamicMainBullets - 1 ? l = p.dynamicMainBullets - 1 : l < 0 && (l = 0)),
          A = Math.max(S - l, 0), E = A + (Math.min(T.length, p.dynamicMainBullets) - 1), C = (E + A) / 2), T.forEach(w => {
          const I = [...["", "-next", "-next-next", "-prev", "-prev-prev", "-main"].map(k => `${p.bulletActiveClass}${k}`)].map(k => typeof k == "string" && k
            .includes(" ") ? k.split(" ") : k).flat();
          w.classList.remove(...I)
        }), v.length > 1) T.forEach(w => {
        const I = Z(w);
        I === S ? w.classList.add(...p.bulletActiveClass.split(" ")) : e.isElement && w.setAttribute("part", "bullet"), p.dynamicBullets && (I >= A && I <=
          E && w.classList.add(...`${p.bulletActiveClass}-main`.split(" ")), I === A && a(w, "prev"), I === E && a(w, "next"))
      });
      else {
        const w = T[S];
        if (w && w.classList.add(...p.bulletActiveClass.split(" ")), e.isElement && T.forEach((I, k) => {
            I.setAttribute("part", k === S ? "bullet-active" : "bullet")
          }), p.dynamicBullets) {
          const I = T[A],
            k = T[E];
          for (let D = A; D <= E; D += 1) T[D] && T[D].classList.add(...`${p.bulletActiveClass}-main`.split(" "));
          a(I, "prev"), a(k, "next")
        }
      }
      if (p.dynamicBullets) {
        const w = Math.min(T.length, p.dynamicMainBullets + 4),
          I = (n * w - n) / 2 - C * n,
          k = u ? "right" : "left";
        T.forEach(D => {
          D.style[e.isHorizontal() ? k : "top"] = `${I}px`
        })
      }
    }
    v.forEach((T, A) => {
      if (p.type === "fraction" && (T.querySelectorAll(j(p.currentClass)).forEach(E => {
          E.textContent = p.formatFractionCurrent(S + 1)
        }), T.querySelectorAll(j(p.totalClass)).forEach(E => {
          E.textContent = p.formatFractionTotal(P)
        })), p.type === "progressbar") {
        let E;
        p.progressbarOpposite ? E = e.isHorizontal() ? "vertical" : "horizontal" : E = e.isHorizontal() ? "horizontal" : "vertical";
        const C = (S + 1) / P;
        let w = 1,
          I = 1;
        E === "horizontal" ? w = C : I = C, T.querySelectorAll(j(p.progressbarFillClass)).forEach(k => {
          k.style.transform = `translate3d(0,0,0) scaleX(${w}) scaleY(${I})`, k.style.transitionDuration = `${e.params.speed}ms`
        })
      }
      p.type === "custom" && p.renderCustom ? (le(T, p.renderCustom(e, S + 1, P)), A === 0 && i("paginationRender", T)) : (A === 0 && i("paginationRender",
        T), i("paginationUpdate", T)), e.params.watchOverflow && e.enabled && T.classList[e.isLocked ? "add" : "remove"](p.lockClass)
    })
  }

  function y() {
    const u = e.params.pagination;
    if (o()) return;
    const p = e.virtual && e.params.virtual.enabled ? e.virtual.slides.length : e.grid && e.params.grid.rows > 1 ? e.slides.length / Math.ceil(e.params.grid
      .rows) : e.slides.length;
    let v = e.pagination.el;
    v = B(v);
    let S = "";
    if (u.type === "bullets") {
      let x = e.params.loop ? Math.ceil(p / e.params.slidesPerGroup) : e.snapGrid.length;
      e.params.freeMode && e.params.freeMode.enabled && x > p && (x = p);
      for (let L = 0; L < x; L += 1) u.renderBullet ? S += u.renderBullet.call(e, L, u.bulletClass) : S +=
        `<${u.bulletElement} ${e.isElement?'part="bullet"':""} class="${u.bulletClass}"></${u.bulletElement}>`
    }
    u.type === "fraction" && (u.renderFraction ? S = u.renderFraction.call(e, u.currentClass, u.totalClass) : S =
      `<span class="${u.currentClass}"></span> / <span class="${u.totalClass}"></span>`), u.type === "progressbar" && (u.renderProgressbar ? S = u
      .renderProgressbar.call(e, u.progressbarFillClass) : S = `<span class="${u.progressbarFillClass}"></span>`), e.pagination.bullets = [], v.forEach(x => {
      u.type !== "custom" && le(x, S || ""), u.type === "bullets" && e.pagination.bullets.push(...x.querySelectorAll(j(u.bulletClass)))
    }), u.type !== "custom" && i("paginationRender", v[0])
  }

  function f() {
    e.params.pagination = Le(e, e.originalParams.pagination, e.params.pagination, {
      el: "swiper-pagination"
    });
    const u = e.params.pagination;
    if (!u.el) return;
    let p;
    typeof u.el == "string" && e.isElement && (p = e.el.querySelector(u.el)), !p && typeof u.el == "string" && (p = [...document.querySelectorAll(u.el)]), p ||
      (p = u.el), !(!p || p.length === 0) && (e.params.uniqueNavElements && typeof u.el == "string" && Array.isArray(p) && p.length > 1 && (p = [...e.el
        .querySelectorAll(u.el)
      ], p.length > 1 && (p = p.find(v => be(v, ".swiper")[0] === e.el))), Array.isArray(p) && p.length === 1 && (p = p[0]), Object.assign(e.pagination, {
        el: p
      }), p = B(p), p.forEach(v => {
        u.type === "bullets" && u.clickable && v.classList.add(...(u.clickableClass || "").split(" ")), v.classList.add(u.modifierClass + u.type), v
          .classList.add(e.isHorizontal() ? u.horizontalClass : u.verticalClass), u.type === "bullets" && u.dynamicBullets && (v.classList.add(
            `${u.modifierClass}${u.type}-dynamic`), l = 0, u.dynamicMainBullets < 1 && (u.dynamicMainBullets = 1)), u.type === "progressbar" && u
          .progressbarOpposite && v.classList.add(u.progressbarOppositeClass), u.clickable && v.addEventListener("click", m), e.enabled || v.classList.add(u
            .lockClass)
      }))
  }

  function h() {
    const u = e.params.pagination;
    if (o()) return;
    let p = e.pagination.el;
    p && (p = B(p), p.forEach(v => {
      v.classList.remove(u.hiddenClass), v.classList.remove(u.modifierClass + u.type), v.classList.remove(e.isHorizontal() ? u.horizontalClass : u
        .verticalClass), u.clickable && (v.classList.remove(...(u.clickableClass || "").split(" ")), v.removeEventListener("click", m))
    })), e.pagination.bullets && e.pagination.bullets.forEach(v => v.classList.remove(...u.bulletActiveClass.split(" ")))
  }
  t("changeDirection", () => {
    if (!e.pagination || !e.pagination.el) return;
    const u = e.params.pagination;
    let {
      el: p
    } = e.pagination;
    p = B(p), p.forEach(v => {
      v.classList.remove(u.horizontalClass, u.verticalClass), v.classList.add(e.isHorizontal() ? u.horizontalClass : u.verticalClass)
    })
  }), t("init", () => {
    e.params.pagination.enabled === !1 ? b() : (f(), y(), c())
  }), t("activeIndexChange", () => {
    typeof e.snapIndex > "u" && c()
  }), t("snapIndexChange", () => {
    c()
  }), t("snapGridLengthChange", () => {
    y(), c()
  }), t("destroy", () => {
    h()
  }), t("enable disable", () => {
    let {
      el: u
    } = e.pagination;
    u && (u = B(u), u.forEach(p => p.classList[e.enabled ? "remove" : "add"](e.params.pagination.lockClass)))
  }), t("lock unlock", () => {
    c()
  }), t("click", (u, p) => {
    const v = p.target,
      S = B(e.pagination.el);
    if (e.params.pagination.el && e.params.pagination.hideOnClick && S && S.length > 0 && !v.classList.contains(e.params.pagination.bulletClass)) {
      if (e.navigation && (e.navigation.nextEl && v === e.navigation.nextEl || e.navigation.prevEl && v === e.navigation.prevEl)) return;
      const x = S[0].classList.contains(e.params.pagination.hiddenClass);
      i(x === !0 ? "paginationShow" : "paginationHide"), S.forEach(L => L.classList.toggle(e.params.pagination.hiddenClass))
    }
  });
  const g = () => {
      e.el.classList.remove(e.params.pagination.paginationDisabledClass);
      let {
        el: u
      } = e.pagination;
      u && (u = B(u), u.forEach(p => p.classList.remove(e.params.pagination.paginationDisabledClass))), f(), y(), c()
    },
    b = () => {
      e.el.classList.add(e.params.pagination.paginationDisabledClass);
      let {
        el: u
      } = e.pagination;
      u && (u = B(u), u.forEach(p => p.classList.add(e.params.pagination.paginationDisabledClass))), h()
    };
  Object.assign(e.pagination, {
    enable: g,
    disable: b,
    render: y,
    update: c,
    init: f,
    destroy: h
  })
}

function es({
  swiper: e,
  extendParams: s,
  on: t
}) {
  s({
    controller: {
      control: void 0,
      inverse: !1,
      by: "slide"
    }
  }), e.controller = {
    control: void 0
  };

  function i(a, d) {
    const m = (function() {
      let h, g, b;
      return (u, p) => {
        for (g = -1, h = u.length; h - g > 1;) b = h + g >> 1, u[b] <= p ? g = b : h = b;
        return h
      }
    })();
    this.x = a, this.y = d, this.lastIndex = a.length - 1;
    let c, y;
    return this.interpolate = function(h) {
      return h ? (y = m(this.x, h), c = y - 1, (h - this.x[c]) * (this.y[y] - this.y[c]) / (this.x[y] - this.x[c]) + this.y[c]) : 0
    }, this
  }

  function r(a) {
    e.controller.spline = e.params.loop ? new i(e.slidesGrid, a.slidesGrid) : new i(e.snapGrid, a.snapGrid)
  }

  function n(a, d) {
    const m = e.controller.control;
    let c, y;
    const f = e.constructor;

    function h(g) {
      if (g.destroyed) return;
      const b = e.rtlTranslate ? -e.translate : e.translate;
      e.params.controller.by === "slide" && (r(g), y = -e.controller.spline.interpolate(-b)), (!y || e.params.controller.by === "container") && (c = (g
          .maxTranslate() - g.minTranslate()) / (e.maxTranslate() - e.minTranslate()), (Number.isNaN(c) || !Number.isFinite(c)) && (c = 1), y = (b - e
          .minTranslate()) * c + g.minTranslate()), e.params.controller.inverse && (y = g.maxTranslate() - y), g.updateProgress(y), g.setTranslate(y, e), g
        .updateActiveIndex(), g.updateSlidesClasses()
    }
    if (Array.isArray(m))
      for (let g = 0; g < m.length; g += 1) m[g] !== d && m[g] instanceof f && h(m[g]);
    else m instanceof f && d !== m && h(m)
  }

  function l(a, d) {
    const m = e.constructor,
      c = e.controller.control;
    let y;

    function f(h) {
      h.destroyed || (h.setTransition(a, e), a !== 0 && (h.transitionStart(), h.params.autoHeight && ce(() => {
        h.updateAutoHeight()
      }), xe(h.wrapperEl, () => {
        c && h.transitionEnd()
      })))
    }
    if (Array.isArray(c))
      for (y = 0; y < c.length; y += 1) c[y] !== d && c[y] instanceof m && f(c[y]);
    else c instanceof m && d !== c && f(c)
  }

  function o() {
    e.controller.control && e.controller.spline && (e.controller.spline = void 0, delete e.controller.spline)
  }
  t("beforeInit", () => {
    if (typeof window < "u" && (typeof e.params.controller.control == "string" || e.params.controller.control instanceof HTMLElement)) {
      (typeof e.params.controller.control == "string" ? [...document.querySelectorAll(e.params.controller.control)] : [e.params.controller.control]).forEach
        (d => {
          if (e.controller.control || (e.controller.control = []), d && d.swiper) e.controller.control.push(d.swiper);
          else if (d) {
            const m = `${e.params.eventsPrefix}init`,
              c = y => {
                e.controller.control.push(y.detail[0]), e.update(), d.removeEventListener(m, c)
              };
            d.addEventListener(m, c)
          }
        });
      return
    }
    e.controller.control = e.params.controller.control
  }), t("update", () => {
    o()
  }), t("resize", () => {
    o()
  }), t("observerUpdate", () => {
    o()
  }), t("setTranslate", (a, d, m) => {
    !e.controller.control || e.controller.control.destroyed || e.controller.setTranslate(d, m)
  }), t("setTransition", (a, d, m) => {
    !e.controller.control || e.controller.control.destroyed || e.controller.setTransition(d, m)
  }), Object.assign(e.controller, {
    setTranslate: n,
    setTransition: l
  })
}

function ts({
  swiper: e,
  extendParams: s,
  on: t,
  emit: i,
  params: r
}) {
  e.autoplay = {
    running: !1,
    paused: !1,
    timeLeft: 0
  }, s({
    autoplay: {
      enabled: !1,
      delay: 3e3,
      waitForTransition: !0,
      disableOnInteraction: !1,
      stopOnLastSlide: !1,
      reverseDirection: !1,
      pauseOnMouseEnter: !1
    }
  });
  let n, l, o = r && r.autoplay ? r.autoplay.delay : 3e3,
    a = r && r.autoplay ? r.autoplay.delay : 3e3,
    d, m = new Date().getTime(),
    c, y, f, h, g, b;

  function u(O) {
    !e || e.destroyed || !e.wrapperEl || O.target === e.wrapperEl && (e.wrapperEl.removeEventListener("transitionend", u), !(b || O.detail && O.detail
      .bySwiperTouchMove) && A())
  }
  const p = () => {
      if (e.destroyed || !e.autoplay.running) return;
      e.autoplay.paused ? c = !0 : c && (a = d, c = !1);
      const O = e.autoplay.paused ? d : m + a - new Date().getTime();
      e.autoplay.timeLeft = O, i("autoplayTimeLeft", O, O / o), l = requestAnimationFrame(() => {
        p()
      })
    },
    v = () => {
      let O;
      return e.virtual && e.params.virtual.enabled ? O = e.slides.find(z => z.classList.contains("swiper-slide-active")) : O = e.slides[e.activeIndex], O ?
        parseInt(O.getAttribute("data-swiper-autoplay"), 10) : void 0
    },
    S = () => {
      let O = e.params.autoplay.delay;
      const M = v();
      return !Number.isNaN(M) && M > 0 && (O = M), O
    },
    x = O => {
      if (e.destroyed || !e.autoplay.running) return;
      cancelAnimationFrame(l), p();
      let M = O;
      typeof M > "u" && (M = S(), o = M, a = M), d = M;
      const z = e.params.speed,
        G = () => {
          !e || e.destroyed || (e.params.autoplay.reverseDirection ? !e.isBeginning || e.params.loop || e.params.rewind ? (e.slidePrev(z, !0, !0), i(
              "autoplay")) : e.params.autoplay.stopOnLastSlide || (e.slideTo(e.slides.length - 1, z, !0, !0), i("autoplay")) : !e.isEnd || e.params.loop || e
            .params.rewind ? (e.slideNext(z, !0, !0), i("autoplay")) : e.params.autoplay.stopOnLastSlide || (e.slideTo(0, z, !0, !0), i("autoplay")), e.params
            .cssMode && (m = new Date().getTime(), requestAnimationFrame(() => {
              x()
            })))
        };
      return M > 0 ? (clearTimeout(n), n = setTimeout(() => {
        G()
      }, M)) : requestAnimationFrame(() => {
        G()
      }), M
    },
    L = () => {
      m = new Date().getTime(), e.autoplay.running = !0, x(), i("autoplayStart")
    },
    P = () => {
      e.autoplay.running = !1, clearTimeout(n), cancelAnimationFrame(l), i("autoplayStop")
    },
    T = (O, M) => {
      if (e.destroyed || !e.autoplay.running) return;
      clearTimeout(n), O || (g = !0);
      const z = () => {
        i("autoplayPause"), e.params.autoplay.waitForTransition ? e.wrapperEl.addEventListener("transitionend", u) : A()
      };
      if (e.autoplay.paused = !0, M) {
        z();
        return
      }
      d = (d || e.params.autoplay.delay) - (new Date().getTime() - m), !(e.isEnd && d < 0 && !e.params.loop) && (d < 0 && (d = 0), z())
    },
    A = () => {
      e.isEnd && d < 0 && !e.params.loop || e.destroyed || !e.autoplay.running || (m = new Date().getTime(), g ? (g = !1, x(d)) : x(), e.autoplay.paused = !1,
        i("autoplayResume"))
    },
    E = () => {
      if (e.destroyed || !e.autoplay.running) return;
      const O = H();
      O.visibilityState === "hidden" && (g = !0, T(!0)), O.visibilityState === "visible" && A()
    },
    C = O => {
      O.pointerType === "mouse" && (g = !0, b = !0, !(e.animating || e.autoplay.paused) && T(!0))
    },
    w = O => {
      O.pointerType === "mouse" && (b = !1, e.autoplay.paused && A())
    },
    I = () => {
      e.params.autoplay.pauseOnMouseEnter && (e.el.addEventListener("pointerenter", C), e.el.addEventListener("pointerleave", w))
    },
    k = () => {
      e.el && typeof e.el != "string" && (e.el.removeEventListener("pointerenter", C), e.el.removeEventListener("pointerleave", w))
    },
    D = () => {
      H().addEventListener("visibilitychange", E)
    },
    _ = () => {
      H().removeEventListener("visibilitychange", E)
    };
  t("init", () => {
    e.params.autoplay.enabled && (I(), D(), L())
  }), t("destroy", () => {
    k(), _(), e.autoplay.running && P()
  }), t("_freeModeStaticRelease", () => {
    (f || g) && A()
  }), t("_freeModeNoMomentumRelease", () => {
    e.params.autoplay.disableOnInteraction ? P() : T(!0, !0)
  }), t("beforeTransitionStart", (O, M, z) => {
    e.destroyed || !e.autoplay.running || (z || !e.params.autoplay.disableOnInteraction ? T(!0, !0) : P())
  }), t("sliderFirstMove", () => {
    if (!(e.destroyed || !e.autoplay.running)) {
      if (e.params.autoplay.disableOnInteraction) {
        P();
        return
      }
      y = !0, f = !1, g = !1, h = setTimeout(() => {
        g = !0, f = !0, T(!0)
      }, 200)
    }
  }), t("touchEnd", () => {
    if (!(e.destroyed || !e.autoplay.running || !y)) {
      if (clearTimeout(h), clearTimeout(n), e.params.autoplay.disableOnInteraction) {
        f = !1, y = !1;
        return
      }
      f && e.params.cssMode && A(), f = !1, y = !1
    }
  }), t("slideChange", () => {
    e.destroyed || !e.autoplay.running || e.autoplay.paused && (d = S(), o = S())
  }), Object.assign(e.autoplay, {
    start: L,
    stop: P,
    pause: T,
    resume: A
  })
}

function Ut(e) {
  const {
    effect: s,
    swiper: t,
    on: i,
    setTranslate: r,
    setTransition: n,
    overwriteParams: l,
    perspective: o,
    recreateShadows: a,
    getEffectParams: d
  } = e;
  i("beforeInit", () => {
    if (t.params.effect !== s) return;
    t.classNames.push(`${t.params.containerModifierClass}${s}`), o && o() && t.classNames.push(`${t.params.containerModifierClass}3d`);
    const c = l ? l() : {};
    Object.assign(t.params, c), Object.assign(t.originalParams, c)
  }), i("setTranslate _virtualUpdated", () => {
    t.params.effect === s && r()
  }), i("setTransition", (c, y) => {
    t.params.effect === s && n(y)
  }), i("transitionEnd", () => {
    if (t.params.effect === s && a) {
      if (!d || !d().slideShadows) return;
      t.slides.forEach(c => {
        c.querySelectorAll(".swiper-slide-shadow-top, .swiper-slide-shadow-right, .swiper-slide-shadow-bottom, .swiper-slide-shadow-left").forEach(y =>
          y.remove())
      }), a()
    }
  });
  let m;
  i("virtualUpdate", () => {
    t.params.effect === s && (t.slides.length || (m = !0), requestAnimationFrame(() => {
      m && t.slides && t.slides.length && (r(), m = !1)
    }))
  })
}

function Kt(e, s) {
  const t = Te(s);
  return t !== s && (t.style.backfaceVisibility = "hidden", t.style["-webkit-backface-visibility"] = "hidden"), t
}

function Qt({
  swiper: e,
  duration: s,
  transformElements: t,
  allSlides: i
}) {
  const {
    activeIndex: r
  } = e;
  if (e.params.virtualTranslate && s !== 0) {
    let n = !1,
      l;
    l = t, l.forEach(o => {
      xe(o, () => {
        if (n || !e || e.destroyed) return;
        n = !0, e.animating = !1;
        const a = new window.CustomEvent("transitionend", {
          bubbles: !0,
          cancelable: !0
        });
        e.wrapperEl.dispatchEvent(a)
      })
    })
  }
}

function ss({
  swiper: e,
  extendParams: s,
  on: t
}) {
  s({
    fadeEffect: {
      crossFade: !1
    }
  }), Ut({
    effect: "fade",
    swiper: e,
    on: t,
    setTranslate: () => {
      const {
        slides: n
      } = e, l = e.params.fadeEffect;
      for (let o = 0; o < n.length; o += 1) {
        const a = e.slides[o];
        let m = -a.swiperSlideOffset;
        e.params.virtualTranslate || (m -= e.translate);
        let c = 0;
        e.isHorizontal() || (c = m, m = 0);
        const y = e.params.fadeEffect.crossFade ? Math.max(1 - Math.abs(a.progress), 0) : 1 + Math.min(Math.max(a.progress, -1), 0),
          f = Kt(l, a);
        f.style.opacity = y, f.style.transform = `translate3d(${m}px, ${c}px, 0px)`
      }
    },
    setTransition: n => {
      const l = e.slides.map(o => Te(o));
      l.forEach(o => {
        o.style.transitionDuration = `${n}ms`
      }), Qt({
        swiper: e,
        duration: n,
        transformElements: l,
        allSlides: !0
      })
    },
    overwriteParams: () => ({
      slidesPerView: 1,
      slidesPerGroup: 1,
      watchSlidesProgress: !0,
      spaceBetween: 0,
      virtualTranslate: !e.params.cssMode
    })
  })
}
export {
  ts as A, es as C, ss as E, Zt as N, Jt as P, F as S
};