const __vite__mapDeps = (i, m = __vite__mapDeps, d = (m.f || (m.f = ["./CI4RF8wi.js", "./DYg5hYBM.js", "./05mxoqqU.js", "./entry.Dqy4xDL9.css",
  "./MapMarkerInfra.IzV7pwQM.css", "./Cv-ChrrD.js", "./MapMarkerInfraDetail.B9EKkaF0.css", "./CANMKsEM.js", "./MapMarkerInfraCluster.CKdE85vf.css"
]))) => i.map(i => d[i]);
import {
  d as E,
  z as G,
  B as J,
  O as D,
  o as h,
  b as I,
  N as ne,
  l as $,
  w as B,
  Y as lt,
  aa as it,
  af as R,
  v as X,
  b3 as Y,
  b4 as Ee,
  b5 as Fe,
  b6 as re,
  h as j,
  b7 as Q,
  b8 as fe,
  b9 as ee,
  ba as Z,
  bb as $e,
  C as N,
  bc as ae,
  D as Ne,
  c as V,
  e as S,
  a7 as We,
  ad as qe,
  f as O,
  M as rt,
  n as k,
  r as ut,
  bd as ue,
  T as ce,
  be as ct,
  Z as Le,
  bf as dt,
  bg as pt,
  F as he,
  G as we,
  m as mt,
  g as n,
  bh as Ze,
  bi as ft,
  aF as U,
  bj as je,
  bk as xe,
  bl as vt,
  p as He,
  u as Te,
  aI as gt,
  i as de,
  j as yt,
  W as _t,
  a1 as Mt,
  t as te,
  aA as kt,
  _ as bt,
  x as ht,
  P as wt,
  S as Ct,
  k as jt,
  a2 as xt,
  ab as Tt,
  U as ve,
  V as ge,
  aj as ye,
  bm as zt
} from "./DYg5hYBM.js";
import Pt from "./BSx5z1MT.js";
import It from "./ChTxpRiN.js";
import {
  s as St
} from "./DY51sjqO.js";
import {
  T as $t
} from "./CCijRdYA.js";
import {
  P as Be
} from "./DjZMmgTU.js";
var _e = e => e instanceof Date,
  Lt = e => Object.keys(e).length === 0,
  Ce = e => e != null && typeof e == "object",
  Oe = (e, ...s) => Object.prototype.hasOwnProperty.call(e, ...s),
  Me = e => Ce(e) && Lt(e),
  Bt = () => Object.create(null),
  ze = (e, s) => {
    if (e === s) return {};
    if (!Ce(e) || !Ce(s)) return s;
    const t = Object.keys(e).reduce((r, a) => (Oe(s, a) || (r[a] = void 0), r), Bt());
    return _e(e) || _e(s) ? e.valueOf() == s.valueOf() ? {} : s : Object.keys(s).reduce((r, a) => {
      if (!Oe(e, a)) return r[a] = s[a], r;
      const l = ze(e[a], s[a]);
      return Me(l) && !_e(l) && (Me(e[a]) || !Me(s[a])) || (r[a] = l), r
    }, t)
  };

function Pe() {
  ue() || Y({
    text: "injectMap must be only called on runtime.",
    isInternal: !0
  });
  const e = G("map");
  return (!e || !ce(e)) && Y({
    text: "Was not able to inject valid map in injectMap.",
    isInternal: !0
  }), e
}

function Ot() {
  ue() || Y({
    text: "injectLayers must be only called on runtime.",
    isInternal: !0
  });
  const e = G("layers");
  return (!e || !ce(e)) && Y({
    text: "Was not able to inject valid layers in injectLayers.",
    isInternal: !0
  }), e
}
async function At({
  timeoutCallback: e,
  waitDuration: s
} = {}) {
  if (typeof window > "u" && Y({
      text: "waitTillYmapInit cannot be called on SSR.",
      isInternal: !0
    }), !(typeof ymaps3 < "u")) return new Promise((t, r) => {
    if (typeof ymaps3 > "u") {
      let a;
      s = typeof s < "u" ? s : Z.value.mapsScriptWaitDuration, s !== !1 && (a = setTimeout(() => {
        e?.(a, !0), r(new Ze(
          "Was not able to wait for map initialization in waitTillYmapInit. Ensure that map was initialized. You can change this behavior by using mapsScriptWaitDuration."
          ))
      }, typeof s == "number" ? s : 5e3), e?.(a, !1)), D(Q, () => {
        a && (clearTimeout(a), e?.(a, !0)), ee.value === "loaded" ? t() : r(ft)
      }, {
        immediate: !0
      })
    } else t()
  })
}
async function Ue({
  map: e,
  timeoutCallback: s,
  waitDuration: t
} = {}) {
  !e && !ue() && Y({
    text: "onMapInit must be only called on runtime.",
    isInternal: !0
  }), typeof window > "u" && Y({
    text: "waitTillMapInit cannot be called on SSR.",
    isInternal: !0
  });
  const r = e || Pe();
  if (!r.value) return new Promise((a, l) => {
    let o;
    t = typeof t < "u" ? t : Z.value.mapsRenderWaitDuration, t !== !1 && (o = setTimeout(() => {
      s?.(o, !0), l(new Ze(
        "Was not able to wait for map initialization in waitTillMapInit. You can change this behavior by using mapsRenderWaitDuration."))
    }, typeof t == "number" ? t : 5e3), s?.(o, !1));
    let c;
    c = D(r, () => {
      r.value && (c?.(), o && (clearTimeout(o), s?.(o, !0)), a())
    }, {
      immediate: !0
    })
  })
}

function Ae({
  children: e,
  isMercator: s,
  root: t
}) {
  t || Y({
      text: "Failed to execute deleteMapChild due to destroyed root",
      isInternal: !0
    }), e && !s ? typeof t?.value == "object" && Array.isArray(t.value) ? t.value = t.value.filter(r => r !== e) : t.value?.removeChild(e) : t.value && e &&
    s && "update" in t.value && t.value.update({
      projection: void 0
    })
}

function De() {
  return typeof Z.value.mapInnerSelector == "string" || Z.value.mapInnerSelector === !1 ? Z.value.mapInnerSelector : "ymaps,ymaps3"
}
var Dt = {
    key: 0,
    class: "__ymap_slots"
  },
  Yt = E({
    name: "YandexMap",
    __name: "YandexMap",
    props: {
      modelValue: {
        type: Object,
        default: null
      },
      tag: {
        type: String,
        default: "div"
      },
      width: {
        type: String,
        default: "100%"
      },
      height: {
        type: String,
        default: "100%"
      },
      zIndex: {
        type: Number,
        default: 0
      },
      settings: {
        type: Object,
        required: !0
      },
      readonlySettings: {
        type: Boolean,
        default: !1
      },
      realSettingsLocation: {
        type: Boolean,
        default: !1
      },
      layers: {
        type: Array,
        default: (() => [])
      },
      cursorGrab: {
        type: Boolean,
        default: !1
      }
    },
    emits: ["update:modelValue"],
    setup(e, {
      emit: s
    }) {
      const t = e,
        r = s,
        a = R(null),
        l = R(null),
        o = R([]),
        c = R(null),
        m = R(null),
        i = R(!1),
        p = X(0);
      U("map", a), U("layers", o), U("projection", c), U("needsToHold", p);
      const g = j(() => ({
          ...t.settings,
          projection: void 0
        })),
        M = async () => {
          t.settings.location || Y({
            text: "You must specify location in YandexMap settings"
          }), a.value && a.value.destroy();
          const _ = m.value;
          if (!_) return;
          const f = g.value;
          c.value && (f.projection = c.value), a.value = new ymaps3.YMap(_, f, [...o.value, ...t.layers]), r("update:modelValue", a.value)
        };
      let w, u, y = null;
      async function b() {
        await Ue({
          map: a,
          timeoutCallback: (_, f) => {
            f ? y = null : y = _
          }
        }).catch(() => {}), a.value && (t.cursorGrab ? (w = new ymaps3.YMapListener({
          onActionStart: _ => {
            _.type === "drag" && t.cursorGrab && l.value?.classList.add("__ymap--grabbing")
          },
          onActionEnd: _ => {
            _.type === "drag" && l.value?.classList.remove("__ymap--grabbing")
          }
        }), a.value.addChild(w)) : w && a.value.removeChild(w))
      }
      let T = !1;
      return D(ee, async _ => {
        if (_ === "pending") {
          T = !0, i.value = !1;
          return
        }
        _ !== "loaded" && !T || (i.value = !0, await N(), p.value && await new Promise(f => D(p, () => {
          p.value || f()
        }, {
          immediate: !0
        })), await M())
      }), J(async () => {
        if (Q.value && !fe?.value?.parentElement) {
          ee.value = "pending", fe.value?.remove(), fe.value = null;
          for (const f in window) f.includes("ymaps3") && delete window[f]
        }
        const _ = () => {
          u?.();
          let f = ae(g);
          u = D(g, x => {
            if (!a.value) return;
            const A = ae(x);
            t.realSettingsLocation && A.location && ("center" in A.location && "center" in f.location ? f.location.center = a.value.center :
              "bounds" in A.location && "bounds" in f.location && (f.location.bounds = a.value.bounds), "zoom" in A.location && "zoom" in f
              .location && (f.location.zoom = a.value.zoom));
            const P = Object.keys(ze(f, A));
            if (P.length === 0) return;
            const z = {
              ...A
            };
            for (const F in z) P.includes(F) || delete z[F];
            f = A, a.value?.update(z)
          }, {
            deep: !0
          })
        };
        if (t.readonlySettings || _(), D(() => t.readonlySettings, f => {
            f ? _() : u?.()
          }), D(() => t.cursorGrab, b, {
            immediate: !0
          }), !Q.value) {
          if (Z.value.initializeOn === "onComponentMount") try {
            await $e()
          } catch (f) {
            console.error("An error occured while initializing Yandex Map with onComponentMount setting"), console.error(f);
            return
          } else(ee.value === "loading" || Z.value.initializeOn === "onPluginInit") && (Z.value.initializeOn === "onPluginInit" && ee.value !==
            "loading" && await N(), await $e());
          Q.value || Y({
            text: "You have set up <yandex-map> component without initializing Yandex maps. Please check initializeOn setting or call initYmaps manually before registering this component."
          })
        }
        i.value = !0, await N(), p.value && await new Promise(f => D(p, () => {
          p.value || f()
        }, {
          immediate: !0
        })), await M()
      }), Ne(() => {
        y && clearTimeout(y), a.value && a.value.destroy(), a.value = null, r("update:modelValue", a.value)
      }), (_, f) => (h(), V(ut(e.tag), {
        ref_key: "mapRef",
        ref: l,
        class: k(["__ymap", {
          "__ymap--grab": e.cursorGrab
        }]),
        style: rt({
          width: e.width,
          height: e.height,
          zIndex: e.zIndex.toString()
        })
      }, {
        default: B(() => [S("div", {
          ref_key: "ymapContainer",
          ref: m,
          class: "__ymap_container"
        }, null, 512), i.value ? We((h(), I("div", Dt, [ne(_.$slots, "default")], 512)), [
          [qe, !1]
        ]) : O("", !0)]),
        _: 3
      }, 8, ["class", "style"]))
    }
  });

function Vt({
  mapRootRef: e
} = {}) {
  const s = e ?? R();
  U("mapRoot", s);
  const t = R([]);
  return U("mapRootInitPromises", t), {
    mapRootRef: s,
    mapRootInitPromises: t
  }
}
async function oe({
  returnOnly: e,
  willDeleteByHand: s,
  strictMapRoot: t,
  requiredImport: r,
  createFunction: a,
  settings: l,
  settingsUpdateIgnoreKeys: o,
  settingsUpdateFull: c,
  isLayer: m,
  isProjection: i,
  mapRoot: p,
  index: g
}) {
  ue() || Y({
    text: "setupMapChildren must be only called on runtime.",
    isInternal: !0
  });
  try {
    const M = p?.mapRootRef,
      w = p?.mapRootInitPromises,
      u = R(),
      y = G("mapRoot", null),
      b = G("mapRootInitPromises", null),
      T = Pe(),
      _ = Ot();
    let f = null;
    const x = (P, z) => {
      f || (f = new Set), z ? f.delete(P) : f.add(P)
    };
    if (!e && !s && Ne(() => {
        u.value && Ae({
          children: u.value,
          isMercator: i,
          root: y?.value ? y : T
        }), f?.size && (f.forEach(P => clearTimeout(P)), f.clear())
      }), l) {
      let P = ae(l);
      D(l, z => {
        if (!z) return;
        if (c) {
          u.value && "update" in u.value && u.value.update(z);
          return
        }
        const F = Object.keys(ze(P, z));
        if (F.length === 0) return;
        const W = ae(z);
        for (const se in W) F.includes(se) || delete W[se];
        const K = o && (ce(o) ? o.value : o);
        K && ct(W, K), Object.keys(W).length !== 0 && (P = ae(z), u.value && "update" in u.value && u.value.update(W))
      }, {
        deep: !0
      })
    }!e && !i && D(() => Le(g), P => {
      !u.value || !T.value || (Ae({
        children: u.value,
        isMercator: i,
        root: y?.value ? y : T
      }), typeof y?.value == "object" && Array.isArray(y.value) ? y.value = [...y.value, u.value] : (y?.value || T.value).addChild(u.value, P))
    }), !m && !i ? (await Ue({
      timeoutCallback: x
    }), T.value || Y({
      text: "map is undefined in setupMapChildren. Please verify that Yandex Maps were initialized successfully and you only use components inside <yandex-map>."
    })) : await At({
      timeoutCallback: x
    }), t && (y?.value || await N(), y?.value || Y({
      text: "mapRoot is undefined in setupMapChildren. Please verify that you are using component inside it's root: for example, don't use Controls outside <yandex-map-controls>."
    })), w && (await N(), await Promise.all(w.value));
    let A;
    if (r) {
      const P = r();
      b?.value && b.value.push(Promise.resolve(P)), A = await P
    }
    if (u.value = a(A), M && !M.value && (M.value = u.value), !e && T.value && !i) {
      b?.value && (await Promise.all(b.value), r || await N());
      const P = Le(g);
      typeof y?.value == "object" && Array.isArray(y.value) ? (y.value.splice(P ?? y.value.length, 0, u.value), dt(y)) : (y?.value || T.value).addChild(u
        .value, P)
    } else m ? _.value.push(u.value) : i && T.value && T.value.update({
      projection: u.value
    });
    return u.value
  } catch (M) {
    throw console.error("Error during map children loading", M), M
  }
}
var Rt = E({
    name: "YandexMapListener",
    __name: "YandexMapListener",
    props: {
      modelValue: {
        type: Object,
        default: null
      },
      settings: {
        type: Object,
        default: () => ({})
      }
    },
    emits: ["update:modelValue"],
    setup(e, {
      emit: s
    }) {
      const t = e,
        r = s;
      let a;
      return J(async () => {
        a = await oe({
          createFunction: () => new ymaps3.YMapListener(t.settings || {}),
          settings: j(() => t.settings)
        }), r("update:modelValue", a)
      }), () => {}
    }
  }),
  Et = E({
    name: "YandexMapDefaultFeaturesLayer",
    __name: "YandexMapDefaultFeaturesLayer",
    props: {
      modelValue: {
        type: Object,
        default: null
      },
      settings: {
        type: Object,
        default: () => ({})
      }
    },
    emits: ["update:modelValue"],
    setup(e, {
      emit: s
    }) {
      const t = e,
        r = s,
        a = G("needsToHold");
      a.value++;
      let l;
      return J(async () => {
        l = await oe({
          createFunction: () => new ymaps3.YMapDefaultFeaturesLayer(t.settings || {}),
          settings: j(() => t.settings),
          isLayer: !0
        }), r("update:modelValue", l), a.value--
      }), () => {}
    }
  }),
  Ft = E({
    name: "YandexMapDefaultSchemeLayer",
    __name: "YandexMapDefaultSchemeLayer",
    props: {
      modelValue: {
        type: Object,
        default: null
      },
      settings: {
        type: Object,
        default: () => ({})
      }
    },
    emits: ["update:modelValue"],
    setup(e, {
      emit: s
    }) {
      const t = e,
        r = s,
        a = G("needsToHold");
      a.value++;
      let l;
      return J(async () => {
        l = await oe({
          createFunction: () => new ymaps3.YMapDefaultSchemeLayer(t.settings || {}),
          settings: j(() => t.settings),
          isLayer: !0
        }), r("update:modelValue", l), a.value--
      }), () => {}
    }
  });

function Ge({
  position: e,
  containerAttrs: s,
  wrapperAttrs: t,
  zeroSizes: r
}) {
  const a = {
      class: ["__ymap-marker"],
      style: {}
    },
    l = {
      class: ["__ymap-marker_wrapper"],
      style: {}
    },
    o = e === "default" || e === "default default";
  if (e && !o)
    if (e.startsWith("translate")) l.style.transform = e;
    else {
      let m = 0,
        i = 0;
      const p = e.split(" ");
      for (let g = 0; g < p.length; g++) {
        let M = 0;
        const w = p[g];
        switch (w) {
          case "top":
          case "left":
            M = -100;
            break;
          case "top-center":
          case "left-center":
            M = -50;
            break;
          case "bottom":
          case "right":
            M = 100;
            break;
          case "bottom-center":
          case "right-center":
            M = 50;
            break;
          default:
            M = 0
        }
        w.startsWith("left") || w.startsWith("right") ? m = M : i = M
      }
      l.style.transform = `translate(${m}%, ${i}%)`
    }(r === !0 || r !== !1 && e && !o) && (a.style.width = "0", a.style.height = "0", l.style.transform && (l.style.width = "fit-content"));
  const c = {
    root: {
      ...s ?? {}
    },
    children: {
      ...t ?? {}
    }
  };
  for (const [m, i] of Object.entries(c)) {
    const p = m === "root" ? a : l;
    i.class && (Array.isArray(i.class) || (i.class = [i.class]), i.class = [...p.class, ...i.class]), i?.style && (typeof i.style != "object" || Array.isArray(i
        .style) ? console.warn(
        `Style property was given in ${m} of marker, but it is not an object. Style of this prop can only be an object, therefore it was ignored.`) : i
      .style = {
        ...p.style,
        ...i.style
      }), Object.assign(p, i)
  }
  return {
    root: a,
    children: l
  }
}

function Nt(e) {
  e = {
    ...e
  };
  for (const s in {
      position: !0,
      containerAttrs: !0,
      wrapperAttrs: !0,
      zeroSizes: !0
    }) s in e && delete e[s];
  return e
}
var ie = E({
    name: "YandexMapMarker",
    inheritAttrs: !1,
    props: {
      modelValue: {
        type: Object,
        default: null
      },
      settings: {
        type: Object,
        required: !0
      },
      position: {
        type: String
      },
      containerAttrs: {
        type: Object,
        default: () => ({})
      },
      wrapperAttrs: {
        type: Object,
        default: () => ({})
      },
      zeroSizes: {
        type: Boolean,
        default: null
      }
    },
    emits: {
      "update:modelValue"(e) {
        return !0
      }
    },
    slots: Object,
    setup(e, {
      slots: s,
      emit: t,
      attrs: r
    }) {
      let a;
      const l = X(null);

      function o() {
        const i = De();
        i !== !1 && (l.value?.parentElement?.closest(i) || l.value?.remove())
      }
      J(async () => {
        e.settings.coordinates || Y({
          text: "You must specify coordinates in YandexMapMarker settings"
        }), a = await oe({
          settings: j(() => e.settings),
          createFunction: () => new ymaps3.YMapMarker(e.settings, l.value)
        }), o(), t("update:modelValue", a)
      });
      let c;
      Ee(() => {
        const i = De();
        i !== !1 && (!c && l.value?.parentElement?.closest(i) ? c = l.value.parentElement : c && l.value && !l.value?.parentElement?.closest(i) && c
          .appendChild(l.value), o())
      });
      const m = j(() => Ge({
        position: e.position,
        containerAttrs: e.containerAttrs,
        wrapperAttrs: e.wrapperAttrs,
        zeroSizes: e.zeroSizes
      }));
      return () => Fe([re("div", {
        ...m.value.root,
        ref: l,
        ...r
      }, [re("div", {
        ...m.value.children
      }, s.default?.({}))])])
    }
  }),
  Wt = E({
    name: "YandexMapClustererCluster",
    props: {
      clusterMarkerProps: {
        type: Object,
        default: () => ({})
      },
      zoomOnClusterClick: {
        type: [Boolean, Object],
        default: !1
      },
      feature: {
        type: Object,
        required: !0
      }
    },
    emits: {
      trueBounds(e) {
        return e.length === 2
      },
      updatedBounds(e) {
        return e.length === 2
      },
      updatedCluster(e) {
        return !0
      }
    },
    slots: Object,
    setup(e, {
      slots: s,
      emit: t
    }) {
      const r = Pe(),
        a = X(null),
        l = j(() => Ge({
          position: e.clusterMarkerProps?.position ?? "top-center left-center",
          containerAttrs: e.clusterMarkerProps?.containerAttrs,
          wrapperAttrs: e.clusterMarkerProps?.wrapperAttrs,
          zeroSizes: e.clusterMarkerProps?.zeroSizes
        }));

      function o() {
        const m = a.value;
        if (!m) return;
        const i = e.feature.element,
          p = e.feature.clusterer;
        i.children.length && i.children.forEach(g => {
          try {
            i.removeChild(g)
          } catch (M) {
            console.warn("Non-fatal error occurred when updating Map clusterer", M)
          }
        });
        try {
          i.addChild(new ymaps3.YMapMarker({
            ...Nt(e.clusterMarkerProps),
            coordinates: p.lnglat,
            onClick: async (g, M) => {
              if (e.clusterMarkerProps.onClick?.(g, M), p.features.length >= 2) {
                const w = typeof e.zoomOnClusterClick == "object" ? e.zoomOnClusterClick : {},
                  u = je(p.features.map(b => b.geometry.coordinates));
                if (t("trueBounds", u), !e.zoomOnClusterClick) return;
                const y = w.duration ?? 500;
                if (w.strategy === "boundsCorrect") {
                  const [
                    [b, T],
                    [_, f]
                  ] = u, x = T - f, A = _ - b, P = [
                    [b - A, T - x],
                    [_ + A, f + x]
                  ];
                  t("updatedBounds", P), r.value?.setLocation({
                    bounds: P,
                    duration: y,
                    easing: w.easing
                  })
                } else {
                  const {
                    center: b,
                    zoom: T
                  } = await xe({
                    bounds: u,
                    map: r.value,
                    roundZoom: !0,
                    comfortZoomLevel: !0
                  });
                  r.value?.setLocation({
                    center: b,
                    zoom: T,
                    duration: y,
                    easing: w.easing
                  }), await vt(y + 50), r.value && t("updatedBounds", r.value.bounds)
                }
              }
            }
          }, m))
        } catch (g) {
          console.error(g)
        }
      }
      D(a, o);
      const c = X(!1);
      return Ee(() => {
        if (!c.value) {
          c.value = !0;
          return
        }
        t("updatedCluster", e.feature.clusterer.clusterId)
      }), () => Fe([re("div", {
        ...l.value.root,
        ref: a
      }, [re("div", l.value.children, s.default?.({
        clusterer: e.feature.clusterer,
        coordinates: e.feature.clusterer.lnglat,
        length: e.feature.clusterer.features.length
      }))])])
    }
  }),
  qt = {
    class: "__ymap_clusterer_clusters"
  },
  Zt = E({
    name: "YandexMapClustererClusters",
    __name: "YandexMapClustererClusters",
    props: {
      clusterMarkerProps: {
        type: Object,
        default: () => ({})
      },
      zoomOnClusterClick: {
        type: [Boolean, Object],
        default: !1
      }
    },
    emits: ["trueBounds", "updatedBounds", "updatedCluster"],
    setup(e, {
      emit: s
    }) {
      const t = s,
        r = G("clusterFeatures");
      return (a, l) => (h(), I("div", qt, [(h(!0), I(he, null, we(n(r), o => (h(), V(Wt, {
        key: o.clusterer.clusterId,
        "cluster-marker-props": e.clusterMarkerProps,
        feature: o,
        "zoom-on-cluster-click": e.zoomOnClusterClick,
        onTrueBounds: l[0] || (l[0] = c => t("trueBounds", c)),
        onUpdatedBounds: l[1] || (l[1] = c => t("updatedBounds", c)),
        onUpdatedCluster: l[2] || (l[2] = c => t("updatedCluster", c))
      }, {
        default: B(c => [ne(a.$slots, "default", mt({
          ref_for: !0
        }, c))]),
        _: 3
      }, 8, ["cluster-marker-props", "feature", "zoom-on-cluster-click"]))), 128))]))
    }
  }),
  Ht = {
    key: 0,
    class: "__ymap_clusterer--empty"
  },
  Ut = {
    key: 1,
    class: "__ymap-clusterer"
  },
  ke = E({
    name: "YandexMapClusterer",
    __name: "YandexMapClusterer",
    props: {
      modelValue: {
        type: Object,
        default: null
      },
      settings: {
        type: Object,
        default: () => ({})
      },
      clusterMarkerProps: {
        type: Object,
        default: () => ({})
      },
      gridSize: {
        type: Number,
        default: 64
      },
      zoomOnClusterClick: {
        type: [Boolean, Object],
        default: !1
      }
    },
    emits: ["update:modelValue", "trueBounds", "updatedBounds"],
    setup(e, {
      emit: s
    }) {
      const t = e,
        r = s,
        a = R(null),
        l = R([]),
        o = R([]),
        c = X(0);
      U("clusterFeatures", j(() => o.value.filter(u => u.clusterer.features.length > 1)));
      let m;
      const i = j(() => t.settings.tickTimeout),
        p = () => {
          const u = {
            ...t.settings
          };
          !u.method && m && (u.method = m?.({
            gridSize: t.gridSize
          })), i.value && (u.tickTimeout = i.value);
          let y = u.marker;
          y || (y = _ => {
            const f = l.value.find(x => x._props.id === _.id);
            return f || (Y({
              text: `No entity with id ${_.id} (coordinates: ${_.geometry.coordinates.join(", ")}) were found in YandexMapClusterer.`,
              isInternal: !0,
              warn: !0
            }), new ymaps3.YMapMarker({
              coordinates: _.geometry.coordinates
            }))
          });
          const b = _ => {
            const f = o.value.find(x => x.clusterer.lnglat[0] === _[0] && x.clusterer.lnglat[1] === _[1]);
            return f ? f.element : (Y({
              text: `No element with coordinates of ${_.join(", ")} were found in YandexMapClusterer.`,
              isInternal: !0,
              warn: !0
            }), new ymaps3.YMapMarker({
              coordinates: _
            }))
          };
          let T = u.features;
          return T || (T = l.value.map((_, f) => (_._props.id || _.update({
            id: Math.random().toString() + Date.now().toString()
          }), {
            type: "Feature",
            id: _._props.id,
            geometry: {
              type: "Point",
              coordinates: _._props.coordinates
            },
            properties: "properties" in _._props ? _._props.properties : {}
          }))), u.onRender = _ => {
            if (_.length <= 1 && c.value++, o.value = _.map(f => (f.clusterId = `cluster-${c.value}-${f.features.map(x=>x.id).join(",")}`, {
                clusterer: f,
                element: o.value.find(x => x.clusterer.clusterId === f.clusterId)?.element || new ymaps3.YMapCollection({})
              })), t.settings.onRender) return t.settings.onRender(_)
          }, {
            ...u,
            marker: y,
            features: T,
            cluster: b
          }
        },
        g = async () => {
          o.value = [], await N(), a.value?.update(p()), a.value?._render()
        };
      D(() => [t.settings, t.gridSize], () => {
        g()
      }, {
        deep: !0
      });
      const M = Vt({
          mapRootRef: l
        }),
        w = async () => {
          a.value = await oe({
            createFunction: ({
              YMapClusterer: u,
              clusterByGrid: y
            }) => {
              m = y;
              const b = p();
              return b.features.length > 0 && (b.features = []), new u(b)
            },
            requiredImport: () => pt("@yandex/ymaps3-clusterer"),
            mapRoot: M
          }), r("update:modelValue", a.value)
        };
      return D(l, async () => {
        await N(), g()
      }), J(async () => {
        await w()
      }), (u, y) => a.value ? (h(), I("div", Ut, [ne(u.$slots, "default"), $(Zt, {
        "cluster-marker-props": e.clusterMarkerProps,
        "zoom-on-cluster-click": e.zoomOnClusterClick,
        onTrueBounds: y[0] || (y[0] = b => r("trueBounds", b)),
        onUpdatedBounds: y[1] || (y[1] = b => r("updatedBounds", b)),
        onUpdatedCluster: y[2] || (y[2] = b => c.value++)
      }, {
        default: B(b => [ne(u.$slots, "cluster", lt(it(b)))]),
        _: 3
      }, 8, ["cluster-marker-props", "zoom-on-cluster-click"])])) : (h(), I("div", Ht))
    }
  });

function Gt(e, s) {
  return e[s]
}

function Xt(e) {
  async function s(c, m = 11) {
    const i = c?.length === 1,
      [p] = c ?? [],
      g = i && p ? [p, p] : c,
      M = {
        duration: 300
      };
    M.zoom = m, e?.value?.setLocation({
      ...await xe({
        bounds: je(g),
        map: e?.value,
        roundZoom: !0,
        comfortZoomLevel: !0
      }),
      ...M
    })
  }

  function t(c, m = !1) {
    const i = c ? c.split(",").map(M => parseFloat(M.trim())) : [];
    (i.length !== 2 || i.some(M => isNaN(M))) && console.warn(
      `[useYMaps3/stringCoordsToArray]: Ошибка в входных данных "${c}". Строка координат должна содержать ровно два валидных числа, разделенных запятой`);
    const [p = NaN, g = NaN] = i;
    return m ? [g, p] : [p, g]
  }

  function r(c, m = !1) {
    return c?.trim()?.split(" ")?.map(i => {
      const [p = NaN, g = NaN] = i.split(",").map(Number);
      return m ? [g, p] : [p, g]
    })
  }

  function a(c, m, i = 300, p = 11) {
    const g = e?.value?.zoom || p;
    let M;
    c === "in" ? M = g + 1 > m ? m : g + 1 : M = g - 1 < m ? m : g - 1, e?.value?.update({
      location: {
        zoom: M,
        duration: i
      }
    })
  }

  function l(c, m, i = "id", p = "min_price") {
    let g = null;
    const M = c.features?.map(w => Gt(w, i));
    return M?.length && m?.forEach(w => {
      const u = w,
        y = u?.[i],
        b = u?.[p];
      M.includes(y == null ? void 0 : String(y)) && (g === null || b < g) && (g = b)
    }), g
  }

  function o(c, m, i = "1", p = "0") {
    const g = c?.target?.closest("ymaps");
    g && (g.style.zIndex = m ? i : p)
  }
  return {
    moveMapToMarkersBounds: s,
    stringCoordsToArray: t,
    stringPolygonToLngLat: r,
    changeZoom: a,
    getMinPriceFromClusterer: l,
    changeActiveMarkerZIndex: o
  }
}
const Jt = ["innerHTML"],
  Kt = ["innerHTML"],
  Qt = ["innerHTML"],
  ea = ["innerHTML"],
  ta = ["innerHTML"],
  aa = E({
    __name: "MapTooltip",
    props: {
      isHidden: {
        type: Boolean,
        default: !1
      },
      image: {},
      title: {
        default: ""
      },
      tooltipTitle: {
        default: ""
      },
      tooltipDescription: {
        default: ""
      }
    },
    emits: ["tooltip-click"],
    setup(e, {
      emit: s
    }) {
      const t = e,
        r = s,
        a = Te(),
        l = j(() => [{
          [a._hidden]: t.isHidden
        }]);
      return (o, c) => {
        const m = He,
          i = gt;
        return h(), V($t, {
          "modal-title": t.tooltipTitle,
          "is-close-footer": ""
        }, {
          content: B(() => [t.tooltipDescription ? (h(), I("div", {
            key: 0,
            class: k(n(a).tooltipDescription),
            innerHTML: t.tooltipDescription
          }, null, 10, ta)) : O("", !0)]),
          default: B(() => [$(i, {
            class: k([n(a).tooltip, n(a)._desktop]),
            "max-width": "32.8rem",
            "hide-on-scroll": "",
            disabled: t.isHidden,
            "hint-props": {
              borderRadius: 16
            }
          }, {
            activator: B(() => [S("div", {
              class: k([n(a).MapTooltip, n(l)]),
              onClick: c[0] || (c[0] = p => r("tooltip-click"))
            }, [$(m, {
              class: k(n(a).image),
              image: t.image,
              alt: t.title,
              quality: 100,
              sizes: "mobile:100vw tablet:100vw laptop:184px desktop:184px",
              contain: "",
              "no-preview": ""
            }, null, 8, ["class", "image", "alt"]), S("div", {
              class: k(n(a).title),
              innerHTML: t.title
            }, null, 10, Jt)], 2)]),
            hintContent: B(() => [S("div", {
              class: k(n(a).hint)
            }, [S("div", {
              class: k(n(a).tooltipTitle),
              innerHTML: t.tooltipTitle
            }, null, 10, Kt), t.tooltipDescription ? (h(), I("div", {
              key: 0,
              class: k(n(a).tooltipDescription),
              innerHTML: t.tooltipDescription
            }, null, 10, Qt)) : O("", !0)], 2)]),
            _: 1
          }, 8, ["class", "disabled"]), S("div", {
            class: k([n(a).MapTooltip, n(a)._mobile, n(l)]),
            onClick: c[1] || (c[1] = p => r("tooltip-click"))
          }, [$(m, {
            class: k(n(a).image),
            image: t.image,
            alt: t.title,
            quality: 100,
            sizes: "mobile:100vw tablet:100vw laptop:184px desktop:184px",
            contain: "",
            "no-preview": ""
          }, null, 8, ["class", "image", "alt"]), S("div", {
            class: k(n(a).title),
            innerHTML: t.title
          }, null, 10, ea)], 2)]),
          _: 1
        }, 8, ["modal-title"])
      }
    }
  }),
  na = "_MapTooltip_lc1km_15",
  oa = "__hidden_lc1km_23",
  sa = "__mobile_lc1km_27",
  la = "_image_lc1km_33",
  ia = "_tooltip_lc1km_44",
  ra = "_title_lc1km_49",
  ua = "_hint_lc1km_78",
  ca = "_tooltipTitle_lc1km_86",
  da = "_tooltipDescription_lc1km_96",
  pa = {
    MapTooltip: na,
    _hidden: oa,
    _mobile: sa,
    image: la,
    tooltip: ia,
    title: ra,
    hint: ua,
    tooltipTitle: ca,
    tooltipDescription: da
  },
  ma = {
    $style: pa
  },
  fa = de(aa, [
    ["__cssModules", ma]
  ]),
  va = ["innerHTML"],
  Ye = "Подробнее",
  ga = E({
    __name: "MapMarker",
    props: {
      name: {
        default: ""
      },
      image: {
        default: ""
      },
      minPrice: {
        default: null
      },
      cluster: {
        type: Boolean,
        default: !1
      },
      slug: {
        default: ""
      },
      countFlats: {
        default: 0
      },
      countClusterProjects: {
        default: 0
      },
      isLink: {
        type: Boolean,
        default: !1
      },
      minClusterPrice: {
        default: 0
      },
      isAnimateName: {
        type: Boolean,
        default: !1
      },
      isProjectDetailMap: {
        type: Boolean,
        default: !1
      },
      isContactMap: {
        type: Boolean,
        default: !1
      },
      sizeMarker: {
        default: "small"
      },
      isDimmed: {
        type: Boolean,
        default: !1
      }
    },
    emits: ["details-click"],
    setup(e, {
      emit: s
    }) {
      const t = e,
        r = s,
        a = Te(),
        {
          withCitySlug: l
        } = yt(),
        o = j(() => [{
          [a._cluster]: t.cluster,
          [a._projectDetail]: t.isProjectDetailMap,
          [a._hoverable]: !t.cluster,
          [a._hoverableLink]: !t.cluster && t.isAnimateName,
          [a[`_${t.sizeMarker}`]]: t.sizeMarker,
          [a._background]: t.cluster || !t.image,
          [a._dimmed]: t.isDimmed
        }]),
        c = j(() => {
          const p = t.isContactMap ? Be.offices : Be.projects;
          return t.cluster ? `${t.countClusterProjects} ${Ct(t.countClusterProjects,p)}` : `${t.name}`
        }),
        m = j(() => t?.name || t.countClusterProjects);

      function i(p) {
        p.stopPropagation(), p.preventDefault(), t.slug && r("details-click", t.slug)
      }
      return (p, g) => {
        const M = He,
          w = _t,
          u = bt;
        return h(), I("div", {
          class: k([n(a).MapMarker, n(o)])
        }, [S("div", {
          class: k(n(a).wrapper)
        }, [S("div", {
          class: k(n(a).wrapperImage)
        }, [t.image && !t.isProjectDetailMap ? (h(), V(M, {
          key: 0,
          class: k(n(a).image),
          image: t.image,
          width: 300,
          alt: t?.name || "Изображение",
          "no-lazy": ""
        }, null, 8, ["class", "image", "alt"])) : t.isProjectDetailMap ? (h(), V(M, {
          key: 1,
          class: k(n(a).image),
          image: t.image,
          width: 300,
          alt: t?.name || "Изображение",
          "no-lazy": ""
        }, null, 8, ["class", "image", "alt"])) : (h(), V(w, {
          key: 2,
          name: "cluster"
        })), $(Mt, {
          name: "fade",
          mode: "out-in"
        }, {
          default: B(() => [t.isDimmed ? (h(), I("div", {
            key: 0,
            class: k(n(a).dimLayer)
          }, [S("div", {
            class: k(n(a).overlay)
          }, null, 2), $(w, {
            name: "check",
            class: k(n(a).icon),
            size: "xxLarge"
          }, null, 8, ["class"])], 2)) : O("", !0)]),
          _: 1
        })], 2), t.isProjectDetailMap ? O("", !0) : (h(), I("div", {
          key: 0,
          class: k(n(a).info)
        }, [n(m) ? (h(), I("div", {
          key: 0,
          class: k(n(a).name),
          innerHTML: n(c)
        }, null, 10, va)) : O("", !0), t.countFlats || t.minPrice !== null ? (h(), I("div", {
          key: 1,
          class: k(n(a).hoverWrapper)
        }, [S("div", {
          class: k(n(a).base)
        }, [t?.countFlats ? (h(), I("p", {
          key: 0,
          class: k(n(a).price)
        }, te(t.countFlats) + " кв ", 3)) : O("", !0), t.minPrice !== null && Number(t.minPrice) > 0 ? (h(), I("p", {
          key: 1,
          class: k(n(a).price)
        }, " от " + te(n(kt)(t.minPrice)) + " млн ", 3)) : O("", !0)], 2), S("p", {
          class: k(n(a).hoverText),
          onClick: i
        }, te(Ye), 2)], 2)) : O("", !0), t.isAnimateName ? (h(), I("div", {
          key: 2,
          class: k(n(a).hoverWrapper)
        }, [S("p", {
          class: k(n(a).hoverText)
        }, te(Ye), 2)], 2)) : O("", !0)], 2)), e.isLink && e.slug ? (h(), V(u, {
          key: 1,
          class: k(n(a).link),
          to: n(l)(`${n(wt).PROJECTS.url}${e.slug}/`),
          "aria-label": n(ht)(t.name || "Перейти к проекту")
        }, null, 8, ["class", "to", "aria-label"])) : O("", !0)], 2)], 2)
      }
    }
  }),
  ya = "_MapMarker_1gbq0_16",
  _a = "__hoverable_1gbq0_16",
  Ma = "_base_1gbq0_16",
  ka = "_hoverText_1gbq0_19",
  ba = "__hoverableLink_1gbq0_31",
  ha = "_name_1gbq0_31",
  wa = "_info_1gbq0_40",
  Ca = "_wrapperImage_1gbq0_43",
  ja = "__projectDetail_1gbq0_61",
  xa = "__small_1gbq0_69",
  Ta = "__medium_1gbq0_73",
  za = "_wrapper_1gbq0_43",
  Pa = "__large_1gbq0_86",
  Ia = "__background_1gbq0_99",
  Sa = "__dimmed_1gbq0_102",
  $a = "_dimLayer_1gbq0_102",
  La = "_link_1gbq0_124",
  Ba = "_image_1gbq0_143",
  Oa = "_hoverWrapper_1gbq0_164",
  Aa = "_price_1gbq0_192",
  Da = "_overlay_1gbq0_227",
  Ya = "_icon_1gbq0_234",
  Va = {
    MapMarker: ya,
    _hoverable: _a,
    base: Ma,
    hoverText: ka,
    _hoverableLink: ba,
    name: ha,
    info: wa,
    wrapperImage: Ca,
    _projectDetail: ja,
    _small: xa,
    _medium: Ta,
    wrapper: za,
    _large: Pa,
    _background: Ia,
    _dimmed: Sa,
    dimLayer: $a,
    link: La,
    image: Ba,
    hoverWrapper: Oa,
    price: Aa,
    overlay: Da,
    icon: Ya
  },
  Ra = {
    $style: Va
  },
  be = de(ga, [
    ["__cssModules", Ra]
  ]),
  Ea = E({
    __name: "MapWalkerArea",
    props: {
      zoom: {
        default: 1
      },
      defaultZoom: {
        default: 1
      },
      time: {
        default: 15
      }
    },
    setup(e) {
      const s = e,
        t = X(null),
        r = j(() => Math.pow(2, s.zoom - s.defaultZoom)),
        a = j(() => `Доступность пешком (${s.time}) мин`);
      return D(r, l => {
        t.value && t.value.style.setProperty("--scale", String(l))
      }), J(() => {
        t.value && s.time && (t.value.style.setProperty("--time", String(s.time)), t.value.style.setProperty("--scale", String(r.value)))
      }), (l, o) => (h(), I("div", {
        ref_key: "root",
        ref: t,
        class: k(l.$style.MapWalkerArea)
      }, [S("div", {
        class: k(l.$style.wrapper)
      }, [(h(), I("svg", {
        xmlns: "http://www.w3.org/2000/svg",
        width: "400",
        height: "400",
        viewBox: "0 0 400 400",
        fill: "none",
        class: k(l.$style.svg)
      }, [...o[0] || (o[0] = [S("path", {
        d: "M400 200C400 310.457 310.457 400 200 400C89.5431 400 0 310.457 0 200C0 89.5431 89.5431 0 200 0C310.457 0 400 89.5431 400 200Z",
        fill: "url(#paint0_radial_3213_60946)"
      }, null, -1), S("defs", null, [S("radialGradient", {
        id: "paint0_radial_3213_60946",
        cx: "0",
        cy: "0",
        r: "1",
        gradientUnits: "userSpaceOnUse",
        gradientTransform: "translate(200 200) rotate(90) scale(200)"
      }, [S("stop", {
        offset: "0.4",
        "stop-color": "#ff4800",
        "stop-opacity": "0.08"
      }), S("stop", {
        offset: "1",
        "stop-color": "#ff4800",
        "stop-opacity": "0.15"
      })])], -1)])], 2))], 2), S("div", {
        class: k(l.$style.tag)
      }, te(n(a)), 3)], 2))
    }
  }),
  Fa = "_MapWalkerArea_1q9bc_15",
  Na = "_wrapper_1q9bc_19",
  Wa = "_svg_1q9bc_27",
  qa = "_tag_1q9bc_32",
  Za = {
    MapWalkerArea: Fa,
    wrapper: Na,
    svg: Wa,
    tag: qa
  },
  Ha = {
    $style: Za
  },
  Ua = de(Ea, [
    ["__cssModules", Ha]
  ]),
  Ga = 15,
  Ve = 17,
  Re = 5,
  Xa = E({
    __name: "TheMap",
    props: {
      list: {
        default: () => []
      },
      infra: {
        default: () => []
      },
      defaultZoom: {
        default: 11
      },
      defaultCenter: {
        default: () => [37.617644, 55.755819]
      },
      activeId: {
        default: null
      },
      locationFromBounds: {
        type: Boolean,
        default: !1
      },
      isVisible: {
        type: Boolean,
        default: !1
      },
      loading: {
        type: Boolean,
        default: !1
      },
      isHiddenZoom: {
        type: Boolean,
        default: !1
      },
      mapId: {
        default: "map"
      },
      gridSize: {
        default: 256
      },
      isCenteredByCoords: {
        type: Boolean,
        default: !1
      },
      radius: {
        type: Boolean,
        default: !1
      },
      isAnimateName: {
        type: Boolean,
        default: !1
      },
      isDefaultInfraVisible: {
        type: Boolean,
        default: !1
      },
      isProjectDetailMap: {
        type: Boolean,
        default: !1
      },
      showWalkingArea: {
        type: Boolean,
        default: !1
      },
      defaultMapAreaZoom: {
        default: 11
      },
      hasPromoTooltip: {
        type: Boolean,
        default: !1
      },
      isContactMap: {
        type: Boolean,
        default: !1
      },
      selectedCategoryId: {
        default: null
      },
      sizeMarker: {
        default: "small"
      },
      activeSlugsProjects: {
        default: () => []
      }
    },
    emits: ["marker-click", "cluster-click", "details-click", "tooltip-click"],
    setup(e, {
      expose: s,
      emit: t
    }) {
      const r = ve(() => ge(() => import("./CI4RF8wi.js"), __vite__mapDeps([0, 1, 2, 3, 4]), import.meta.url)),
        a = ve(() => ge(() => import("./Cv-ChrrD.js"), __vite__mapDeps([5, 1, 2, 3, 6]), import.meta.url)),
        l = ve(() => ge(() => import("./CANMKsEM.js"), __vite__mapDeps([7, 1, 2, 3, 8]), import.meta.url)),
        o = e,
        c = t,
        m = Te(),
        i = ye({
          map: {
            update: !1
          }
        }),
        p = o.defaultCenter,
        g = o.defaultZoom,
        M = ["drag", "pinchZoom"],
        w = X(g),
        u = R(null),
        {
          moveMapToMarkersBounds: y,
          changeActiveMarkerZIndex: b,
          changeZoom: T,
          stringCoordsToArray: _
        } = Xt(u),
        f = ye({
          isInited: !1,
          openProject: null
        }),
        x = ye({
          modal: !1,
          modelValue: !1,
          isInfraModal: !1,
          activeInfra: null
        }),
        A = {
          image: "/images/map/map_tooltip.png",
          title: "Найти смысл",
          tooltipTitle: "Наш смысл — в концепции<br> «15-минутный город»",
          tooltipDescription: "Подход к организации городской жизни, при котором всё необходимое для комфортной жизни находится в пешей доступности."
        },
        P = j(() => [{
          [m._radius]: o.radius
        }]),
        z = j(() => {
          const v = [];
          return o.list?.forEach(d => {
            const q = St(d.coords);
            q && !q.includes(0) && v.push(q)
          }), v
        }),
        F = j(() => {
          let v = [];
          return z.value?.length > 1 ? v = zt(z.value) : v = z.value?.[0], o.isCenteredByCoords ? p : !o.locationFromBounds && v ? v : p
        }),
        W = j(() => o.showWalkingArea ? z.value[0] : null),
        K = j(() => (o.infra ?? [])?.filter(d => !nt(d))),
        se = j(() => new Set(o.activeSlugsProjects)),
        Xe = j(() => {
          const v = [...o.activeSlugsProjects ?? []].slice().sort().join("|"),
            d = o.activeId ?? "none";
          return `projects:${o.list?.length??0}:${d}:${v}`
        }),
        Je = j(() => ({
          location: {
            center: F.value,
            zoom: g
          },
          behaviors: M
        })),
        pe = j(() => {
          const v = o.list?.[0];
          return v?.coords ? {
            id: `project_${v.id}`,
            coordinates: _(v.coords || "", !0),
            zIndex: 15
          } : null
        }),
        Ke = j(() => (o.list ?? []).map(v => ({
          id: v.id?.toString(),
          coordinates: _(v?.coords || "", !0),
          zIndex: 1
        }))),
        Qe = j(() => (K.value ?? []).map(v => ({
          id: `pin_${v.id}`,
          coordinates: _(v?.coords || "", !0),
          zIndex: 3
        })));

      function et(v, d = void 0) {
        return d && u.value?.setMargin(d), () => y(v, Ga + 1)
      }

      function tt() {
        z.value?.length && y(z.value, g)
      }
      async function Ie(v, d = 0) {
        if (v && o.locationFromBounds && z.value?.length > 1) {
          u.value?.setMargin([80, 30, 30, 30]);
          const {
            center: q,
            zoom: me
          } = await xe({
            bounds: je(z.value),
            map: v,
            roundZoom: !0
          });
          u.value?.setLocation({
            center: q,
            zoom: me,
            duration: d
          })
        }
      }

      function at({
        location: v
      }) {
        if (o.showWalkingArea) {
          const d = v?.zoom ?? g;
          w.value !== d && (w.value = d)
        }
      }

      function le(v) {
        x.modal = !!v, x.activeInfra = v
      }

      function Se(v) {
        return "slides" in v ? v.slides?.find(d => d.image)?.image : ""
      }

      function nt(v) {
        const d = o.selectedCategoryId;
        return d == null || d === 0 ? !1 : Number(v?.categoryId) !== Number(d)
      }

      function ot(v) {
        return v && typeof v == "object" && "slug" in v ? String(v.slug) : null
      }

      function st(v) {
        const d = ot(v);
        return d ? se.value.has(d) : !1
      }
      return D(() => o.list, () => {
        o.locationFromBounds && z.value?.length > 1 && !o.isCenteredByCoords ? N(() => Ie(u.value, 300)) : z.value?.length && u.value?.update({
          location: {
            center: F.value,
            zoom: g
          }
        })
      }), D(u, v => {
        o.locationFromBounds && z.value?.length > 1 && !o.isCenteredByCoords ? setTimeout(() => {
          Ie(v), f.isInited = !0
        }, 300) : z.value?.length && u.value?.update({
          location: {
            center: F.value,
            zoom: g
          }
        })
      }, {
        once: !0
      }), s({
        handleFlyTo: et,
        onReset: tt
      }), jt(v => {
        x.isInfraModal = !v
      }, "isDesktop"), (v, d) => {
        const q = Pt,
          me = It;
        return h(), I("div", {
          class: k([n(m).TheMap, n(P)])
        }, [We($(q, {
          sharp: "",
          absolute: "",
          height: "100%",
          "is-loading": !n(Q)
        }, null, 8, ["is-loading"]), [
          [qe, !n(Q)]
        ]), S("div", {
          class: k(n(m).wrapper)
        }, [o.hasPromoTooltip ? (h(), V(fa, {
          key: 0,
          class: k(n(m).tooltip),
          "is-hidden": n(i).map.update,
          image: A.image,
          title: A.title,
          "tooltip-title": A.tooltipTitle,
          "tooltip-description": A.tooltipDescription,
          onTooltipClick: d[0] || (d[0] = C => c("tooltip-click"))
        }, null, 8, ["class", "is-hidden", "image", "title", "tooltip-title", "tooltip-description"])) : O("", !0), $(n(Yt), {
          id: o.mapId,
          modelValue: n(u),
          "onUpdate:modelValue": d[10] || (d[10] = C => ce(u) ? u.value = C : null),
          class: k(n(m).map),
          settings: n(Je)
        }, {
          default: B(() => [$(n(Ft)), $(n(Et)), $(n(ke), {
            "grid-size": 128,
            "zoom-on-cluster-click": ""
          }, {
            default: B(() => [o.isProjectDetailMap && n(pe) ? (h(), V(n(ie), {
              key: n(pe).id,
              settings: n(pe),
              position: "left-center top"
            }, {
              default: B(() => [$(be, {
                "size-marker": e.sizeMarker,
                "is-project-detail-map": o.isProjectDetailMap,
                image: o.list[0]?.image || Se(o.list[0])
              }, null, 8, ["size-marker", "is-project-detail-map", "image"])]),
              _: 1
            }, 8, ["settings"])) : O("", !0)]),
            _: 1
          }), (o.infra ?? []).length ? (h(), V(n(ke), {
            key: `infra_cluster_${o.infra?.length??0}`,
            "grid-size": 256,
            "zoom-on-cluster-click": ""
          }, {
            cluster: B(({
              length: C,
              clusterer: H
            }) => [$(n(l), {
              count: C,
              infra: n(K),
              clusterer: H,
              onMouseenter: d[3] || (d[3] = L => n(b)(L, !0)),
              onMouseleave: d[4] || (d[4] = L => n(b)(L, !1))
            }, null, 8, ["count", "infra", "clusterer"])]),
            default: B(() => [(h(!0), I(he, null, we(n(K), (C, H) => (h(), V(n(ie), {
              key: `pin_${C.id}`,
              settings: n(Qe)[H],
              position: "left-center top",
              onClick: L => c("marker-click", C)
            }, {
              default: B(() => [$(n(r), {
                pin: C,
                style: {
                  zIndex: 3
                },
                "is-project-detail-map": o.isProjectDetailMap,
                "is-modal": n(x).isInfraModal,
                "map-id": o.mapId,
                onClickInfra: L => n(x).isInfraModal ? le(C) : null,
                onMouseenter: d[1] || (d[1] = L => n(b)(L, !0, "2", "-1")),
                onMouseleave: d[2] || (d[2] = L => n(b)(L, !1, "2", "-1"))
              }, null, 8, ["pin", "is-project-detail-map", "is-modal", "map-id", "onClickInfra"])]),
              _: 2
            }, 1032, ["settings", "onClick"]))), 128))]),
            _: 1
          })) : O("", !0), o.isProjectDetailMap ? O("", !0) : (h(), V(n(ke), {
            key: n(Xe),
            "grid-size": 256,
            "zoom-on-cluster-click": ""
          }, {
            cluster: B(({
              length: C,
              clusterer: H
            }) => [$(be, {
              name: "map-marker-cluster",
              cluster: "",
              "is-contact-map": e.isContactMap,
              clusterer: H,
              "count-cluster-projects": C,
              onMouseenter: d[8] || (d[8] = L => n(b)(L, !0)),
              onMouseleave: d[9] || (d[9] = L => n(b)(L, !1))
            }, null, 8, ["is-contact-map", "clusterer", "count-cluster-projects"])]),
            default: B(() => [(h(!0), I(he, null, we(o.list, (C, H) => (h(), V(n(ie), {
              key: String(C.id),
              settings: n(Ke)[H],
              position: "left-center top",
              onClick: L => c("marker-click", C)
            }, {
              default: B(() => [$(be, {
                image: C?.image || Se(C),
                name: C.name,
                slug: "slug" in C ? C.slug : void 0,
                "is-animate-name": e.isAnimateName,
                "count-flats": "flat_count" in C ? C.flat_count : void 0,
                "min-price": "flat_min_price" in C ? C.flat_min_price : void 0,
                active: C.id === o.activeId,
                "is-dimmed": st(C),
                "size-marker": e.sizeMarker,
                "is-project-detail-map": o.isProjectDetailMap,
                onMouseenter: d[5] || (d[5] = L => n(b)(L, !0)),
                onMouseleave: d[6] || (d[6] = L => n(b)(L, !1)),
                onDetailsClick: d[7] || (d[7] = L => c("details-click", L))
              }, null, 8, ["image", "name", "slug", "is-animate-name", "count-flats", "min-price", "active",
                "is-dimmed", "size-marker", "is-project-detail-map"
              ])]),
              _: 2
            }, 1032, ["settings", "onClick"]))), 128))]),
            _: 1
          })), e.showWalkingArea && n(W) ? (h(), V(n(ie), {
            key: "walkingArea",
            settings: {
              id: "walkingArea",
              coordinates: n(W),
              zIndex: -1
            },
            position: "left-center top"
          }, {
            default: B(() => [$(Ua, {
              "default-zoom": o.defaultMapAreaZoom,
              zoom: n(w)
            }, null, 8, ["default-zoom", "zoom"])]),
            _: 1
          }, 8, ["settings"])) : O("", !0), $(n(Rt), {
            settings: {
              onUpdate: at
            }
          }, null, 8, ["settings"])]),
          _: 1
        }, 8, ["id", "modelValue", "class", "settings"]), v.$slots.aside ? (h(), I("div", {
          key: 1,
          class: k(n(m).aside)
        }, [ne(v.$slots, "aside")], 2)) : O("", !0), o.isHiddenZoom ? O("", !0) : (h(), I("div", {
          key: 2,
          class: k(n(m).controls)
        }, [$(me, {
          theme: "dark",
          "disable-in": n(w) === Ve,
          "disable-out": n(w) === Re,
          onZoomIn: d[11] || (d[11] = C => n(T)("in", Ve)),
          onZoomOut: d[12] || (d[12] = C => n(T)("out", Re))
        }, null, 8, ["disable-in", "disable-out"])], 2))], 2), $(xt, {
          "model-value": n(x).modal,
          animation: "slide_bottom",
          align: "bottom",
          "onUpdate:modelValue": d[15] || (d[15] = C => le(null))
        }, {
          default: B(() => [$(Tt, {
            "swipe-close": "",
            "is-close-footer": "",
            "is-close": !1,
            onClose: d[14] || (d[14] = C => le(null))
          }, {
            default: B(() => [S("div", {
              class: k(n(m).modalContent)
            }, [n(x).activeInfra ? (h(), V(n(a), {
              key: 0,
              pin: n(x).activeInfra,
              "is-project-detail-map": o.isProjectDetailMap,
              onClose: d[13] || (d[13] = C => le(null))
            }, null, 8, ["pin", "is-project-detail-map"])) : O("", !0)], 2)]),
            _: 1
          })]),
          _: 1
        }, 8, ["model-value"])], 2)
      }
    }
  }),
  Ja = "_TheMap_189he_15",
  Ka = "__radius_189he_21",
  Qa = "_skeleton_189he_25",
  en = "_wrapper_189he_34",
  tn = "_tooltip_189he_40",
  an = "_controls_189he_47",
  nn = "_map_189he_69",
  on = "_aside_189he_73",
  sn = "_modalContent_189he_82",
  ln = {
    TheMap: Ja,
    _radius: Ka,
    skeleton: Qa,
    wrapper: en,
    tooltip: tn,
    controls: an,
    map: nn,
    aside: on,
    modalContent: sn
  },
  rn = {
    $style: ln
  },
  vn = de(Xa, [
    ["__cssModules", rn]
  ]);
export {
  vn as T
};