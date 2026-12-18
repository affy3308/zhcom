import K from "./BNnbVc4E.js";
import {
  d as G,
  v,
  O as W,
  B as U,
  ao as X,
  a7 as C,
  b as V,
  n as b,
  g as n,
  f as L,
  e as w,
  ad as j,
  c as k,
  w as z,
  r as J,
  o as g,
  F as A,
  G as Q,
  N as Y,
  s as R,
  t as E,
  u as Z,
  h as T,
  C as h,
  a8 as ee,
  i as le
} from "./DYg5hYBM.js";
import {
  a as te,
  c as ae
} from "./BDPKx9dD.js";
import "./05mxoqqU.js";

function M(l) {
  if (!l) return !1;
  const e = getComputedStyle(l).overflowX;
  return e === "auto" || e === "scroll" || l.scrollWidth > l.clientWidth
}

function se(l) {
  let u = l?.parentElement ?? null;
  for (; u;) {
    if (M(u)) return u;
    u = u.parentElement
  }
  return null
}

function ne() {
  function l(t, a) {
    return !t?.value || !t.value.length ? null : t.value.find(o => o?.$el?.classList?.contains(a))?.$el ?? null
  }

  function u(t, a) {
    const c = t?.value ?? null;
    return M(c) ? c : se(a) ?? c
  }

  function e(t, a) {
    const c = t.getBoundingClientRect(),
      o = a.getBoundingClientRect(),
      d = o.left - c.left,
      f = Math.round(t.scrollLeft + d - (t.clientWidth - o.width) / 2),
      y = t.scrollWidth - t.clientWidth;
    return Math.max(0, Math.min(f, y))
  }

  function m({
    elementsRef: t,
    containerRef: a,
    activeClass: c
  }) {
    const o = l(t, c);
    if (!o) return;
    const d = u(a, o);
    if (!d) return;
    const f = e(d, o);
    d.scrollTo({
      left: f,
      behavior: "smooth"
    })
  }
  return {
    scrollToActiveElement: m
  }
}
const ie = ["data-test-id"],
  ce = ["innerHTML"],
  oe = G({
    __name: "VTabBar",
    props: {
      name: {},
      label: {
        default: ""
      },
      tag: {
        default: "ul"
      },
      childTag: {
        default: "li"
      },
      specs: {},
      facets: {},
      valueName: {
        default: ae
      },
      labelName: {
        default: te
      },
      modelValue: {
        type: [String, Number, Boolean, null, Array],
        default: null
      },
      slider: {
        type: Boolean
      },
      size: {
        default: "medium"
      },
      theme: {
        default: "light"
      },
      color: {
        default: "primary"
      },
      bgColor: {
        default: "transparent"
      },
      type: {
        default: "segment"
      },
      close: {
        type: Boolean
      },
      border: {
        type: Boolean
      },
      multiple: {
        type: Boolean
      },
      extraPad: {
        type: Boolean
      },
      flexWrap: {
        type: Boolean
      },
      fullWidth: {
        type: Boolean
      },
      fullWidthWrapper: {
        type: Boolean
      },
      resetLabel: {},
      required: {
        type: Boolean
      },
      shadow: {
        type: Boolean
      },
      activePrefix: {
        default: ""
      },
      skipActivePrefixArray: {
        default: () => []
      },
      postfixIcon: {}
    },
    emits: ["update:modelValue", "tab-enter", "tab-leave", "tab-info-click", "tab-bar-active-tab-width", "tab-bar-active-tab-offset"],
    setup(l, {
      emit: u
    }) {
      const e = l,
        m = u,
        t = Z(),
        a = v(e.multiple ? [] : null),
        c = v(null),
        o = v([]),
        d = v(null),
        f = v(null),
        y = v(!1);
      D();
      const {
        scrollToActiveElement: P
      } = ne(), O = T(() => [{
        [t[`_${e.size}`]]: e.size,
        [t[`_${e.theme}`]]: e.theme,
        [t[`_${e.color}`]]: e.color,
        [t[`_${e.bgColor}`]]: e.bgColor,
        [t[`_${e.type}`]]: e.type,
        [t._close]: e.close,
        [t._slider]: e.slider,
        [t._flexWrap]: e.flexWrap,
        [t._fullWidth]: e.fullWidth,
        [t._fullWidthWrapper]: e.fullWidthWrapper,
        [t._noSelected]: !e.modelValue && !e.resetLabel,
        [t._shadow]: e.shadow,
        [t._border]: e.border
      }]), B = T(() => {
        const s = [...e.specs];
        return !e.required && e.resetLabel && s.unshift({
          [e.labelName]: e.resetLabel,
          [e.valueName]: null
        }), s
      }), N = T(() => e.multiple || !(e.modelValue || typeof e.modelValue == "boolean" || e.modelValue === 0) ? null : B.value.findIndex(s => s[e
        .valueName] === e.modelValue));
      W(() => e.close, () => {
        h(_)
      }), W(() => e.size, () => {
        h(_)
      }), W(() => e.slider, s => {
        s && h(_)
      }), W(() => e.modelValue, () => {
        e.multiple && !e.modelValue ? a.value = [] : a.value = e.modelValue, _()
      }), U(async () => {
        await _(), e.slider && f.value && (d.value = new ResizeObserver(_), d.value.observe(f.value), await h(), S())
      }), X(() => {
        d.value?.disconnect()
      });

      function S() {
        h(), P({
          elementsRef: o,
          containerRef: f,
          activeClass: t._activeTab
        })
      }

      function D() {
        e.multiple ? Array.isArray(e.modelValue) ? a.value = [...e.modelValue] : e.modelValue || typeof e.modelValue == "boolean" || e.modelValue === 0 ? a
          .value = [e.modelValue] : a.value = [] : a.value = e.modelValue
      }
      async function _() {
        !e.slider || e.multiple || (await h(), F(N.value), I(N.value), y.value = !0, S())
      }
      async function q(s) {
        if (e.facets && !e.facets.includes(s) && s !== null || s === a.value) return;
        let r;
        s === null ? r = e.multiple ? [] : null : e.multiple ? (a.value.includes(s) ? a.value.splice(a.value.indexOf(s), 1) : a.value.push(s), r = [...a
          .value
        ]) : r = s === a.value && !e.required ? null : s, m("update:modelValue", e.name ? {
          [e.name]: r
        } : r), await _()
      }

      function F(s) {
        const r = o.value[s || 0]?.$el;
        if (!r) return;
        const x = r?.clientWidth;
        c.value?.style && (c.value.style.width = `${x}px`), m("tab-bar-active-tab-width", x)
      }

      function I(s) {
        const r = o.value[s || 0]?.$el.offsetLeft;
        c.value?.style && (c.value.style.left = `${r}px`), m("tab-bar-active-tab-offset", r)
      }
      return (s, r) => {
        const x = K,
          H = ee("dragscroll");
        return C((g(), V("div", {
          ref_key: "tabBarRef",
          ref: f,
          "data-scroll-lock-scrollable": "",
          class: b([n(t).VTabBar, ...n(O)]),
          "data-test-id": l.name
        }, [l.label ? (g(), V("div", {
          key: 0,
          class: b(n(t).label),
          innerHTML: l.label
        }, null, 10, ce)) : L("", !0), w("div", {
          class: b(n(t).wrapper)
        }, [w("div", {
          class: b(n(t).sliderWrap)
        }, [C(w("div", {
          ref_key: "bgSliderRef",
          ref: c,
          class: b(["bg-slider", n(t).slider])
        }, null, 2), [
          [j, l.slider && n(y)]
        ])], 2), (g(), k(J(l.tag), {
          class: b([n(t).list, "tabs-list-container"])
        }, {
          default: z(() => [(g(!0), V(A, null, Q(n(B), (i, $) => (g(), k(x, {
            key: `${i[l.valueName]}_${$}`,
            ref_for: !0,
            ref_key: "tabsRef",
            ref: o,
            tag: l.childTag,
            tab: i,
            color: l.color,
            theme: l.theme,
            type: l.type,
            size: l.size,
            close: l.close,
            slider: l.slider && n(y),
            "postfix-icon": l.postfixIcon,
            active: l.multiple && (n(a).includes(i[l.valueName]) || !n(a).length && i[l.valueName] === null) || n(a) ===
              i[l.valueName] || n(a) === null && i[l.valueName] === null,
            disabled: l.facets && !l.facets.includes(i[l.valueName]) && i[l.valueName] !== null,
            class: b([n(t).tab, {
              [n(t)._activeTab]: n(a) === i[l.valueName] || n(a) === null && i[l.valueName] === null
            }]),
            "extra-pad": l.extraPad,
            "data-value": i[l.valueName],
            onClick: p => q(i[l.valueName]),
            onTabEnter: p => m("tab-enter", p, i[l.valueName]),
            onTabLeave: p => m("tab-leave", p, i[l.valueName])
          }, {
            default: z(() => [Y(s.$slots, "tab-content", {
              tab: i
            }, () => [e.activePrefix && !e.skipActivePrefixArray?.includes($) && !l.multiple && (n(a) === i[l
              .valueName] || n(a) === null && i[l.valueName] === null) ? (g(), V(A, {
              key: 0
            }, [R(E(e.activePrefix), 1)], 64)) : L("", !0), R(" " + E(i[l.labelName]), 1)])]),
            _: 2
          }, 1032, ["tag", "tab", "color", "theme", "type", "size", "close", "slider", "postfix-icon", "active",
            "disabled", "class", "extra-pad", "data-value", "onClick", "onTabEnter", "onTabLeave"
          ]))), 128))]),
          _: 3
        }, 8, ["class"]))], 2)], 10, ie)), [
          [H]
        ])
      }
    }
  }),
  re = "_VTabBar_csxbg_15",
  ue = "__small_csxbg_22",
  de = "_wrapper_csxbg_22",
  fe = "__close_csxbg_27",
  me = "_list_csxbg_27",
  _e = "_label_csxbg_30",
  be = "__light_csxbg_39",
  ve = "__primary_csxbg_39",
  ge = "_slider_csxbg_39",
  he = "__segment_csxbg_42",
  ye = "__secondary_csxbg_42",
  xe = "__medium_csxbg_45",
  pe = "__transparent_csxbg_78",
  We = "__white_csxbg_81",
  Ve = "__grey_csxbg_84",
  we = "__flexWrap_csxbg_90",
  Te = "_tab_csxbg_93",
  Be = "__fullWidth_csxbg_96",
  Ne = "__fullWidthWrapper_csxbg_118",
  Se = "__slider_csxbg_122",
  $e = "__noSelected_csxbg_136",
  Ce = "__shadow_csxbg_139",
  Le = "__border_csxbg_142",
  ke = "__activeTab_csxbg_145",
  ze = "_sliderWrap_csxbg_156",
  Ae = {
    VTabBar: re,
    _small: ue,
    wrapper: de,
    _close: fe,
    list: me,
    label: _e,
    _light: be,
    _primary: ve,
    slider: ge,
    _segment: he,
    _secondary: ye,
    _medium: xe,
    _transparent: pe,
    _white: We,
    _grey: Ve,
    _flexWrap: we,
    tab: Te,
    _fullWidth: Be,
    _fullWidthWrapper: Ne,
    _slider: Se,
    _noSelected: $e,
    _shadow: Ce,
    _border: Le,
    _activeTab: ke,
    sliderWrap: ze
  },
  Re = {
    $style: Ae
  },
  De = le(oe, [
    ["__cssModules", Re]
  ]);
export {
  De as
  default
};