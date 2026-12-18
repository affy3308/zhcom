function ir(a) {
  if (a === void 0) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
  return a
}

function ta(a, e) {
  a.prototype = Object.create(e.prototype), a.prototype.constructor = a, a.__proto__ = e
}
var bt = {
    autoSleep: 120,
    force3D: "auto",
    nullTargetWarn: 1,
    units: {
      lineHeight: ""
    }
  },
  vi = {
    duration: .5,
    overwrite: !1,
    delay: 0
  },
  Vs, Ye, ae, Dt = 1e8,
  re = 1 / Dt,
  gs = Math.PI * 2,
  Mu = gs / 4,
  Du = 0,
  ra = Math.sqrt,
  Eu = Math.cos,
  Ru = Math.sin,
  Re = function(e) {
    return typeof e == "string"
  },
  de = function(e) {
    return typeof e == "function"
  },
  lr = function(e) {
    return typeof e == "number"
  },
  Us = function(e) {
    return typeof e > "u"
  },
  Zt = function(e) {
    return typeof e == "object"
  },
  ut = function(e) {
    return e !== !1
  },
  Ws = function() {
    return typeof window < "u"
  },
  pn = function(e) {
    return de(e) || Re(e)
  },
  ia = typeof ArrayBuffer == "function" && ArrayBuffer.isView || function() {},
  Ke = Array.isArray,
  ms = /(?:-?\.?\d|\.)+/gi,
  na = /[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,
  fi = /[-+=.]*\d+[.e-]*\d*[a-z%]*/g,
  ts = /[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,
  sa = /[+-]=-?[.\d]+/,
  oa = /[^,'"\[\]\s]+/gi,
  Au = /^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,
  le, Ut, ys, Gs, St = {},
  Yn = {},
  aa, ua = function(e) {
    return (Yn = Ti(e, St)) && ht
  },
  Hs = function(e, t) {
    return console.warn("Invalid property", e, "set to", t, "Missing plugin? gsap.registerPlugin()")
  },
  Ji = function(e, t) {
    return !t && console.warn(e)
  },
  la = function(e, t) {
    return e && (St[e] = t) && Yn && (Yn[e] = t) || St
  },
  en = function() {
    return 0
  },
  Fu = {
    suppressEvents: !0,
    isStart: !0,
    kill: !1
  },
  Mn = {
    suppressEvents: !0,
    kill: !1
  },
  zu = {
    suppressEvents: !0
  },
  qs = {},
  br = [],
  xs = {},
  fa, yt = {},
  rs = {},
  yo = 30,
  Dn = [],
  Ks = "",
  Qs = function(e) {
    var t = e[0],
      r, i;
    if (Zt(t) || de(t) || (e = [e]), !(r = (t._gsap || {}).harness)) {
      for (i = Dn.length; i-- && !Dn[i].targetTest(t););
      r = Dn[i]
    }
    for (i = e.length; i--;) e[i] && (e[i]._gsap || (e[i]._gsap = new Fa(e[i], r))) || e.splice(i, 1);
    return e
  },
  Vr = function(e) {
    return e._gsap || Qs(Et(e))[0]._gsap
  },
  ca = function(e, t, r) {
    return (r = e[t]) && de(r) ? e[t]() : Us(r) && e.getAttribute && e.getAttribute(t) || r
  },
  lt = function(e, t) {
    return (e = e.split(",")).forEach(t) || e
  },
  ye = function(e) {
    return Math.round(e * 1e5) / 1e5 || 0
  },
  Se = function(e) {
    return Math.round(e * 1e7) / 1e7 || 0
  },
  _i = function(e, t) {
    var r = t.charAt(0),
      i = parseFloat(t.substr(2));
    return e = parseFloat(e), r === "+" ? e + i : r === "-" ? e - i : r === "*" ? e * i : e / i
  },
  Lu = function(e, t) {
    for (var r = t.length, i = 0; e.indexOf(t[i]) < 0 && ++i < r;);
    return i < r
  },
  Nn = function() {
    var e = br.length,
      t = br.slice(0),
      r, i;
    for (xs = {}, br.length = 0, r = 0; r < e; r++) i = t[r], i && i._lazy && (i.render(i._lazy[0], i._lazy[1], !0)._lazy = 0)
  },
  Zs = function(e) {
    return !!(e._initted || e._startAt || e.add)
  },
  ha = function(e, t, r, i) {
    br.length && !Ye && Nn(), e.render(t, r, !!(Ye && t < 0 && Zs(e))), br.length && !Ye && Nn()
  },
  _a = function(e) {
    var t = parseFloat(e);
    return (t || t === 0) && (e + "").match(oa).length < 2 ? t : Re(e) ? e.trim() : e
  },
  da = function(e) {
    return e
  },
  Pt = function(e, t) {
    for (var r in t) r in e || (e[r] = t[r]);
    return e
  },
  Iu = function(e) {
    return function(t, r) {
      for (var i in r) i in t || i === "duration" && e || i === "ease" || (t[i] = r[i])
    }
  },
  Ti = function(e, t) {
    for (var r in t) e[r] = t[r];
    return e
  },
  xo = function a(e, t) {
    for (var r in t) r !== "__proto__" && r !== "constructor" && r !== "prototype" && (e[r] = Zt(t[r]) ? a(e[r] || (e[r] = {}), t[r]) : t[r]);
    return e
  },
  Bn = function(e, t) {
    var r = {},
      i;
    for (i in e) i in t || (r[i] = e[i]);
    return r
  },
  Xi = function(e) {
    var t = e.parent || le,
      r = e.keyframes ? Iu(Ke(e.keyframes)) : Pt;
    if (ut(e.inherit))
      for (; t;) r(e, t.vars.defaults), t = t.parent || t._dp;
    return e
  },
  Yu = function(e, t) {
    for (var r = e.length, i = r === t.length; i && r-- && e[r] === t[r];);
    return r < 0
  },
  pa = function(e, t, r, i, n) {
    var s = e[i],
      o;
    if (n)
      for (o = t[n]; s && s[n] > o;) s = s._prev;
    return s ? (t._next = s._next, s._next = t) : (t._next = e[r], e[r] = t), t._next ? t._next._prev = t : e[i] = t, t._prev = s, t.parent = t._dp = e, t
  },
  Qn = function(e, t, r, i) {
    r === void 0 && (r = "_first"), i === void 0 && (i = "_last");
    var n = t._prev,
      s = t._next;
    n ? n._next = s : e[r] === t && (e[r] = s), s ? s._prev = n : e[i] === t && (e[i] = n), t._next = t._prev = t.parent = null
  },
  Cr = function(e, t) {
    e.parent && (!t || e.parent.autoRemoveChildren) && e.parent.remove && e.parent.remove(e), e._act = 0
  },
  Ur = function(e, t) {
    if (e && (!t || t._end > e._dur || t._start < 0))
      for (var r = e; r;) r._dirty = 1, r = r.parent;
    return e
  },
  Nu = function(e) {
    for (var t = e.parent; t && t.parent;) t._dirty = 1, t.totalDuration(), t = t.parent;
    return e
  },
  vs = function(e, t, r, i) {
    return e._startAt && (Ye ? e._startAt.revert(Mn) : e.vars.immediateRender && !e.vars.autoRevert || e._startAt.render(t, !0, i))
  },
  Bu = function a(e) {
    return !e || e._ts && a(e.parent)
  },
  vo = function(e) {
    return e._repeat ? wi(e._tTime, e = e.duration() + e._rDelay) * e : 0
  },
  wi = function(e, t) {
    var r = Math.floor(e = Se(e / t));
    return e && r === e ? r - 1 : r
  },
  Xn = function(e, t) {
    return (e - t._start) * t._ts + (t._ts >= 0 ? 0 : t._dirty ? t.totalDuration() : t._tDur)
  },
  Zn = function(e) {
    return e._end = Se(e._start + (e._tDur / Math.abs(e._ts || e._rts || re) || 0))
  },
  jn = function(e, t) {
    var r = e._dp;
    return r && r.smoothChildTiming && e._ts && (e._start = Se(r._time - (e._ts > 0 ? t / e._ts : ((e._dirty ? e.totalDuration() : e._tDur) - t) / -e._ts)), Zn(
      e), r._dirty || Ur(r, e)), e
  },
  ga = function(e, t) {
    var r;
    if ((t._time || !t._dur && t._initted || t._start < e._time && (t._dur || !t.add)) && (r = Xn(e.rawTime(), t), (!t._dur || cn(0, t.totalDuration(), r) - t
        ._tTime > re) && t.render(r, !0)), Ur(e, t)._dp && e._initted && e._time >= e._dur && e._ts) {
      if (e._dur < e.duration())
        for (r = e; r._dp;) r.rawTime() >= 0 && r.totalTime(r._tTime), r = r._dp;
      e._zTime = -re
    }
  },
  Gt = function(e, t, r, i) {
    return t.parent && Cr(t), t._start = Se((lr(r) ? r : r || e !== le ? Ct(e, r, t) : e._time) + t._delay), t._end = Se(t._start + (t.totalDuration() / Math
        .abs(t.timeScale()) || 0)), pa(e, t, "_first", "_last", e._sort ? "_start" : 0), Ts(t) || (e._recent = t), i || ga(e, t), e._ts < 0 && jn(e, e._tTime),
      e
  },
  ma = function(e, t) {
    return (St.ScrollTrigger || Hs("scrollTrigger", t)) && St.ScrollTrigger.create(t, e)
  },
  ya = function(e, t, r, i, n) {
    if (Js(e, t, n), !e._initted) return 1;
    if (!r && e._pt && !Ye && (e._dur && e.vars.lazy !== !1 || !e._dur && e.vars.lazy) && fa !== vt.frame) return br.push(e), e._lazy = [n, i], 1
  },
  Xu = function a(e) {
    var t = e.parent;
    return t && t._ts && t._initted && !t._lock && (t.rawTime() < 0 || a(t))
  },
  Ts = function(e) {
    var t = e.data;
    return t === "isFromStart" || t === "isStart"
  },
  $u = function(e, t, r, i) {
    var n = e.ratio,
      s = t < 0 || !t && (!e._start && Xu(e) && !(!e._initted && Ts(e)) || (e._ts < 0 || e._dp._ts < 0) && !Ts(e)) ? 0 : 1,
      o = e._rDelay,
      u = 0,
      l, f, _;
    if (o && e._repeat && (u = cn(0, e._tDur, t), f = wi(u, o), e._yoyo && f & 1 && (s = 1 - s), f !== wi(e._tTime, o) && (n = 1 - s, e.vars.repeatRefresh && e
        ._initted && e.invalidate())), s !== n || Ye || i || e._zTime === re || !t && e._zTime) {
      if (!e._initted && ya(e, t, i, r, u)) return;
      for (_ = e._zTime, e._zTime = t || (r ? re : 0), r || (r = t && !_), e.ratio = s, e._from && (s = 1 - s), e._time = 0, e._tTime = u, l = e._pt; l;) l.r(s,
        l.d), l = l._next;
      t < 0 && vs(e, t, r, !0), e._onUpdate && !r && wt(e, "onUpdate"), u && e._repeat && !r && e.parent && wt(e, "onRepeat"), (t >= e._tDur || t < 0) && e
        .ratio === s && (s && Cr(e, 1), !r && !Ye && (wt(e, s ? "onComplete" : "onReverseComplete", !0), e._prom && e._prom()))
    } else e._zTime || (e._zTime = t)
  },
  Vu = function(e, t, r) {
    var i;
    if (r > t)
      for (i = e._first; i && i._start <= r;) {
        if (i.data === "isPause" && i._start > t) return i;
        i = i._next
      } else
        for (i = e._last; i && i._start >= r;) {
          if (i.data === "isPause" && i._start < t) return i;
          i = i._prev
        }
  },
  bi = function(e, t, r, i) {
    var n = e._repeat,
      s = Se(t) || 0,
      o = e._tTime / e._tDur;
    return o && !i && (e._time *= s / e._dur), e._dur = s, e._tDur = n ? n < 0 ? 1e10 : Se(s * (n + 1) + e._rDelay * n) : s, o > 0 && !i && jn(e, e._tTime = e
      ._tDur * o), e.parent && Zn(e), r || Ur(e.parent, e), e
  },
  To = function(e) {
    return e instanceof Le ? Ur(e) : bi(e, e._dur)
  },
  Uu = {
    _start: 0,
    endTime: en,
    totalDuration: en
  },
  Ct = function a(e, t, r) {
    var i = e.labels,
      n = e._recent || Uu,
      s = e.duration() >= Dt ? n.endTime(!1) : e._dur,
      o, u, l;
    return Re(t) && (isNaN(t) || t in i) ? (u = t.charAt(0), l = t.substr(-1) === "%", o = t.indexOf("="), u === "<" || u === ">" ? (o >= 0 && (t = t.replace(
        /=/, "")), (u === "<" ? n._start : n.endTime(n._repeat >= 0)) + (parseFloat(t.substr(1)) || 0) * (l ? (o < 0 ? n : r).totalDuration() / 100 : 1)) :
      o < 0 ? (t in i || (i[t] = s), i[t]) : (u = parseFloat(t.charAt(o - 1) + t.substr(o + 1)), l && r && (u = u / 100 * (Ke(r) ? r[0] : r).totalDuration()),
        o > 1 ? a(e, t.substr(0, o - 1), r) + u : s + u)) : t == null ? s : +t
  },
  $i = function(e, t, r) {
    var i = lr(t[1]),
      n = (i ? 2 : 1) + (e < 2 ? 0 : 1),
      s = t[n],
      o, u;
    if (i && (s.duration = t[1]), s.parent = r, e) {
      for (o = s, u = r; u && !("immediateRender" in o);) o = u.vars.defaults || {}, u = ut(u.vars.inherit) && u.parent;
      s.immediateRender = ut(o.immediateRender), e < 2 ? s.runBackwards = 1 : s.startAt = t[n - 1]
    }
    return new xe(t[0], s, t[n + 1])
  },
  Dr = function(e, t) {
    return e || e === 0 ? t(e) : t
  },
  cn = function(e, t, r) {
    return r < e ? e : r > t ? t : r
  },
  Ge = function(e, t) {
    return !Re(e) || !(t = Au.exec(e)) ? "" : t[1]
  },
  Wu = function(e, t, r) {
    return Dr(r, function(i) {
      return cn(e, t, i)
    })
  },
  ws = [].slice,
  xa = function(e, t) {
    return e && Zt(e) && "length" in e && (!t && !e.length || e.length - 1 in e && Zt(e[0])) && !e.nodeType && e !== Ut
  },
  Gu = function(e, t, r) {
    return r === void 0 && (r = []), e.forEach(function(i) {
      var n;
      return Re(i) && !t || xa(i, 1) ? (n = r).push.apply(n, Et(i)) : r.push(i)
    }) || r
  },
  Et = function(e, t, r) {
    return ae && !t && ae.selector ? ae.selector(e) : Re(e) && !r && (ys || !Si()) ? ws.call((t || Gs).querySelectorAll(e), 0) : Ke(e) ? Gu(e, r) : xa(e) ? ws
      .call(e, 0) : e ? [e] : []
  },
  bs = function(e) {
    return e = Et(e)[0] || Ji("Invalid scope") || {},
      function(t) {
        var r = e.current || e.nativeElement || e;
        return Et(t, r.querySelectorAll ? r : r === e ? Ji("Invalid scope") || Gs.createElement("div") : e)
      }
  },
  va = function(e) {
    return e.sort(function() {
      return .5 - Math.random()
    })
  },
  Ta = function(e) {
    if (de(e)) return e;
    var t = Zt(e) ? e : {
        each: e
      },
      r = Wr(t.ease),
      i = t.from || 0,
      n = parseFloat(t.base) || 0,
      s = {},
      o = i > 0 && i < 1,
      u = isNaN(i) || o,
      l = t.axis,
      f = i,
      _ = i;
    return Re(i) ? f = _ = {
        center: .5,
        edges: .5,
        end: 1
      } [i] || 0 : !o && u && (f = i[0], _ = i[1]),
      function(d, c, p) {
        var h = (p || t).length,
          m = s[h],
          w, T, S, x, b, k, v, O, P;
        if (!m) {
          if (P = t.grid === "auto" ? 0 : (t.grid || [1, Dt])[1], !P) {
            for (v = -Dt; v < (v = p[P++].getBoundingClientRect().left) && P < h;);
            P < h && P--
          }
          for (m = s[h] = [], w = u ? Math.min(P, h) * f - .5 : i % P, T = P === Dt ? 0 : u ? h * _ / P - .5 : i / P | 0, v = 0, O = Dt, k = 0; k < h; k++) S =
            k % P - w, x = T - (k / P | 0), m[k] = b = l ? Math.abs(l === "y" ? x : S) : ra(S * S + x * x), b > v && (v = b), b < O && (O = b);
          i === "random" && va(m), m.max = v - O, m.min = O, m.v = h = (parseFloat(t.amount) || parseFloat(t.each) * (P > h ? h - 1 : l ? l === "y" ? h / P :
            P : Math.max(P, h / P)) || 0) * (i === "edges" ? -1 : 1), m.b = h < 0 ? n - h : n, m.u = Ge(t.amount || t.each) || 0, r = r && h < 0 ? Ea(r) : r
        }
        return h = (m[d] - m.min) / m.max || 0, Se(m.b + (r ? r(h) : h) * m.v) + m.u
      }
  },
  Ss = function(e) {
    var t = Math.pow(10, ((e + "").split(".")[1] || "").length);
    return function(r) {
      var i = Se(Math.round(parseFloat(r) / e) * e * t);
      return (i - i % 1) / t + (lr(r) ? 0 : Ge(r))
    }
  },
  wa = function(e, t) {
    var r = Ke(e),
      i, n;
    return !r && Zt(e) && (i = r = e.radius || Dt, e.values ? (e = Et(e.values), (n = !lr(e[0])) && (i *= i)) : e = Ss(e.increment)), Dr(t, r ? de(e) ?
      function(s) {
        return n = e(s), Math.abs(n - s) <= i ? n : s
      } : function(s) {
        for (var o = parseFloat(n ? s.x : s), u = parseFloat(n ? s.y : 0), l = Dt, f = 0, _ = e.length, d, c; _--;) n ? (d = e[_].x - o, c = e[_].y - u, d =
          d * d + c * c) : d = Math.abs(e[_] - o), d < l && (l = d, f = _);
        return f = !i || l <= i ? e[f] : s, n || f === s || lr(s) ? f : f + Ge(s)
      } : Ss(e))
  },
  ba = function(e, t, r, i) {
    return Dr(Ke(e) ? !t : r === !0 ? !!(r = 0) : !i, function() {
      return Ke(e) ? e[~~(Math.random() * e.length)] : (r = r || 1e-5) && (i = r < 1 ? Math.pow(10, (r + "").length - 2) : 1) && Math.floor(Math.round((e -
        r / 2 + Math.random() * (t - e + r * .99)) / r) * r * i) / i
    })
  },
  Hu = function() {
    for (var e = arguments.length, t = new Array(e), r = 0; r < e; r++) t[r] = arguments[r];
    return function(i) {
      return t.reduce(function(n, s) {
        return s(n)
      }, i)
    }
  },
  qu = function(e, t) {
    return function(r) {
      return e(parseFloat(r)) + (t || Ge(r))
    }
  },
  Ku = function(e, t, r) {
    return Pa(e, t, 0, 1, r)
  },
  Sa = function(e, t, r) {
    return Dr(r, function(i) {
      return e[~~t(i)]
    })
  },
  Qu = function a(e, t, r) {
    var i = t - e;
    return Ke(e) ? Sa(e, a(0, e.length), t) : Dr(r, function(n) {
      return (i + (n - e) % i) % i + e
    })
  },
  Zu = function a(e, t, r) {
    var i = t - e,
      n = i * 2;
    return Ke(e) ? Sa(e, a(0, e.length - 1), t) : Dr(r, function(s) {
      return s = (n + (s - e) % n) % n || 0, e + (s > i ? n - s : s)
    })
  },
  tn = function(e) {
    for (var t = 0, r = "", i, n, s, o; ~(i = e.indexOf("random(", t));) s = e.indexOf(")", i), o = e.charAt(i + 7) === "[", n = e.substr(i + 7, s - i - 7)
      .match(o ? oa : ms), r += e.substr(t, i - t) + ba(o ? n : +n[0], o ? 0 : +n[1], +n[2] || 1e-5), t = s + 1;
    return r + e.substr(t, e.length - t)
  },
  Pa = function(e, t, r, i, n) {
    var s = t - e,
      o = i - r;
    return Dr(n, function(u) {
      return r + ((u - e) / s * o || 0)
    })
  },
  ju = function a(e, t, r, i) {
    var n = isNaN(e + t) ? 0 : function(c) {
      return (1 - c) * e + c * t
    };
    if (!n) {
      var s = Re(e),
        o = {},
        u, l, f, _, d;
      if (r === !0 && (i = 1) && (r = null), s) e = {
        p: e
      }, t = {
        p: t
      };
      else if (Ke(e) && !Ke(t)) {
        for (f = [], _ = e.length, d = _ - 2, l = 1; l < _; l++) f.push(a(e[l - 1], e[l]));
        _--, n = function(p) {
          p *= _;
          var h = Math.min(d, ~~p);
          return f[h](p - h)
        }, r = t
      } else i || (e = Ti(Ke(e) ? [] : {}, e));
      if (!f) {
        for (u in t) js.call(o, e, u, "get", t[u]);
        n = function(p) {
          return ro(p, o) || (s ? e.p : e)
        }
      }
    }
    return Dr(r, n)
  },
  wo = function(e, t, r) {
    var i = e.labels,
      n = Dt,
      s, o, u;
    for (s in i) o = i[s] - t, o < 0 == !!r && o && n > (o = Math.abs(o)) && (u = s, n = o);
    return u
  },
  wt = function(e, t, r) {
    var i = e.vars,
      n = i[t],
      s = ae,
      o = e._ctx,
      u, l, f;
    if (n) return u = i[t + "Params"], l = i.callbackScope || e, r && br.length && Nn(), o && (ae = o), f = u ? n.apply(l, u) : n.call(l), ae = s, f
  },
  Fi = function(e) {
    return Cr(e), e.scrollTrigger && e.scrollTrigger.kill(!!Ye), e.progress() < 1 && wt(e, "onInterrupt"), e
  },
  ci, ka = [],
  Ca = function(e) {
    if (e)
      if (e = !e.name && e.default || e, Ws() || e.headless) {
        var t = e.name,
          r = de(e),
          i = t && !r && e.init ? function() {
            this._props = []
          } : e,
          n = {
            init: en,
            render: ro,
            add: js,
            kill: dl,
            modifier: _l,
            rawVars: 0
          },
          s = {
            targetTest: 0,
            get: 0,
            getSetter: to,
            aliases: {},
            register: 0
          };
        if (Si(), e !== i) {
          if (yt[t]) return;
          Pt(i, Pt(Bn(e, n), s)), Ti(i.prototype, Ti(n, Bn(e, s))), yt[i.prop = t] = i, e.targetTest && (Dn.push(i), qs[t] = 1), t = (t === "css" ? "CSS" : t
            .charAt(0).toUpperCase() + t.substr(1)) + "Plugin"
        }
        la(t, i), e.register && e.register(ht, i, ft)
      } else ka.push(e)
  },
  te = 255,
  zi = {
    aqua: [0, te, te],
    lime: [0, te, 0],
    silver: [192, 192, 192],
    black: [0, 0, 0],
    maroon: [128, 0, 0],
    teal: [0, 128, 128],
    blue: [0, 0, te],
    navy: [0, 0, 128],
    white: [te, te, te],
    olive: [128, 128, 0],
    yellow: [te, te, 0],
    orange: [te, 165, 0],
    gray: [128, 128, 128],
    purple: [128, 0, 128],
    green: [0, 128, 0],
    red: [te, 0, 0],
    pink: [te, 192, 203],
    cyan: [0, te, te],
    transparent: [te, te, te, 0]
  },
  is = function(e, t, r) {
    return e += e < 0 ? 1 : e > 1 ? -1 : 0, (e * 6 < 1 ? t + (r - t) * e * 6 : e < .5 ? r : e * 3 < 2 ? t + (r - t) * (2 / 3 - e) * 6 : t) * te + .5 | 0
  },
  Oa = function(e, t, r) {
    var i = e ? lr(e) ? [e >> 16, e >> 8 & te, e & te] : 0 : zi.black,
      n, s, o, u, l, f, _, d, c, p;
    if (!i) {
      if (e.substr(-1) === "," && (e = e.substr(0, e.length - 1)), zi[e]) i = zi[e];
      else if (e.charAt(0) === "#") {
        if (e.length < 6 && (n = e.charAt(1), s = e.charAt(2), o = e.charAt(3), e = "#" + n + n + s + s + o + o + (e.length === 5 ? e.charAt(4) + e.charAt(4) :
            "")), e.length === 9) return i = parseInt(e.substr(1, 6), 16), [i >> 16, i >> 8 & te, i & te, parseInt(e.substr(7), 16) / 255];
        e = parseInt(e.substr(1), 16), i = [e >> 16, e >> 8 & te, e & te]
      } else if (e.substr(0, 3) === "hsl") {
        if (i = p = e.match(ms), !t) u = +i[0] % 360 / 360, l = +i[1] / 100, f = +i[2] / 100, s = f <= .5 ? f * (l + 1) : f + l - f * l, n = f * 2 - s, i
          .length > 3 && (i[3] *= 1), i[0] = is(u + 1 / 3, n, s), i[1] = is(u, n, s), i[2] = is(u - 1 / 3, n, s);
        else if (~e.indexOf("=")) return i = e.match(na), r && i.length < 4 && (i[3] = 1), i
      } else i = e.match(ms) || zi.transparent;
      i = i.map(Number)
    }
    return t && !p && (n = i[0] / te, s = i[1] / te, o = i[2] / te, _ = Math.max(n, s, o), d = Math.min(n, s, o), f = (_ + d) / 2, _ === d ? u = l = 0 : (c =
        _ - d, l = f > .5 ? c / (2 - _ - d) : c / (_ + d), u = _ === n ? (s - o) / c + (s < o ? 6 : 0) : _ === s ? (o - n) / c + 2 : (n - s) / c + 4, u *= 60
        ), i[0] = ~~(u + .5), i[1] = ~~(l * 100 + .5), i[2] = ~~(f * 100 + .5)), r && i.length < 4 && (i[3] = 1), i
  },
  Ma = function(e) {
    var t = [],
      r = [],
      i = -1;
    return e.split(Sr).forEach(function(n) {
      var s = n.match(fi) || [];
      t.push.apply(t, s), r.push(i += s.length + 1)
    }), t.c = r, t
  },
  bo = function(e, t, r) {
    var i = "",
      n = (e + i).match(Sr),
      s = t ? "hsla(" : "rgba(",
      o = 0,
      u, l, f, _;
    if (!n) return e;
    if (n = n.map(function(d) {
        return (d = Oa(d, t, 1)) && s + (t ? d[0] + "," + d[1] + "%," + d[2] + "%," + d[3] : d.join(",")) + ")"
      }), r && (f = Ma(e), u = r.c, u.join(i) !== f.c.join(i)))
      for (l = e.replace(Sr, "1").split(fi), _ = l.length - 1; o < _; o++) i += l[o] + (~u.indexOf(o) ? n.shift() || s + "0,0,0,0)" : (f.length ? f : n.length ?
        n : r).shift());
    if (!l)
      for (l = e.split(Sr), _ = l.length - 1; o < _; o++) i += l[o] + n[o];
    return i + l[_]
  },
  Sr = (function() {
    var a = "(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",
      e;
    for (e in zi) a += "|" + e + "\\b";
    return new RegExp(a + ")", "gi")
  })(),
  Ju = /hsl[a]?\(/,
  Da = function(e) {
    var t = e.join(" "),
      r;
    if (Sr.lastIndex = 0, Sr.test(t)) return r = Ju.test(t), e[1] = bo(e[1], r), e[0] = bo(e[0], r, Ma(e[1])), !0
  },
  rn, vt = (function() {
    var a = Date.now,
      e = 500,
      t = 33,
      r = a(),
      i = r,
      n = 1e3 / 240,
      s = n,
      o = [],
      u, l, f, _, d, c, p = function h(m) {
        var w = a() - i,
          T = m === !0,
          S, x, b, k;
        if ((w > e || w < 0) && (r += w - t), i += w, b = i - r, S = b - s, (S > 0 || T) && (k = ++_.frame, d = b - _.time * 1e3, _.time = b = b / 1e3, s +=
            S + (S >= n ? 4 : n - S), x = 1), T || (u = l(h)), x)
          for (c = 0; c < o.length; c++) o[c](b, d, k, m)
      };
    return _ = {
      time: 0,
      frame: 0,
      tick: function() {
        p(!0)
      },
      deltaRatio: function(m) {
        return d / (1e3 / (m || 60))
      },
      wake: function() {
        aa && (!ys && Ws() && (Ut = ys = window, Gs = Ut.document || {}, St.gsap = ht, (Ut.gsapVersions || (Ut.gsapVersions = [])).push(ht.version), ua(
            Yn || Ut.GreenSockGlobals || !Ut.gsap && Ut || {}), ka.forEach(Ca)), f = typeof requestAnimationFrame < "u" && requestAnimationFrame, u && _
          .sleep(), l = f || function(m) {
            return setTimeout(m, s - _.time * 1e3 + 1 | 0)
          }, rn = 1, p(2))
      },
      sleep: function() {
        (f ? cancelAnimationFrame : clearTimeout)(u), rn = 0, l = en
      },
      lagSmoothing: function(m, w) {
        e = m || 1 / 0, t = Math.min(w || 33, e)
      },
      fps: function(m) {
        n = 1e3 / (m || 240), s = _.time * 1e3 + n
      },
      add: function(m, w, T) {
        var S = w ? function(x, b, k, v) {
          m(x, b, k, v), _.remove(S)
        } : m;
        return _.remove(m), o[T ? "unshift" : "push"](S), Si(), S
      },
      remove: function(m, w) {
        ~(w = o.indexOf(m)) && o.splice(w, 1) && c >= w && c--
      },
      _listeners: o
    }, _
  })(),
  Si = function() {
    return !rn && vt.wake()
  },
  q = {},
  el = /^[\d.\-M][\d.\-,\s]/,
  tl = /["']/g,
  rl = function(e) {
    for (var t = {}, r = e.substr(1, e.length - 3).split(":"), i = r[0], n = 1, s = r.length, o, u, l; n < s; n++) u = r[n], o = n !== s - 1 ? u.lastIndexOf(
      ",") : u.length, l = u.substr(0, o), t[i] = isNaN(l) ? l.replace(tl, "").trim() : +l, i = u.substr(o + 1).trim();
    return t
  },
  il = function(e) {
    var t = e.indexOf("(") + 1,
      r = e.indexOf(")"),
      i = e.indexOf("(", t);
    return e.substring(t, ~i && i < r ? e.indexOf(")", r + 1) : r)
  },
  nl = function(e) {
    var t = (e + "").split("("),
      r = q[t[0]];
    return r && t.length > 1 && r.config ? r.config.apply(null, ~e.indexOf("{") ? [rl(t[1])] : il(e).split(",").map(_a)) : q._CE && el.test(e) ? q._CE("", e) :
      r
  },
  Ea = function(e) {
    return function(t) {
      return 1 - e(1 - t)
    }
  },
  Ra = function a(e, t) {
    for (var r = e._first, i; r;) r instanceof Le ? a(r, t) : r.vars.yoyoEase && (!r._yoyo || !r._repeat) && r._yoyo !== t && (r.timeline ? a(r.timeline, t) : (
      i = r._ease, r._ease = r._yEase, r._yEase = i, r._yoyo = t)), r = r._next
  },
  Wr = function(e, t) {
    return e && (de(e) ? e : q[e] || nl(e)) || t
  },
  ti = function(e, t, r, i) {
    r === void 0 && (r = function(u) {
      return 1 - t(1 - u)
    }), i === void 0 && (i = function(u) {
      return u < .5 ? t(u * 2) / 2 : 1 - t((1 - u) * 2) / 2
    });
    var n = {
        easeIn: t,
        easeOut: r,
        easeInOut: i
      },
      s;
    return lt(e, function(o) {
      q[o] = St[o] = n, q[s = o.toLowerCase()] = r;
      for (var u in n) q[s + (u === "easeIn" ? ".in" : u === "easeOut" ? ".out" : ".inOut")] = q[o + "." + u] = n[u]
    }), n
  },
  Aa = function(e) {
    return function(t) {
      return t < .5 ? (1 - e(1 - t * 2)) / 2 : .5 + e((t - .5) * 2) / 2
    }
  },
  ns = function a(e, t, r) {
    var i = t >= 1 ? t : 1,
      n = (r || (e ? .3 : .45)) / (t < 1 ? t : 1),
      s = n / gs * (Math.asin(1 / i) || 0),
      o = function(f) {
        return f === 1 ? 1 : i * Math.pow(2, -10 * f) * Ru((f - s) * n) + 1
      },
      u = e === "out" ? o : e === "in" ? function(l) {
        return 1 - o(1 - l)
      } : Aa(o);
    return n = gs / n, u.config = function(l, f) {
      return a(e, l, f)
    }, u
  },
  ss = function a(e, t) {
    t === void 0 && (t = 1.70158);
    var r = function(s) {
        return s ? --s * s * ((t + 1) * s + t) + 1 : 0
      },
      i = e === "out" ? r : e === "in" ? function(n) {
        return 1 - r(1 - n)
      } : Aa(r);
    return i.config = function(n) {
      return a(e, n)
    }, i
  };
lt("Linear,Quad,Cubic,Quart,Quint,Strong", function(a, e) {
  var t = e < 5 ? e + 1 : e;
  ti(a + ",Power" + (t - 1), e ? function(r) {
    return Math.pow(r, t)
  } : function(r) {
    return r
  }, function(r) {
    return 1 - Math.pow(1 - r, t)
  }, function(r) {
    return r < .5 ? Math.pow(r * 2, t) / 2 : 1 - Math.pow((1 - r) * 2, t) / 2
  })
});
q.Linear.easeNone = q.none = q.Linear.easeIn;
ti("Elastic", ns("in"), ns("out"), ns());
(function(a, e) {
  var t = 1 / e,
    r = 2 * t,
    i = 2.5 * t,
    n = function(o) {
      return o < t ? a * o * o : o < r ? a * Math.pow(o - 1.5 / e, 2) + .75 : o < i ? a * (o -= 2.25 / e) * o + .9375 : a * Math.pow(o - 2.625 / e, 2) +
        .984375
    };
  ti("Bounce", function(s) {
    return 1 - n(1 - s)
  }, n)
})(7.5625, 2.75);
ti("Expo", function(a) {
  return Math.pow(2, 10 * (a - 1)) * a + a * a * a * a * a * a * (1 - a)
});
ti("Circ", function(a) {
  return -(ra(1 - a * a) - 1)
});
ti("Sine", function(a) {
  return a === 1 ? 1 : -Eu(a * Mu) + 1
});
ti("Back", ss("in"), ss("out"), ss());
q.SteppedEase = q.steps = St.SteppedEase = {
  config: function(e, t) {
    e === void 0 && (e = 1);
    var r = 1 / e,
      i = e + (t ? 0 : 1),
      n = t ? 1 : 0,
      s = 1 - re;
    return function(o) {
      return ((i * cn(0, s, o) | 0) + n) * r
    }
  }
};
vi.ease = q["quad.out"];
lt("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt", function(a) {
  return Ks += a + "," + a + "Params,"
});
var Fa = function(e, t) {
    this.id = Du++, e._gsap = this, this.target = e, this.harness = t, this.get = t ? t.get : ca, this.set = t ? t.getSetter : to
  },
  nn = (function() {
    function a(t) {
      this.vars = t, this._delay = +t.delay || 0, (this._repeat = t.repeat === 1 / 0 ? -2 : t.repeat || 0) && (this._rDelay = t.repeatDelay || 0, this
          ._yoyo = !!t.yoyo || !!t.yoyoEase), this._ts = 1, bi(this, +t.duration, 1, 1), this.data = t.data, ae && (this._ctx = ae, ae.data.push(this)), rn ||
        vt.wake()
    }
    var e = a.prototype;
    return e.delay = function(r) {
      return r || r === 0 ? (this.parent && this.parent.smoothChildTiming && this.startTime(this._start + r - this._delay), this._delay = r, this) : this
        ._delay
    }, e.duration = function(r) {
      return arguments.length ? this.totalDuration(this._repeat > 0 ? r + (r + this._rDelay) * this._repeat : r) : this.totalDuration() && this._dur
    }, e.totalDuration = function(r) {
      return arguments.length ? (this._dirty = 0, bi(this, this._repeat < 0 ? r : (r - this._repeat * this._rDelay) / (this._repeat + 1))) : this._tDur
    }, e.totalTime = function(r, i) {
      if (Si(), !arguments.length) return this._tTime;
      var n = this._dp;
      if (n && n.smoothChildTiming && this._ts) {
        for (jn(this, r), !n._dp || n.parent || ga(n, this); n && n.parent;) n.parent._time !== n._start + (n._ts >= 0 ? n._tTime / n._ts : (n
          .totalDuration() - n._tTime) / -n._ts) && n.totalTime(n._tTime, !0), n = n.parent;
        !this.parent && this._dp.autoRemoveChildren && (this._ts > 0 && r < this._tDur || this._ts < 0 && r > 0 || !this._tDur && !r) && Gt(this._dp, this,
          this._start - this._delay)
      }
      return (this._tTime !== r || !this._dur && !i || this._initted && Math.abs(this._zTime) === re || !r && !this._initted && (this.add || this
        ._ptLookup)) && (this._ts || (this._pTime = r), ha(this, r, i)), this
    }, e.time = function(r, i) {
      return arguments.length ? this.totalTime(Math.min(this.totalDuration(), r + vo(this)) % (this._dur + this._rDelay) || (r ? this._dur : 0), i) : this
        ._time
    }, e.totalProgress = function(r, i) {
      return arguments.length ? this.totalTime(this.totalDuration() * r, i) : this.totalDuration() ? Math.min(1, this._tTime / this._tDur) : this
      .rawTime() >= 0 && this._initted ? 1 : 0
    }, e.progress = function(r, i) {
      return arguments.length ? this.totalTime(this.duration() * (this._yoyo && !(this.iteration() & 1) ? 1 - r : r) + vo(this), i) : this.duration() ? Math
        .min(1, this._time / this._dur) : this.rawTime() > 0 ? 1 : 0
    }, e.iteration = function(r, i) {
      var n = this.duration() + this._rDelay;
      return arguments.length ? this.totalTime(this._time + (r - 1) * n, i) : this._repeat ? wi(this._tTime, n) + 1 : 1
    }, e.timeScale = function(r, i) {
      if (!arguments.length) return this._rts === -re ? 0 : this._rts;
      if (this._rts === r) return this;
      var n = this.parent && this._ts ? Xn(this.parent._time, this) : this._tTime;
      return this._rts = +r || 0, this._ts = this._ps || r === -re ? 0 : this._rts, this.totalTime(cn(-Math.abs(this._delay), this.totalDuration(), n),
        i !== !1), Zn(this), Nu(this)
    }, e.paused = function(r) {
      return arguments.length ? (this._ps !== r && (this._ps = r, r ? (this._pTime = this._tTime || Math.max(-this._delay, this.rawTime()), this._ts = this
        ._act = 0) : (Si(), this._ts = this._rts, this.totalTime(this.parent && !this.parent.smoothChildTiming ? this.rawTime() : this._tTime || this
        ._pTime, this.progress() === 1 && Math.abs(this._zTime) !== re && (this._tTime -= re)))), this) : this._ps
    }, e.startTime = function(r) {
      if (arguments.length) {
        this._start = r;
        var i = this.parent || this._dp;
        return i && (i._sort || !this.parent) && Gt(i, this, r - this._delay), this
      }
      return this._start
    }, e.endTime = function(r) {
      return this._start + (ut(r) ? this.totalDuration() : this.duration()) / Math.abs(this._ts || 1)
    }, e.rawTime = function(r) {
      var i = this.parent || this._dp;
      return i ? r && (!this._ts || this._repeat && this._time && this.totalProgress() < 1) ? this._tTime % (this._dur + this._rDelay) : this._ts ? Xn(i
        .rawTime(r), this) : this._tTime : this._tTime
    }, e.revert = function(r) {
      r === void 0 && (r = zu);
      var i = Ye;
      return Ye = r, Zs(this) && (this.timeline && this.timeline.revert(r), this.totalTime(-.01, r.suppressEvents)), this.data !== "nested" && r.kill !== !
        1 && this.kill(), Ye = i, this
    }, e.globalTime = function(r) {
      for (var i = this, n = arguments.length ? r : i.rawTime(); i;) n = i._start + n / (Math.abs(i._ts) || 1), i = i._dp;
      return !this.parent && this._sat ? this._sat.globalTime(r) : n
    }, e.repeat = function(r) {
      return arguments.length ? (this._repeat = r === 1 / 0 ? -2 : r, To(this)) : this._repeat === -2 ? 1 / 0 : this._repeat
    }, e.repeatDelay = function(r) {
      if (arguments.length) {
        var i = this._time;
        return this._rDelay = r, To(this), i ? this.time(i) : this
      }
      return this._rDelay
    }, e.yoyo = function(r) {
      return arguments.length ? (this._yoyo = r, this) : this._yoyo
    }, e.seek = function(r, i) {
      return this.totalTime(Ct(this, r), ut(i))
    }, e.restart = function(r, i) {
      return this.play().totalTime(r ? -this._delay : 0, ut(i)), this._dur || (this._zTime = -re), this
    }, e.play = function(r, i) {
      return r != null && this.seek(r, i), this.reversed(!1).paused(!1)
    }, e.reverse = function(r, i) {
      return r != null && this.seek(r || this.totalDuration(), i), this.reversed(!0).paused(!1)
    }, e.pause = function(r, i) {
      return r != null && this.seek(r, i), this.paused(!0)
    }, e.resume = function() {
      return this.paused(!1)
    }, e.reversed = function(r) {
      return arguments.length ? (!!r !== this.reversed() && this.timeScale(-this._rts || (r ? -re : 0)), this) : this._rts < 0
    }, e.invalidate = function() {
      return this._initted = this._act = 0, this._zTime = -re, this
    }, e.isActive = function() {
      var r = this.parent || this._dp,
        i = this._start,
        n;
      return !!(!r || this._ts && this._initted && r.isActive() && (n = r.rawTime(!0)) >= i && n < this.endTime(!0) - re)
    }, e.eventCallback = function(r, i, n) {
      var s = this.vars;
      return arguments.length > 1 ? (i ? (s[r] = i, n && (s[r + "Params"] = n), r === "onUpdate" && (this._onUpdate = i)) : delete s[r], this) : s[r]
    }, e.then = function(r) {
      var i = this;
      return new Promise(function(n) {
        var s = de(r) ? r : da,
          o = function() {
            var l = i.then;
            i.then = null, de(s) && (s = s(i)) && (s.then || s === i) && (i.then = l), n(s), i.then = l
          };
        i._initted && i.totalProgress() === 1 && i._ts >= 0 || !i._tTime && i._ts < 0 ? o() : i._prom = o
      })
    }, e.kill = function() {
      Fi(this)
    }, a
  })();
Pt(nn.prototype, {
  _time: 0,
  _start: 0,
  _end: 0,
  _tTime: 0,
  _tDur: 0,
  _dirty: 0,
  _repeat: 0,
  _yoyo: !1,
  parent: null,
  _initted: !1,
  _rDelay: 0,
  _ts: 1,
  _dp: 0,
  ratio: 0,
  _zTime: -re,
  _prom: 0,
  _ps: !1,
  _rts: 1
});
var Le = (function(a) {
  ta(e, a);

  function e(r, i) {
    var n;
    return r === void 0 && (r = {}), n = a.call(this, r) || this, n.labels = {}, n.smoothChildTiming = !!r.smoothChildTiming, n.autoRemoveChildren = !!r
      .autoRemoveChildren, n._sort = ut(r.sortChildren), le && Gt(r.parent || le, ir(n), i), r.reversed && n.reverse(), r.paused && n.paused(!0), r
      .scrollTrigger && ma(ir(n), r.scrollTrigger), n
  }
  var t = e.prototype;
  return t.to = function(i, n, s) {
    return $i(0, arguments, this), this
  }, t.from = function(i, n, s) {
    return $i(1, arguments, this), this
  }, t.fromTo = function(i, n, s, o) {
    return $i(2, arguments, this), this
  }, t.set = function(i, n, s) {
    return n.duration = 0, n.parent = this, Xi(n).repeatDelay || (n.repeat = 0), n.immediateRender = !!n.immediateRender, new xe(i, n, Ct(this, s), 1),
      this
  }, t.call = function(i, n, s) {
    return Gt(this, xe.delayedCall(0, i, n), s)
  }, t.staggerTo = function(i, n, s, o, u, l, f) {
    return s.duration = n, s.stagger = s.stagger || o, s.onComplete = l, s.onCompleteParams = f, s.parent = this, new xe(i, s, Ct(this, u)), this
  }, t.staggerFrom = function(i, n, s, o, u, l, f) {
    return s.runBackwards = 1, Xi(s).immediateRender = ut(s.immediateRender), this.staggerTo(i, n, s, o, u, l, f)
  }, t.staggerFromTo = function(i, n, s, o, u, l, f, _) {
    return o.startAt = s, Xi(o).immediateRender = ut(o.immediateRender), this.staggerTo(i, n, o, u, l, f, _)
  }, t.render = function(i, n, s) {
    var o = this._time,
      u = this._dirty ? this.totalDuration() : this._tDur,
      l = this._dur,
      f = i <= 0 ? 0 : Se(i),
      _ = this._zTime < 0 != i < 0 && (this._initted || !l),
      d, c, p, h, m, w, T, S, x, b, k, v;
    if (this !== le && f > u && i >= 0 && (f = u), f !== this._tTime || s || _) {
      if (o !== this._time && l && (f += this._time - o, i += this._time - o), d = f, x = this._start, S = this._ts, w = !S, _ && (l || (o = this._zTime),
          (i || !n) && (this._zTime = i)), this._repeat) {
        if (k = this._yoyo, m = l + this._rDelay, this._repeat < -1 && i < 0) return this.totalTime(m * 100 + i, n, s);
        if (d = Se(f % m), f === u ? (h = this._repeat, d = l) : (b = Se(f / m), h = ~~b, h && h === b && (d = l, h--), d > l && (d = l)), b = wi(this
            ._tTime, m), !o && this._tTime && b !== h && this._tTime - b * m - this._dur <= 0 && (b = h), k && h & 1 && (d = l - d, v = 1), h !== b && !
          this._lock) {
          var O = k && b & 1,
            P = O === (k && h & 1);
          if (h < b && (O = !O), o = O ? 0 : f % l ? l : f, this._lock = 1, this.render(o || (v ? 0 : Se(h * m)), n, !l)._lock = 0, this._tTime = f, !n &&
            this.parent && wt(this, "onRepeat"), this.vars.repeatRefresh && !v && (this.invalidate()._lock = 1), o && o !== this._time || w !== !this
            ._ts || this.vars.onRepeat && !this.parent && !this._act) return this;
          if (l = this._dur, u = this._tDur, P && (this._lock = 2, o = O ? l : -1e-4, this.render(o, !0), this.vars.repeatRefresh && !v && this
              .invalidate()), this._lock = 0, !this._ts && !w) return this;
          Ra(this, v)
        }
      }
      if (this._hasPause && !this._forcing && this._lock < 2 && (T = Vu(this, Se(o), Se(d)), T && (f -= d - (d = T._start))), this._tTime = f, this
        ._time = d, this._act = !S, this._initted || (this._onUpdate = this.vars.onUpdate, this._initted = 1, this._zTime = i, o = 0), !o && f && !n && !
        b && (wt(this, "onStart"), this._tTime !== f)) return this;
      if (d >= o && i >= 0)
        for (c = this._first; c;) {
          if (p = c._next, (c._act || d >= c._start) && c._ts && T !== c) {
            if (c.parent !== this) return this.render(i, n, s);
            if (c.render(c._ts > 0 ? (d - c._start) * c._ts : (c._dirty ? c.totalDuration() : c._tDur) + (d - c._start) * c._ts, n, s), d !== this
              ._time || !this._ts && !w) {
              T = 0, p && (f += this._zTime = -re);
              break
            }
          }
          c = p
        } else {
          c = this._last;
          for (var C = i < 0 ? i : d; c;) {
            if (p = c._prev, (c._act || C <= c._end) && c._ts && T !== c) {
              if (c.parent !== this) return this.render(i, n, s);
              if (c.render(c._ts > 0 ? (C - c._start) * c._ts : (c._dirty ? c.totalDuration() : c._tDur) + (C - c._start) * c._ts, n, s || Ye && Zs(c)),
                d !== this._time || !this._ts && !w) {
                T = 0, p && (f += this._zTime = C ? -re : re);
                break
              }
            }
            c = p
          }
        }
      if (T && !n && (this.pause(), T.render(d >= o ? 0 : -re)._zTime = d >= o ? 1 : -1, this._ts)) return this._start = x, Zn(this), this.render(i, n,
      s);
      this._onUpdate && !n && wt(this, "onUpdate", !0), (f === u && this._tTime >= this.totalDuration() || !f && o) && (x === this._start || Math.abs(
        S) !== Math.abs(this._ts)) && (this._lock || ((i || !l) && (f === u && this._ts > 0 || !f && this._ts < 0) && Cr(this, 1), !n && !(i < 0 && !
        o) && (f || o || !u) && (wt(this, f === u && i >= 0 ? "onComplete" : "onReverseComplete", !0), this._prom && !(f < u && this.timeScale() >
          0) && this._prom())))
    }
    return this
  }, t.add = function(i, n) {
    var s = this;
    if (lr(n) || (n = Ct(this, n, i)), !(i instanceof nn)) {
      if (Ke(i)) return i.forEach(function(o) {
        return s.add(o, n)
      }), this;
      if (Re(i)) return this.addLabel(i, n);
      if (de(i)) i = xe.delayedCall(0, i);
      else return this
    }
    return this !== i ? Gt(this, i, n) : this
  }, t.getChildren = function(i, n, s, o) {
    i === void 0 && (i = !0), n === void 0 && (n = !0), s === void 0 && (s = !0), o === void 0 && (o = -Dt);
    for (var u = [], l = this._first; l;) l._start >= o && (l instanceof xe ? n && u.push(l) : (s && u.push(l), i && u.push.apply(u, l.getChildren(!0, n,
      s)))), l = l._next;
    return u
  }, t.getById = function(i) {
    for (var n = this.getChildren(1, 1, 1), s = n.length; s--;)
      if (n[s].vars.id === i) return n[s]
  }, t.remove = function(i) {
    return Re(i) ? this.removeLabel(i) : de(i) ? this.killTweensOf(i) : (i.parent === this && Qn(this, i), i === this._recent && (this._recent = this
      ._last), Ur(this))
  }, t.totalTime = function(i, n) {
    return arguments.length ? (this._forcing = 1, !this._dp && this._ts && (this._start = Se(vt.time - (this._ts > 0 ? i / this._ts : (this
    .totalDuration() - i) / -this._ts))), a.prototype.totalTime.call(this, i, n), this._forcing = 0, this) : this._tTime
  }, t.addLabel = function(i, n) {
    return this.labels[i] = Ct(this, n), this
  }, t.removeLabel = function(i) {
    return delete this.labels[i], this
  }, t.addPause = function(i, n, s) {
    var o = xe.delayedCall(0, n || en, s);
    return o.data = "isPause", this._hasPause = 1, Gt(this, o, Ct(this, i))
  }, t.removePause = function(i) {
    var n = this._first;
    for (i = Ct(this, i); n;) n._start === i && n.data === "isPause" && Cr(n), n = n._next
  }, t.killTweensOf = function(i, n, s) {
    for (var o = this.getTweensOf(i, s), u = o.length; u--;) yr !== o[u] && o[u].kill(i, n);
    return this
  }, t.getTweensOf = function(i, n) {
    for (var s = [], o = Et(i), u = this._first, l = lr(n), f; u;) u instanceof xe ? Lu(u._targets, o) && (l ? (!yr || u._initted && u._ts) && u
      .globalTime(0) <= n && u.globalTime(u.totalDuration()) > n : !n || u.isActive()) && s.push(u) : (f = u.getTweensOf(o, n)).length && s.push.apply(
      s, f), u = u._next;
    return s
  }, t.tweenTo = function(i, n) {
    n = n || {};
    var s = this,
      o = Ct(s, i),
      u = n,
      l = u.startAt,
      f = u.onStart,
      _ = u.onStartParams,
      d = u.immediateRender,
      c, p = xe.to(s, Pt({
        ease: n.ease || "none",
        lazy: !1,
        immediateRender: !1,
        time: o,
        overwrite: "auto",
        duration: n.duration || Math.abs((o - (l && "time" in l ? l.time : s._time)) / s.timeScale()) || re,
        onStart: function() {
          if (s.pause(), !c) {
            var m = n.duration || Math.abs((o - (l && "time" in l ? l.time : s._time)) / s.timeScale());
            p._dur !== m && bi(p, m, 0, 1).render(p._time, !0, !0), c = 1
          }
          f && f.apply(p, _ || [])
        }
      }, n));
    return d ? p.render(0) : p
  }, t.tweenFromTo = function(i, n, s) {
    return this.tweenTo(n, Pt({
      startAt: {
        time: Ct(this, i)
      }
    }, s))
  }, t.recent = function() {
    return this._recent
  }, t.nextLabel = function(i) {
    return i === void 0 && (i = this._time), wo(this, Ct(this, i))
  }, t.previousLabel = function(i) {
    return i === void 0 && (i = this._time), wo(this, Ct(this, i), 1)
  }, t.currentLabel = function(i) {
    return arguments.length ? this.seek(i, !0) : this.previousLabel(this._time + re)
  }, t.shiftChildren = function(i, n, s) {
    s === void 0 && (s = 0);
    for (var o = this._first, u = this.labels, l; o;) o._start >= s && (o._start += i, o._end += i), o = o._next;
    if (n)
      for (l in u) u[l] >= s && (u[l] += i);
    return Ur(this)
  }, t.invalidate = function(i) {
    var n = this._first;
    for (this._lock = 0; n;) n.invalidate(i), n = n._next;
    return a.prototype.invalidate.call(this, i)
  }, t.clear = function(i) {
    i === void 0 && (i = !0);
    for (var n = this._first, s; n;) s = n._next, this.remove(n), n = s;
    return this._dp && (this._time = this._tTime = this._pTime = 0), i && (this.labels = {}), Ur(this)
  }, t.totalDuration = function(i) {
    var n = 0,
      s = this,
      o = s._last,
      u = Dt,
      l, f, _;
    if (arguments.length) return s.timeScale((s._repeat < 0 ? s.duration() : s.totalDuration()) / (s.reversed() ? -i : i));
    if (s._dirty) {
      for (_ = s.parent; o;) l = o._prev, o._dirty && o.totalDuration(), f = o._start, f > u && s._sort && o._ts && !s._lock ? (s._lock = 1, Gt(s, o, f -
        o._delay, 1)._lock = 0) : u = f, f < 0 && o._ts && (n -= f, (!_ && !s._dp || _ && _.smoothChildTiming) && (s._start += f / s._ts, s._time -= f,
        s._tTime -= f), s.shiftChildren(-f, !1, -1 / 0), u = 0), o._end > n && o._ts && (n = o._end), o = l;
      bi(s, s === le && s._time > n ? s._time : n, 1, 1), s._dirty = 0
    }
    return s._tDur
  }, e.updateRoot = function(i) {
    if (le._ts && (ha(le, Xn(i, le)), fa = vt.frame), vt.frame >= yo) {
      yo += bt.autoSleep || 120;
      var n = le._first;
      if ((!n || !n._ts) && bt.autoSleep && vt._listeners.length < 2) {
        for (; n && !n._ts;) n = n._next;
        n || vt.sleep()
      }
    }
  }, e
})(nn);
Pt(Le.prototype, {
  _lock: 0,
  _hasPause: 0,
  _forcing: 0
});
var sl = function(e, t, r, i, n, s, o) {
    var u = new ft(this._pt, e, t, 0, 1, Ba, null, n),
      l = 0,
      f = 0,
      _, d, c, p, h, m, w, T;
    for (u.b = r, u.e = i, r += "", i += "", (w = ~i.indexOf("random(")) && (i = tn(i)), s && (T = [r, i], s(T, e, t), r = T[0], i = T[1]), d = r.match(ts) ||
      []; _ = ts.exec(i);) p = _[0], h = i.substring(l, _.index), c ? c = (c + 1) % 5 : h.substr(-5) === "rgba(" && (c = 1), p !== d[f++] && (m = parseFloat(d[
      f - 1]) || 0, u._pt = {
      _next: u._pt,
      p: h || f === 1 ? h : ",",
      s: m,
      c: p.charAt(1) === "=" ? _i(m, p) - m : parseFloat(p) - m,
      m: c && c < 4 ? Math.round : 0
    }, l = ts.lastIndex);
    return u.c = l < i.length ? i.substring(l, i.length) : "", u.fp = o, (sa.test(i) || w) && (u.e = 0), this._pt = u, u
  },
  js = function(e, t, r, i, n, s, o, u, l, f) {
    de(i) && (i = i(n || 0, e, s));
    var _ = e[t],
      d = r !== "get" ? r : de(_) ? l ? e[t.indexOf("set") || !de(e["get" + t.substr(3)]) ? t : "get" + t.substr(3)](l) : e[t]() : _,
      c = de(_) ? l ? fl : Ya : eo,
      p;
    if (Re(i) && (~i.indexOf("random(") && (i = tn(i)), i.charAt(1) === "=" && (p = _i(d, i) + (Ge(d) || 0), (p || p === 0) && (i = p))), !f || d !== i || Ps)
      return !isNaN(d * i) && i !== "" ? (p = new ft(this._pt, e, t, +d || 0, i - (d || 0), typeof _ == "boolean" ? hl : Na, 0, c), l && (p.fp = l), o && p
        .modifier(o, this, e), this._pt = p) : (!_ && !(t in e) && Hs(t, i), sl.call(this, e, t, d, i, c, u || bt.stringFilter, l))
  },
  ol = function(e, t, r, i, n) {
    if (de(e) && (e = Vi(e, n, t, r, i)), !Zt(e) || e.style && e.nodeType || Ke(e) || ia(e)) return Re(e) ? Vi(e, n, t, r, i) : e;
    var s = {},
      o;
    for (o in e) s[o] = Vi(e[o], n, t, r, i);
    return s
  },
  za = function(e, t, r, i, n, s) {
    var o, u, l, f;
    if (yt[e] && (o = new yt[e]).init(n, o.rawVars ? t[e] : ol(t[e], i, n, s, r), r, i, s) !== !1 && (r._pt = u = new ft(r._pt, n, e, 0, 1, o.render, o, 0, o
        .priority), r !== ci))
      for (l = r._ptLookup[r._targets.indexOf(n)], f = o._props.length; f--;) l[o._props[f]] = u;
    return o
  },
  yr, Ps, Js = function a(e, t, r) {
    var i = e.vars,
      n = i.ease,
      s = i.startAt,
      o = i.immediateRender,
      u = i.lazy,
      l = i.onUpdate,
      f = i.runBackwards,
      _ = i.yoyoEase,
      d = i.keyframes,
      c = i.autoRevert,
      p = e._dur,
      h = e._startAt,
      m = e._targets,
      w = e.parent,
      T = w && w.data === "nested" ? w.vars.targets : m,
      S = e._overwrite === "auto" && !Vs,
      x = e.timeline,
      b, k, v, O, P, C, z, M, U, $, K, W, F;
    if (x && (!d || !n) && (n = "none"), e._ease = Wr(n, vi.ease), e._yEase = _ ? Ea(Wr(_ === !0 ? n : _, vi.ease)) : 0, _ && e._yoyo && !e._repeat && (_ = e
        ._yEase, e._yEase = e._ease, e._ease = _), e._from = !x && !!i.runBackwards, !x || d && !i.stagger) {
      if (M = m[0] ? Vr(m[0]).harness : 0, W = M && i[M.prop], b = Bn(i, qs), h && (h._zTime < 0 && h.progress(1), t < 0 && f && o && !c ? h.render(-1, !0) : h
          .revert(f && p ? Mn : Fu), h._lazy = 0), s) {
        if (Cr(e._startAt = xe.set(m, Pt({
            data: "isStart",
            overwrite: !1,
            parent: w,
            immediateRender: !0,
            lazy: !h && ut(u),
            startAt: null,
            delay: 0,
            onUpdate: l && function() {
              return wt(e, "onUpdate")
            },
            stagger: 0
          }, s))), e._startAt._dp = 0, e._startAt._sat = e, t < 0 && (Ye || !o && !c) && e._startAt.revert(Mn), o && p && t <= 0 && r <= 0) {
          t && (e._zTime = t);
          return
        }
      } else if (f && p && !h) {
        if (t && (o = !1), v = Pt({
            overwrite: !1,
            data: "isFromStart",
            lazy: o && !h && ut(u),
            immediateRender: o,
            stagger: 0,
            parent: w
          }, b), W && (v[M.prop] = W), Cr(e._startAt = xe.set(m, v)), e._startAt._dp = 0, e._startAt._sat = e, t < 0 && (Ye ? e._startAt.revert(Mn) : e._startAt
            .render(-1, !0)), e._zTime = t, !o) a(e._startAt, re, re);
        else if (!t) return
      }
      for (e._pt = e._ptCache = 0, u = p && ut(u) || u && !p, k = 0; k < m.length; k++) {
        if (P = m[k], z = P._gsap || Qs(m)[k]._gsap, e._ptLookup[k] = $ = {}, xs[z.id] && br.length && Nn(), K = T === m ? k : T.indexOf(P), M && (U = new M)
          .init(P, W || b, e, K, T) !== !1 && (e._pt = O = new ft(e._pt, P, U.name, 0, 1, U.render, U, 0, U.priority), U._props.forEach(function(Z) {
            $[Z] = O
          }), U.priority && (C = 1)), !M || W)
          for (v in b) yt[v] && (U = za(v, b, e, K, P, T)) ? U.priority && (C = 1) : $[v] = O = js.call(e, P, v, "get", b[v], K, T, 0, i.stringFilter);
        e._op && e._op[k] && e.kill(P, e._op[k]), S && e._pt && (yr = e, le.killTweensOf(P, $, e.globalTime(t)), F = !e.parent, yr = 0), e._pt && u && (xs[z
          .id] = 1)
      }
      C && Xa(e), e._onInit && e._onInit(e)
    }
    e._onUpdate = l, e._initted = (!e._op || e._pt) && !F, d && t <= 0 && x.render(Dt, !0, !0)
  },
  al = function(e, t, r, i, n, s, o, u) {
    var l = (e._pt && e._ptCache || (e._ptCache = {}))[t],
      f, _, d, c;
    if (!l)
      for (l = e._ptCache[t] = [], d = e._ptLookup, c = e._targets.length; c--;) {
        if (f = d[c][t], f && f.d && f.d._pt)
          for (f = f.d._pt; f && f.p !== t && f.fp !== t;) f = f._next;
        if (!f) return Ps = 1, e.vars[t] = "+=0", Js(e, o), Ps = 0, u ? Ji(t + " not eligible for reset") : 1;
        l.push(f)
      }
    for (c = l.length; c--;) _ = l[c], f = _._pt || _, f.s = (i || i === 0) && !n ? i : f.s + (i || 0) + s * f.c, f.c = r - f.s, _.e && (_.e = ye(r) + Ge(_.e)),
      _.b && (_.b = f.s + Ge(_.b))
  },
  ul = function(e, t) {
    var r = e[0] ? Vr(e[0]).harness : 0,
      i = r && r.aliases,
      n, s, o, u;
    if (!i) return t;
    n = Ti({}, t);
    for (s in i)
      if (s in n)
        for (u = i[s].split(","), o = u.length; o--;) n[u[o]] = n[s];
    return n
  },
  ll = function(e, t, r, i) {
    var n = t.ease || i || "power1.inOut",
      s, o;
    if (Ke(t)) o = r[e] || (r[e] = []), t.forEach(function(u, l) {
      return o.push({
        t: l / (t.length - 1) * 100,
        v: u,
        e: n
      })
    });
    else
      for (s in t) o = r[s] || (r[s] = []), s === "ease" || o.push({
        t: parseFloat(e),
        v: t[s],
        e: n
      })
  },
  Vi = function(e, t, r, i, n) {
    return de(e) ? e.call(t, r, i, n) : Re(e) && ~e.indexOf("random(") ? tn(e) : e
  },
  La = Ks + "repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,autoRevert",
  Ia = {};
lt(La + ",id,stagger,delay,duration,paused,scrollTrigger", function(a) {
  return Ia[a] = 1
});
var xe = (function(a) {
  ta(e, a);

  function e(r, i, n, s) {
    var o;
    typeof i == "number" && (n.duration = i, i = n, n = null), o = a.call(this, s ? i : Xi(i)) || this;
    var u = o.vars,
      l = u.duration,
      f = u.delay,
      _ = u.immediateRender,
      d = u.stagger,
      c = u.overwrite,
      p = u.keyframes,
      h = u.defaults,
      m = u.scrollTrigger,
      w = u.yoyoEase,
      T = i.parent || le,
      S = (Ke(r) || ia(r) ? lr(r[0]) : "length" in i) ? [r] : Et(r),
      x, b, k, v, O, P, C, z;
    if (o._targets = S.length ? Qs(S) : Ji("GSAP target " + r + " not found. https://gsap.com", !bt.nullTargetWarn) || [], o._ptLookup = [], o._overwrite =
      c, p || d || pn(l) || pn(f)) {
      if (i = o.vars, x = o.timeline = new Le({
          data: "nested",
          defaults: h || {},
          targets: T && T.data === "nested" ? T.vars.targets : S
        }), x.kill(), x.parent = x._dp = ir(o), x._start = 0, d || pn(l) || pn(f)) {
        if (v = S.length, C = d && Ta(d), Zt(d))
          for (O in d) ~La.indexOf(O) && (z || (z = {}), z[O] = d[O]);
        for (b = 0; b < v; b++) k = Bn(i, Ia), k.stagger = 0, w && (k.yoyoEase = w), z && Ti(k, z), P = S[b], k.duration = +Vi(l, ir(o), b, P, S), k.delay =
          (+Vi(f, ir(o), b, P, S) || 0) - o._delay, !d && v === 1 && k.delay && (o._delay = f = k.delay, o._start += f, k.delay = 0), x.to(P, k, C ? C(b, P,
            S) : 0), x._ease = q.none;
        x.duration() ? l = f = 0 : o.timeline = 0
      } else if (p) {
        Xi(Pt(x.vars.defaults, {
          ease: "none"
        })), x._ease = Wr(p.ease || i.ease || "none");
        var M = 0,
          U, $, K;
        if (Ke(p)) p.forEach(function(W) {
          return x.to(S, W, ">")
        }), x.duration();
        else {
          k = {};
          for (O in p) O === "ease" || O === "easeEach" || ll(O, p[O], k, p.easeEach);
          for (O in k)
            for (U = k[O].sort(function(W, F) {
                return W.t - F.t
              }), M = 0, b = 0; b < U.length; b++) $ = U[b], K = {
              ease: $.e,
              duration: ($.t - (b ? U[b - 1].t : 0)) / 100 * l
            }, K[O] = $.v, x.to(S, K, M), M += K.duration;
          x.duration() < l && x.to({}, {
            duration: l - x.duration()
          })
        }
      }
      l || o.duration(l = x.duration())
    } else o.timeline = 0;
    return c === !0 && !Vs && (yr = ir(o), le.killTweensOf(S), yr = 0), Gt(T, ir(o), n), i.reversed && o.reverse(), i.paused && o.paused(!0), (_ || !l && !
        p && o._start === Se(T._time) && ut(_) && Bu(ir(o)) && T.data !== "nested") && (o._tTime = -re, o.render(Math.max(0, -f) || 0)), m && ma(ir(o), m),
      o
  }
  var t = e.prototype;
  return t.render = function(i, n, s) {
    var o = this._time,
      u = this._tDur,
      l = this._dur,
      f = i < 0,
      _ = i > u - re && !f ? u : i < re ? 0 : i,
      d, c, p, h, m, w, T, S, x;
    if (!l) $u(this, i, n, s);
    else if (_ !== this._tTime || !i || s || !this._initted && this._tTime || this._startAt && this._zTime < 0 !== f || this._lazy) {
      if (d = _, S = this.timeline, this._repeat) {
        if (h = l + this._rDelay, this._repeat < -1 && f) return this.totalTime(h * 100 + i, n, s);
        if (d = Se(_ % h), _ === u ? (p = this._repeat, d = l) : (m = Se(_ / h), p = ~~m, p && p === m ? (d = l, p--) : d > l && (d = l)), w = this
          ._yoyo && p & 1, w && (x = this._yEase, d = l - d), m = wi(this._tTime, h), d === o && !s && this._initted && p === m) return this._tTime = _,
          this;
        p !== m && (S && this._yEase && Ra(S, w), this.vars.repeatRefresh && !w && !this._lock && d !== h && this._initted && (this._lock = s = 1, this
          .render(Se(h * p), !0).invalidate()._lock = 0))
      }
      if (!this._initted) {
        if (ya(this, f ? i : d, s, n, _)) return this._tTime = 0, this;
        if (o !== this._time && !(s && this.vars.repeatRefresh && p !== m)) return this;
        if (l !== this._dur) return this.render(i, n, s)
      }
      if (this._tTime = _, this._time = d, !this._act && this._ts && (this._act = 1, this._lazy = 0), this.ratio = T = (x || this._ease)(d / l), this
        ._from && (this.ratio = T = 1 - T), !o && _ && !n && !m && (wt(this, "onStart"), this._tTime !== _)) return this;
      for (c = this._pt; c;) c.r(T, c.d), c = c._next;
      S && S.render(i < 0 ? i : S._dur * S._ease(d / this._dur), n, s) || this._startAt && (this._zTime = i), this._onUpdate && !n && (f && vs(this, i, n,
          s), wt(this, "onUpdate")), this._repeat && p !== m && this.vars.onRepeat && !n && this.parent && wt(this, "onRepeat"), (_ === this._tDur || !
        _) && this._tTime === _ && (f && !this._onUpdate && vs(this, i, !0, !0), (i || !l) && (_ === this._tDur && this._ts > 0 || !_ && this._ts < 0) &&
          Cr(this, 1), !n && !(f && !o) && (_ || o || w) && (wt(this, _ === u ? "onComplete" : "onReverseComplete", !0), this._prom && !(_ < u && this
            .timeScale() > 0) && this._prom()))
    }
    return this
  }, t.targets = function() {
    return this._targets
  }, t.invalidate = function(i) {
    return (!i || !this.vars.runBackwards) && (this._startAt = 0), this._pt = this._op = this._onUpdate = this._lazy = this.ratio = 0, this
    ._ptLookup = [], this.timeline && this.timeline.invalidate(i), a.prototype.invalidate.call(this, i)
  }, t.resetTo = function(i, n, s, o, u) {
    rn || vt.wake(), this._ts || this.play();
    var l = Math.min(this._dur, (this._dp._time - this._start) * this._ts),
      f;
    return this._initted || Js(this, l), f = this._ease(l / this._dur), al(this, i, n, s, o, f, l, u) ? this.resetTo(i, n, s, o, 1) : (jn(this, 0), this
      .parent || pa(this._dp, this, "_first", "_last", this._dp._sort ? "_start" : 0), this.render(0))
  }, t.kill = function(i, n) {
    if (n === void 0 && (n = "all"), !i && (!n || n === "all")) return this._lazy = this._pt = 0, this.parent ? Fi(this) : this.scrollTrigger && this
      .scrollTrigger.kill(!!Ye), this;
    if (this.timeline) {
      var s = this.timeline.totalDuration();
      return this.timeline.killTweensOf(i, n, yr && yr.vars.overwrite !== !0)._first || Fi(this), this.parent && s !== this.timeline.totalDuration() &&
        bi(this, this._dur * this.timeline._tDur / s, 0, 1), this
    }
    var o = this._targets,
      u = i ? Et(i) : o,
      l = this._ptLookup,
      f = this._pt,
      _, d, c, p, h, m, w;
    if ((!n || n === "all") && Yu(o, u)) return n === "all" && (this._pt = 0), Fi(this);
    for (_ = this._op = this._op || [], n !== "all" && (Re(n) && (h = {}, lt(n, function(T) {
        return h[T] = 1
      }), n = h), n = ul(o, n)), w = o.length; w--;)
      if (~u.indexOf(o[w])) {
        d = l[w], n === "all" ? (_[w] = n, p = d, c = {}) : (c = _[w] = _[w] || {}, p = n);
        for (h in p) m = d && d[h], m && ((!("kill" in m.d) || m.d.kill(h) === !0) && Qn(this, m, "_pt"), delete d[h]), c !== "all" && (c[h] = 1)
      } return this._initted && !this._pt && f && Fi(this), this
  }, e.to = function(i, n) {
    return new e(i, n, arguments[2])
  }, e.from = function(i, n) {
    return $i(1, arguments)
  }, e.delayedCall = function(i, n, s, o) {
    return new e(n, 0, {
      immediateRender: !1,
      lazy: !1,
      overwrite: !1,
      delay: i,
      onComplete: n,
      onReverseComplete: n,
      onCompleteParams: s,
      onReverseCompleteParams: s,
      callbackScope: o
    })
  }, e.fromTo = function(i, n, s) {
    return $i(2, arguments)
  }, e.set = function(i, n) {
    return n.duration = 0, n.repeatDelay || (n.repeat = 0), new e(i, n)
  }, e.killTweensOf = function(i, n, s) {
    return le.killTweensOf(i, n, s)
  }, e
})(nn);
Pt(xe.prototype, {
  _targets: [],
  _lazy: 0,
  _startAt: 0,
  _op: 0,
  _onInit: 0
});
lt("staggerTo,staggerFrom,staggerFromTo", function(a) {
  xe[a] = function() {
    var e = new Le,
      t = ws.call(arguments, 0);
    return t.splice(a === "staggerFromTo" ? 5 : 4, 0, 0), e[a].apply(e, t)
  }
});
var eo = function(e, t, r) {
    return e[t] = r
  },
  Ya = function(e, t, r) {
    return e[t](r)
  },
  fl = function(e, t, r, i) {
    return e[t](i.fp, r)
  },
  cl = function(e, t, r) {
    return e.setAttribute(t, r)
  },
  to = function(e, t) {
    return de(e[t]) ? Ya : Us(e[t]) && e.setAttribute ? cl : eo
  },
  Na = function(e, t) {
    return t.set(t.t, t.p, Math.round((t.s + t.c * e) * 1e6) / 1e6, t)
  },
  hl = function(e, t) {
    return t.set(t.t, t.p, !!(t.s + t.c * e), t)
  },
  Ba = function(e, t) {
    var r = t._pt,
      i = "";
    if (!e && t.b) i = t.b;
    else if (e === 1 && t.e) i = t.e;
    else {
      for (; r;) i = r.p + (r.m ? r.m(r.s + r.c * e) : Math.round((r.s + r.c * e) * 1e4) / 1e4) + i, r = r._next;
      i += t.c
    }
    t.set(t.t, t.p, i, t)
  },
  ro = function(e, t) {
    for (var r = t._pt; r;) r.r(e, r.d), r = r._next
  },
  _l = function(e, t, r, i) {
    for (var n = this._pt, s; n;) s = n._next, n.p === i && n.modifier(e, t, r), n = s
  },
  dl = function(e) {
    for (var t = this._pt, r, i; t;) i = t._next, t.p === e && !t.op || t.op === e ? Qn(this, t, "_pt") : t.dep || (r = 1), t = i;
    return !r
  },
  pl = function(e, t, r, i) {
    i.mSet(e, t, i.m.call(i.tween, r, i.mt), i)
  },
  Xa = function(e) {
    for (var t = e._pt, r, i, n, s; t;) {
      for (r = t._next, i = n; i && i.pr > t.pr;) i = i._next;
      (t._prev = i ? i._prev : s) ? t._prev._next = t: n = t, (t._next = i) ? i._prev = t : s = t, t = r
    }
    e._pt = n
  },
  ft = (function() {
    function a(t, r, i, n, s, o, u, l, f) {
      this.t = r, this.s = n, this.c = s, this.p = i, this.r = o || Na, this.d = u || this, this.set = l || eo, this.pr = f || 0, this._next = t, t && (t
        ._prev = this)
    }
    var e = a.prototype;
    return e.modifier = function(r, i, n) {
      this.mSet = this.mSet || this.set, this.set = pl, this.m = r, this.mt = n, this.tween = i
    }, a
  })();
lt(Ks +
  "parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger",
  function(a) {
    return qs[a] = 1
  });
St.TweenMax = St.TweenLite = xe;
St.TimelineLite = St.TimelineMax = Le;
le = new Le({
  sortChildren: !1,
  defaults: vi,
  autoRemoveChildren: !0,
  id: "root",
  smoothChildTiming: !0
});
bt.stringFilter = Da;
var Gr = [],
  En = {},
  gl = [],
  So = 0,
  ml = 0,
  os = function(e) {
    return (En[e] || gl).map(function(t) {
      return t()
    })
  },
  ks = function() {
    var e = Date.now(),
      t = [];
    e - So > 2 && (os("matchMediaInit"), Gr.forEach(function(r) {
      var i = r.queries,
        n = r.conditions,
        s, o, u, l;
      for (o in i) s = Ut.matchMedia(i[o]).matches, s && (u = 1), s !== n[o] && (n[o] = s, l = 1);
      l && (r.revert(), u && t.push(r))
    }), os("matchMediaRevert"), t.forEach(function(r) {
      return r.onMatch(r, function(i) {
        return r.add(null, i)
      })
    }), So = e, os("matchMedia"))
  },
  $a = (function() {
    function a(t, r) {
      this.selector = r && bs(r), this.data = [], this._r = [], this.isReverted = !1, this.id = ml++, t && this.add(t)
    }
    var e = a.prototype;
    return e.add = function(r, i, n) {
      de(r) && (n = i, i = r, r = de);
      var s = this,
        o = function() {
          var l = ae,
            f = s.selector,
            _;
          return l && l !== s && l.data.push(s), n && (s.selector = bs(n)), ae = s, _ = i.apply(s, arguments), de(_) && s._r.push(_), ae = l, s.selector =
            f, s.isReverted = !1, _
        };
      return s.last = o, r === de ? o(s, function(u) {
        return s.add(null, u)
      }) : r ? s[r] = o : o
    }, e.ignore = function(r) {
      var i = ae;
      ae = null, r(this), ae = i
    }, e.getTweens = function() {
      var r = [];
      return this.data.forEach(function(i) {
        return i instanceof a ? r.push.apply(r, i.getTweens()) : i instanceof xe && !(i.parent && i.parent.data === "nested") && r.push(i)
      }), r
    }, e.clear = function() {
      this._r.length = this.data.length = 0
    }, e.kill = function(r, i) {
      var n = this;
      if (r ? (function() {
          for (var o = n.getTweens(), u = n.data.length, l; u--;) l = n.data[u], l.data === "isFlip" && (l.revert(), l.getChildren(!0, !0, !1).forEach(
            function(f) {
              return o.splice(o.indexOf(f), 1)
            }));
          for (o.map(function(f) {
              return {
                g: f._dur || f._delay || f._sat && !f._sat.vars.immediateRender ? f.globalTime(0) : -1 / 0,
                t: f
              }
            }).sort(function(f, _) {
              return _.g - f.g || -1 / 0
            }).forEach(function(f) {
              return f.t.revert(r)
            }), u = n.data.length; u--;) l = n.data[u], l instanceof Le ? l.data !== "nested" && (l.scrollTrigger && l.scrollTrigger.revert(), l.kill()) :
            !(l instanceof xe) && l.revert && l.revert(r);
          n._r.forEach(function(f) {
            return f(r, n)
          }), n.isReverted = !0
        })() : this.data.forEach(function(o) {
          return o.kill && o.kill()
        }), this.clear(), i)
        for (var s = Gr.length; s--;) Gr[s].id === this.id && Gr.splice(s, 1)
    }, e.revert = function(r) {
      this.kill(r || {})
    }, a
  })(),
  yl = (function() {
    function a(t) {
      this.contexts = [], this.scope = t, ae && ae.data.push(this)
    }
    var e = a.prototype;
    return e.add = function(r, i, n) {
      Zt(r) || (r = {
        matches: r
      });
      var s = new $a(0, n || this.scope),
        o = s.conditions = {},
        u, l, f;
      ae && !s.selector && (s.selector = ae.selector), this.contexts.push(s), i = s.add("onMatch", i), s.queries = r;
      for (l in r) l === "all" ? f = 1 : (u = Ut.matchMedia(r[l]), u && (Gr.indexOf(s) < 0 && Gr.push(s), (o[l] = u.matches) && (f = 1), u.addListener ? u
        .addListener(ks) : u.addEventListener("change", ks)));
      return f && i(s, function(_) {
        return s.add(null, _)
      }), this
    }, e.revert = function(r) {
      this.kill(r || {})
    }, e.kill = function(r) {
      this.contexts.forEach(function(i) {
        return i.kill(r, !0)
      })
    }, a
  })(),
  $n = {
    registerPlugin: function() {
      for (var e = arguments.length, t = new Array(e), r = 0; r < e; r++) t[r] = arguments[r];
      t.forEach(function(i) {
        return Ca(i)
      })
    },
    timeline: function(e) {
      return new Le(e)
    },
    getTweensOf: function(e, t) {
      return le.getTweensOf(e, t)
    },
    getProperty: function(e, t, r, i) {
      Re(e) && (e = Et(e)[0]);
      var n = Vr(e || {}).get,
        s = r ? da : _a;
      return r === "native" && (r = ""), e && (t ? s((yt[t] && yt[t].get || n)(e, t, r, i)) : function(o, u, l) {
        return s((yt[o] && yt[o].get || n)(e, o, u, l))
      })
    },
    quickSetter: function(e, t, r) {
      if (e = Et(e), e.length > 1) {
        var i = e.map(function(f) {
            return ht.quickSetter(f, t, r)
          }),
          n = i.length;
        return function(f) {
          for (var _ = n; _--;) i[_](f)
        }
      }
      e = e[0] || {};
      var s = yt[t],
        o = Vr(e),
        u = o.harness && (o.harness.aliases || {})[t] || t,
        l = s ? function(f) {
          var _ = new s;
          ci._pt = 0, _.init(e, r ? f + r : f, ci, 0, [e]), _.render(1, _), ci._pt && ro(1, ci)
        } : o.set(e, u);
      return s ? l : function(f) {
        return l(e, u, r ? f + r : f, o, 1)
      }
    },
    quickTo: function(e, t, r) {
      var i, n = ht.to(e, Pt((i = {}, i[t] = "+=0.1", i.paused = !0, i.stagger = 0, i), r || {})),
        s = function(u, l, f) {
          return n.resetTo(t, u, l, f)
        };
      return s.tween = n, s
    },
    isTweening: function(e) {
      return le.getTweensOf(e, !0).length > 0
    },
    defaults: function(e) {
      return e && e.ease && (e.ease = Wr(e.ease, vi.ease)), xo(vi, e || {})
    },
    config: function(e) {
      return xo(bt, e || {})
    },
    registerEffect: function(e) {
      var t = e.name,
        r = e.effect,
        i = e.plugins,
        n = e.defaults,
        s = e.extendTimeline;
      (i || "").split(",").forEach(function(o) {
        return o && !yt[o] && !St[o] && Ji(t + " effect requires " + o + " plugin.")
      }), rs[t] = function(o, u, l) {
        return r(Et(o), Pt(u || {}, n), l)
      }, s && (Le.prototype[t] = function(o, u, l) {
        return this.add(rs[t](o, Zt(u) ? u : (l = u) && {}, this), l)
      })
    },
    registerEase: function(e, t) {
      q[e] = Wr(t)
    },
    parseEase: function(e, t) {
      return arguments.length ? Wr(e, t) : q
    },
    getById: function(e) {
      return le.getById(e)
    },
    exportRoot: function(e, t) {
      e === void 0 && (e = {});
      var r = new Le(e),
        i, n;
      for (r.smoothChildTiming = ut(e.smoothChildTiming), le.remove(r), r._dp = 0, r._time = r._tTime = le._time, i = le._first; i;) n = i._next, (t || !(!i
        ._dur && i instanceof xe && i.vars.onComplete === i._targets[0])) && Gt(r, i, i._start - i._delay), i = n;
      return Gt(le, r, 0), r
    },
    context: function(e, t) {
      return e ? new $a(e, t) : ae
    },
    matchMedia: function(e) {
      return new yl(e)
    },
    matchMediaRefresh: function() {
      return Gr.forEach(function(e) {
        var t = e.conditions,
          r, i;
        for (i in t) t[i] && (t[i] = !1, r = 1);
        r && e.revert()
      }) || ks()
    },
    addEventListener: function(e, t) {
      var r = En[e] || (En[e] = []);
      ~r.indexOf(t) || r.push(t)
    },
    removeEventListener: function(e, t) {
      var r = En[e],
        i = r && r.indexOf(t);
      i >= 0 && r.splice(i, 1)
    },
    utils: {
      wrap: Qu,
      wrapYoyo: Zu,
      distribute: Ta,
      random: ba,
      snap: wa,
      normalize: Ku,
      getUnit: Ge,
      clamp: Wu,
      splitColor: Oa,
      toArray: Et,
      selector: bs,
      mapRange: Pa,
      pipe: Hu,
      unitize: qu,
      interpolate: ju,
      shuffle: va
    },
    install: ua,
    effects: rs,
    ticker: vt,
    updateRoot: Le.updateRoot,
    plugins: yt,
    globalTimeline: le,
    core: {
      PropTween: ft,
      globals: la,
      Tween: xe,
      Timeline: Le,
      Animation: nn,
      getCache: Vr,
      _removeLinkedListItem: Qn,
      reverting: function() {
        return Ye
      },
      context: function(e) {
        return e && ae && (ae.data.push(e), e._ctx = ae), ae
      },
      suppressOverwrites: function(e) {
        return Vs = e
      }
    }
  };
lt("to,from,fromTo,delayedCall,set,killTweensOf", function(a) {
  return $n[a] = xe[a]
});
vt.add(Le.updateRoot);
ci = $n.to({}, {
  duration: 0
});
var xl = function(e, t) {
    for (var r = e._pt; r && r.p !== t && r.op !== t && r.fp !== t;) r = r._next;
    return r
  },
  vl = function(e, t) {
    var r = e._targets,
      i, n, s;
    for (i in t)
      for (n = r.length; n--;) s = e._ptLookup[n][i], s && (s = s.d) && (s._pt && (s = xl(s, i)), s && s.modifier && s.modifier(t[i], e, r[n], i))
  },
  as = function(e, t) {
    return {
      name: e,
      headless: 1,
      rawVars: 1,
      init: function(i, n, s) {
        s._onInit = function(o) {
          var u, l;
          if (Re(n) && (u = {}, lt(n, function(f) {
              return u[f] = 1
            }), n = u), t) {
            u = {};
            for (l in n) u[l] = t(n[l]);
            n = u
          }
          vl(o, n)
        }
      }
    }
  },
  ht = $n.registerPlugin({
    name: "attr",
    init: function(e, t, r, i, n) {
      var s, o, u;
      this.tween = r;
      for (s in t) u = e.getAttribute(s) || "", o = this.add(e, "setAttribute", (u || 0) + "", t[s], i, n, 0, 0, s), o.op = s, o.b = u, this._props.push(s)
    },
    render: function(e, t) {
      for (var r = t._pt; r;) Ye ? r.set(r.t, r.p, r.b, r) : r.r(e, r.d), r = r._next
    }
  }, {
    name: "endArray",
    headless: 1,
    init: function(e, t) {
      for (var r = t.length; r--;) this.add(e, r, e[r] || 0, t[r], 0, 0, 0, 0, 0, 1)
    }
  }, as("roundProps", Ss), as("modifiers"), as("snap", wa)) || $n;
xe.version = Le.version = ht.version = "3.13.0";
aa = 1;
Ws() && Si();
var Tl = q.Power0,
  wl = q.Power1,
  bl = q.Power2,
  Sl = q.Power3,
  Pl = q.Power4,
  kl = q.Linear,
  Cl = q.Quad,
  Ol = q.Cubic,
  Ml = q.Quart,
  Dl = q.Quint,
  El = q.Strong,
  Rl = q.Elastic,
  Al = q.Back,
  Fl = q.SteppedEase,
  zl = q.Bounce,
  Ll = q.Sine,
  Il = q.Expo,
  Yl = q.Circ;
var Po, xr, di, io, Xr, ko, no, Nl = function() {
    return typeof window < "u"
  },
  fr = {},
  Yr = 180 / Math.PI,
  pi = Math.PI / 180,
  si = Math.atan2,
  Co = 1e8,
  so = /([A-Z])/g,
  Bl = /(left|right|width|margin|padding|x)/i,
  Xl = /[\s,\(]\S/,
  Ht = {
    autoAlpha: "opacity,visibility",
    scale: "scaleX,scaleY",
    alpha: "opacity"
  },
  Cs = function(e, t) {
    return t.set(t.t, t.p, Math.round((t.s + t.c * e) * 1e4) / 1e4 + t.u, t)
  },
  $l = function(e, t) {
    return t.set(t.t, t.p, e === 1 ? t.e : Math.round((t.s + t.c * e) * 1e4) / 1e4 + t.u, t)
  },
  Vl = function(e, t) {
    return t.set(t.t, t.p, e ? Math.round((t.s + t.c * e) * 1e4) / 1e4 + t.u : t.b, t)
  },
  Ul = function(e, t) {
    var r = t.s + t.c * e;
    t.set(t.t, t.p, ~~(r + (r < 0 ? -.5 : .5)) + t.u, t)
  },
  Va = function(e, t) {
    return t.set(t.t, t.p, e ? t.e : t.b, t)
  },
  Ua = function(e, t) {
    return t.set(t.t, t.p, e !== 1 ? t.b : t.e, t)
  },
  Wl = function(e, t, r) {
    return e.style[t] = r
  },
  Gl = function(e, t, r) {
    return e.style.setProperty(t, r)
  },
  Hl = function(e, t, r) {
    return e._gsap[t] = r
  },
  ql = function(e, t, r) {
    return e._gsap.scaleX = e._gsap.scaleY = r
  },
  Kl = function(e, t, r, i, n) {
    var s = e._gsap;
    s.scaleX = s.scaleY = r, s.renderTransform(n, s)
  },
  Ql = function(e, t, r, i, n) {
    var s = e._gsap;
    s[t] = r, s.renderTransform(n, s)
  },
  fe = "transform",
  ct = fe + "Origin",
  Zl = function a(e, t) {
    var r = this,
      i = this.target,
      n = i.style,
      s = i._gsap;
    if (e in fr && n) {
      if (this.tfm = this.tfm || {}, e !== "transform") e = Ht[e] || e, ~e.indexOf(",") ? e.split(",").forEach(function(o) {
        return r.tfm[o] = nr(i, o)
      }) : this.tfm[e] = s.x ? s[e] : nr(i, e), e === ct && (this.tfm.zOrigin = s.zOrigin);
      else return Ht.transform.split(",").forEach(function(o) {
        return a.call(r, o, t)
      });
      if (this.props.indexOf(fe) >= 0) return;
      s.svg && (this.svgo = i.getAttribute("data-svg-origin"), this.props.push(ct, t, "")), e = fe
    }(n || t) && this.props.push(e, t, n[e])
  },
  Wa = function(e) {
    e.translate && (e.removeProperty("translate"), e.removeProperty("scale"), e.removeProperty("rotate"))
  },
  jl = function() {
    var e = this.props,
      t = this.target,
      r = t.style,
      i = t._gsap,
      n, s;
    for (n = 0; n < e.length; n += 3) e[n + 1] ? e[n + 1] === 2 ? t[e[n]](e[n + 2]) : t[e[n]] = e[n + 2] : e[n + 2] ? r[e[n]] = e[n + 2] : r.removeProperty(e[n]
      .substr(0, 2) === "--" ? e[n] : e[n].replace(so, "-$1").toLowerCase());
    if (this.tfm) {
      for (s in this.tfm) i[s] = this.tfm[s];
      i.svg && (i.renderTransform(), t.setAttribute("data-svg-origin", this.svgo || "")), n = no(), (!n || !n.isStart) && !r[fe] && (Wa(r), i.zOrigin && r[
        ct] && (r[ct] += " " + i.zOrigin + "px", i.zOrigin = 0, i.renderTransform()), i.uncache = 1)
    }
  },
  Ga = function(e, t) {
    var r = {
      target: e,
      props: [],
      revert: jl,
      save: Zl
    };
    return e._gsap || ht.core.getCache(e), t && e.style && e.nodeType && t.split(",").forEach(function(i) {
      return r.save(i)
    }), r
  },
  Ha, Os = function(e, t) {
    var r = xr.createElementNS ? xr.createElementNS((t || "http://www.w3.org/1999/xhtml").replace(/^https/, "http"), e) : xr.createElement(e);
    return r && r.style ? r : xr.createElement(e)
  },
  Rt = function a(e, t, r) {
    var i = getComputedStyle(e);
    return i[t] || i.getPropertyValue(t.replace(so, "-$1").toLowerCase()) || i.getPropertyValue(t) || !r && a(e, Pi(t) || t, 1) || ""
  },
  Oo = "O,Moz,ms,Ms,Webkit".split(","),
  Pi = function(e, t, r) {
    var i = t || Xr,
      n = i.style,
      s = 5;
    if (e in n && !r) return e;
    for (e = e.charAt(0).toUpperCase() + e.substr(1); s-- && !(Oo[s] + e in n););
    return s < 0 ? null : (s === 3 ? "ms" : s >= 0 ? Oo[s] : "") + e
  },
  Ms = function() {
    Nl() && window.document && (Po = window, xr = Po.document, di = xr.documentElement, Xr = Os("div") || {
        style: {}
      }, Os("div"), fe = Pi(fe), ct = fe + "Origin", Xr.style.cssText = "border-width:0;line-height:0;position:absolute;padding:0", Ha = !!Pi("perspective"),
      no = ht.core.reverting, io = 1)
  },
  Mo = function(e) {
    var t = e.ownerSVGElement,
      r = Os("svg", t && t.getAttribute("xmlns") || "http://www.w3.org/2000/svg"),
      i = e.cloneNode(!0),
      n;
    i.style.display = "block", r.appendChild(i), di.appendChild(r);
    try {
      n = i.getBBox()
    } catch {}
    return r.removeChild(i), di.removeChild(r), n
  },
  Do = function(e, t) {
    for (var r = t.length; r--;)
      if (e.hasAttribute(t[r])) return e.getAttribute(t[r])
  },
  qa = function(e) {
    var t, r;
    try {
      t = e.getBBox()
    } catch {
      t = Mo(e), r = 1
    }
    return t && (t.width || t.height) || r || (t = Mo(e)), t && !t.width && !t.x && !t.y ? {
      x: +Do(e, ["x", "cx", "x1"]) || 0,
      y: +Do(e, ["y", "cy", "y1"]) || 0,
      width: 0,
      height: 0
    } : t
  },
  Ka = function(e) {
    return !!(e.getCTM && (!e.parentNode || e.ownerSVGElement) && qa(e))
  },
  Qr = function(e, t) {
    if (t) {
      var r = e.style,
        i;
      t in fr && t !== ct && (t = fe), r.removeProperty ? (i = t.substr(0, 2), (i === "ms" || t.substr(0, 6) === "webkit") && (t = "-" + t), r.removeProperty(
        i === "--" ? t : t.replace(so, "-$1").toLowerCase())) : r.removeAttribute(t)
    }
  },
  vr = function(e, t, r, i, n, s) {
    var o = new ft(e._pt, t, r, 0, 1, s ? Ua : Va);
    return e._pt = o, o.b = i, o.e = n, e._props.push(r), o
  },
  Eo = {
    deg: 1,
    rad: 1,
    turn: 1
  },
  Jl = {
    grid: 1,
    flex: 1
  },
  Or = function a(e, t, r, i) {
    var n = parseFloat(r) || 0,
      s = (r + "").trim().substr((n + "").length) || "px",
      o = Xr.style,
      u = Bl.test(t),
      l = e.tagName.toLowerCase() === "svg",
      f = (l ? "client" : "offset") + (u ? "Width" : "Height"),
      _ = 100,
      d = i === "px",
      c = i === "%",
      p, h, m, w;
    if (i === s || !n || Eo[i] || Eo[s]) return n;
    if (s !== "px" && !d && (n = a(e, t, r, "px")), w = e.getCTM && Ka(e), (c || s === "%") && (fr[t] || ~t.indexOf("adius"))) return p = w ? e.getBBox()[u ?
      "width" : "height"] : e[f], ye(c ? n / p * _ : n / 100 * p);
    if (o[u ? "width" : "height"] = _ + (d ? s : i), h = i !== "rem" && ~t.indexOf("adius") || i === "em" && e.appendChild && !l ? e : e.parentNode, w && (h = (
        e.ownerSVGElement || {}).parentNode), (!h || h === xr || !h.appendChild) && (h = xr.body), m = h._gsap, m && c && m.width && u && m.time === vt.time &&
      !m.uncache) return ye(n / m.width * _);
    if (c && (t === "height" || t === "width")) {
      var T = e.style[t];
      e.style[t] = _ + i, p = e[f], T ? e.style[t] = T : Qr(e, t)
    } else(c || s === "%") && !Jl[Rt(h, "display")] && (o.position = Rt(e, "position")), h === e && (o.position = "static"), h.appendChild(Xr), p = Xr[f], h
      .removeChild(Xr), o.position = "absolute";
    return u && c && (m = Vr(h), m.time = vt.time, m.width = h[f]), ye(d ? p * n / _ : p && n ? _ / p * n : 0)
  },
  nr = function(e, t, r, i) {
    var n;
    return io || Ms(), t in Ht && t !== "transform" && (t = Ht[t], ~t.indexOf(",") && (t = t.split(",")[0])), fr[t] && t !== "transform" ? (n = on(e, i), n =
      t !== "transformOrigin" ? n[t] : n.svg ? n.origin : Un(Rt(e, ct)) + " " + n.zOrigin + "px") : (n = e.style[t], (!n || n === "auto" || i || ~(n + "")
      .indexOf("calc(")) && (n = Vn[t] && Vn[t](e, t, r) || Rt(e, t) || ca(e, t) || (t === "opacity" ? 1 : 0))), r && !~(n + "").trim().indexOf(" ") ? Or(e,
      t, n, r) + r : n
  },
  ef = function(e, t, r, i) {
    if (!r || r === "none") {
      var n = Pi(t, e, 1),
        s = n && Rt(e, n, 1);
      s && s !== r ? (t = n, r = s) : t === "borderColor" && (r = Rt(e, "borderTopColor"))
    }
    var o = new ft(this._pt, e.style, t, 0, 1, Ba),
      u = 0,
      l = 0,
      f, _, d, c, p, h, m, w, T, S, x, b;
    if (o.b = r, o.e = i, r += "", i += "", i.substring(0, 6) === "var(--" && (i = Rt(e, i.substring(4, i.indexOf(")")))), i === "auto" && (h = e.style[t], e
        .style[t] = i, i = Rt(e, t) || i, h ? e.style[t] = h : Qr(e, t)), f = [r, i], Da(f), r = f[0], i = f[1], d = r.match(fi) || [], b = i.match(fi) || [], b
      .length) {
      for (; _ = fi.exec(i);) m = _[0], T = i.substring(u, _.index), p ? p = (p + 1) % 5 : (T.substr(-5) === "rgba(" || T.substr(-5) === "hsla(") && (p = 1),
        m !== (h = d[l++] || "") && (c = parseFloat(h) || 0, x = h.substr((c + "").length), m.charAt(1) === "=" && (m = _i(c, m) + x), w = parseFloat(m), S = m
          .substr((w + "").length), u = fi.lastIndex - S.length, S || (S = S || bt.units[t] || x, u === i.length && (i += S, o.e += S)), x !== S && (c = Or(e,
            t, h, S) || 0), o._pt = {
            _next: o._pt,
            p: T || l === 1 ? T : ",",
            s: c,
            c: w - c,
            m: p && p < 4 || t === "zIndex" ? Math.round : 0
          });
      o.c = u < i.length ? i.substring(u, i.length) : ""
    } else o.r = t === "display" && i === "none" ? Ua : Va;
    return sa.test(i) && (o.e = 0), this._pt = o, o
  },
  Ro = {
    top: "0%",
    bottom: "100%",
    left: "0%",
    right: "100%",
    center: "50%"
  },
  tf = function(e) {
    var t = e.split(" "),
      r = t[0],
      i = t[1] || "50%";
    return (r === "top" || r === "bottom" || i === "left" || i === "right") && (e = r, r = i, i = e), t[0] = Ro[r] || r, t[1] = Ro[i] || i, t.join(" ")
  },
  rf = function(e, t) {
    if (t.tween && t.tween._time === t.tween._dur) {
      var r = t.t,
        i = r.style,
        n = t.u,
        s = r._gsap,
        o, u, l;
      if (n === "all" || n === !0) i.cssText = "", u = 1;
      else
        for (n = n.split(","), l = n.length; --l > -1;) o = n[l], fr[o] && (u = 1, o = o === "transformOrigin" ? ct : fe), Qr(r, o);
      u && (Qr(r, fe), s && (s.svg && r.removeAttribute("transform"), i.scale = i.rotate = i.translate = "none", on(r, 1), s.uncache = 1, Wa(i)))
    }
  },
  Vn = {
    clearProps: function(e, t, r, i, n) {
      if (n.data !== "isFromStart") {
        var s = e._pt = new ft(e._pt, t, r, 0, 0, rf);
        return s.u = i, s.pr = -10, s.tween = n, e._props.push(r), 1
      }
    }
  },
  sn = [1, 0, 0, 1, 0, 0],
  Qa = {},
  Za = function(e) {
    return e === "matrix(1, 0, 0, 1, 0, 0)" || e === "none" || !e
  },
  Ao = function(e) {
    var t = Rt(e, fe);
    return Za(t) ? sn : t.substr(7).match(na).map(ye)
  },
  oo = function(e, t) {
    var r = e._gsap || Vr(e),
      i = e.style,
      n = Ao(e),
      s, o, u, l;
    return r.svg && e.getAttribute("transform") ? (u = e.transform.baseVal.consolidate().matrix, n = [u.a, u.b, u.c, u.d, u.e, u.f], n.join(",") ===
      "1,0,0,1,0,0" ? sn : n) : (n === sn && !e.offsetParent && e !== di && !r.svg && (u = i.display, i.display = "block", s = e.parentNode, (!s || !e
        .offsetParent && !e.getBoundingClientRect().width) && (l = 1, o = e.nextElementSibling, di.appendChild(e)), n = Ao(e), u ? i.display = u : Qr(e,
        "display"), l && (o ? s.insertBefore(e, o) : s ? s.appendChild(e) : di.removeChild(e))), t && n.length > 6 ? [n[0], n[1], n[4], n[5], n[12], n[13]] :
      n)
  },
  Ds = function(e, t, r, i, n, s) {
    var o = e._gsap,
      u = n || oo(e, !0),
      l = o.xOrigin || 0,
      f = o.yOrigin || 0,
      _ = o.xOffset || 0,
      d = o.yOffset || 0,
      c = u[0],
      p = u[1],
      h = u[2],
      m = u[3],
      w = u[4],
      T = u[5],
      S = t.split(" "),
      x = parseFloat(S[0]) || 0,
      b = parseFloat(S[1]) || 0,
      k, v, O, P;
    r ? u !== sn && (v = c * m - p * h) && (O = x * (m / v) + b * (-h / v) + (h * T - m * w) / v, P = x * (-p / v) + b * (c / v) - (c * T - p * w) / v, x = O,
        b = P) : (k = qa(e), x = k.x + (~S[0].indexOf("%") ? x / 100 * k.width : x), b = k.y + (~(S[1] || S[0]).indexOf("%") ? b / 100 * k.height : b)), i ||
      i !== !1 && o.smooth ? (w = x - l, T = b - f, o.xOffset = _ + (w * c + T * h) - w, o.yOffset = d + (w * p + T * m) - T) : o.xOffset = o.yOffset = 0, o
      .xOrigin = x, o.yOrigin = b, o.smooth = !!i, o.origin = t, o.originIsAbsolute = !!r, e.style[ct] = "0px 0px", s && (vr(s, o, "xOrigin", l, x), vr(s, o,
        "yOrigin", f, b), vr(s, o, "xOffset", _, o.xOffset), vr(s, o, "yOffset", d, o.yOffset)), e.setAttribute("data-svg-origin", x + " " + b)
  },
  on = function(e, t) {
    var r = e._gsap || new Fa(e);
    if ("x" in r && !t && !r.uncache) return r;
    var i = e.style,
      n = r.scaleX < 0,
      s = "px",
      o = "deg",
      u = getComputedStyle(e),
      l = Rt(e, ct) || "0",
      f, _, d, c, p, h, m, w, T, S, x, b, k, v, O, P, C, z, M, U, $, K, W, F, Z, ne, g, se, Qe, Ft, ce, Ae;
    return f = _ = d = h = m = w = T = S = x = 0, c = p = 1, r.svg = !!(e.getCTM && Ka(e)), u.translate && ((u.translate !== "none" || u.scale !== "none" || u
        .rotate !== "none") && (i[fe] = (u.translate !== "none" ? "translate3d(" + (u.translate + " 0 0").split(" ").slice(0, 3).join(", ") + ") " : "") + (u
        .rotate !== "none" ? "rotate(" + u.rotate + ") " : "") + (u.scale !== "none" ? "scale(" + u.scale.split(" ").join(",") + ") " : "") + (u[fe] !==
        "none" ? u[fe] : "")), i.scale = i.rotate = i.translate = "none"), v = oo(e, r.svg), r.svg && (r.uncache ? (Z = e.getBBox(), l = r.xOrigin - Z.x +
        "px " + (r.yOrigin - Z.y) + "px", F = "") : F = !t && e.getAttribute("data-svg-origin"), Ds(e, F || l, !!F || r.originIsAbsolute, r.smooth !== !1, v)),
      b = r.xOrigin || 0, k = r.yOrigin || 0, v !== sn && (z = v[0], M = v[1], U = v[2], $ = v[3], f = K = v[4], _ = W = v[5], v.length === 6 ? (c = Math.sqrt(
        z * z + M * M), p = Math.sqrt($ * $ + U * U), h = z || M ? si(M, z) * Yr : 0, T = U || $ ? si(U, $) * Yr + h : 0, T && (p *= Math.abs(Math.cos(T *
        pi))), r.svg && (f -= b - (b * z + k * U), _ -= k - (b * M + k * $))) : (Ae = v[6], Ft = v[7], g = v[8], se = v[9], Qe = v[10], ce = v[11], f = v[12],
        _ = v[13], d = v[14], O = si(Ae, Qe), m = O * Yr, O && (P = Math.cos(-O), C = Math.sin(-O), F = K * P + g * C, Z = W * P + se * C, ne = Ae * P + Qe *
          C, g = K * -C + g * P, se = W * -C + se * P, Qe = Ae * -C + Qe * P, ce = Ft * -C + ce * P, K = F, W = Z, Ae = ne), O = si(-U, Qe), w = O * Yr, O &&
        (P = Math.cos(-O), C = Math.sin(-O), F = z * P - g * C, Z = M * P - se * C, ne = U * P - Qe * C, ce = $ * C + ce * P, z = F, M = Z, U = ne), O = si(M,
          z), h = O * Yr, O && (P = Math.cos(O), C = Math.sin(O), F = z * P + M * C, Z = K * P + W * C, M = M * P - z * C, W = W * P - K * C, z = F, K = Z),
        m && Math.abs(m) + Math.abs(h) > 359.9 && (m = h = 0, w = 180 - w), c = ye(Math.sqrt(z * z + M * M + U * U)), p = ye(Math.sqrt(W * W + Ae * Ae)), O =
        si(K, W), T = Math.abs(O) > 2e-4 ? O * Yr : 0, x = ce ? 1 / (ce < 0 ? -ce : ce) : 0), r.svg && (F = e.getAttribute("transform"), r.forceCSS = e
        .setAttribute("transform", "") || !Za(Rt(e, fe)), F && e.setAttribute("transform", F))), Math.abs(T) > 90 && Math.abs(T) < 270 && (n ? (c *= -1, T +=
        h <= 0 ? 180 : -180, h += h <= 0 ? 180 : -180) : (p *= -1, T += T <= 0 ? 180 : -180)), t = t || r.uncache, r.x = f - ((r.xPercent = f && (!t && r
        .xPercent || (Math.round(e.offsetWidth / 2) === Math.round(-f) ? -50 : 0))) ? e.offsetWidth * r.xPercent / 100 : 0) + s, r.y = _ - ((r.yPercent = _ && (
        !t && r.yPercent || (Math.round(e.offsetHeight / 2) === Math.round(-_) ? -50 : 0))) ? e.offsetHeight * r.yPercent / 100 : 0) + s, r.z = d + s, r
      .scaleX = ye(c), r.scaleY = ye(p), r.rotation = ye(h) + o, r.rotationX = ye(m) + o, r.rotationY = ye(w) + o, r.skewX = T + o, r.skewY = S + o, r
      .transformPerspective = x + s, (r.zOrigin = parseFloat(l.split(" ")[2]) || !t && r.zOrigin || 0) && (i[ct] = Un(l)), r.xOffset = r.yOffset = 0, r
      .force3D = bt.force3D, r.renderTransform = r.svg ? sf : Ha ? ja : nf, r.uncache = 0, r
  },
  Un = function(e) {
    return (e = e.split(" "))[0] + " " + e[1]
  },
  us = function(e, t, r) {
    var i = Ge(t);
    return ye(parseFloat(t) + parseFloat(Or(e, "x", r + "px", i))) + i
  },
  nf = function(e, t) {
    t.z = "0px", t.rotationY = t.rotationX = "0deg", t.force3D = 0, ja(e, t)
  },
  Lr = "0deg",
  Ei = "0px",
  Ir = ") ",
  ja = function(e, t) {
    var r = t || this,
      i = r.xPercent,
      n = r.yPercent,
      s = r.x,
      o = r.y,
      u = r.z,
      l = r.rotation,
      f = r.rotationY,
      _ = r.rotationX,
      d = r.skewX,
      c = r.skewY,
      p = r.scaleX,
      h = r.scaleY,
      m = r.transformPerspective,
      w = r.force3D,
      T = r.target,
      S = r.zOrigin,
      x = "",
      b = w === "auto" && e && e !== 1 || w === !0;
    if (S && (_ !== Lr || f !== Lr)) {
      var k = parseFloat(f) * pi,
        v = Math.sin(k),
        O = Math.cos(k),
        P;
      k = parseFloat(_) * pi, P = Math.cos(k), s = us(T, s, v * P * -S), o = us(T, o, -Math.sin(k) * -S), u = us(T, u, O * P * -S + S)
    }
    m !== Ei && (x += "perspective(" + m + Ir), (i || n) && (x += "translate(" + i + "%, " + n + "%) "), (b || s !== Ei || o !== Ei || u !== Ei) && (x += u !==
      Ei || b ? "translate3d(" + s + ", " + o + ", " + u + ") " : "translate(" + s + ", " + o + Ir), l !== Lr && (x += "rotate(" + l + Ir), f !== Lr && (x +=
      "rotateY(" + f + Ir), _ !== Lr && (x += "rotateX(" + _ + Ir), (d !== Lr || c !== Lr) && (x += "skew(" + d + ", " + c + Ir), (p !== 1 || h !== 1) && (
      x += "scale(" + p + ", " + h + Ir), T.style[fe] = x || "translate(0, 0)"
  },
  sf = function(e, t) {
    var r = t || this,
      i = r.xPercent,
      n = r.yPercent,
      s = r.x,
      o = r.y,
      u = r.rotation,
      l = r.skewX,
      f = r.skewY,
      _ = r.scaleX,
      d = r.scaleY,
      c = r.target,
      p = r.xOrigin,
      h = r.yOrigin,
      m = r.xOffset,
      w = r.yOffset,
      T = r.forceCSS,
      S = parseFloat(s),
      x = parseFloat(o),
      b, k, v, O, P;
    u = parseFloat(u), l = parseFloat(l), f = parseFloat(f), f && (f = parseFloat(f), l += f, u += f), u || l ? (u *= pi, l *= pi, b = Math.cos(u) * _, k = Math
        .sin(u) * _, v = Math.sin(u - l) * -d, O = Math.cos(u - l) * d, l && (f *= pi, P = Math.tan(l - f), P = Math.sqrt(1 + P * P), v *= P, O *= P, f && (P =
          Math.tan(f), P = Math.sqrt(1 + P * P), b *= P, k *= P)), b = ye(b), k = ye(k), v = ye(v), O = ye(O)) : (b = _, O = d, k = v = 0), (S && !~(s + "")
        .indexOf("px") || x && !~(o + "").indexOf("px")) && (S = Or(c, "x", s, "px"), x = Or(c, "y", o, "px")), (p || h || m || w) && (S = ye(S + p - (p * b +
        h * v) + m), x = ye(x + h - (p * k + h * O) + w)), (i || n) && (P = c.getBBox(), S = ye(S + i / 100 * P.width), x = ye(x + n / 100 * P.height)), P =
      "matrix(" + b + "," + k + "," + v + "," + O + "," + S + "," + x + ")", c.setAttribute("transform", P), T && (c.style[fe] = P)
  },
  of = function(e, t, r, i, n) {
    var s = 360,
      o = Re(n),
      u = parseFloat(n) * (o && ~n.indexOf("rad") ? Yr : 1),
      l = u - i,
      f = i + l + "deg",
      _, d;
    return o && (_ = n.split("_")[1], _ === "short" && (l %= s, l !== l % (s / 2) && (l += l < 0 ? s : -s)), _ === "cw" && l < 0 ? l = (l + s * Co) % s - ~~(l /
        s) * s : _ === "ccw" && l > 0 && (l = (l - s * Co) % s - ~~(l / s) * s)), e._pt = d = new ft(e._pt, t, r, i, l, $l), d.e = f, d.u = "deg", e._props
      .push(r), d
  },
  Fo = function(e, t) {
    for (var r in t) e[r] = t[r];
    return e
  },
  af = function(e, t, r) {
    var i = Fo({}, r._gsap),
      n = "perspective,force3D,transformOrigin,svgOrigin",
      s = r.style,
      o, u, l, f, _, d, c, p;
    i.svg ? (l = r.getAttribute("transform"), r.setAttribute("transform", ""), s[fe] = t, o = on(r, 1), Qr(r, fe), r.setAttribute("transform", l)) : (l =
      getComputedStyle(r)[fe], s[fe] = t, o = on(r, 1), s[fe] = l);
    for (u in fr) l = i[u], f = o[u], l !== f && n.indexOf(u) < 0 && (c = Ge(l), p = Ge(f), _ = c !== p ? Or(r, u, l, p) : parseFloat(l), d = parseFloat(f), e
      ._pt = new ft(e._pt, o, u, _, d - _, Cs), e._pt.u = p || 0, e._props.push(u));
    Fo(o, i)
  };
lt("padding,margin,Width,Radius", function(a, e) {
  var t = "Top",
    r = "Right",
    i = "Bottom",
    n = "Left",
    s = (e < 3 ? [t, r, i, n] : [t + n, t + r, i + r, i + n]).map(function(o) {
      return e < 2 ? a + o : "border" + o + a
    });
  Vn[e > 1 ? "border" + a : a] = function(o, u, l, f, _) {
    var d, c;
    if (arguments.length < 4) return d = s.map(function(p) {
      return nr(o, p, l)
    }), c = d.join(" "), c.split(d[0]).length === 5 ? d[0] : c;
    d = (f + "").split(" "), c = {}, s.forEach(function(p, h) {
      return c[p] = d[h] = d[h] || d[(h - 1) / 2 | 0]
    }), o.init(u, c, _)
  }
});
var ao = {
  name: "css",
  register: Ms,
  targetTest: function(e) {
    return e.style && e.nodeType
  },
  init: function(e, t, r, i, n) {
    var s = this._props,
      o = e.style,
      u = r.vars.startAt,
      l, f, _, d, c, p, h, m, w, T, S, x, b, k, v, O;
    io || Ms(), this.styles = this.styles || Ga(e), O = this.styles.props, this.tween = r;
    for (h in t)
      if (h !== "autoRound" && (f = t[h], !(yt[h] && za(h, t, r, i, e, n)))) {
        if (c = typeof f, p = Vn[h], c === "function" && (f = f.call(r, i, e, n), c = typeof f), c === "string" && ~f.indexOf("random(") && (f = tn(f)), p)
          p(this, e, h, f, r) && (v = 1);
        else if (h.substr(0, 2) === "--") l = (getComputedStyle(e).getPropertyValue(h) + "").trim(), f += "", Sr.lastIndex = 0, Sr.test(l) || (m = Ge(l),
          w = Ge(f)), w ? m !== w && (l = Or(e, h, l, w) + w) : m && (f += m), this.add(o, "setProperty", l, f, i, n, 0, 0, h), s.push(h), O.push(h, 0, o[
          h]);
        else if (c !== "undefined") {
          if (u && h in u ? (l = typeof u[h] == "function" ? u[h].call(r, i, e, n) : u[h], Re(l) && ~l.indexOf("random(") && (l = tn(l)), Ge(l + "") ||
              l === "auto" || (l += bt.units[h] || Ge(nr(e, h)) || ""), (l + "").charAt(1) === "=" && (l = nr(e, h))) : l = nr(e, h), d = parseFloat(l), T =
            c === "string" && f.charAt(1) === "=" && f.substr(0, 2), T && (f = f.substr(2)), _ = parseFloat(f), h in Ht && (h === "autoAlpha" && (d === 1 &&
              nr(e, "visibility") === "hidden" && _ && (d = 0), O.push("visibility", 0, o.visibility), vr(this, o, "visibility", d ? "inherit" : "hidden",
                _ ? "inherit" : "hidden", !_)), h !== "scale" && h !== "transform" && (h = Ht[h], ~h.indexOf(",") && (h = h.split(",")[0]))), S = h in fr, S
            ) {
            if (this.styles.save(h), c === "string" && f.substring(0, 6) === "var(--" && (f = Rt(e, f.substring(4, f.indexOf(")"))), _ = parseFloat(f)),
              x || (b = e._gsap, b.renderTransform && !t.parseTransform || on(e, t.parseTransform), k = t.smoothOrigin !== !1 && b.smooth, x = this._pt =
                new ft(this._pt, o, fe, 0, 1, b.renderTransform, b, 0, -1), x.dep = 1), h === "scale") this._pt = new ft(this._pt, b, "scaleY", b.scaleY, (
              T ? _i(b.scaleY, T + _) : _) - b.scaleY || 0, Cs), this._pt.u = 0, s.push("scaleY", h), h += "X";
            else if (h === "transformOrigin") {
              O.push(ct, 0, o[ct]), f = tf(f), b.svg ? Ds(e, f, 0, k, 0, this) : (w = parseFloat(f.split(" ")[2]) || 0, w !== b.zOrigin && vr(this, b,
                "zOrigin", b.zOrigin, w), vr(this, o, h, Un(l), Un(f)));
              continue
            } else if (h === "svgOrigin") {
              Ds(e, f, 1, k, 0, this);
              continue
            } else if (h in Qa) {
              of(this, b, h, d, T ? _i(d, T + f) : f);
              continue
            } else if (h === "smoothOrigin") {
              vr(this, b, "smooth", b.smooth, f);
              continue
            } else if (h === "force3D") {
              b[h] = f;
              continue
            } else if (h === "transform") {
              af(this, f, e);
              continue
            }
          } else h in o || (h = Pi(h) || h);
          if (S || (_ || _ === 0) && (d || d === 0) && !Xl.test(f) && h in o) m = (l + "").substr((d + "").length), _ || (_ = 0), w = Ge(f) || (h in bt
            .units ? bt.units[h] : m), m !== w && (d = Or(e, h, l, w)), this._pt = new ft(this._pt, S ? b : o, h, d, (T ? _i(d, T + _) : _) - d, !S && (
            w === "px" || h === "zIndex") && t.autoRound !== !1 ? Ul : Cs), this._pt.u = w || 0, m !== w && w !== "%" && (this._pt.b = l, this._pt.r = Vl);
          else if (h in o) ef.call(this, e, h, l, T ? T + f : f);
          else if (h in e) this.add(e, h, l || e[h], T ? T + f : f, i, n);
          else if (h !== "parseTransform") {
            Hs(h, f);
            continue
          }
          S || (h in o ? O.push(h, 0, o[h]) : typeof e[h] == "function" ? O.push(h, 2, e[h]()) : O.push(h, 1, l || e[h])), s.push(h)
        }
      } v && Xa(this)
  },
  render: function(e, t) {
    if (t.tween._time || !no())
      for (var r = t._pt; r;) r.r(e, r.d), r = r._next;
    else t.styles.revert()
  },
  get: nr,
  aliases: Ht,
  getSetter: function(e, t, r) {
    var i = Ht[t];
    return i && i.indexOf(",") < 0 && (t = i), t in fr && t !== ct && (e._gsap.x || nr(e, "x")) ? r && ko === r ? t === "scale" ? ql : Hl : (ko = r ||
      {}) && (t === "scale" ? Kl : Ql) : e.style && !Us(e.style[t]) ? Wl : ~t.indexOf("-") ? Gl : to(e, t)
  },
  core: {
    _removeProperty: Qr,
    _getMatrix: oo
  }
};
ht.utils.checkPrefix = Pi;
ht.core.getStyleSaver = Ga;
(function(a, e, t, r) {
  var i = lt(a + "," + e + "," + t, function(n) {
    fr[n] = 1
  });
  lt(e, function(n) {
    bt.units[n] = "deg", Qa[n] = 1
  }), Ht[i[13]] = a + "," + e, lt(r, function(n) {
    var s = n.split(":");
    Ht[s[1]] = i[s[0]]
  })
})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent", "rotation,rotationX,rotationY,skewX,skewY",
  "transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective",
  "0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");
lt("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective", function(a) {
  bt.units[a] = "px"
});
ht.registerPlugin(ao);
var Es = ht.registerPlugin(ao) || ht,
  uf = Es.core.Tween;
const Mf = Object.freeze(Object.defineProperty({
  __proto__: null,
  Back: Al,
  Bounce: zl,
  CSSPlugin: ao,
  Circ: Yl,
  Cubic: Ol,
  Elastic: Rl,
  Expo: Il,
  Linear: kl,
  Power0: Tl,
  Power1: wl,
  Power2: bl,
  Power3: Sl,
  Power4: Pl,
  Quad: Cl,
  Quart: Ml,
  Quint: Dl,
  Sine: Ll,
  SteppedEase: Fl,
  Strong: El,
  TimelineLite: Le,
  TimelineMax: Le,
  TweenLite: xe,
  TweenMax: uf,
  default: Es,
  gsap: Es
}, Symbol.toStringTag, {
  value: "Module"
}));

function lf(a, e) {
  for (var t = 0; t < e.length; t++) {
    var r = e[t];
    r.enumerable = r.enumerable || !1, r.configurable = !0, "value" in r && (r.writable = !0), Object.defineProperty(a, r.key, r)
  }
}

function ff(a, e, t) {
  return e && lf(a.prototype, e), a
}
var Ie, Rn, Tt, Tr, wr, gi, Ja, Nr, Ui, eu, or, Bt, tu, ru = function() {
    return Ie || typeof window < "u" && (Ie = window.gsap) && Ie.registerPlugin && Ie
  },
  iu = 1,
  hi = [],
  X = [],
  Qt = [],
  Wi = Date.now,
  Rs = function(e, t) {
    return t
  },
  cf = function() {
    var e = Ui.core,
      t = e.bridge || {},
      r = e._scrollers,
      i = e._proxies;
    r.push.apply(r, X), i.push.apply(i, Qt), X = r, Qt = i, Rs = function(s, o) {
      return t[s](o)
    }
  },
  Pr = function(e, t) {
    return ~Qt.indexOf(e) && Qt[Qt.indexOf(e) + 1][t]
  },
  Gi = function(e) {
    return !!~eu.indexOf(e)
  },
  et = function(e, t, r, i, n) {
    return e.addEventListener(t, r, {
      passive: i !== !1,
      capture: !!n
    })
  },
  Je = function(e, t, r, i) {
    return e.removeEventListener(t, r, !!i)
  },
  gn = "scrollLeft",
  mn = "scrollTop",
  As = function() {
    return or && or.isPressed || X.cache++
  },
  Wn = function(e, t) {
    var r = function i(n) {
      if (n || n === 0) {
        iu && (Tt.history.scrollRestoration = "manual");
        var s = or && or.isPressed;
        n = i.v = Math.round(n) || (or && or.iOS ? 1 : 0), e(n), i.cacheID = X.cache, s && Rs("ss", n)
      } else(t || X.cache !== i.cacheID || Rs("ref")) && (i.cacheID = X.cache, i.v = e());
      return i.v + i.offset
    };
    return r.offset = 0, e && r
  },
  nt = {
    s: gn,
    p: "left",
    p2: "Left",
    os: "right",
    os2: "Right",
    d: "width",
    d2: "Width",
    a: "x",
    sc: Wn(function(a) {
      return arguments.length ? Tt.scrollTo(a, Ce.sc()) : Tt.pageXOffset || Tr[gn] || wr[gn] || gi[gn] || 0
    })
  },
  Ce = {
    s: mn,
    p: "top",
    p2: "Top",
    os: "bottom",
    os2: "Bottom",
    d: "height",
    d2: "Height",
    a: "y",
    op: nt,
    sc: Wn(function(a) {
      return arguments.length ? Tt.scrollTo(nt.sc(), a) : Tt.pageYOffset || Tr[mn] || wr[mn] || gi[mn] || 0
    })
  },
  at = function(e, t) {
    return (t && t._ctx && t._ctx.selector || Ie.utils.toArray)(e)[0] || (typeof e == "string" && Ie.config().nullTargetWarn !== !1 ? console.warn(
      "Element not found:", e) : null)
  },
  hf = function(e, t) {
    for (var r = t.length; r--;)
      if (t[r] === e || t[r].contains(e)) return !0;
    return !1
  },
  Mr = function(e, t) {
    var r = t.s,
      i = t.sc;
    Gi(e) && (e = Tr.scrollingElement || wr);
    var n = X.indexOf(e),
      s = i === Ce.sc ? 1 : 2;
    !~n && (n = X.push(e) - 1), X[n + s] || et(e, "scroll", As);
    var o = X[n + s],
      u = o || (X[n + s] = Wn(Pr(e, r), !0) || (Gi(e) ? i : Wn(function(l) {
        return arguments.length ? e[r] = l : e[r]
      })));
    return u.target = e, o || (u.smooth = Ie.getProperty(e, "scrollBehavior") === "smooth"), u
  },
  Fs = function(e, t, r) {
    var i = e,
      n = e,
      s = Wi(),
      o = s,
      u = t || 50,
      l = Math.max(500, u * 3),
      f = function(p, h) {
        var m = Wi();
        h || m - s > u ? (n = i, i = p, o = s, s = m) : r ? i += p : i = n + (p - n) / (m - o) * (s - o)
      },
      _ = function() {
        n = i = r ? 0 : i, o = s = 0
      },
      d = function(p) {
        var h = o,
          m = n,
          w = Wi();
        return (p || p === 0) && p !== i && f(p), s === o || w - o > l ? 0 : (i + (r ? m : -m)) / ((r ? w : s) - h) * 1e3
      };
    return {
      update: f,
      reset: _,
      getVelocity: d
    }
  },
  Ri = function(e, t) {
    return t && !e._gsapAllow && e.preventDefault(), e.changedTouches ? e.changedTouches[0] : e
  },
  zo = function(e) {
    var t = Math.max.apply(Math, e),
      r = Math.min.apply(Math, e);
    return Math.abs(t) >= Math.abs(r) ? t : r
  },
  nu = function() {
    Ui = Ie.core.globals().ScrollTrigger, Ui && Ui.core && cf()
  },
  su = function(e) {
    return Ie = e || ru(), !Rn && Ie && typeof document < "u" && document.body && (Tt = window, Tr = document, wr = Tr.documentElement, gi = Tr.body, eu = [Tt,
        Tr, wr, gi
      ], Ie.utils.clamp, tu = Ie.core.context || function() {}, Nr = "onpointerenter" in gi ? "pointer" : "mouse", Ja = ve.isTouch = Tt.matchMedia && Tt
      .matchMedia("(hover: none), (pointer: coarse)").matches ? 1 : "ontouchstart" in Tt || navigator.maxTouchPoints > 0 || navigator.msMaxTouchPoints > 0 ?
      2 : 0, Bt = ve.eventTypes = ("ontouchstart" in wr ? "touchstart,touchmove,touchcancel,touchend" : "onpointerdown" in wr ?
        "pointerdown,pointermove,pointercancel,pointerup" : "mousedown,mousemove,mouseup,mouseup").split(","), setTimeout(function() {
        return iu = 0
      }, 500), nu(), Rn = 1), Rn
  };
nt.op = Ce;
X.cache = 0;
var ve = (function() {
  function a(t) {
    this.init(t)
  }
  var e = a.prototype;
  return e.init = function(r) {
    Rn || su(Ie) || console.warn("Please gsap.registerPlugin(Observer)"), Ui || nu();
    var i = r.tolerance,
      n = r.dragMinimum,
      s = r.type,
      o = r.target,
      u = r.lineHeight,
      l = r.debounce,
      f = r.preventDefault,
      _ = r.onStop,
      d = r.onStopDelay,
      c = r.ignore,
      p = r.wheelSpeed,
      h = r.event,
      m = r.onDragStart,
      w = r.onDragEnd,
      T = r.onDrag,
      S = r.onPress,
      x = r.onRelease,
      b = r.onRight,
      k = r.onLeft,
      v = r.onUp,
      O = r.onDown,
      P = r.onChangeX,
      C = r.onChangeY,
      z = r.onChange,
      M = r.onToggleX,
      U = r.onToggleY,
      $ = r.onHover,
      K = r.onHoverEnd,
      W = r.onMove,
      F = r.ignoreCheck,
      Z = r.isNormalizer,
      ne = r.onGestureStart,
      g = r.onGestureEnd,
      se = r.onWheel,
      Qe = r.onEnable,
      Ft = r.onDisable,
      ce = r.onClick,
      Ae = r.scrollSpeed,
      Ne = r.capture,
      Te = r.allowClicks,
      Ze = r.lockAxis,
      Be = r.onLockAxis;
    this.target = o = at(o) || wr, this.vars = r, c && (c = Ie.utils.toArray(c)), i = i || 1e-9, n = n || 0, p = p || 1, Ae = Ae || 1, s = s ||
      "wheel,touch,pointer", l = l !== !1, u || (u = parseFloat(Tt.getComputedStyle(gi).lineHeight) || 22);
    var cr, je, st, Q, pe, ot, _t, y = this,
      dt = 0,
      jt = 0,
      hr = r.passive || !f && r.passive !== !1,
      he = Mr(o, nt),
      Jt = Mr(o, Ce),
      _r = he(),
      Er = Jt(),
      Oe = ~s.indexOf("touch") && !~s.indexOf("pointer") && Bt[0] === "pointerdown",
      dr = Gi(o),
      ge = o.ownerDocument || Tr,
      zt = [0, 0, 0],
      kt = [0, 0, 0],
      er = 0,
      Ci = function() {
        return er = Wi()
      },
      we = function(A, j) {
        return (y.event = A) && c && hf(A.target, c) || j && Oe && A.pointerType !== "touch" || F && F(A, j)
      },
      hn = function() {
        y._vx.reset(), y._vy.reset(), je.pause(), _ && _(y)
      },
      tr = function() {
        var A = y.deltaX = zo(zt),
          j = y.deltaY = zo(kt),
          D = Math.abs(A) >= i,
          L = Math.abs(j) >= i;
        z && (D || L) && z(y, A, j, zt, kt), D && (b && y.deltaX > 0 && b(y), k && y.deltaX < 0 && k(y), P && P(y), M && y.deltaX < 0 != dt < 0 && M(y),
            dt = y.deltaX, zt[0] = zt[1] = zt[2] = 0), L && (O && y.deltaY > 0 && O(y), v && y.deltaY < 0 && v(y), C && C(y), U && y.deltaY < 0 != jt <
            0 && U(y), jt = y.deltaY, kt[0] = kt[1] = kt[2] = 0), (Q || st) && (W && W(y), st && (m && st === 1 && m(y), T && T(y), st = 0), Q = !1),
          ot && !(ot = !1) && Be && Be(y), pe && (se(y), pe = !1), cr = 0
      },
      ri = function(A, j, D) {
        zt[D] += A, kt[D] += j, y._vx.update(A), y._vy.update(j), l ? cr || (cr = requestAnimationFrame(tr)) : tr()
      },
      ii = function(A, j) {
        Ze && !_t && (y.axis = _t = Math.abs(A) > Math.abs(j) ? "x" : "y", ot = !0), _t !== "y" && (zt[2] += A, y._vx.update(A, !0)), _t !== "x" && (kt[
          2] += j, y._vy.update(j, !0)), l ? cr || (cr = requestAnimationFrame(tr)) : tr()
      },
      pr = function(A) {
        if (!we(A, 1)) {
          A = Ri(A, f);
          var j = A.clientX,
            D = A.clientY,
            L = j - y.x,
            R = D - y.y,
            I = y.isDragging;
          y.x = j, y.y = D, (I || (L || R) && (Math.abs(y.startX - j) >= n || Math.abs(y.startY - D) >= n)) && (st = I ? 2 : 1, I || (y.isDragging = !0),
            ii(L, R))
        }
      },
      Rr = y.onPress = function(Y) {
        we(Y, 1) || Y && Y.button || (y.axis = _t = null, je.pause(), y.isPressed = !0, Y = Ri(Y), dt = jt = 0, y.startX = y.x = Y.clientX, y.startY = y
          .y = Y.clientY, y._vx.reset(), y._vy.reset(), et(Z ? o : ge, Bt[1], pr, hr, !0), y.deltaX = y.deltaY = 0, S && S(y))
      },
      V = y.onRelease = function(Y) {
        if (!we(Y, 1)) {
          Je(Z ? o : ge, Bt[1], pr, !0);
          var A = !isNaN(y.y - y.startY),
            j = y.isDragging,
            D = j && (Math.abs(y.x - y.startX) > 3 || Math.abs(y.y - y.startY) > 3),
            L = Ri(Y);
          !D && A && (y._vx.reset(), y._vy.reset(), f && Te && Ie.delayedCall(.08, function() {
            if (Wi() - er > 300 && !Y.defaultPrevented) {
              if (Y.target.click) Y.target.click();
              else if (ge.createEvent) {
                var R = ge.createEvent("MouseEvents");
                R.initMouseEvent("click", !0, !0, Tt, 1, L.screenX, L.screenY, L.clientX, L.clientY, !1, !1, !1, !1, 0, null), Y.target
                  .dispatchEvent(R)
              }
            }
          })), y.isDragging = y.isGesturing = y.isPressed = !1, _ && j && !Z && je.restart(!0), st && tr(), w && j && w(y), x && x(y, D)
        }
      },
      Ar = function(A) {
        return A.touches && A.touches.length > 1 && (y.isGesturing = !0) && ne(A, y.isDragging)
      },
      Lt = function() {
        return (y.isGesturing = !1) || g(y)
      },
      It = function(A) {
        if (!we(A)) {
          var j = he(),
            D = Jt();
          ri((j - _r) * Ae, (D - Er) * Ae, 1), _r = j, Er = D, _ && je.restart(!0)
        }
      },
      Yt = function(A) {
        if (!we(A)) {
          A = Ri(A, f), se && (pe = !0);
          var j = (A.deltaMode === 1 ? u : A.deltaMode === 2 ? Tt.innerHeight : 1) * p;
          ri(A.deltaX * j, A.deltaY * j, 0), _ && !Z && je.restart(!0)
        }
      },
      Fr = function(A) {
        if (!we(A)) {
          var j = A.clientX,
            D = A.clientY,
            L = j - y.x,
            R = D - y.y;
          y.x = j, y.y = D, Q = !0, _ && je.restart(!0), (L || R) && ii(L, R)
        }
      },
      ni = function(A) {
        y.event = A, $(y)
      },
      rr = function(A) {
        y.event = A, K(y)
      },
      Oi = function(A) {
        return we(A) || Ri(A, f) && ce(y)
      };
    je = y._dc = Ie.delayedCall(d || .25, hn).pause(), y.deltaX = y.deltaY = 0, y._vx = Fs(0, 50, !0), y._vy = Fs(0, 50, !0), y.scrollX = he, y.scrollY =
      Jt, y.isDragging = y.isGesturing = y.isPressed = !1, tu(this), y.enable = function(Y) {
        return y.isEnabled || (et(dr ? ge : o, "scroll", As), s.indexOf("scroll") >= 0 && et(dr ? ge : o, "scroll", It, hr, Ne), s.indexOf("wheel") >=
          0 && et(o, "wheel", Yt, hr, Ne), (s.indexOf("touch") >= 0 && Ja || s.indexOf("pointer") >= 0) && (et(o, Bt[0], Rr, hr, Ne), et(ge, Bt[2], V),
            et(ge, Bt[3], V), Te && et(o, "click", Ci, !0, !0), ce && et(o, "click", Oi), ne && et(ge, "gesturestart", Ar), g && et(ge, "gestureend",
              Lt), $ && et(o, Nr + "enter", ni), K && et(o, Nr + "leave", rr), W && et(o, Nr + "move", Fr)), y.isEnabled = !0, y.isDragging = y
          .isGesturing = y.isPressed = Q = st = !1, y._vx.reset(), y._vy.reset(), _r = he(), Er = Jt(), Y && Y.type && Rr(Y), Qe && Qe(y)), y
      }, y.disable = function() {
        y.isEnabled && (hi.filter(function(Y) {
            return Y !== y && Gi(Y.target)
          }).length || Je(dr ? ge : o, "scroll", As), y.isPressed && (y._vx.reset(), y._vy.reset(), Je(Z ? o : ge, Bt[1], pr, !0)), Je(dr ? ge : o,
            "scroll", It, Ne), Je(o, "wheel", Yt, Ne), Je(o, Bt[0], Rr, Ne), Je(ge, Bt[2], V), Je(ge, Bt[3], V), Je(o, "click", Ci, !0), Je(o, "click",
            Oi), Je(ge, "gesturestart", Ar), Je(ge, "gestureend", Lt), Je(o, Nr + "enter", ni), Je(o, Nr + "leave", rr), Je(o, Nr + "move", Fr), y
          .isEnabled = y.isPressed = y.isDragging = !1, Ft && Ft(y))
      }, y.kill = y.revert = function() {
        y.disable();
        var Y = hi.indexOf(y);
        Y >= 0 && hi.splice(Y, 1), or === y && (or = 0)
      }, hi.push(y), Z && Gi(o) && (or = y), y.enable(h)
  }, ff(a, [{
    key: "velocityX",
    get: function() {
      return this._vx.getVelocity()
    }
  }, {
    key: "velocityY",
    get: function() {
      return this._vy.getVelocity()
    }
  }]), a
})();
ve.version = "3.13.0";
ve.create = function(a) {
  return new ve(a)
};
ve.register = su;
ve.getAll = function() {
  return hi.slice()
};
ve.getById = function(a) {
  return hi.filter(function(e) {
    return e.vars.id === a
  })[0]
};
ru() && Ie.registerPlugin(ve);
var E, ui, B, ie, xt, J, uo, Gn, an, Hi, Li, yn, Ue, Jn, zs, rt, Lo, Io, li, ou, ls, au, tt, Ls, uu, lu, mr, Is, lo, mi, fo, Hn, Ys, fs, xn = 1,
  We = Date.now,
  cs = We(),
  At = 0,
  Ii = 0,
  Yo = function(e, t, r) {
    var i = mt(e) && (e.substr(0, 6) === "clamp(" || e.indexOf("max") > -1);
    return r["_" + t + "Clamp"] = i, i ? e.substr(6, e.length - 7) : e
  },
  No = function(e, t) {
    return t && (!mt(e) || e.substr(0, 6) !== "clamp(") ? "clamp(" + e + ")" : e
  },
  _f = function a() {
    return Ii && requestAnimationFrame(a)
  },
  Bo = function() {
    return Jn = 1
  },
  Xo = function() {
    return Jn = 0
  },
  Wt = function(e) {
    return e
  },
  Yi = function(e) {
    return Math.round(e * 1e5) / 1e5 || 0
  },
  fu = function() {
    return typeof window < "u"
  },
  cu = function() {
    return E || fu() && (E = window.gsap) && E.registerPlugin && E
  },
  Zr = function(e) {
    return !!~uo.indexOf(e)
  },
  hu = function(e) {
    return (e === "Height" ? fo : B["inner" + e]) || xt["client" + e] || J["client" + e]
  },
  _u = function(e) {
    return Pr(e, "getBoundingClientRect") || (Zr(e) ? function() {
      return In.width = B.innerWidth, In.height = fo, In
    } : function() {
      return sr(e)
    })
  },
  df = function(e, t, r) {
    var i = r.d,
      n = r.d2,
      s = r.a;
    return (s = Pr(e, "getBoundingClientRect")) ? function() {
      return s()[i]
    } : function() {
      return (t ? hu(n) : e["client" + n]) || 0
    }
  },
  pf = function(e, t) {
    return !t || ~Qt.indexOf(e) ? _u(e) : function() {
      return In
    }
  },
  qt = function(e, t) {
    var r = t.s,
      i = t.d2,
      n = t.d,
      s = t.a;
    return Math.max(0, (r = "scroll" + i) && (s = Pr(e, r)) ? s() - _u(e)()[n] : Zr(e) ? (xt[r] || J[r]) - hu(i) : e[r] - e["offset" + i])
  },
  vn = function(e, t) {
    for (var r = 0; r < li.length; r += 3)(!t || ~t.indexOf(li[r + 1])) && e(li[r], li[r + 1], li[r + 2])
  },
  mt = function(e) {
    return typeof e == "string"
  },
  He = function(e) {
    return typeof e == "function"
  },
  Ni = function(e) {
    return typeof e == "number"
  },
  Br = function(e) {
    return typeof e == "object"
  },
  Ai = function(e, t, r) {
    return e && e.progress(t ? 0 : 1) && r && e.pause()
  },
  hs = function(e, t) {
    if (e.enabled) {
      var r = e._ctx ? e._ctx.add(function() {
        return t(e)
      }) : t(e);
      r && r.totalTime && (e.callbackAnimation = r)
    }
  },
  oi = Math.abs,
  du = "left",
  pu = "top",
  co = "right",
  ho = "bottom",
  Hr = "width",
  qr = "height",
  qi = "Right",
  Ki = "Left",
  Qi = "Top",
  Zi = "Bottom",
  be = "padding",
  Ot = "margin",
  ki = "Width",
  _o = "Height",
  ke = "px",
  Mt = function(e) {
    return B.getComputedStyle(e)
  },
  gf = function(e) {
    var t = Mt(e).position;
    e.style.position = t === "absolute" || t === "fixed" ? t : "relative"
  },
  $o = function(e, t) {
    for (var r in t) r in e || (e[r] = t[r]);
    return e
  },
  sr = function(e, t) {
    var r = t && Mt(e)[zs] !== "matrix(1, 0, 0, 1, 0, 0)" && E.to(e, {
        x: 0,
        y: 0,
        xPercent: 0,
        yPercent: 0,
        rotation: 0,
        rotationX: 0,
        rotationY: 0,
        scale: 1,
        skewX: 0,
        skewY: 0
      }).progress(1),
      i = e.getBoundingClientRect();
    return r && r.progress(0).kill(), i
  },
  qn = function(e, t) {
    var r = t.d2;
    return e["offset" + r] || e["client" + r] || 0
  },
  gu = function(e) {
    var t = [],
      r = e.labels,
      i = e.duration(),
      n;
    for (n in r) t.push(r[n] / i);
    return t
  },
  mf = function(e) {
    return function(t) {
      return E.utils.snap(gu(e), t)
    }
  },
  po = function(e) {
    var t = E.utils.snap(e),
      r = Array.isArray(e) && e.slice(0).sort(function(i, n) {
        return i - n
      });
    return r ? function(i, n, s) {
      s === void 0 && (s = .001);
      var o;
      if (!n) return t(i);
      if (n > 0) {
        for (i -= s, o = 0; o < r.length; o++)
          if (r[o] >= i) return r[o];
        return r[o - 1]
      } else
        for (o = r.length, i += s; o--;)
          if (r[o] <= i) return r[o];
      return r[0]
    } : function(i, n, s) {
      s === void 0 && (s = .001);
      var o = t(i);
      return !n || Math.abs(o - i) < s || o - i < 0 == n < 0 ? o : t(n < 0 ? i - e : i + e)
    }
  },
  yf = function(e) {
    return function(t, r) {
      return po(gu(e))(t, r.direction)
    }
  },
  Tn = function(e, t, r, i) {
    return r.split(",").forEach(function(n) {
      return e(t, n, i)
    })
  },
  Ee = function(e, t, r, i, n) {
    return e.addEventListener(t, r, {
      passive: !i,
      capture: !!n
    })
  },
  De = function(e, t, r, i) {
    return e.removeEventListener(t, r, !!i)
  },
  wn = function(e, t, r) {
    r = r && r.wheelHandler, r && (e(t, "wheel", r), e(t, "touchmove", r))
  },
  Vo = {
    startColor: "green",
    endColor: "red",
    indent: 0,
    fontSize: "16px",
    fontWeight: "normal"
  },
  bn = {
    toggleActions: "play",
    anticipatePin: 0
  },
  Kn = {
    top: 0,
    left: 0,
    center: .5,
    bottom: 1,
    right: 1
  },
  An = function(e, t) {
    if (mt(e)) {
      var r = e.indexOf("="),
        i = ~r ? +(e.charAt(r - 1) + 1) * parseFloat(e.substr(r + 1)) : 0;
      ~r && (e.indexOf("%") > r && (i *= t / 100), e = e.substr(0, r - 1)), e = i + (e in Kn ? Kn[e] * t : ~e.indexOf("%") ? parseFloat(e) * t / 100 :
        parseFloat(e) || 0)
    }
    return e
  },
  Sn = function(e, t, r, i, n, s, o, u) {
    var l = n.startColor,
      f = n.endColor,
      _ = n.fontSize,
      d = n.indent,
      c = n.fontWeight,
      p = ie.createElement("div"),
      h = Zr(r) || Pr(r, "pinType") === "fixed",
      m = e.indexOf("scroller") !== -1,
      w = h ? J : r,
      T = e.indexOf("start") !== -1,
      S = T ? l : f,
      x = "border-color:" + S + ";font-size:" + _ + ";color:" + S + ";font-weight:" + c +
      ";pointer-events:none;white-space:nowrap;font-family:sans-serif,Arial;z-index:1000;padding:4px 8px;border-width:0;border-style:solid;";
    return x += "position:" + ((m || u) && h ? "fixed;" : "absolute;"), (m || u || !h) && (x += (i === Ce ? co : ho) + ":" + (s + parseFloat(d)) + "px;"), o &&
      (x += "box-sizing:border-box;text-align:left;width:" + o.offsetWidth + "px;"), p._isStart = T, p.setAttribute("class", "gsap-marker-" + e + (t ?
        " marker-" + t : "")), p.style.cssText = x, p.innerText = t || t === 0 ? e + "-" + t : e, w.children[0] ? w.insertBefore(p, w.children[0]) : w
      .appendChild(p), p._offset = p["offset" + i.op.d2], Fn(p, 0, i, T), p
  },
  Fn = function(e, t, r, i) {
    var n = {
        display: "block"
      },
      s = r[i ? "os2" : "p2"],
      o = r[i ? "p2" : "os2"];
    e._isFlipped = i, n[r.a + "Percent"] = i ? -100 : 0, n[r.a] = i ? "1px" : 0, n["border" + s + ki] = 1, n["border" + o + ki] = 0, n[r.p] = t + "px", E.set(e,
      n)
  },
  N = [],
  Ns = {},
  un, Uo = function() {
    return We() - At > 34 && (un || (un = requestAnimationFrame(ar)))
  },
  ai = function() {
    (!tt || !tt.isPressed || tt.startX > J.clientWidth) && (X.cache++, tt ? un || (un = requestAnimationFrame(ar)) : ar(), At || Jr("scrollStart"), At = We())
  },
  _s = function() {
    lu = B.innerWidth, uu = B.innerHeight
  },
  Bi = function(e) {
    X.cache++, (e === !0 || !Ue && !au && !ie.fullscreenElement && !ie.webkitFullscreenElement && (!Ls || lu !== B.innerWidth || Math.abs(B.innerHeight - uu) >
      B.innerHeight * .25)) && Gn.restart(!0)
  },
  jr = {},
  xf = [],
  mu = function a() {
    return De(G, "scrollEnd", a) || $r(!0)
  },
  Jr = function(e) {
    return jr[e] && jr[e].map(function(t) {
      return t()
    }) || xf
  },
  gt = [],
  yu = function(e) {
    for (var t = 0; t < gt.length; t += 5)(!e || gt[t + 4] && gt[t + 4].query === e) && (gt[t].style.cssText = gt[t + 1], gt[t].getBBox && gt[t].setAttribute(
      "transform", gt[t + 2] || ""), gt[t + 3].uncache = 1)
  },
  go = function(e, t) {
    var r;
    for (rt = 0; rt < N.length; rt++) r = N[rt], r && (!t || r._ctx === t) && (e ? r.kill(1) : r.revert(!0, !0));
    Hn = !0, t && yu(t), t || Jr("revert")
  },
  xu = function(e, t) {
    X.cache++, (t || !it) && X.forEach(function(r) {
      return He(r) && r.cacheID++ && (r.rec = 0)
    }), mt(e) && (B.history.scrollRestoration = lo = e)
  },
  it, Kr = 0,
  Wo, vf = function() {
    if (Wo !== Kr) {
      var e = Wo = Kr;
      requestAnimationFrame(function() {
        return e === Kr && $r(!0)
      })
    }
  },
  vu = function() {
    J.appendChild(mi), fo = !tt && mi.offsetHeight || B.innerHeight, J.removeChild(mi)
  },
  Go = function(e) {
    return an(".gsap-marker-start, .gsap-marker-end, .gsap-marker-scroller-start, .gsap-marker-scroller-end").forEach(function(t) {
      return t.style.display = e ? "none" : "block"
    })
  },
  $r = function(e, t) {
    if (xt = ie.documentElement, J = ie.body, uo = [B, ie, xt, J], At && !e && !Hn) {
      Ee(G, "scrollEnd", mu);
      return
    }
    vu(), it = G.isRefreshing = !0, X.forEach(function(i) {
      return He(i) && ++i.cacheID && (i.rec = i())
    });
    var r = Jr("refreshInit");
    ou && G.sort(), t || go(), X.forEach(function(i) {
      He(i) && (i.smooth && (i.target.style.scrollBehavior = "auto"), i(0))
    }), N.slice(0).forEach(function(i) {
      return i.refresh()
    }), Hn = !1, N.forEach(function(i) {
      if (i._subPinOffset && i.pin) {
        var n = i.vars.horizontal ? "offsetWidth" : "offsetHeight",
          s = i.pin[n];
        i.revert(!0, 1), i.adjustPinSpacing(i.pin[n] - s), i.refresh()
      }
    }), Ys = 1, Go(!0), N.forEach(function(i) {
      var n = qt(i.scroller, i._dir),
        s = i.vars.end === "max" || i._endClamp && i.end > n,
        o = i._startClamp && i.start >= n;
      (s || o) && i.setPositions(o ? n - 1 : i.start, s ? Math.max(o ? n : i.start + 1, n) : i.end, !0)
    }), Go(!1), Ys = 0, r.forEach(function(i) {
      return i && i.render && i.render(-1)
    }), X.forEach(function(i) {
      He(i) && (i.smooth && requestAnimationFrame(function() {
        return i.target.style.scrollBehavior = "smooth"
      }), i.rec && i(i.rec))
    }), xu(lo, 1), Gn.pause(), Kr++, it = 2, ar(2), N.forEach(function(i) {
      return He(i.vars.onRefresh) && i.vars.onRefresh(i)
    }), it = G.isRefreshing = !1, Jr("refresh")
  },
  Bs = 0,
  zn = 1,
  ji, ar = function(e) {
    if (e === 2 || !it && !Hn) {
      G.isUpdating = !0, ji && ji.update(0);
      var t = N.length,
        r = We(),
        i = r - cs >= 50,
        n = t && N[0].scroll();
      if (zn = Bs > n ? -1 : 1, it || (Bs = n), i && (At && !Jn && r - At > 200 && (At = 0, Jr("scrollEnd")), Li = cs, cs = r), zn < 0) {
        for (rt = t; rt-- > 0;) N[rt] && N[rt].update(0, i);
        zn = 1
      } else
        for (rt = 0; rt < t; rt++) N[rt] && N[rt].update(0, i);
      G.isUpdating = !1
    }
    un = 0
  },
  Xs = [du, pu, ho, co, Ot + Zi, Ot + qi, Ot + Qi, Ot + Ki, "display", "flexShrink", "float", "zIndex", "gridColumnStart", "gridColumnEnd", "gridRowStart",
    "gridRowEnd", "gridArea", "justifySelf", "alignSelf", "placeSelf", "order"
  ],
  Ln = Xs.concat([Hr, qr, "boxSizing", "max" + ki, "max" + _o, "position", Ot, be, be + Qi, be + qi, be + Zi, be + Ki]),
  Tf = function(e, t, r) {
    yi(r);
    var i = e._gsap;
    if (i.spacerIsNative) yi(i.spacerState);
    else if (e._gsap.swappedIn) {
      var n = t.parentNode;
      n && (n.insertBefore(e, t), n.removeChild(t))
    }
    e._gsap.swappedIn = !1
  },
  ds = function(e, t, r, i) {
    if (!e._gsap.swappedIn) {
      for (var n = Xs.length, s = t.style, o = e.style, u; n--;) u = Xs[n], s[u] = r[u];
      s.position = r.position === "absolute" ? "absolute" : "relative", r.display === "inline" && (s.display = "inline-block"), o[ho] = o[co] = "auto", s
        .flexBasis = r.flexBasis || "auto", s.overflow = "visible", s.boxSizing = "border-box", s[Hr] = qn(e, nt) + ke, s[qr] = qn(e, Ce) + ke, s[be] = o[Ot] =
        o[pu] = o[du] = "0", yi(i), o[Hr] = o["max" + ki] = r[Hr], o[qr] = o["max" + _o] = r[qr], o[be] = r[be], e.parentNode !== t && (e.parentNode
          .insertBefore(t, e), t.appendChild(e)), e._gsap.swappedIn = !0
    }
  },
  wf = /([A-Z])/g,
  yi = function(e) {
    if (e) {
      var t = e.t.style,
        r = e.length,
        i = 0,
        n, s;
      for ((e.t._gsap || E.core.getCache(e.t)).uncache = 1; i < r; i += 2) s = e[i + 1], n = e[i], s ? t[n] = s : t[n] && t.removeProperty(n.replace(wf, "-$1")
        .toLowerCase())
    }
  },
  Pn = function(e) {
    for (var t = Ln.length, r = e.style, i = [], n = 0; n < t; n++) i.push(Ln[n], r[Ln[n]]);
    return i.t = e, i
  },
  bf = function(e, t, r) {
    for (var i = [], n = e.length, s = r ? 8 : 0, o; s < n; s += 2) o = e[s], i.push(o, o in t ? t[o] : e[s + 1]);
    return i.t = e.t, i
  },
  In = {
    left: 0,
    top: 0
  },
  Ho = function(e, t, r, i, n, s, o, u, l, f, _, d, c, p) {
    He(e) && (e = e(u)), mt(e) && e.substr(0, 3) === "max" && (e = d + (e.charAt(4) === "=" ? An("0" + e.substr(3), r) : 0));
    var h = c ? c.time() : 0,
      m, w, T;
    if (c && c.seek(0), isNaN(e) || (e = +e), Ni(e)) c && (e = E.utils.mapRange(c.scrollTrigger.start, c.scrollTrigger.end, 0, d, e)), o && Fn(o, r, i, !0);
    else {
      He(t) && (t = t(u));
      var S = (e || "0").split(" "),
        x, b, k, v;
      T = at(t, u) || J, x = sr(T) || {}, (!x || !x.left && !x.top) && Mt(T).display === "none" && (v = T.style.display, T.style.display = "block", x = sr(T),
          v ? T.style.display = v : T.style.removeProperty("display")), b = An(S[0], x[i.d]), k = An(S[1] || "0", r), e = x[i.p] - l[i.p] - f + b + n - k, o &&
        Fn(o, k, i, r - k < 20 || o._isStart && k > 20), r -= r - k
    }
    if (p && (u[p] = e || -.001, e < 0 && (e = 0)), s) {
      var O = e + r,
        P = s._isStart;
      m = "scroll" + i.d2, Fn(s, O, i, P && O > 20 || !P && (_ ? Math.max(J[m], xt[m]) : s.parentNode[m]) <= O + 1), _ && (l = sr(o), _ && (s.style[i.op.p] = l[
        i.op.p] - i.op.m - s._offset + ke))
    }
    return c && T && (m = sr(T), c.seek(d), w = sr(T), c._caScrollDist = m[i.p] - w[i.p], e = e / c._caScrollDist * d), c && c.seek(h), c ? e : Math.round(e)
  },
  Sf = /(webkit|moz|length|cssText|inset)/i,
  qo = function(e, t, r, i) {
    if (e.parentNode !== t) {
      var n = e.style,
        s, o;
      if (t === J) {
        e._stOrig = n.cssText, o = Mt(e);
        for (s in o) !+s && !Sf.test(s) && o[s] && typeof n[s] == "string" && s !== "0" && (n[s] = o[s]);
        n.top = r, n.left = i
      } else n.cssText = e._stOrig;
      E.core.getCache(e).uncache = 1, t.appendChild(e)
    }
  },
  Tu = function(e, t, r) {
    var i = t,
      n = i;
    return function(s) {
      var o = Math.round(e());
      return o !== i && o !== n && Math.abs(o - i) > 3 && Math.abs(o - n) > 3 && (s = o, r && r()), n = i, i = Math.round(s), i
    }
  },
  kn = function(e, t, r) {
    var i = {};
    i[t.p] = "+=" + r, E.set(e, i)
  },
  Ko = function(e, t) {
    var r = Mr(e, t),
      i = "_scroll" + t.p2,
      n = function s(o, u, l, f, _) {
        var d = s.tween,
          c = u.onComplete,
          p = {};
        l = l || r();
        var h = Tu(r, l, function() {
          d.kill(), s.tween = 0
        });
        return _ = f && _ || 0, f = f || o - l, d && d.kill(), u[i] = o, u.inherit = !1, u.modifiers = p, p[i] = function() {
          return h(l + f * d.ratio + _ * d.ratio * d.ratio)
        }, u.onUpdate = function() {
          X.cache++, s.tween && ar()
        }, u.onComplete = function() {
          s.tween = 0, c && c.call(d)
        }, d = s.tween = E.to(e, u), d
      };
    return e[i] = r, r.wheelHandler = function() {
      return n.tween && n.tween.kill() && (n.tween = 0)
    }, Ee(e, "wheel", r.wheelHandler), G.isTouch && Ee(e, "touchmove", r.wheelHandler), n
  },
  G = (function() {
    function a(t, r) {
      ui || a.register(E) || console.warn("Please gsap.registerPlugin(ScrollTrigger)"), Is(this), this.init(t, r)
    }
    var e = a.prototype;
    return e.init = function(r, i) {
      if (this.progress = this.start = 0, this.vars && this.kill(!0, !0), !Ii) {
        this.update = this.refresh = this.kill = Wt;
        return
      }
      r = $o(mt(r) || Ni(r) || r.nodeType ? {
        trigger: r
      } : r, bn);
      var n = r,
        s = n.onUpdate,
        o = n.toggleClass,
        u = n.id,
        l = n.onToggle,
        f = n.onRefresh,
        _ = n.scrub,
        d = n.trigger,
        c = n.pin,
        p = n.pinSpacing,
        h = n.invalidateOnRefresh,
        m = n.anticipatePin,
        w = n.onScrubComplete,
        T = n.onSnapComplete,
        S = n.once,
        x = n.snap,
        b = n.pinReparent,
        k = n.pinSpacer,
        v = n.containerAnimation,
        O = n.fastScrollEnd,
        P = n.preventOverlaps,
        C = r.horizontal || r.containerAnimation && r.horizontal !== !1 ? nt : Ce,
        z = !_ && _ !== 0,
        M = at(r.scroller || B),
        U = E.core.getCache(M),
        $ = Zr(M),
        K = ("pinType" in r ? r.pinType : Pr(M, "pinType") || $ && "fixed") === "fixed",
        W = [r.onEnter, r.onLeave, r.onEnterBack, r.onLeaveBack],
        F = z && r.toggleActions.split(" "),
        Z = "markers" in r ? r.markers : bn.markers,
        ne = $ ? 0 : parseFloat(Mt(M)["border" + C.p2 + ki]) || 0,
        g = this,
        se = r.onRefreshInit && function() {
          return r.onRefreshInit(g)
        },
        Qe = df(M, $, C),
        Ft = pf(M, $),
        ce = 0,
        Ae = 0,
        Ne = 0,
        Te = Mr(M, C),
        Ze, Be, cr, je, st, Q, pe, ot, _t, y, dt, jt, hr, he, Jt, _r, Er, Oe, dr, ge, zt, kt, er, Ci, we, hn, tr, ri, ii, pr, Rr, V, Ar, Lt, It, Yt, Fr, ni,
        rr;
      if (g._startClamp = g._endClamp = !1, g._dir = C, m *= 45, g.scroller = M, g.scroll = v ? v.time.bind(v) : Te, je = Te(), g.vars = r, i = i || r
        .animation, "refreshPriority" in r && (ou = 1, r.refreshPriority === -9999 && (ji = g)), U.tweenScroll = U.tweenScroll || {
          top: Ko(M, Ce),
          left: Ko(M, nt)
        }, g.tweenTo = Ze = U.tweenScroll[C.p], g.scrubDuration = function(D) {
          Ar = Ni(D) && D, Ar ? V ? V.duration(D) : V = E.to(i, {
            ease: "expo",
            totalProgress: "+=0",
            inherit: !1,
            duration: Ar,
            paused: !0,
            onComplete: function() {
              return w && w(g)
            }
          }) : (V && V.progress(1).kill(), V = 0)
        }, i && (i.vars.lazy = !1, i._initted && !g.isReverted || i.vars.immediateRender !== !1 && r.immediateRender !== !1 && i.duration() && i.render(0, !
          0, !0), g.animation = i.pause(), i.scrollTrigger = g, g.scrubDuration(_), pr = 0, u || (u = i.vars.id)), x && ((!Br(x) || x.push) && (x = {
          snapTo: x
        }), "scrollBehavior" in J.style && E.set($ ? [J, xt] : M, {
          scrollBehavior: "auto"
        }), X.forEach(function(D) {
          return He(D) && D.target === ($ ? ie.scrollingElement || xt : M) && (D.smooth = !1)
        }), cr = He(x.snapTo) ? x.snapTo : x.snapTo === "labels" ? mf(i) : x.snapTo === "labelsDirectional" ? yf(i) : x.directional !== !1 ? function(D,
          L) {
          return po(x.snapTo)(D, We() - Ae < 500 ? 0 : L.direction)
        } : E.utils.snap(x.snapTo), Lt = x.duration || {
          min: .1,
          max: 2
        }, Lt = Br(Lt) ? Hi(Lt.min, Lt.max) : Hi(Lt, Lt), It = E.delayedCall(x.delay || Ar / 2 || .1, function() {
          var D = Te(),
            L = We() - Ae < 500,
            R = Ze.tween;
          if ((L || Math.abs(g.getVelocity()) < 10) && !R && !Jn && ce !== D) {
            var I = (D - Q) / he,
              Me = i && !z ? i.totalProgress() : I,
              H = L ? 0 : (Me - Rr) / (We() - Li) * 1e3 || 0,
              me = E.utils.clamp(-I, 1 - I, oi(H / 2) * H / .185),
              Xe = I + (x.inertia === !1 ? 0 : me),
              _e, oe, ee = x,
              Nt = ee.onStart,
              ue = ee.onInterrupt,
              pt = ee.onComplete;
            if (_e = cr(Xe, g), Ni(_e) || (_e = Xe), oe = Math.max(0, Math.round(Q + _e * he)), D <= pe && D >= Q && oe !== D) {
              if (R && !R._initted && R.data <= oi(oe - D)) return;
              x.inertia === !1 && (me = _e - I), Ze(oe, {
                duration: Lt(oi(Math.max(oi(Xe - Me), oi(_e - Me)) * .185 / H / .05 || 0)),
                ease: x.ease || "power3",
                data: oi(oe - D),
                onInterrupt: function() {
                  return It.restart(!0) && ue && ue(g)
                },
                onComplete: function() {
                  g.update(), ce = Te(), i && !z && (V ? V.resetTo("totalProgress", _e, i._tTime / i._tDur) : i.progress(_e)), pr = Rr = i && !z ?
                    i.totalProgress() : g.progress, T && T(g), pt && pt(g)
                }
              }, D, me * he, oe - D - me * he), Nt && Nt(g, Ze.tween)
            }
          } else g.isActive && ce !== D && It.restart(!0)
        }).pause()), u && (Ns[u] = g), d = g.trigger = at(d || c !== !0 && c), rr = d && d._gsap && d._gsap.stRevert, rr && (rr = rr(g)), c = c === !0 ? d :
        at(c), mt(o) && (o = {
          targets: d,
          className: o
        }), c && (p === !1 || p === Ot || (p = !p && c.parentNode && c.parentNode.style && Mt(c.parentNode).display === "flex" ? !1 : be), g.pin = c, Be = E
          .core.getCache(c), Be.spacer ? Jt = Be.pinState : (k && (k = at(k), k && !k.nodeType && (k = k.current || k.nativeElement), Be.spacerIsNative = !!
            k, k && (Be.spacerState = Pn(k))), Be.spacer = Oe = k || ie.createElement("div"), Oe.classList.add("pin-spacer"), u && Oe.classList.add(
            "pin-spacer-" + u), Be.pinState = Jt = Pn(c)), r.force3D !== !1 && E.set(c, {
            force3D: !0
          }), g.spacer = Oe = Be.spacer, ii = Mt(c), Ci = ii[p + C.os2], ge = E.getProperty(c), zt = E.quickSetter(c, C.a, ke), ds(c, Oe, ii), Er = Pn(c)),
        Z) {
        jt = Br(Z) ? $o(Z, Vo) : Vo, y = Sn("scroller-start", u, M, C, jt, 0), dt = Sn("scroller-end", u, M, C, jt, 0, y), dr = y["offset" + C.op.d2];
        var Oi = at(Pr(M, "content") || M);
        ot = this.markerStart = Sn("start", u, Oi, C, jt, dr, 0, v), _t = this.markerEnd = Sn("end", u, Oi, C, jt, dr, 0, v), v && (ni = E.quickSetter([ot,
          _t
        ], C.a, ke)), !K && !(Qt.length && Pr(M, "fixedMarkers") === !0) && (gf($ ? J : M), E.set([y, dt], {
          force3D: !0
        }), hn = E.quickSetter(y, C.a, ke), ri = E.quickSetter(dt, C.a, ke))
      }
      if (v) {
        var Y = v.vars.onUpdate,
          A = v.vars.onUpdateParams;
        v.eventCallback("onUpdate", function() {
          g.update(0, 0, 1), Y && Y.apply(v, A || [])
        })
      }
      if (g.previous = function() {
          return N[N.indexOf(g) - 1]
        }, g.next = function() {
          return N[N.indexOf(g) + 1]
        }, g.revert = function(D, L) {
          if (!L) return g.kill(!0);
          var R = D !== !1 || !g.enabled,
            I = Ue;
          R !== g.isReverted && (R && (Yt = Math.max(Te(), g.scroll.rec || 0), Ne = g.progress, Fr = i && i.progress()), ot && [ot, _t, y, dt].forEach(
              function(Me) {
                return Me.style.display = R ? "none" : "block"
              }), R && (Ue = g, g.update(R)), c && (!b || !g.isActive) && (R ? Tf(c, Oe, Jt) : ds(c, Oe, Mt(c), we)), R || g.update(R), Ue = I, g
            .isReverted = R)
        }, g.refresh = function(D, L, R, I) {
          if (!((Ue || !g.enabled) && !L)) {
            if (c && D && At) {
              Ee(a, "scrollEnd", mu);
              return
            }!it && se && se(g), Ue = g, Ze.tween && !R && (Ze.tween.kill(), Ze.tween = 0), V && V.pause(), h && i && (i.revert({
              kill: !1
            }).invalidate(), i.getChildren && i.getChildren(!0, !0, !1).forEach(function(gr) {
              return gr.vars.immediateRender && gr.render(0, !0, !0)
            })), g.isReverted || g.revert(!0, !0), g._subPinOffset = !1;
            var Me = Qe(),
              H = Ft(),
              me = v ? v.duration() : qt(M, C),
              Xe = he <= .01 || !he,
              _e = 0,
              oe = I || 0,
              ee = Br(R) ? R.end : r.end,
              Nt = r.endTrigger || d,
              ue = Br(R) ? R.start : r.start || (r.start === 0 || !d ? 0 : c ? "0 0" : "0 100%"),
              pt = g.pinnedContainer = r.pinnedContainer && at(r.pinnedContainer, g),
              Xt = d && Math.max(0, N.indexOf(g)) || 0,
              Fe = Xt,
              ze, $e, zr, _n, Ve, Pe, $t, es, mo, Mi, Vt, Di, dn;
            for (Z && Br(R) && (Di = E.getProperty(y, C.p), dn = E.getProperty(dt, C.p)); Fe-- > 0;) Pe = N[Fe], Pe.end || Pe.refresh(0, 1) || (Ue = g),
              $t = Pe.pin, $t && ($t === d || $t === c || $t === pt) && !Pe.isReverted && (Mi || (Mi = []), Mi.unshift(Pe), Pe.revert(!0, !0)), Pe !== N[
              Fe] && (Xt--, Fe--);
            for (He(ue) && (ue = ue(g)), ue = Yo(ue, "start", g), Q = Ho(ue, d, Me, C, Te(), ot, y, g, H, ne, K, me, v, g._startClamp && "_startClamp") || (
                c ? -.001 : 0), He(ee) && (ee = ee(g)), mt(ee) && !ee.indexOf("+=") && (~ee.indexOf(" ") ? ee = (mt(ue) ? ue.split(" ")[0] : "") + ee : (
                _e = An(ee.substr(2), Me), ee = mt(ue) ? ue : (v ? E.utils.mapRange(0, v.duration(), v.scrollTrigger.start, v.scrollTrigger.end, Q) : Q) +
                _e, Nt = d)), ee = Yo(ee, "end", g), pe = Math.max(Q, Ho(ee || (Nt ? "100% 0" : me), Nt, Me, C, Te() + _e, _t, dt, g, H, ne, K, me, v, g
                ._endClamp && "_endClamp")) || -.001, _e = 0, Fe = Xt; Fe--;) Pe = N[Fe], $t = Pe.pin, $t && Pe.start - Pe._pinPush <= Q && !v && Pe.end >
              0 && (ze = Pe.end - (g._startClamp ? Math.max(0, Pe.start) : Pe.start), ($t === d && Pe.start - Pe._pinPush < Q || $t === pt) && isNaN(ue) &&
                (_e += ze * (1 - Pe.progress)), $t === c && (oe += ze));
            if (Q += _e, pe += _e, g._startClamp && (g._startClamp += _e), g._endClamp && !it && (g._endClamp = pe || -.001, pe = Math.min(pe, qt(M, C))),
              he = pe - Q || (Q -= .01) && .001, Xe && (Ne = E.utils.clamp(0, 1, E.utils.normalize(Q, pe, Yt))), g._pinPush = oe, ot && _e && (ze = {}, ze[C
                .a] = "+=" + _e, pt && (ze[C.p] = "-=" + Te()), E.set([ot, _t], ze)), c && !(Ys && g.end >= qt(M, C))) ze = Mt(c), _n = C === Ce, zr = Te(),
              kt = parseFloat(ge(C.a)) + oe, !me && pe > 1 && (Vt = ($ ? ie.scrollingElement || xt : M).style, Vt = {
                style: Vt,
                value: Vt["overflow" + C.a.toUpperCase()]
              }, $ && Mt(J)["overflow" + C.a.toUpperCase()] !== "scroll" && (Vt.style["overflow" + C.a.toUpperCase()] = "scroll")), ds(c, Oe, ze), Er = Pn(
                c), $e = sr(c, !0), es = K && Mr(M, _n ? nt : Ce)(), p ? (we = [p + C.os2, he + oe + ke], we.t = Oe, Fe = p === be ? qn(c, C) + he + oe : 0,
                Fe && (we.push(C.d, Fe + ke), Oe.style.flexBasis !== "auto" && (Oe.style.flexBasis = Fe + ke)), yi(we), pt && N.forEach(function(gr) {
                  gr.pin === pt && gr.vars.pinSpacing !== !1 && (gr._subPinOffset = !0)
                }), K && Te(Yt)) : (Fe = qn(c, C), Fe && Oe.style.flexBasis !== "auto" && (Oe.style.flexBasis = Fe + ke)), K && (Ve = {
                  top: $e.top + (_n ? zr - Q : es) + ke,
                  left: $e.left + (_n ? es : zr - Q) + ke,
                  boxSizing: "border-box",
                  position: "fixed"
                }, Ve[Hr] = Ve["max" + ki] = Math.ceil($e.width) + ke, Ve[qr] = Ve["max" + _o] = Math.ceil($e.height) + ke, Ve[Ot] = Ve[Ot + Qi] = Ve[Ot +
                  qi] = Ve[Ot + Zi] = Ve[Ot + Ki] = "0", Ve[be] = ze[be], Ve[be + Qi] = ze[be + Qi], Ve[be + qi] = ze[be + qi], Ve[be + Zi] = ze[be + Zi],
                Ve[be + Ki] = ze[be + Ki], _r = bf(Jt, Ve, b), it && Te(0)), i ? (mo = i._initted, ls(1), i.render(i.duration(), !0, !0), er = ge(C.a) -
                kt + he + oe, tr = Math.abs(he - er) > 1, K && tr && _r.splice(_r.length - 2, 2), i.render(0, !0, !0), mo || i.invalidate(!0), i.parent || i
                .totalTime(i.totalTime()), ls(0)) : er = he, Vt && (Vt.value ? Vt.style["overflow" + C.a.toUpperCase()] = Vt.value : Vt.style
                .removeProperty("overflow-" + C.a));
            else if (d && Te() && !v)
              for ($e = d.parentNode; $e && $e !== J;) $e._pinOffset && (Q -= $e._pinOffset, pe -= $e._pinOffset), $e = $e.parentNode;
            Mi && Mi.forEach(function(gr) {
                return gr.revert(!1, !0)
              }), g.start = Q, g.end = pe, je = st = it ? Yt : Te(), !v && !it && (je < Yt && Te(Yt), g.scroll.rec = 0), g.revert(!1, !0), Ae = We(), It &&
              (ce = -1, It.restart(!0)), Ue = 0, i && z && (i._initted || Fr) && i.progress() !== Fr && i.progress(Fr || 0, !0).render(i.time(), !0, !0), (
                Xe || Ne !== g.progress || v || h || i && !i._initted) && (i && !z && (i._initted || Ne || i.vars.immediateRender !== !1) && i
                .totalProgress(v && Q < -.001 && !Ne ? E.utils.normalize(Q, pe, 0) : Ne, !0), g.progress = Xe || (je - Q) / he === Ne ? 0 : Ne), c && p && (
                Oe._pinOffset = Math.round(g.progress * er)), V && V.invalidate(), isNaN(Di) || (Di -= E.getProperty(y, C.p), dn -= E.getProperty(dt, C.p),
                kn(y, C, Di), kn(ot, C, Di - (I || 0)), kn(dt, C, dn), kn(_t, C, dn - (I || 0))), Xe && !it && g.update(), f && !it && !hr && (hr = !0, f(
                g), hr = !1)
          }
        }, g.getVelocity = function() {
          return (Te() - st) / (We() - Li) * 1e3 || 0
        }, g.endAnimation = function() {
          Ai(g.callbackAnimation), i && (V ? V.progress(1) : i.paused() ? z || Ai(i, g.direction < 0, 1) : Ai(i, i.reversed()))
        }, g.labelToScroll = function(D) {
          return i && i.labels && (Q || g.refresh() || Q) + i.labels[D] / i.duration() * he || 0
        }, g.getTrailing = function(D) {
          var L = N.indexOf(g),
            R = g.direction > 0 ? N.slice(0, L).reverse() : N.slice(L + 1);
          return (mt(D) ? R.filter(function(I) {
            return I.vars.preventOverlaps === D
          }) : R).filter(function(I) {
            return g.direction > 0 ? I.end <= Q : I.start >= pe
          })
        }, g.update = function(D, L, R) {
          if (!(v && !R && !D)) {
            var I = it === !0 ? Yt : g.scroll(),
              Me = D ? 0 : (I - Q) / he,
              H = Me < 0 ? 0 : Me > 1 ? 1 : Me || 0,
              me = g.progress,
              Xe, _e, oe, ee, Nt, ue, pt, Xt;
            if (L && (st = je, je = v ? Te() : I, x && (Rr = pr, pr = i && !z ? i.totalProgress() : H)), m && c && !Ue && !xn && At && (!H && Q < I + (I -
                st) / (We() - Li) * m ? H = 1e-4 : H === 1 && pe > I + (I - st) / (We() - Li) * m && (H = .9999)), H !== me && g.enabled) {
              if (Xe = g.isActive = !!H && H < 1, _e = !!me && me < 1, ue = Xe !== _e, Nt = ue || !!H != !!me, g.direction = H > me ? 1 : -1, g.progress =
                H, Nt && !Ue && (oe = H && !me ? 0 : H === 1 ? 1 : me === 1 ? 2 : 3, z && (ee = !ue && F[oe + 1] !== "none" && F[oe + 1] || F[oe], Xt = i &&
                  (ee === "complete" || ee === "reset" || ee in i))), P && (ue || Xt) && (Xt || _ || !i) && (He(P) ? P(g) : g.getTrailing(P).forEach(
                  function(zr) {
                    return zr.endAnimation()
                  })), z || (V && !Ue && !xn ? (V._dp._time - V._start !== V._time && V.render(V._dp._time - V._start), V.resetTo ? V.resetTo(
                  "totalProgress", H, i._tTime / i._tDur) : (V.vars.totalProgress = H, V.invalidate().restart())) : i && i.totalProgress(H, !!(Ue && (
                  Ae || D)))), c) {
                if (D && p && (Oe.style[p + C.os2] = Ci), !K) zt(Yi(kt + er * H));
                else if (Nt) {
                  if (pt = !D && H > me && pe + 1 > I && I + 1 >= qt(M, C), b)
                    if (!D && (Xe || pt)) {
                      var Fe = sr(c, !0),
                        ze = I - Q;
                      qo(c, J, Fe.top + (C === Ce ? ze : 0) + ke, Fe.left + (C === Ce ? 0 : ze) + ke)
                    } else qo(c, Oe);
                  yi(Xe || pt ? _r : Er), tr && H < 1 && Xe || zt(kt + (H === 1 && !pt ? er : 0))
                }
              }
              x && !Ze.tween && !Ue && !xn && It.restart(!0), o && (ue || S && H && (H < 1 || !fs)) && an(o.targets).forEach(function(zr) {
                return zr.classList[Xe || S ? "add" : "remove"](o.className)
              }), s && !z && !D && s(g), Nt && !Ue ? (z && (Xt && (ee === "complete" ? i.pause().totalProgress(1) : ee === "reset" ? i.restart(!0)
              .pause() : ee === "restart" ? i.restart(!0) : i[ee]()), s && s(g)), (ue || !fs) && (l && ue && hs(g, l), W[oe] && hs(g, W[oe]), S && (
                H === 1 ? g.kill(!1, 1) : W[oe] = 0), ue || (oe = H === 1 ? 1 : 3, W[oe] && hs(g, W[oe]))), O && !Xe && Math.abs(g.getVelocity()) > (Ni(
                O) ? O : 2500) && (Ai(g.callbackAnimation), V ? V.progress(1) : Ai(i, ee === "reverse" ? 1 : !H, 1))) : z && s && !Ue && s(g)
            }
            if (ri) {
              var $e = v ? I / v.duration() * (v._caScrollDist || 0) : I;
              hn($e + (y._isFlipped ? 1 : 0)), ri($e)
            }
            ni && ni(-I / v.duration() * (v._caScrollDist || 0))
          }
        }, g.enable = function(D, L) {
          g.enabled || (g.enabled = !0, Ee(M, "resize", Bi), $ || Ee(M, "scroll", ai), se && Ee(a, "refreshInit", se), D !== !1 && (g.progress = Ne = 0,
            je = st = ce = Te()), L !== !1 && g.refresh())
        }, g.getTween = function(D) {
          return D && Ze ? Ze.tween : V
        }, g.setPositions = function(D, L, R, I) {
          if (v) {
            var Me = v.scrollTrigger,
              H = v.duration(),
              me = Me.end - Me.start;
            D = Me.start + me * D / H, L = Me.start + me * L / H
          }
          g.refresh(!1, !1, {
            start: No(D, R && !!g._startClamp),
            end: No(L, R && !!g._endClamp)
          }, I), g.update()
        }, g.adjustPinSpacing = function(D) {
          if (we && D) {
            var L = we.indexOf(C.d) + 1;
            we[L] = parseFloat(we[L]) + D + ke, we[1] = parseFloat(we[1]) + D + ke, yi(we)
          }
        }, g.disable = function(D, L) {
          if (g.enabled && (D !== !1 && g.revert(!0, !0), g.enabled = g.isActive = !1, L || V && V.pause(), Yt = 0, Be && (Be.uncache = 1), se && De(a,
              "refreshInit", se), It && (It.pause(), Ze.tween && Ze.tween.kill() && (Ze.tween = 0)), !$)) {
            for (var R = N.length; R--;)
              if (N[R].scroller === M && N[R] !== g) return;
            De(M, "resize", Bi), $ || De(M, "scroll", ai)
          }
        }, g.kill = function(D, L) {
          g.disable(D, L), V && !L && V.kill(), u && delete Ns[u];
          var R = N.indexOf(g);
          R >= 0 && N.splice(R, 1), R === rt && zn > 0 && rt--, R = 0, N.forEach(function(I) {
            return I.scroller === g.scroller && (R = 1)
          }), R || it || (g.scroll.rec = 0), i && (i.scrollTrigger = null, D && i.revert({
            kill: !1
          }), L || i.kill()), ot && [ot, _t, y, dt].forEach(function(I) {
            return I.parentNode && I.parentNode.removeChild(I)
          }), ji === g && (ji = 0), c && (Be && (Be.uncache = 1), R = 0, N.forEach(function(I) {
            return I.pin === c && R++
          }), R || (Be.spacer = 0)), r.onKill && r.onKill(g)
        }, N.push(g), g.enable(!1, !1), rr && rr(g), i && i.add && !he) {
        var j = g.update;
        g.update = function() {
          g.update = j, X.cache++, Q || pe || g.refresh()
        }, E.delayedCall(.01, g.update), he = .01, Q = pe = 0
      } else g.refresh();
      c && vf()
    }, a.register = function(r) {
      return ui || (E = r || cu(), fu() && window.document && a.enable(), ui = Ii), ui
    }, a.defaults = function(r) {
      if (r)
        for (var i in r) bn[i] = r[i];
      return bn
    }, a.disable = function(r, i) {
      Ii = 0, N.forEach(function(s) {
        return s[i ? "kill" : "disable"](r)
      }), De(B, "wheel", ai), De(ie, "scroll", ai), clearInterval(yn), De(ie, "touchcancel", Wt), De(J, "touchstart", Wt), Tn(De, ie,
        "pointerdown,touchstart,mousedown", Bo), Tn(De, ie, "pointerup,touchend,mouseup", Xo), Gn.kill(), vn(De);
      for (var n = 0; n < X.length; n += 3) wn(De, X[n], X[n + 1]), wn(De, X[n], X[n + 2])
    }, a.enable = function() {
      if (B = window, ie = document, xt = ie.documentElement, J = ie.body, E && (an = E.utils.toArray, Hi = E.utils.clamp, Is = E.core.context || Wt, ls = E
          .core.suppressOverwrites || Wt, lo = B.history.scrollRestoration || "auto", Bs = B.pageYOffset || 0, E.core.globals("ScrollTrigger", a), J)) {
        Ii = 1, mi = document.createElement("div"), mi.style.height = "100vh", mi.style.position = "absolute", vu(), _f(), ve.register(E), a.isTouch = ve
          .isTouch, mr = ve.isTouch && /(iPad|iPhone|iPod|Mac)/g.test(navigator.userAgent), Ls = ve.isTouch === 1, Ee(B, "wheel", ai), uo = [B, ie, xt, J],
          E.matchMedia ? (a.matchMedia = function(l) {
            var f = E.matchMedia(),
              _;
            for (_ in l) f.add(_, l[_]);
            return f
          }, E.addEventListener("matchMediaInit", function() {
            return go()
          }), E.addEventListener("matchMediaRevert", function() {
            return yu()
          }), E.addEventListener("matchMedia", function() {
            $r(0, 1), Jr("matchMedia")
          }), E.matchMedia().add("(orientation: portrait)", function() {
            return _s(), _s
          })) : console.warn("Requires GSAP 3.11.0 or later"), _s(), Ee(ie, "scroll", ai);
        var r = J.hasAttribute("style"),
          i = J.style,
          n = i.borderTopStyle,
          s = E.core.Animation.prototype,
          o, u;
        for (s.revert || Object.defineProperty(s, "revert", {
            value: function() {
              return this.time(-.01, !0)
            }
          }), i.borderTopStyle = "solid", o = sr(J), Ce.m = Math.round(o.top + Ce.sc()) || 0, nt.m = Math.round(o.left + nt.sc()) || 0, n ? i
          .borderTopStyle = n : i.removeProperty("border-top-style"), r || (J.setAttribute("style", ""), J.removeAttribute("style")), yn = setInterval(Uo,
            250), E.delayedCall(.5, function() {
            return xn = 0
          }), Ee(ie, "touchcancel", Wt), Ee(J, "touchstart", Wt), Tn(Ee, ie, "pointerdown,touchstart,mousedown", Bo), Tn(Ee, ie,
            "pointerup,touchend,mouseup", Xo), zs = E.utils.checkPrefix("transform"), Ln.push(zs), ui = We(), Gn = E.delayedCall(.2, $r).pause(), li = [ie,
            "visibilitychange",
            function() {
              var l = B.innerWidth,
                f = B.innerHeight;
              ie.hidden ? (Lo = l, Io = f) : (Lo !== l || Io !== f) && Bi()
            },
            ie, "DOMContentLoaded", $r, B, "load", $r, B, "resize", Bi
          ], vn(Ee), N.forEach(function(l) {
            return l.enable(0, 1)
          }), u = 0; u < X.length; u += 3) wn(De, X[u], X[u + 1]), wn(De, X[u], X[u + 2])
      }
    }, a.config = function(r) {
      "limitCallbacks" in r && (fs = !!r.limitCallbacks);
      var i = r.syncInterval;
      i && clearInterval(yn) || (yn = i) && setInterval(Uo, i), "ignoreMobileResize" in r && (Ls = a.isTouch === 1 && r.ignoreMobileResize),
        "autoRefreshEvents" in r && (vn(De) || vn(Ee, r.autoRefreshEvents || "none"), au = (r.autoRefreshEvents + "").indexOf("resize") === -1)
    }, a.scrollerProxy = function(r, i) {
      var n = at(r),
        s = X.indexOf(n),
        o = Zr(n);
      ~s && X.splice(s, o ? 6 : 2), i && (o ? Qt.unshift(B, i, J, i, xt, i) : Qt.unshift(n, i))
    }, a.clearMatchMedia = function(r) {
      N.forEach(function(i) {
        return i._ctx && i._ctx.query === r && i._ctx.kill(!0, !0)
      })
    }, a.isInViewport = function(r, i, n) {
      var s = (mt(r) ? at(r) : r).getBoundingClientRect(),
        o = s[n ? Hr : qr] * i || 0;
      return n ? s.right - o > 0 && s.left + o < B.innerWidth : s.bottom - o > 0 && s.top + o < B.innerHeight
    }, a.positionInViewport = function(r, i, n) {
      mt(r) && (r = at(r));
      var s = r.getBoundingClientRect(),
        o = s[n ? Hr : qr],
        u = i == null ? o / 2 : i in Kn ? Kn[i] * o : ~i.indexOf("%") ? parseFloat(i) * o / 100 : parseFloat(i) || 0;
      return n ? (s.left + u) / B.innerWidth : (s.top + u) / B.innerHeight
    }, a.killAll = function(r) {
      if (N.slice(0).forEach(function(n) {
          return n.vars.id !== "ScrollSmoother" && n.kill()
        }), r !== !0) {
        var i = jr.killAll || [];
        jr = {}, i.forEach(function(n) {
          return n()
        })
      }
    }, a
  })();
G.version = "3.13.0";
G.saveStyles = function(a) {
  return a ? an(a).forEach(function(e) {
    if (e && e.style) {
      var t = gt.indexOf(e);
      t >= 0 && gt.splice(t, 5), gt.push(e, e.style.cssText, e.getBBox && e.getAttribute("transform"), E.core.getCache(e), Is())
    }
  }) : gt
};
G.revert = function(a, e) {
  return go(!a, e)
};
G.create = function(a, e) {
  return new G(a, e)
};
G.refresh = function(a) {
  return a ? Bi(!0) : (ui || G.register()) && $r(!0)
};
G.update = function(a) {
  return ++X.cache && ar(a === !0 ? 2 : 0)
};
G.clearScrollMemory = xu;
G.maxScroll = function(a, e) {
  return qt(a, e ? nt : Ce)
};
G.getScrollFunc = function(a, e) {
  return Mr(at(a), e ? nt : Ce)
};
G.getById = function(a) {
  return Ns[a]
};
G.getAll = function() {
  return N.filter(function(a) {
    return a.vars.id !== "ScrollSmoother"
  })
};
G.isScrolling = function() {
  return !!At
};
G.snapDirectional = po;
G.addEventListener = function(a, e) {
  var t = jr[a] || (jr[a] = []);
  ~t.indexOf(e) || t.push(e)
};
G.removeEventListener = function(a, e) {
  var t = jr[a],
    r = t && t.indexOf(e);
  r >= 0 && t.splice(r, 1)
};
G.batch = function(a, e) {
  var t = [],
    r = {},
    i = e.interval || .016,
    n = e.batchMax || 1e9,
    s = function(l, f) {
      var _ = [],
        d = [],
        c = E.delayedCall(i, function() {
          f(_, d), _ = [], d = []
        }).pause();
      return function(p) {
        _.length || c.restart(!0), _.push(p.trigger), d.push(p), n <= _.length && c.progress(1)
      }
    },
    o;
  for (o in e) r[o] = o.substr(0, 2) === "on" && He(e[o]) && o !== "onRefreshInit" ? s(o, e[o]) : e[o];
  return He(n) && (n = n(), Ee(G, "refresh", function() {
    return n = e.batchMax()
  })), an(a).forEach(function(u) {
    var l = {};
    for (o in r) l[o] = r[o];
    l.trigger = u, t.push(G.create(l))
  }), t
};
var Qo = function(e, t, r, i) {
    return t > i ? e(i) : t < 0 && e(0), r > i ? (i - t) / (r - t) : r < 0 ? t / (t - r) : 1
  },
  ps = function a(e, t) {
    t === !0 ? e.style.removeProperty("touch-action") : e.style.touchAction = t === !0 ? "auto" : t ? "pan-" + t + (ve.isTouch ? " pinch-zoom" : "") : "none",
      e === xt && a(J, t)
  },
  Cn = {
    auto: 1,
    scroll: 1
  },
  Pf = function(e) {
    var t = e.event,
      r = e.target,
      i = e.axis,
      n = (t.changedTouches ? t.changedTouches[0] : t).target,
      s = n._gsap || E.core.getCache(n),
      o = We(),
      u;
    if (!s._isScrollT || o - s._isScrollT > 2e3) {
      for (; n && n !== J && (n.scrollHeight <= n.clientHeight && n.scrollWidth <= n.clientWidth || !(Cn[(u = Mt(n)).overflowY] || Cn[u.overflowX]));) n = n
        .parentNode;
      s._isScroll = n && n !== r && !Zr(n) && (Cn[(u = Mt(n)).overflowY] || Cn[u.overflowX]), s._isScrollT = o
    }(s._isScroll || i === "x") && (t.stopPropagation(), t._gsapAllow = !0)
  },
  wu = function(e, t, r, i) {
    return ve.create({
      target: e,
      capture: !0,
      debounce: !1,
      lockAxis: !0,
      type: t,
      onWheel: i = i && Pf,
      onPress: i,
      onDrag: i,
      onScroll: i,
      onEnable: function() {
        return r && Ee(ie, ve.eventTypes[0], jo, !1, !0)
      },
      onDisable: function() {
        return De(ie, ve.eventTypes[0], jo, !0)
      }
    })
  },
  kf = /(input|label|select|textarea)/i,
  Zo, jo = function(e) {
    var t = kf.test(e.target.tagName);
    (t || Zo) && (e._gsapAllow = !0, Zo = t)
  },
  Cf = function(e) {
    Br(e) || (e = {}), e.preventDefault = e.isNormalizer = e.allowClicks = !0, e.type || (e.type = "wheel,touch"), e.debounce = !!e.debounce, e.id = e.id ||
      "normalizer";
    var t = e,
      r = t.normalizeScrollX,
      i = t.momentum,
      n = t.allowNestedScroll,
      s = t.onRelease,
      o, u, l = at(e.target) || xt,
      f = E.core.globals().ScrollSmoother,
      _ = f && f.get(),
      d = mr && (e.content && at(e.content) || _ && e.content !== !1 && !_.smooth() && _.content()),
      c = Mr(l, Ce),
      p = Mr(l, nt),
      h = 1,
      m = (ve.isTouch && B.visualViewport ? B.visualViewport.scale * B.visualViewport.width : B.outerWidth) / B.innerWidth,
      w = 0,
      T = He(i) ? function() {
        return i(o)
      } : function() {
        return i || 2.8
      },
      S, x, b = wu(l, e.type, !0, n),
      k = function() {
        return x = !1
      },
      v = Wt,
      O = Wt,
      P = function() {
        u = qt(l, Ce), O = Hi(mr ? 1 : 0, u), r && (v = Hi(0, qt(l, nt))), S = Kr
      },
      C = function() {
        d._gsap.y = Yi(parseFloat(d._gsap.y) + c.offset) + "px", d.style.transform = "matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, " + parseFloat(d._gsap
          .y) + ", 0, 1)", c.offset = c.cacheID = 0
      },
      z = function() {
        if (x) {
          requestAnimationFrame(k);
          var Z = Yi(o.deltaY / 2),
            ne = O(c.v - Z);
          if (d && ne !== c.v + c.offset) {
            c.offset = ne - c.v;
            var g = Yi((parseFloat(d && d._gsap.y) || 0) - c.offset);
            d.style.transform = "matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, " + g + ", 0, 1)", d._gsap.y = g + "px", c.cacheID = X.cache, ar()
          }
          return !0
        }
        c.offset && C(), x = !0
      },
      M, U, $, K, W = function() {
        P(), M.isActive() && M.vars.scrollY > u && (c() > u ? M.progress(1) && c(u) : M.resetTo("scrollY", u))
      };
    return d && E.set(d, {
      y: "+=0"
    }), e.ignoreCheck = function(F) {
      return mr && F.type === "touchmove" && z() || h > 1.05 && F.type !== "touchstart" || o.isGesturing || F.touches && F.touches.length > 1
    }, e.onPress = function() {
      x = !1;
      var F = h;
      h = Yi((B.visualViewport && B.visualViewport.scale || 1) / m), M.pause(), F !== h && ps(l, h > 1.01 ? !0 : r ? !1 : "x"), U = p(), $ = c(), P(), S = Kr
    }, e.onRelease = e.onGestureStart = function(F, Z) {
      if (c.offset && C(), !Z) K.restart(!0);
      else {
        X.cache++;
        var ne = T(),
          g, se;
        r && (g = p(), se = g + ne * .05 * -F.velocityX / .227, ne *= Qo(p, g, se, qt(l, nt)), M.vars.scrollX = v(se)), g = c(), se = g + ne * .05 * -F
          .velocityY / .227, ne *= Qo(c, g, se, qt(l, Ce)), M.vars.scrollY = O(se), M.invalidate().duration(ne).play(.01), (mr && M.vars.scrollY >= u || g >=
            u - 1) && E.to({}, {
            onUpdate: W,
            duration: ne
          })
      }
      s && s(F)
    }, e.onWheel = function() {
      M._ts && M.pause(), We() - w > 1e3 && (S = 0, w = We())
    }, e.onChange = function(F, Z, ne, g, se) {
      if (Kr !== S && P(), Z && r && p(v(g[2] === Z ? U + (F.startX - F.x) : p() + Z - g[1])), ne) {
        c.offset && C();
        var Qe = se[2] === ne,
          Ft = Qe ? $ + F.startY - F.y : c() + ne - se[1],
          ce = O(Ft);
        Qe && Ft !== ce && ($ += ce - Ft), c(ce)
      }(ne || Z) && ar()
    }, e.onEnable = function() {
      ps(l, r ? !1 : "x"), G.addEventListener("refresh", W), Ee(B, "resize", W), c.smooth && (c.target.style.scrollBehavior = "auto", c.smooth = p.smooth = !
        1), b.enable()
    }, e.onDisable = function() {
      ps(l, !0), De(B, "resize", W), G.removeEventListener("refresh", W), b.kill()
    }, e.lockAxis = e.lockAxis !== !1, o = new ve(e), o.iOS = mr, mr && !c() && c(1), mr && E.ticker.add(Wt), K = o._dc, M = E.to(o, {
      ease: "power4",
      paused: !0,
      inherit: !1,
      scrollX: r ? "+=0.1" : "+=0",
      scrollY: "+=0.1",
      modifiers: {
        scrollY: Tu(c, c(), function() {
          return M.pause()
        })
      },
      onUpdate: ar,
      onComplete: K.vars.onComplete
    }), o
  };
G.sort = function(a) {
  if (He(a)) return N.sort(a);
  var e = B.pageYOffset || 0;
  return G.getAll().forEach(function(t) {
    return t._sortY = t.trigger ? e + t.trigger.getBoundingClientRect().top : t.start + B.innerHeight
  }), N.sort(a || function(t, r) {
    return (t.vars.refreshPriority || 0) * -1e6 + (t.vars.containerAnimation ? 1e6 : t._sortY) - ((r.vars.containerAnimation ? 1e6 : r._sortY) + (r.vars
      .refreshPriority || 0) * -1e6)
  })
};
G.observe = function(a) {
  return new ve(a)
};
G.normalizeScroll = function(a) {
  if (typeof a > "u") return tt;
  if (a === !0 && tt) return tt.enable();
  if (a === !1) {
    tt && tt.kill(), tt = a;
    return
  }
  var e = a instanceof ve ? a : Cf(a);
  return tt && tt.target === e.target && tt.kill(), Zr(e.target) && (tt = e), e
};
G.core = {
  _getVelocityProp: Fs,
  _inputObserver: wu,
  _scrollers: X,
  _proxies: Qt,
  bridge: {
    ss: function() {
      At || Jr("scrollStart"), At = We()
    },
    ref: function() {
      return Ue
    }
  }
};
cu() && E.registerPlugin(G);
var qe, bu, ur, Kt, kr, Su, xi, On, Pu = function() {
    return typeof window < "u"
  },
  ku = function() {
    return qe || Pu() && (qe = window.gsap) && qe.registerPlugin && qe
  },
  Cu = function(e) {
    return typeof e == "string"
  },
  Jo = function(e) {
    return typeof e == "function"
  },
  ln = function(e, t) {
    var r = t === "x" ? "Width" : "Height",
      i = "scroll" + r,
      n = "client" + r;
    return e === ur || e === Kt || e === kr ? Math.max(Kt[i], kr[i]) - (ur["inner" + r] || Kt[n] || kr[n]) : e[i] - e["offset" + r]
  },
  fn = function(e, t) {
    var r = "scroll" + (t === "x" ? "Left" : "Top");
    return e === ur && (e.pageXOffset != null ? r = "page" + t.toUpperCase() + "Offset" : e = Kt[r] != null ? Kt : kr),
      function() {
        return e[r]
      }
  },
  Of = function(e, t, r, i) {
    if (Jo(e) && (e = e(t, r, i)), typeof e != "object") return Cu(e) && e !== "max" && e.charAt(1) !== "=" ? {
      x: e,
      y: e
    } : {
      y: e
    };
    if (e.nodeType) return {
      y: e,
      x: e
    };
    var n = {},
      s;
    for (s in e) n[s] = s !== "onAutoKill" && Jo(e[s]) ? e[s](t, r, i) : e[s];
    return n
  },
  Ou = function(e, t) {
    if (e = Su(e)[0], !e || !e.getBoundingClientRect) return console.warn("scrollTo target doesn't exist. Using 0") || {
      x: 0,
      y: 0
    };
    var r = e.getBoundingClientRect(),
      i = !t || t === ur || t === kr,
      n = i ? {
        top: Kt.clientTop - (ur.pageYOffset || Kt.scrollTop || kr.scrollTop || 0),
        left: Kt.clientLeft - (ur.pageXOffset || Kt.scrollLeft || kr.scrollLeft || 0)
      } : t.getBoundingClientRect(),
      s = {
        x: r.left - n.left,
        y: r.top - n.top
      };
    return !i && t && (s.x += fn(t, "x")(), s.y += fn(t, "y")()), s
  },
  ea = function(e, t, r, i, n) {
    return !isNaN(e) && typeof e != "object" ? parseFloat(e) - n : Cu(e) && e.charAt(1) === "=" ? parseFloat(e.substr(2)) * (e.charAt(0) === "-" ? -1 : 1) + i -
      n : e === "max" ? ln(t, r) - n : Math.min(ln(t, r), Ou(e, t)[r] - n)
  },
  $s = function() {
    qe = ku(), Pu() && qe && typeof document < "u" && document.body && (ur = window, kr = document.body, Kt = document.documentElement, Su = qe.utils.toArray,
      qe.config({
        autoKillThreshold: 7
      }), xi = qe.config(), bu = 1)
  },
  ei = {
    version: "3.13.0",
    name: "scrollTo",
    rawVars: 1,
    register: function(e) {
      qe = e, $s()
    },
    init: function(e, t, r, i, n) {
      bu || $s();
      var s = this,
        o = qe.getProperty(e, "scrollSnapType");
      s.isWin = e === ur, s.target = e, s.tween = r, t = Of(t, i, e, n), s.vars = t, s.autoKill = !!("autoKill" in t ? t : xi).autoKill, s.getX = fn(e, "x"),
        s.getY = fn(e, "y"), s.x = s.xPrev = s.getX(), s.y = s.yPrev = s.getY(), On || (On = qe.core.globals().ScrollTrigger), qe.getProperty(e,
          "scrollBehavior") === "smooth" && qe.set(e, {
          scrollBehavior: "auto"
        }), o && o !== "none" && (s.snap = 1, s.snapInline = e.style.scrollSnapType, e.style.scrollSnapType = "none"), t.x != null ? (s.add(s, "x", s.x, ea(t
          .x, e, "x", s.x, t.offsetX || 0), i, n), s._props.push("scrollTo_x")) : s.skipX = 1, t.y != null ? (s.add(s, "y", s.y, ea(t.y, e, "y", s.y, t
          .offsetY || 0), i, n), s._props.push("scrollTo_y")) : s.skipY = 1
    },
    render: function(e, t) {
      for (var r = t._pt, i = t.target, n = t.tween, s = t.autoKill, o = t.xPrev, u = t.yPrev, l = t.isWin, f = t.snap, _ = t.snapInline, d, c, p, h, m; r;) r
        .r(e, r.d), r = r._next;
      d = l || !t.skipX ? t.getX() : o, c = l || !t.skipY ? t.getY() : u, p = c - u, h = d - o, m = xi.autoKillThreshold, t.x < 0 && (t.x = 0), t.y < 0 && (t
        .y = 0), s && (!t.skipX && (h > m || h < -m) && d < ln(i, "x") && (t.skipX = 1), !t.skipY && (p > m || p < -m) && c < ln(i, "y") && (t.skipY = 1), t
        .skipX && t.skipY && (n.kill(), t.vars.onAutoKill && t.vars.onAutoKill.apply(n, t.vars.onAutoKillParams || []))), l ? ur.scrollTo(t.skipX ? d : t.x,
        t.skipY ? c : t.y) : (t.skipY || (i.scrollTop = t.y), t.skipX || (i.scrollLeft = t.x)), f && (e === 1 || e === 0) && (c = i.scrollTop, d = i
        .scrollLeft, _ ? i.style.scrollSnapType = _ : i.style.removeProperty("scroll-snap-type"), i.scrollTop = c + 1, i.scrollLeft = d + 1, i.scrollTop =
        c, i.scrollLeft = d), t.xPrev = t.x, t.yPrev = t.y, On && On.update()
    },
    kill: function(e) {
      var t = e === "scrollTo",
        r = this._props.indexOf(e);
      return (t || e === "scrollTo_x") && (this.skipX = 1), (t || e === "scrollTo_y") && (this.skipY = 1), r > -1 && this._props.splice(r, 1), !this._props
        .length
    }
  };
ei.max = ln;
ei.getOffset = Ou;
ei.buildGetter = fn;
ei.config = function(a) {
  xi || $s() || (xi = qe.config());
  for (var e in a) xi[e] = a[e]
};
ku() && qe.registerPlugin(ei);
const Df = Object.freeze(Object.defineProperty({
  __proto__: null,
  ScrollToPlugin: ei,
  default: ei
}, Symbol.toStringTag, {
  value: "Module"
}));
export {
  ve as O, G as S, Df as a, Es as g, Mf as i
};