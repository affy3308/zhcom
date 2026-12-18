import {
  _ as P
} from "./BCBCw00c.js";
import {
  O as R,
  h as f,
  v as _,
  C as A,
  Z as d,
  d as I,
  I as F,
  k as G,
  a7 as Q,
  b as x,
  n as S,
  g as s,
  F as U,
  G as W,
  c as B,
  w as h,
  m as H,
  f as Z,
  l as b,
  a2 as q,
  aI as J,
  o as V,
  N as K,
  Q as X,
  ab as Y,
  e as ee,
  u as te,
  a8 as se,
  i as le
} from "./DYg5hYBM.js";
import {
  t as oe
} from "./C2cQi9n_.js";

function ie(t, w = 1) {
  const e = _([]),
    i = _(!0),
    l = _(0),
    v = _(0),
    u = f(() => i.value ? d(t) : d(t)?.slice(0, v.value) || []),
    z = f(() => d(t)?.slice(u.value.length, d(t).length) || []),
    y = f(() => {
      const o = [];
      return i.value && o.push("_isCalculating"), i.value && l.value === 0 && o.push("_hideMore"), o
    });
  async function n() {
    i.value = !0, await A();
    const o = e?.value?.map(c => c?.$el || c),
      g = d(w) || 1;
    if (v.value = M(o, g), l.value === 0 && v.value < d(t).length) {
      l.value = 1, await n();
      return
    }
    l.value = 0, i.value = !1
  }

  function M(o, g) {
    if (!o || !o.length) return 0;
    let c = 0;
    const r = new Set;
    for (const T of o) {
      if (!T) continue;
      const k = Math.round(T.offsetTop || 0);
      if (r.add(k), r.size > g) break;
      c++
    }
    return c
  }
  const C = oe(n, 100);
  return R(() => d(t)?.length, () => {
    l.value = 0, i.value = !0, C()
  }), {
    elementsRefs: e,
    isCalculating: i,
    visibleElements: u,
    hiddenElements: z,
    addedClasses: y,
    calcCountVisibleTags: C
  }
}
const ae = I({
    __name: "VTags",
    props: {
      items: {},
      visible: {
        default: 4
      },
      theme: {},
      color: {
        default: "default"
      },
      size: {
        default: "medium"
      },
      tooltipParams: {},
      modal: {
        type: Boolean,
        default: !0
      },
      modalTitle: {
        default: ""
      },
      visibleType: {
        default: "tooltip"
      },
      paramsHidden: {
        default: null
      },
      autoHeight: {
        type: Boolean
      },
      twoLines: {
        type: Boolean,
        default: !1
      },
      iconSize: {
        default: "medium"
      }
    },
    emits: ["close"],
    setup(t, {
      emit: w
    }) {
      const e = t,
        i = w,
        l = te(),
        v = F()?.$device,
        u = _(!1),
        z = _(!1),
        {
          elementsRefs: y,
          isCalculating: n,
          visibleElements: M,
          hiddenElements: C,
          calcCountVisibleTags: o,
          addedClasses: g
        } = ie(e.items, e.twoLines ? 2 : 1),
        c = f(() => e.visible === "auto" ? M.value : e.visible === "all" ? e.items : e.items.slice(0, e.visible)),
        r = f(() => e.visible === "auto" ? C.value : e.visible === "all" ? [] : e.items.slice(c.value.length, e.items.length)),
        T = f(() => [l[`_${e.size}`], g.value.map(a => l[a]), {
          [l._auto]: e.visible === "auto",
          [l._autoHeight]: e.autoHeight || e.twoLines
        }]);

      function k() {
        e.visible === "auto" ? o() : n.value = !1
      }

      function L(a) {
        e.modal && v.isMobileOrTablet && (a.preventDefault(), a.stopPropagation(), u.value = !0)
      }
      return G(a => {
        z.value = !a
      }, "isDesktop"), (a, m) => {
        const $ = P,
          j = E,
          D = J,
          N = se("resize");
        return Q((V(), x("div", {
          class: S([s(l).VTags, s(T)])
        }, [(V(!0), x(U, null, W(s(c), (p, O) => (V(), B($, H({
          key: `visible_${O}`,
          ref_for: !0,
          ref_key: "elementsRefs",
          ref: y
        }, {
          ref_for: !0
        }, p, {
          "icon-size": e.iconSize,
          size: p.size || e.size,
          color: p.color || t.color,
          onClose: m[0] || (m[0] = be => i("close"))
        }), null, 16, ["icon-size", "size", "color"]))), 128)), s(r).length || s(n) ? (V(), B(D, H({
          key: 0
        }, t.paramsHidden?.tooltip || {}, {
          class: [s(l).tooltip, {
            [s(l)._hidden]: s(n)
          }, "tag-tooltip"],
          disabled: s(z) || t.visibleType === "line",
          "max-width": "35rem"
        }), {
          activator: h(() => [b($, H(t.paramsHidden?.tag || {}, {
            size: t.paramsHidden?.tag?.size || t.size,
            color: t.paramsHidden?.tag?.color || t.color,
            label: `Ещё ${s(n)?t.items.length:s(r).length}`,
            onClick: X(L, ["stop", "prevent"])
          }), {
            default: h(() => [K(a.$slots, "more", {
              options: {
                count: s(n) ? t.items.length : s(r).length
              }
            })]),
            _: 3
          }, 16, ["size", "color", "label"])]),
          hintContent: h(() => [b(j, {
            items: s(r),
            color: e.color,
            size: e.size,
            visible: "all",
            "icon-size": e.iconSize
          }, null, 8, ["items", "color", "size", "icon-size"])]),
          _: 3
        }, 16, ["class", "disabled"])) : Z("", !0), b(q, {
          "model-value": s(u),
          animation: "slide_bottom",
          align: "bottom",
          "onUpdate:modelValue": m[2] || (m[2] = p => u.value = !1)
        }, {
          default: h(() => [b(Y, {
            "swipe-close": "",
            "is-close": !1,
            "is-close-footer": "",
            title: e.modalTitle,
            onClose: m[1] || (m[1] = p => u.value = !1)
          }, {
            default: h(() => [ee("div", {
              class: S([s(l).modalContent, "custom-scrollbar"])
            }, [b(j, {
              theme: e.theme,
              color: e.color,
              items: e.items,
              size: e.size,
              visible: "all",
              "icon-size": e.iconSize
            }, null, 8, ["theme", "color", "items", "size", "icon-size"])], 2)]),
            _: 1
          }, 8, ["title"])]),
          _: 1
        }, 8, ["model-value"])], 2)), [
          [N, k]
        ])
      }
    }
  }),
  ne = "_VTags_1m7j1_15",
  ce = "__auto_1m7j1_21",
  ue = "__isCalculating_1m7j1_25",
  re = "_tooltip_1m7j1_28",
  de = "__hideMore_1m7j1_31",
  me = "__small_1m7j1_38",
  _e = "__medium_1m7j1_41",
  fe = "__autoHeight_1m7j1_44",
  ve = "__hidden_1m7j1_51",
  ge = "_modalContent_1m7j1_55",
  pe = {
    VTags: ne,
    _auto: ce,
    _isCalculating: ue,
    tooltip: re,
    _hideMore: de,
    _small: me,
    _medium: _e,
    _autoHeight: fe,
    _hidden: ve,
    modalContent: ge
  },
  he = {
    $style: pe
  },
  E = le(ae, [
    ["__cssModules", he]
  ]),
  Ve = Object.freeze(Object.defineProperty({
    __proto__: null,
    default: E
  }, Symbol.toStringTag, {
    value: "Module"
  }));
export {
  Ve as V, E as _, ie as u
};