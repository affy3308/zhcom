import {
  p as g
} from "./Sa9WaGrU.js";
import {
  v as b
} from "./DYg5hYBM.js";
const u = [
  [255, 255, 200],
  [255, 235, 130],
  [255, 200, 60],
  [255, 160, 15],
  [255, 120, 0],
  [255, 255, 255]
];

function v(a) {
  return {
    angleStart: a.angleStart ?? Math.PI * .5 - Math.PI * .4,
    angleSpread: a.angleSpread ?? Math.PI * .8,
    speedMin: a.speedMin ?? 2,
    speedMax: a.speedMax ?? 8,
    brightChance: a.brightChance ?? .28,
    lengthScale: a.lengthScale ?? 1,
    widthScale: a.widthScale ?? 1,
    decayMin: a.decayMin ?? .02,
    decayMax: a.decayMax ?? .052
  }
}

function w(a, o, n) {
  const r = n.angleStart + Math.random() * n.angleSpread,
    e = n.speedMin + Math.random() * (n.speedMax - n.speedMin),
    t = Math.random() < n.brightChance;
  return {
    x: a,
    y: o,
    vx: Math.cos(r) * e,
    vy: Math.sin(r) * e,
    life: 1,
    decay: n.decayMin + Math.random() * (n.decayMax - n.decayMin),
    len: (t ? 8 + Math.random() * 13 : 2 + Math.random() * 6) * n.lengthScale,
    w: (t ? 1.6 : .9) * n.widthScale,
    color: u[Math.floor(Math.random() * u.length)],
    bright: t,
    wobble: (Math.random() - .5) * .25
  }
}

function m(a, o, n, r, e = {}) {
  const t = v(e);
  for (let i = 0; i < r; i++) a.push(w(o, n, t))
}

function x(a, o, n) {
  for (let r = o.length - 1; r >= 0; r--) {
    const e = o[r];
    if (e.vy += .13, e.vx += e.wobble, e.vx *= .97, e.wobble *= .9, e.x += e.vx, e.y += e.vy, e.life -= e.decay, e.life <= 0 || e.y > n + 20) {
      o.splice(r, 1);
      continue
    }
    const t = e.life < .3 ? e.life / .3 : 1,
      i = Math.hypot(e.vx, e.vy),
      h = Math.atan2(e.vy, e.vx),
      s = e.len * e.life * (i / 5),
      M = e.x - Math.cos(h) * s,
      c = e.y - Math.sin(h) * s,
      [S, y, p] = e.color,
      l = a.createLinearGradient(M, c, e.x, e.y);
    l.addColorStop(0, `rgba(${S},${y},${p},0)`), l.addColorStop(1, `rgba(${S},${y},${p},${t})`), a.save(), a.beginPath(), a.moveTo(M, c), a.lineTo(e.x, e.y), a
      .strokeStyle = l, a.lineWidth = e.w * e.life, a.shadowColor = `rgba(255,160,10,${t*.7})`, a.shadowBlur = e.bright ? 9 : 5, a.lineCap = "round", a
    .stroke(), e.bright && (a.beginPath(), a.arc(e.x, e.y, 1.3 * e.life, 0, Math.PI * 2), a.fillStyle = `rgba(255,255,210,${t})`, a.shadowBlur = 7, a.fill()), a
      .restore()
  }
  return o.length > 0
}
const d = b([]),
  k = 30,
  C = 240,
  $ = {
    speedMin: 1.8,
    speedMax: 5,
    decayMin: .022,
    decayMax: .045,
    lengthScale: .95
  };
let f = 0;

function A() {
  function a(o, n, r = 12, e) {
    if (typeof window > "u" || g()) return;
    const t = Date.now();
    t - f < k || d.value.length > C || (f = t, m(d.value, o, n, r, {
      ...$,
      ...e
    }))
  }
  return {
    spawnAt: a,
    sparks: d
  }
}
export {
  m as e, x as t, A as u
};