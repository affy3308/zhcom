import {
  p as ae
} from "./Sa9WaGrU.js";
import {
  D as ue,
  O as se,
  v as fe
} from "./DYg5hYBM.js";

function ve(l, u, b = {}) {
  const L = b.maxPoints ?? 60,
    C = b.fadeMs ?? 600,
    z = b.followCursor ?? !0,
    I = b.headGlow ?? !1,
    q = 26,
    p = fe(!1),
    o = [];
  let a = -999,
    f = -999,
    c = !1,
    R = 0,
    x = null,
    g = null,
    w = 1,
    M = null,
    y = null;

  function A() {
    if (!u.value || !l.value) return;
    const e = l.value.getBoundingClientRect();
    w = Math.min(window.devicePixelRatio || 1, 2), u.value.width = Math.floor(e.width * w), u.value.height = Math.floor(e.height * w), u.value.style.width =
      `${e.width}px`, u.value.style.height = `${e.height}px`, g = u.value.getContext("2d"), g?.setTransform(w, 0, 0, w, 0, 0)
  }

  function H(e, t, n, r, i, h) {
    e.save(), e.translate(t, n), e.rotate(i), e.globalAlpha = h, e.beginPath();
    for (let s = 0; s < 8; s++) {
      const d = s * Math.PI / 4,
        v = s % 2 === 0 ? r : r * .18;
      s === 0 ? e.moveTo(Math.cos(d) * v, Math.sin(d) * v) : e.lineTo(Math.cos(d) * v, Math.sin(d) * v)
    }
    e.closePath(), e.fillStyle = "#fff", e.shadowColor = "rgba(255,200,80,1)", e.shadowBlur = r * 4, e.fill(), e.restore()
  }

  function U(e) {
    if (c && a > 0) {
      const n = o[o.length - 1];
      (!n || Math.hypot(a - n.x, f - n.y) > 2) && o.push({
        x: a,
        y: f,
        t: e
      }), o.length > L && o.shift()
    }
    const t = o.filter(n => e - n.t < C);
    return t.length < o.length && (o.length = 0, o.push(...t)), t
  }

  function X(e, t, n, r, i, h) {
    const s = e.createLinearGradient(t.x, t.y, n.x, n.y),
      d = h === 0 ? "220,80,0" : h === 1 ? "255,160,20" : "255,245,180";
    return s.addColorStop(0, `rgba(${d},${r})`), s.addColorStop(1, `rgba(${d},${i})`), s
  }

  function J(e, t, n, r, i) {
    const h = [26, 12, 4],
      s = [.22, .5, .9],
      d = t.length,
      v = t[n - 1],
      m = t[n],
      F = (n - 1) / (d - 1),
      G = n / (d - 1),
      oe = Math.max(0, 1 - (r - v.t) / C),
      le = Math.max(0, 1 - (r - m.t) / C),
      $ = oe * F * s[i],
      k = le * G * s[i],
      re = h[i] * F,
      ie = h[i] * G;
    if (e.beginPath(), e.moveTo(v.x, v.y), n + 1 < d) {
      const W = t[n + 1],
        _ = {
          x: (m.x + W.x) / 2,
          y: (m.y + W.y) / 2
        };
      e.quadraticCurveTo(m.x, m.y, _.x, _.y)
    } else e.lineTo(m.x, m.y);
    e.strokeStyle = X(e, v, m, $, k, i), e.lineWidth = (re + ie) / 2, e.globalAlpha = ($ + k) / 2, e.stroke()
  }

  function Y(e, t, n) {
    if (t.length < 2) return;
    const r = [22, 10, 4];
    for (let i = 0; i < 3; i++) {
      e.save(), e.lineCap = "round", e.lineJoin = "round", e.shadowBlur = r[i], e.shadowColor = i < 2 ? "rgba(255,110,0,0.7)" : "rgba(255,230,120,1)";
      for (let h = 1; h < t.length; h++) J(e, t, h, n, i);
      e.restore()
    }
  }

  function j(e, t) {
    const n = q * t,
      r = e.createRadialGradient(a, f, 0, a, f, n);
    r.addColorStop(0, "rgba(255,110,0,0.55)"), r.addColorStop(.45, "rgba(255,110,0,0.22)"), r.addColorStop(1, "rgba(255,110,0,0)"), e.save(), e.beginPath(), e
      .arc(a, f, n, 0, Math.PI * 2), e.fillStyle = r, e.fill(), e.restore()
  }

  function K(e, t) {
    if (!(c && a > 0)) return;
    const n = 1 + .1 * Math.sin(t * .006);
    I && j(e, n), H(e, a, f, 10 * n, R, .97), e.save(), e.beginPath(), e.arc(a, f, 3, 0, Math.PI * 2), e.fillStyle = "#fff", e.shadowColor =
      "rgba(255,200,80,1)", e.shadowBlur = 12, e.globalAlpha = 1, e.fill(), e.restore()
  }

  function N() {
    if (!g || !u.value) return;
    const e = Date.now(),
      t = U(e);
    g.clearRect(0, 0, u.value.width / w, u.value.height / w), Y(g, t, e), K(g, e)
  }

  function E() {
    R += .022, b.onBeforeRender?.(), N(), x = g && (c || o.length > 0) ? requestAnimationFrame(E) : null
  }

  function P() {
    x === null && (x = requestAnimationFrame(E))
  }

  function T() {
    c = !0, o.length = 0, a = -999, f = -999, P()
  }

  function S() {
    c = !1, a = -999, f = -999, P()
  }

  function O(e) {
    if (!l.value) return;
    const t = l.value.getBoundingClientRect();
    a = e.clientX - t.left, f = e.clientY - t.top
  }

  function B() {
    !l.value || !u.value || typeof window < "u" && ae() || (A(), z && (l.value.addEventListener("mouseenter", T), l.value.addEventListener("mouseleave", S), l
      .value.addEventListener("mousemove", O)), typeof ResizeObserver < "u" && (M = new ResizeObserver(() => A()), M.observe(l.value)), p.value = !0)
  }

  function Q() {
    x !== null && (cancelAnimationFrame(x), x = null), l.value && (l.value.removeEventListener("mouseenter", T), l.value.removeEventListener("mouseleave", S), l
      .value.removeEventListener("mousemove", O)), M?.disconnect(), M = null, o.length = 0, c = !1, p.value = !1
  }

  function V() {
    if (!p.value) {
      if (l.value && u.value) {
        B();
        return
      }
      y = se(() => [l.value, u.value], ([e, t]) => {
        e && t && !p.value && (B(), y?.(), y = null)
      }, {
        immediate: !0
      })
    }
  }

  function D() {
    y?.(), y = null, Q()
  }

  function Z(e, t) {
    p.value && (c = !0, a = e, f = t, P())
  }

  function ee(e, t) {
    p.value && (o.push({
      x: e,
      y: t,
      t: Date.now()
    }), o.length > L && o.shift())
  }

  function te() {
    S()
  }

  function ne(e, t) {
    o.forEach(n => {
      n.x += e, n.y += t
    })
  }
  return ue(D), {
    start: V,
    stop: D,
    moveTo: Z,
    hide: te,
    shiftTrail: ne,
    addTrailPoint: ee
  }
}
export {
  ve as u
};