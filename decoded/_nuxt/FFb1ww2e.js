import {
  d as I,
  bn as P,
  k as K,
  b as f,
  n as s,
  g as l,
  l as x,
  q,
  m as L,
  Q as G,
  w as V,
  e as u,
  M as Q,
  F as W,
  G as D,
  f as B,
  a2 as U,
  v as h,
  o as a,
  c as v,
  s as j,
  t as F,
  ab as J,
  E as X,
  u as Y,
  h as y,
  W as Z,
  bo as ee,
  i as le
} from "./DYg5hYBM.js";
import oe from "./xajqwHTC.js";
import {
  c as _,
  a as k
} from "./BDPKx9dD.js";
import "./05mxoqqU.js";
import "./BCMz2uo3.js";
import "./CdAr2hZX.js";
import "./CkhpGIdL.js";
const te = I({
    __name: "VDropDownSingle",
    props: {
      name: {},
      specs: {},
      facets: {},
      value: {
        type: [String, Number, Boolean, null, Array],
        default: null
      },
      size: {
        default: "medium"
      },
      label: {},
      additionalLabelFilter: {
        type: Function,
        default: g => g
      },
      disabled: {
        type: Boolean
      },
      theme: {
        default: "light"
      },
      color: {
        default: "primary"
      },
      buttonOption: {},
      iconLeftOption: {},
      iconRightOption: {},
      modalOption: {},
      isFullWidth: {
        type: Boolean
      },
      position: {
        default: "left"
      },
      mobileModal: {
        type: Boolean
      },
      sizeLabel: {
        default: "large"
      },
      isLargeLabel: {
        type: Boolean,
        default: !1
      },
      dropdownWidth: {
        default: ""
      },
      triggerWidth: {
        default: ""
      },
      hasPadding: {
        type: Boolean,
        default: !0
      },
      isCloseFooter: {
        type: Boolean,
        default: !1
      },
      dropdownHeight: {
        default: "20rem"
      },
      overflowVisible: {
        type: Boolean,
        default: !1
      },
      noScrollHeight: {
        type: Boolean,
        default: !1
      }
    },
    emits: ["update:modelValue"],
    setup(g, {
      expose: H,
      emit: R
    }) {
      const e = g,
        T = R,
        o = Y(),
        d = h(-1),
        i = h(!1),
        z = h(null),
        m = h(!1),
        N = y(() => [{
          [o[`_${e.theme}`]]: e.theme,
          [o[`_${e.color}`]]: e.color,
          [o[`_${e.sizeLabel}`]]: e.sizeLabel && e.buttonOption?.size === "custom",
          [o[`_${e.position}`]]: e.position,
          [o._disabled]: e.disabled,
          [o._padding]: e.hasPadding,
          [o._overflowVisible]: e.overflowVisible,
          [o._noScrollHeight]: e.noScrollHeight,
          [o._customTriggerWidth]: !!e.triggerWidth,
          [o._largeLabel]: e.isLargeLabel
        }]),
        A = y(() => i.value && m.value),
        w = y(() => {
          const t = Array.isArray(e.specs) ? e.specs : [];
          return e.facets ? t.filter(n => n[_] !== null && e.facets?.includes(n[_])) : t
        }),
        $ = y(() => w.value?.find(t => t[_] === e.value)),
        C = () => {
          i.value = !i.value
        },
        b = () => {
          i.value = !1
        },
        M = t => {
          e.value !== t[_] && T("update:modelValue", e.name ? {
            [e.name]: t[_]
          } : t[_]), i.value = !1
        };
      return P(z, () => {
        m.value || b()
      }), H({
        toggleList: C
      }), K(t => {
        m.value = t
      }, "isMobileOrTablet"), ee(() => ({
        "dropdown-height": e.dropdownHeight,
        "trigger-width": e.triggerWidth
      })), (t, n) => {
        const S = Z,
          E = q,
          O = oe;
        return a(), f("div", {
          ref_key: "dropdown",
          ref: z,
          class: s([l(o).VDropDownSingle, l(N)])
        }, [x(E, L(e.buttonOption, {
          class: l(o).trigger,
          onClick: G(C, ["stop"])
        }), {
          default: V(() => [e.iconLeftOption?.name ? (a(), v(S, L({
            key: 0,
            class: l(o).iconLeft
          }, e.iconLeftOption), null, 16, ["class"])) : B("", !0), u("span", {
            class: s(l(o).label)
          }, [j(F(e.label) + " ", 1), u("span", {
            class: s(l(o).additionalLabel)
          }, F(e.additionalLabelFilter(l($)?.[l(_)] ? l($)[l(k)] : "")), 3)], 2), e.iconRightOption?.name ? (a(), v(S, L({
            key: 1,
            class: [l(o).iconRight, {
              [l(o)._active]: i.value
            }]
          }, e.iconRightOption, {
            size: "lMedium"
          }), null, 16, ["class"])) : B("", !0)]),
          _: 1
        }, 16, ["class"]), m.value ? B("", !0) : (a(), f("div", {
          key: 0,
          class: s([l(o).container, {
            [l(o)._visible]: i.value
          }]),
          onClick: b
        }, [u("div", {
          style: Q({
            width: e.dropdownWidth
          }),
          class: s([l(o).listWrapper, {
            [l(o)._visible]: i.value
          }])
        }, [u("div", {
          "data-scroll-lock-scrollable": "",
          class: s([l(o).scrollBox, "custom-scrollbar"])
        }, [u("div", {
          class: s(l(o).list)
        }, [(a(!0), f(W, null, D(l(w), (r, c) => (a(), v(O, {
          key: `${c}_${r[l(k)]}`,
          option: r,
          value: e.value,
          size: e.size,
          color: e.color,
          theme: "light",
          class: s(l(o).item),
          "is-highlighted": d.value === c,
          "has-radio": "",
          onMouseenter: p => d.value = c,
          onMouseleave: n[0] || (n[0] = p => d.value = -1),
          onClick: p => M(r)
        }, null, 8, ["option", "value", "size", "color", "class", "is-highlighted", "onMouseenter", "onClick"]))), 128))], 2)], 2)], 6)], 2)), x(U, {
          "model-value": l(A),
          align: "center",
          animation: "slide_bottom",
          "onUpdate:modelValue": b
        }, {
          default: V(() => [x(J, {
            "is-close": !1,
            title: e.modalOption?.title,
            "swipe-close": "",
            "is-close-footer": g.isCloseFooter,
            "padding-size": l(X).Small,
            size: e.modalOption?.size,
            onClose: b
          }, {
            default: V(() => [u("div", {
              class: s(l(o).list)
            }, [(a(!0), f(W, null, D(l(w), (r, c) => (a(), v(O, {
              key: `${c}_${r[l(k)]}`,
              option: r,
              value: e.value,
              size: e.size,
              color: e.color,
              theme: "light",
              class: s(l(o).item),
              "is-highlighted": d.value === c,
              "has-radio": "",
              onMouseenter: p => d.value = c,
              onMouseleave: n[1] || (n[1] = p => d.value = -1),
              onClick: p => M(r)
            }, null, 8, ["option", "value", "size", "color", "class", "is-highlighted", "onMouseenter", "onClick"]))), 128))], 2)]),
            _: 1
          }, 8, ["title", "is-close-footer", "padding-size", "size"])]),
          _: 1
        }, 8, ["model-value"])], 2)
      }
    }
  }),
  se = "_VDropDownSingle_yxwb7_15",
  ie = "__light_yxwb7_20",
  ae = "__primary_yxwb7_20",
  ne = "_container_yxwb7_20",
  re = "_closeList_yxwb7_24",
  ce = "_listWrapper_yxwb7_27",
  _e = "__left_yxwb7_31",
  de = "__right_yxwb7_35",
  ue = "__xLarge_yxwb7_39",
  pe = "_label_yxwb7_39",
  ge = "_iconRight_yxwb7_54",
  me = "__large_yxwb7_70",
  be = "__medium_yxwb7_101",
  fe = "__padding_yxwb7_101",
  he = "__small_yxwb7_140",
  ve = "__largeLabel_yxwb7_172",
  ye = "__overflowVisible_yxwb7_179",
  we = "__noScrollHeight_yxwb7_182",
  xe = "_scrollBox_yxwb7_182",
  Le = "_list_yxwb7_27",
  Ve = "__customTriggerWidth_yxwb7_189",
  Be = "_trigger_yxwb7_189",
  ke = "_iconLeft_yxwb7_197",
  ze = "__active_yxwb7_207",
  $e = "__visible_yxwb7_227",
  Ce = "_closeBtn_yxwb7_255",
  Me = "_item_yxwb7_323",
  Se = {
    VDropDownSingle: se,
    _light: ie,
    _primary: ae,
    container: ne,
    closeList: re,
    listWrapper: ce,
    _left: _e,
    _right: de,
    _xLarge: ue,
    label: pe,
    iconRight: ge,
    _large: me,
    _medium: be,
    _padding: fe,
    _small: he,
    _largeLabel: ve,
    _overflowVisible: ye,
    _noScrollHeight: we,
    scrollBox: xe,
    list: Le,
    _customTriggerWidth: Ve,
    trigger: Be,
    iconLeft: ke,
    _active: ze,
    _visible: $e,
    closeBtn: Ce,
    item: Me
  },
  Oe = {
    $style: Se
  },
  Ae = le(te, [
    ["__cssModules", Oe]
  ]);
export {
  Ae as
  default
};