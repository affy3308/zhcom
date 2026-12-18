import {
  I as W,
  aj as $,
  h,
  v as f,
  C as D,
  d as z,
  bo as H,
  g as a,
  u as S,
  B as A,
  a8 as L,
  o as _,
  b,
  n as p,
  a7 as O,
  e as q,
  M as Z,
  l as N,
  p as F,
  N as P,
  f as B,
  c as j,
  m as E,
  i as I,
  O as C,
  D as G,
  Q
} from "./DYg5hYBM.js";
import U from "./DBtzDKvT.js";
import {
  P as Y
} from "./COTpNHyp.js";

function J(t, s) {
  const {
    $device: c
  } = W(), o = $({
    width: 1,
    height: 1
  }), m = $({
    scrollLeft: 0,
    scrollWidth: 0,
    offsetWidth: 0
  }), l = f(!1), u = f(!1), d = f(!0), g = h(() => !t.width || !t.height ? 0 : t.width / t.height), w = h(() => !o.width || !o.height ? 0 : o.width / o
    .height), r = h(() => !o.width || !o.height || !t.width || !t.height ? 1 : w.value > g.value ? o.width / t.width : o.height / t.height), x = h(() => {
    if (c.isDesktop) {
      if (!o.width || !o.height || !t.width || !t.height) return {
        width: "1px",
        height: "1px",
        transform: "scale(1) translate(0, 0)"
      };
      const e = (o.width - t.width) / 2,
        i = (o.height - t.height) / 2;
      return {
        width: t.width + "px",
        height: t.height + "px",
        transform: `scale(${r.value}) translate(${e/r.value}px, ${i/r.value}px)`
      }
    }
    return {
      width: t.width + "px",
      height: t.height + "px",
      transform: `scale(${r.value}) translate(0px, 0px)`
    }
  });

  function v() {
    const e = s.value;
    e && (Object.assign(m, {
      scrollLeft: e.scrollLeft,
      scrollWidth: e.scrollWidth,
      offsetWidth: e.offsetWidth
    }), u.value = !1)
  }
  async function n() {
    if (!s?.value) return !1;
    d.value = !0, o.height = s?.value.offsetHeight, o.width = s?.value.offsetWidth, v(), l.value = !1, await D(), d.value = !1
  }

  function y() {
    l.value || (l.value = !0, requestAnimationFrame(n))
  }

  function k() {
    u.value || (u.value = !0, requestAnimationFrame(v))
  }
  return {
    position: x,
    handleResize: y,
    handleScroll: k,
    isCalculating: d,
    scale: r,
    scrollData: m
  }
}
const K = ["preserveAspectRatio", "viewBox"],
  X = "Планировка",
  ee = z({
    __name: "SimplePlan",
    props: {
      positionPlan: {
        default: "xMidYMid"
      },
      contain: {
        type: Boolean,
        default: !1
      },
      additionalImgClass: {
        default: ""
      },
      additionalVisualClass: {
        default: ""
      },
      additionalBoxClass: {
        default: ""
      },
      noLazy: {
        type: Boolean,
        default: !1
      },
      scrollable: {
        type: Boolean,
        default: !1
      },
      scrollToCenter: {
        type: Boolean,
        default: !1
      },
      scrollBarTheme: {
        default: "light"
      },
      radius: {
        type: Boolean,
        default: !1
      },
      hiddenShields: {
        type: Boolean,
        default: !1
      },
      noTouchAction: {
        type: Boolean,
        default: !1
      },
      noPreview: {
        type: Boolean,
        default: !1
      },
      imageStyles: {},
      isHeightIndexSvg: {
        type: Boolean,
        default: !1
      },
      plan: {},
      plan_height: {
        default: 1280
      },
      plan_width: {
        default: 1920
      }
    },
    setup(t) {
      H(e => ({
        v9e40c810: a(v)
      }));
      const s = t,
        c = f(null),
        o = {
          width: s.plan_width,
          height: s.plan_height
        },
        {
          handleResize: m,
          handleScroll: l,
          position: u,
          isCalculating: d,
          scrollData: g,
          scale: w
        } = J(o, c),
        r = f(!1),
        x = h(() => s.scrollable && r.value ? u.value : {}),
        v = h(() => 1 / w.value),
        n = S(),
        y = h(() => [{
          [n._cover]: !s.contain,
          [n._contain]: s.contain,
          [n._radius]: s.radius,
          [n._scrollable]: s.scrollable,
          [n._touchAction]: !s.noTouchAction,
          [n._isHeightIndexSvg]: s.isHeightIndexSvg
        }]),
        k = h(() => s.scrollable ? !d.value : !0);
      return A(() => {
        r.value = !0
      }), (e, i) => {
        const M = F,
          T = U,
          R = L("resize");
        return _(), b("div", {
          class: p([a(n).SimplePlan, a(y)])
        }, [O((_(), b("div", {
          ref_key: "containerRef",
          ref: c,
          "data-scroll-lock-scrollable": "",
          class: p([a(n).box, t.additionalBoxClass]),
          onScroll: i[0] || (i[0] = (...V) => a(l) && a(l)(...V))
        }, [q("div", {
          style: Z(a(x)),
          class: p([a(n).visual, t.additionalVisualClass])
        }, [N(M, {
          class: p([a(n).image, t.additionalImgClass, "simple_class_image"]),
          image: t.plan,
          sizes: "mobile:600px tablet:800px laptop:1000px desktop:1400px",
          alt: X,
          "no-preview": t.noPreview,
          "no-lazy": t.noLazy,
          contain: t.contain
        }, null, 8, ["class", "image", "no-preview", "no-lazy", "contain"]), t.plan_width && t.plan_height ? (_(), b("svg", {
          key: 0,
          class: p(a(n).svg),
          preserveAspectRatio: `${t.positionPlan} ${t.contain?"meet":"slice"}`,
          viewBox: `0 0 ${t.plan_width} ${t.plan_height}`
        }, [P(e.$slots, "hovers")], 10, K)) : B("", !0), e.$slots.shields && a(k) && !t.hiddenShields ? (_(), b("div", {
          key: 1,
          class: p(a(n).shields)
        }, [P(e.$slots, "shields")], 2)) : B("", !0)], 6), P(e.$slots, "content")], 34)), [
          [R, a(m)]
        ]), t.scrollable ? (_(), j(T, E({
          key: 0
        }, a(g), {
          theme: t.scrollBarTheme,
          class: [a(n).scrollbar, "SimplePlan_scrollbar"],
          onCustomScroll: a(l)
        }), null, 16, ["theme", "class", "onCustomScroll"])) : B("", !0)], 2)
      }
    }
  }),
  te = "_SimplePlan_16k8q_15",
  oe = "__touchAction_16k8q_23",
  ae = "__cover_16k8q_26",
  ne = "_box_16k8q_26",
  se = "__radius_16k8q_30",
  le = "_image_16k8q_30",
  ie = "__scrollable_16k8q_38",
  ce = "_visual_16k8q_47",
  re = "_shields_16k8q_57",
  ue = "__isHeightIndexSvg_16k8q_60",
  de = "_svg_16k8q_60",
  he = "_scrollbar_16k8q_64",
  fe = {
    SimplePlan: te,
    _touchAction: oe,
    _cover: ae,
    box: ne,
    _radius: se,
    image: le,
    _scrollable: ie,
    visual: ce,
    shields: re,
    _isHeightIndexSvg: ue,
    svg: de,
    scrollbar: he
  },
  me = {
    $style: fe
  },
  Ce = I(ee, [
    ["__cssModules", me]
  ]),
  pe = z({
    __name: "PanZoom",
    props: {
      options: {
        default: () => ({
          minScale: 1,
          maxScale: 3,
          startScale: 1,
          contain: "outside"
        })
      },
      zoom: {
        default: 1
      },
      coords: {
        default: () => [0, 0]
      },
      onlyTouchZoom: {
        type: Boolean,
        default: !1
      },
      maxContent: {
        type: Boolean,
        default: !1
      }
    },
    emits: ["panzoompan", "panzoomchange", "init"],
    setup(t, {
      emit: s
    }) {
      const c = t,
        o = s,
        m = S(),
        l = f(null),
        u = f(null),
        d = f(null),
        g = f(null),
        w = h(() => [{
          [m._maxContent]: c.maxContent
        }]);

      function r(e) {
        return e === 1 ? {
          cursor: "default",
          touchAction: "pan-y"
        } : {
          cursor: "move",
          touchAction: "none"
        }
      }

      function x() {
        if (d.value) try {
          const e = {
            ...c.options,
            ...r(c.zoom)
          };
          l.value = Y(d.value, e), o("init")
        } catch (e) {
          console.warn("Panzoom/error", e)
        }
      }

      function v(e, i) {
        l.value && l.value.pan(e[0], e[1], {
          animate: !0,
          ...i
        })
      }

      function n(e) {
        l.value && l.value.setOptions(e)
      }

      function y(e) {
        if (l.value) {
          const i = r(e);
          l.value.setOptions(i), l.value.zoom(e, {
            animate: !0
          })
        }
      }

      function k(e) {
        const i = e?.detail?.scale;
        typeof i == "number" && (u.value = i, o("panzoomchange", e))
      }
      return C(() => c.zoom, e => {
        u.value !== c.zoom && !c.onlyTouchZoom && y(e)
      }), C(() => c.coords, e => {
        v(e)
      }), C(() => c.options, e => {
        n(e)
      }), C(() => u.value, () => {
        u.value && n(r(u.value))
      }), A(() => {
        requestAnimationFrame(() => {
          x()
        })
      }), G(() => {
        l.value?.destroy()
      }), (e, i) => (_(), b("div", {
        ref_key: "panzoomRef",
        ref: g,
        class: p([a(m).Panzoom, a(w), "panzoom"]),
        onClick: i[0] || (i[0] = Q(() => {}, ["stop"]))
      }, [q("div", {
        ref_key: "wrapperRef",
        ref: d,
        class: p(a(m).wrapper),
        onPanzoomchange: k
      }, [P(e.$slots, "default")], 34)], 2))
    }
  }),
  ve = "_Panzoom_307d8_15",
  _e = "__maxContent_307d8_15",
  ge = "_wrapper_307d8_15",
  we = {
    Panzoom: ve,
    _maxContent: _e,
    wrapper: ge
  },
  xe = {
    $style: we
  },
  Pe = I(pe, [
    ["__cssModules", xe]
  ]);
export {
  Pe as P, Ce as S
};