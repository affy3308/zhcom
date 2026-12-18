import ge from "./BSx5z1MT.js";
import {
  h as $,
  Z as X,
  v as y,
  C as Y,
  d as G,
  o as a,
  b as f,
  M as I,
  g as t,
  n as s,
  e as w,
  c as _,
  p as te,
  f as S,
  t as oe,
  i as F,
  bw as ne,
  u as _e,
  y as ye,
  I as ke,
  A as Z,
  O as J,
  k as be,
  B as Se,
  a8 as $e,
  a7 as D,
  l as C,
  ad as K,
  F as W,
  G as A,
  w as H,
  a1 as Q,
  m as we,
  N as ee,
  ab as Oe,
  a2 as Ve
} from "./DYg5hYBM.js";
import {
  u as je
} from "./fIDibAZn.js";
import {
  b as Be
} from "./C2cQi9n_.js";
import {
  u as Te,
  V as Me
} from "./CmqKJOCk.js";
import Ce from "./DBtzDKvT.js";
import {
  V as He
} from "./Dac8SJv4.js";
import {
  _ as Le
} from "./BCBCw00c.js";

function Ie(e, c, n, o, u) {
  const p = o / u,
    O = c / n;
  let d = 0,
    v = 0;
  return p < O ? (d = c, v = d / p) : (v = n, d = v * p), {
    width: d,
    height: v,
    x: (c - d) / 2,
    y: (n - v) / 2
  }
}

function Pe(e, c, n, o, u, p, O = "100vh") {
  const d = y(!0),
    v = y(0),
    k = y(0),
    L = y({}),
    V = y(""),
    j = $(() => X(u).genplan_width || 0),
    b = $(() => X(u).genplan_height || 0);

  function P() {
    e("on-image-loaded"), Y(() => {
      d.value = !1
    }), c.value && n.value && o.value?.$el && Be(n.value, o.value?.$el), T()
  }

  function B() {
    if (!j.value || !b.value || c.value) {
      V.value = "0";
      return
    }
    V.value = p ? O : b.value / j.value * 100 + "%"
  }

  function T() {
    const i = o.value?.$el?.querySelector("img") || o.value?.querySelector("img");
    if (i) {
      const m = Ie(!1, i.width, i.height, i.naturalWidth, i.naturalHeight);
      L.value = {
        width: m.width + "px",
        height: m.height + "px",
        left: m.x + "px",
        top: m.y + "px"
      }
    }
  }

  function x(i) {
    c.value ? (v.value = 0, k.value = 0, e("on-hover", i)) : e("on-change-object", i)
  }

  function z(i, m) {
    c.value || (e("on-hover", i), v.value = m.pageY, k.value = m.pageX)
  }

  function N(i) {
    c.value || (v.value = Number(i?.top) || 0, k.value = Number(i?.left) || 0)
  }

  function g(i) {
    c.value || e("on-leave", i)
  }
  async function E() {
    B(), await Y(), T()
  }
  return {
    handleImageLoad: P,
    updateImageHeight: B,
    stretchHoversBlock: T,
    handleHoverClick: x,
    handleHoverPolygonEnter: z,
    handleHoverPolygonMove: N,
    handleHoverPolygonLeave: g,
    handleResize: E,
    top: v,
    left: k,
    hoversBlockPosition: L,
    imageHeight: V,
    loading: d,
    planWidth: j,
    planHeight: b
  }
}
const xe = G({
    __name: "VInfraMarker",
    props: {
      point: {},
      title: {},
      icon: {},
      iconContent: {}
    },
    setup(e) {
      const c = $(() => {
        if (e.point?.length) return {
          left: `${e.point[0]}%`,
          top: `${e.point[1]}%`
        }
      });
      return (n, o) => {
        const u = te;
        return a(), f("div", {
          class: s(n.$style.VInfraMarker),
          style: I(t(c))
        }, [w("div", {
          class: s(n.$style.iconWrapper)
        }, [e.icon ? (a(), _(u, {
          key: 0,
          class: s(n.$style.icon),
          image: e.icon,
          width: 12,
          alt: e.title
        }, null, 8, ["class", "image", "alt"])) : S("", !0)], 2), w("div", {
          class: s(n.$style.title)
        }, oe(e.title), 3)], 6)
      }
    }
  }),
  ze = "_VInfraMarker_y6om2_15",
  Ne = "_title_y6om2_32",
  Ee = "_iconWrapper_y6om2_42",
  Re = "_icon_y6om2_42",
  De = {
    VInfraMarker: ze,
    title: Ne,
    iconWrapper: Ee,
    icon: Re
  },
  We = {
    $style: De
  },
  Ae = F(xe, [
    ["__cssModules", We]
  ]),
  Ge = G({
    __name: "VisualOfficeShield",
    props: {
      point: {},
      name: {},
      isSoon: {
        type: Boolean,
        default: !1
      }
    },
    setup(e) {
      const c = $(() => {
        if (e.point?.length) return {
          left: `${e.point[0]}%`,
          top: `${e.point[1]}%`
        }
      });
      return (n, o) => {
        const u = Le;
        return a(), f("div", {
          class: s(n.$style.VisualShield),
          style: I(t(c))
        }, [w("div", {
          class: s(n.$style.city)
        }, oe(e.name), 3), w("div", {
          class: s(n.$style.circle)
        }, null, 2), e.isSoon ? (a(), _(u, {
          key: 0,
          class: s(n.$style.soon),
          label: t(ne).CITY_SOON,
          size: "small",
          color: "white"
        }, null, 8, ["class", "label"])) : S("", !0)], 6)
      }
    }
  }),
  Fe = "_VisualShield_1u0na_15",
  qe = "_city_1u0na_28",
  Ue = "_soon_1u0na_48",
  Xe = "_circle_1u0na_58",
  Ye = {
    VisualShield: Fe,
    city: qe,
    soon: Ue,
    circle: Xe
  },
  Ze = {
    $style: Ye
  },
  Je = F(Ge, [
    ["__cssModules", Ze]
  ]),
  Ke = ["viewBox"],
  Qe = G({
    __name: "VisualObjects",
    props: {
      parentObject: {},
      childObjects: {},
      hoveredObject: {
        default: null
      },
      containerData: {},
      fitToScreen: {
        type: Boolean
      },
      currentStep: {},
      floors: {},
      project: {},
      infra: {},
      cityOffices: {},
      alwaysVisible: {
        type: Boolean
      },
      isTinyStroke: {
        type: Boolean
      },
      isShowScrollBar: {
        type: Boolean,
        default: !0
      },
      isTooltipOutside: {
        type: Boolean,
        default: !1
      },
      filterValues: {},
      isCommercial: {
        type: Boolean,
        default: !1
      },
      type: {}
    },
    emits: ["on-leave", "on-hover", "on-change-object", "on-image-loaded", "on-close-tooltip", "on-tooltip-leave"],
    setup(e, {
      emit: c
    }) {
      const n = c,
        o = _e(),
        u = y(null),
        p = y(null),
        O = ye("tooltip"),
        d = y(!1),
        {
          $device: v
        } = ke(),
        {
          handleHoverClick: k,
          handleImageLoad: L,
          handleResize: V,
          updateImageHeight: j,
          loading: b,
          imageHeight: P,
          hoversBlockPosition: B,
          planWidth: T,
          planHeight: x
        } = Pe(n, Z(() => v.isMobileOrTablet), u, p, Z(() => e.parentObject), e.fitToScreen),
        {
          position: z,
          visible: N,
          hoveredObject: g,
          handleObjectMouseEnter: E,
          handleObjectMouseLeave: i,
          handleTooltipMouseEnter: m,
          handleTooltipMouseLeave: le
        } = Te({
          parentRef: u,
          tooltipRef: O,
          offset: 20,
          preferredPlacement: "right",
          hideDelay: 150,
          containerPadding: [40, 40, 140, 40],
          isClipParentBounds: e.isTooltipOutside
        }),
        {
          onScroll: q,
          scrollData: se,
          handleScroll: ae
        } = je(u),
        ie = $(() => [{
          [o._hideScrollBar]: !e.isShowScrollBar,
          [o._fited]: e.fitToScreen,
          [o._hovered]: e.hoveredObject?.id
        }]),
        R = $(() => e.parentObject?.genplan_image ?? e.parentObject?.genplan),
        ce = $(() => e.childObjects ? e.childObjects : []);

      function re(r) {
        k(r)
      }

      function ue(r, h) {
        E(r, h)
      }

      function de() {
        i()
      }

      function ve(r) {
        const h = e.parentObject.show_sections ? !r.estate_info?.commercial?.count : !r.commercial_count;
        return e.isCommercial && h
      }
      J(() => e.currentStep, () => {
        b.value = !0
      }), J(() => g.value, r => {
        r ? n("on-hover", r) : n("on-close-tooltip")
      }), be(r => {
        d.value = !r
      }, "isDesktop"), Se(() => {
        j()
      });

      function he() {
        V()
      }
      return (r, h) => {
        const fe = ge,
          me = te,
          pe = $e("resize");
        return D((a(), f("div", {
          class: s([t(o).VisualObjects, t(ie)])
        }, [(a(), f("div", {
          key: t(R),
          class: s(t(o).container),
          style: I({
            paddingTop: `${t(P)}`
          })
        }, [w("div", {
          ref_key: "wrapperRef",
          ref: u,
          "data-scroll-lock-scrollable": "",
          class: s(t(o).wrapper),
          onScroll: h[0] || (h[0] = (...l) => t(q) && t(q)(...l))
        }, [D(C(fe, {
          class: s(t(o).imageLoader),
          width: "100%",
          height: "100%"
        }, null, 8, ["class"]), [
          [K, t(b)]
        ]), t(R) ? (a(), _(me, {
          key: 0,
          ref_key: "imageRef",
          ref: p,
          class: s(t(o).image),
          image: t(R),
          alt: t(ne).IMAGE_ALT,
          sizes: "mobile:300vw tablet:300vw laptop:100vw desktop:100vw",
          "two-steps": !1,
          "no-preview": "",
          onLoad: t(L)
        }, null, 8, ["class", "image", "alt", "onLoad"])) : S("", !0), D(w("div", {
          class: s(t(o).hovers),
          style: I(t(B))
        }, [(a(), f("svg", {
          class: s(t(o).svg),
          xmlns: "http://www.w3.org/2000/svg",
          x: "0",
          y: "0",
          viewBox: `0 0 ${t(T)} ${t(x)}`
        }, [(a(!0), f(W, null, A(t(ce), (l, M) => (a(), _(He, {
          ref_for: !0,
          ref: "hover",
          key: `hover-${M}-${l.id}`,
          item: l,
          "is-tiny-stroke": e.isTinyStroke,
          "always-visible": e.alwaysVisible,
          highlighting: l.plan_hover || l.map_hover || "",
          active: !!t(g) && t(g).id === l.id,
          class: s([t(o).hover, ve(l) ? t(o)._hide : ""]),
          onClick: U => re(l),
          onHoverPolygonEnterTarget: U => ue(l, U),
          onHoverPolygonLeave: de
        }, null, 8, ["item", "is-tiny-stroke", "always-visible", "highlighting", "active", "class", "onClick",
          "onHoverPolygonEnterTarget"
        ]))), 128))], 10, Ke)), C(Q, {
          mode: "out-in",
          name: "fade"
        }, {
          default: H(() => [e.infra?.length ? (a(), f("div", {
            key: 0,
            class: s(t(o).infraMarkers)
          }, [(a(!0), f(W, null, A(e.infra, (l, M) => (a(), _(Ae, {
            key: `infra-${M}`,
            point: l.point,
            title: l.title,
            icon: l.icon,
            "icon-content": l.icon_content
          }, null, 8, ["point", "title", "icon", "icon-content"]))), 128))], 2)) : S("", !0)]),
          _: 1
        }), e.cityOffices?.length ? (a(), f("div", {
          key: 0,
          class: s(t(o).shields)
        }, [(a(!0), f(W, null, A(e.cityOffices, (l, M) => (a(), _(Je, {
          key: `shield-office-${M}-${l.id}`,
          point: l.point,
          name: l.name,
          "is-soon": l.is_soon
        }, null, 8, ["point", "name", "is-soon"]))), 128))], 2)) : S("", !0)], 6), [
          [K, (!e.fitToScreen || t(B)) && !t(b)]
        ])], 34)], 6)), e.isShowScrollBar ? (a(), _(Ce, we({
          key: 0
        }, t(se), {
          theme: "light",
          class: t(o).scrollbar,
          onCustomScroll: t(ae)
        }), null, 16, ["class", "onCustomScroll"])) : S("", !0), C(Q, {
          name: "fade-fast"
        }, {
          default: H(() => [t(g) && !t(d) ? (a(), _(Me, {
            ref: "tooltip",
            key: t(g).id,
            "auto-height": "",
            "z-index": 99,
            visible: t(N),
            position: t(z),
            class: s(t(o).tooltip),
            onMouseenter: t(m),
            onMouseleave: t(le)
          }, {
            default: H(() => [ee(r.$slots, "tooltip", {
              options: {
                currentStep: e.currentStep,
                hoveredObject: t(g)
              }
            })]),
            _: 3
          }, 8, ["visible", "position", "class", "onMouseenter", "onMouseleave"])) : S("", !0)]),
          _: 3
        }), C(Ve, {
          animation: "slide_bottom",
          align: "bottom",
          "model-value": e.hoveredObject && t(d),
          "onUpdate:modelValue": h[2] || (h[2] = l => n("on-close-tooltip"))
        }, {
          default: H(() => [C(Oe, {
            "swipe-close": "",
            "is-close": !1,
            title: "",
            onClose: h[1] || (h[1] = l => n("on-close-tooltip"))
          }, {
            default: H(() => [w("div", {
              class: s(t(o).modalContent)
            }, [ee(r.$slots, "tooltip", {
              options: {
                currentStep: e.currentStep,
                hoveredObject: e.hoveredObject
              }
            })], 2)]),
            _: 3
          })]),
          _: 3
        }, 8, ["model-value"])], 2)), [
          [pe, he]
        ])
      }
    }
  }),
  et = "_VisualObjects_1e1vk_15",
  tt = "__hovered_1e1vk_23",
  ot = "__fited_1e1vk_27",
  nt = "_wrapper_1e1vk_27",
  lt = "_hovers_1e1vk_35",
  st = "_svg_1e1vk_38",
  at = "_shields_1e1vk_45",
  it = "__hideScrollBar_1e1vk_49",
  ct = "_container_1e1vk_49",
  rt = "__noTooltipBefore_1e1vk_57",
  ut = "_tooltip_1e1vk_57",
  dt = "_image_1e1vk_61",
  vt = "_scrollbar_1e1vk_116",
  ht = "_hover_1e1vk_35",
  ft = "__hide_1e1vk_49",
  mt = "_imageLoader_1e1vk_146",
  pt = {
    VisualObjects: et,
    _hovered: tt,
    _fited: ot,
    wrapper: nt,
    hovers: lt,
    svg: st,
    shields: at,
    _hideScrollBar: it,
    container: ct,
    _noTooltipBefore: rt,
    tooltip: ut,
    image: dt,
    scrollbar: vt,
    hover: ht,
    _hide: ft,
    imageLoader: mt
  },
  gt = {
    $style: pt
  },
  Vt = F(Qe, [
    ["__cssModules", gt]
  ]);
export {
  Vt as V
};