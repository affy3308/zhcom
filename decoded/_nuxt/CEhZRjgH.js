const __vite__mapDeps = (i, m = __vite__mapDeps, d = (m.f || (m.f = ["./CetFCjsH.js", "./DYg5hYBM.js", "./05mxoqqU.js", "./entry.Dqy4xDL9.css",
  "./VScrollBox.tW3unK0o.css", "./xajqwHTC.js", "./BCMz2uo3.js", "./BDPKx9dD.js", "./CdAr2hZX.js", "./VChips.CVC2X2fg.css", "./CkhpGIdL.js",
  "./VSelectOption.CR_W3mpz.css", "./Dl3qXOz2.js", "./VSelectHint.SLVSL2bH.css"
]))) => i.map(i => d[i]);
import {
  k as he,
  B as we,
  v as F,
  d as We,
  E as je,
  bn as qe,
  O as Ue,
  b as _,
  n as r,
  g as l,
  e as z,
  c as v,
  w as c,
  Q as B,
  f as m,
  aE as L,
  t as H,
  l as p,
  a1 as A,
  W as Ge,
  aI as Qe,
  o as i,
  M as X,
  F as ye,
  G as ve,
  N as O,
  s as Y,
  ag as Ze,
  q as Je,
  U as T,
  V as C,
  u as Xe,
  h as f,
  A as d,
  y as be,
  x as Ye,
  i as el
} from "./DYg5hYBM.js";
import ll from "./CoCZ-Ffj.js";
import {
  u as tl
} from "./CdAr2hZX.js";
import {
  a as ol,
  c as nl
} from "./BDPKx9dD.js";
import "./05mxoqqU.js";

function al(s, D = 4e3, R = "isDesktop", K = !1) {
  let w = null;
  const b = F(!1);

  function E() {
    K || (b.value = !sessionStorage.getItem(s), b.value && (w = setTimeout(e, D)))
  }

  function P() {
    w && (clearTimeout(w), w = null)
  }

  function e() {
    b.value = !1, !b.value && (b.value = !1, sessionStorage.setItem(s, "true"), P())
  }
  return R ? he(h => {
    h ? E() : P()
  }, R) : we(() => {
    E()
  }), {
    isHintVisible: b,
    hideHint: e
  }
}
const sl = ["innerHTML"],
  il = ["value", "disabled", "name", "aria-label", "data-test-id"],
  rl = "Применить",
  ul = "Сбросить всё",
  dl = We({
    __name: "VSelect",
    props: {
      name: {},
      specs: {},
      facets: {},
      modelValue: {
        type: [String, Number, Boolean, null, Array, Object],
        default: null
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
      valueName: {
        default: nl
      },
      labelName: {
        default: ol
      },
      placeholder: {
        default: "Все"
      },
      resetLabel: {
        default: "Все"
      },
      multiple: {
        type: Boolean,
        default: !1
      },
      hideSelected: {
        type: Boolean
      },
      hideFiltered: {
        type: Boolean
      },
      disabled: {
        type: Boolean
      },
      required: {
        type: Boolean
      },
      resetToEmpty: {
        type: Boolean
      },
      prefixIcon: {},
      info: {},
      label: {},
      ariaLabel: {},
      msg: {},
      infoRight: {},
      error: {
        type: Boolean
      },
      onlyOptions: {
        type: Boolean
      },
      hasInner: {
        type: Boolean
      },
      animationListKey: {},
      innerName: {},
      innerValue: {
        type: [String, Number, Boolean, null, Array],
        default: null
      },
      innerMultiple: {
        type: Boolean
      },
      innerResetLabel: {},
      mobileModal: {
        type: Boolean,
        default: !1
      },
      innerFiltersOuter: {
        type: Boolean
      },
      absoluteHint: {
        type: Boolean,
        default: !1
      },
      isButtonApplySelect: {
        type: Boolean,
        default: !1
      },
      modalParams: {
        default: () => ({})
      },
      valueFilter: {
        type: [Function, null],
        default: null
      },
      arrowRight: {
        type: Boolean,
        default: !1
      },
      displayErrorInLabel: {
        type: Boolean,
        default: !1
      },
      dropdownWidth: {
        default: ""
      },
      dropdownHeight: {},
      noPadding: {
        type: Boolean
      },
      type: {
        default: "default"
      },
      noDescription: {
        type: Boolean,
        default: !1
      },
      paddingSize: {
        default: je.Large
      },
      infoTooltip: {},
      hasSubtitle: {
        type: Boolean,
        default: !1
      },
      displayValue: {
        default: ""
      },
      closeOnSelect: {
        type: Boolean,
        default: !0
      },
      isHoverableTooltip: {
        type: Boolean,
        default: !1
      },
      chipsSmall: {
        type: Boolean,
        default: !1
      },
      isStylePlaceholder: {
        type: Boolean,
        default: !1
      },
      isContacts: {
        type: Boolean,
        default: !1
      }
    },
    emits: ["update:modelValue", "focus", "blur", "reset", "click-outside", "clickButtonTooltip", "close"],
    setup(s, {
      expose: D,
      emit: R
    }) {
      const K = T(() => C(() => import("./CetFCjsH.js"), __vite__mapDeps([0, 1, 2, 3, 4]), import.meta.url)),
        w = T(() => C(() => import("./xajqwHTC.js"), __vite__mapDeps([5, 1, 2, 3, 6, 7, 8, 9, 10, 11]), import.meta.url)),
        b = T(() => C(() => import("./Dl3qXOz2.js"), __vite__mapDeps([12, 1, 2, 3, 13]), import.meta.url)),
        E = T(() => C(() => import("./DYg5hYBM.js").then(n => n.bZ), __vite__mapDeps([1, 2, 3]), import.meta.url)),
        P = T(() => C(() => import("./DYg5hYBM.js").then(n => n.b_), __vite__mapDeps([1, 2, 3]), import.meta.url)),
        e = s,
        h = R,
        o = Xe(),
        ee = be("vSelectRef"),
        le = be("filterModalRef"),
        te = F(!1),
        u = F(e.multiple ? [] : null),
        W = F(!1),
        {
          isHintVisible: ge,
          hideHint: Se
        } = al("SelectHint", 4e3, "isDesktop", e.isHoverableTooltip),
        {
          optionList: j,
          isDisabled: q,
          selectedOptions: U,
          selectedLabel: G,
          isFocused: ke,
          isOpened: y,
          highlightIndex: V,
          inputRef: oe,
          lazyValue: I,
          initLazyValue: Be,
          onOptionSelect: Ve,
          onSetInner: Ie,
          onEnterPress: ne,
          handleNavigateOptions: ae,
          checkInner: Me,
          handleToggleMenu: se,
          onBlur: $,
          onFocus: Q
        } = tl(h, d(() => e.name), d(() => e.disabled), d(() => e.specs), d(() => e.facets), d(() => e.valueName), d(() => e.labelName), d(() => e
          .modelValue), d(() => e.hideSelected), d(() => e.required), d(() => e.resetLabel), d(() => e.multiple), d(() => e.hideFiltered), d(() => e
            .placeholder), d(() => e.hasInner), d(() => e.innerValue), d(() => e.innerName), d(() => e.innerFiltersOuter), d(() => e.innerMultiple)),
        M = f(() => U.value?.length === 1 && U.value[0][e.valueName] === null ? e.placeholder : G.value),
        xe = f(() => e.mobileModal && e.isButtonApplySelect ? u.value : I.value),
        Le = f(() => e.error && e.displayErrorInLabel ? e.msg : e.label),
        Oe = f(() => Ye(e.label || "") || e.ariaLabel || e.placeholder || void 0),
        Te = f(() => [{
          [o[`_${e.theme}`]]: e.theme,
          [o[`_${e.color}`]]: e.color,
          [o[`_${e.size}`]]: e.size,
          [o[`_${e.type}`]]: e.type,
          [o._showLabel]: !!e.label,
          [o._focused]: ke.value,
          [o._opened]: y.value,
          [o._disabled]: q.value,
          [o._multiple]: e.multiple,
          [o._error]: e.error,
          [o._empty]: !U.value.length,
          [o._isPlaceholder]: M.value === e.placeholder && e.isStylePlaceholder,
          [o._onlyOptions]: e.onlyOptions,
          [o._mobileModal]: e.mobileModal,
          [o._arrowRight]: e.arrowRight,
          [o._displayErrorInLabel]: e.displayErrorInLabel,
          [o._hoveredTooltip]: e.isHoverableTooltip
        }]),
        Ce = f(() => le.value?.$el),
        ie = f(() => {
          const n = j.value?.find(t => t?.[e.valueName] !== null && !t?.disabled);
          return n ? n[e.valueName] : null
        }),
        Re = f(() => !e.required && !!e.resetLabel),
        re = f(() => Re.value || e.resetToEmpty),
        Ee = f(() => e.multiple ? u.value === null || u.value?.length === 0 : re.value ? u.value === null : u.value === ie.value);
      Me(), Be(), qe(ee, x, {
        ignore: [Ce, "[data-tooltip-modal]"]
      });

      function x() {
        $(), h("click-outside")
      }

      function ue() {
        !e.mobileModal && !e.isButtonApplySelect || (e.multiple && !e.modelValue ? u.value = [] : u.value = e.modelValue)
      }

      function Pe(n) {
        const t = n[e.valueName];
        t == null ? u.value = e.multiple ? [] : null : e.multiple ? u.value.includes(t) ? u.value.splice(u.value.indexOf(t), 1) : u.value.push(t) : u.value =
          t, N()
      }

      function $e() {
        y.value = !0, N()
      }

      function de(n, t) {
        const g = e.mobileModal && W.value;
        if (e.mobileModal && e.isButtonApplySelect) {
          Pe(n), g && !e.closeOnSelect && (y.value = !0, N());
          return
        }
        Ve(n, t), g && !e.closeOnSelect && (y.value = !0, N())
      }

      function ce(n, t) {
        Ie(n, t), e.multiple || $e()
      }
      async function Ne() {
        Se(), e.isHoverableTooltip && setTimeout(() => {
          h("clickButtonTooltip")
        }, 500)
      }

      function ze() {
        !e.mobileModal && !e.isButtonApplySelect || (u.value = I.value)
      }

      function He() {
        y.value = !1
      }

      function me() {
        x(), h("close")
      }

      function _e() {
        e.mobileModal && e.isButtonApplySelect && (h("update:modelValue", e.name ? {
          [e.name]: u.value
        } : u.value), I.value = u.value), $()
      }

      function Ae() {
        const n = Fe(),
          t = e.innerMultiple ? [] : null;
        u.value = n, I.value = n, h("update:modelValue", e.name ? {
          [e.name]: n,
          ...e.innerName ? {
            [e.innerName]: t
          } : {}
        } : n)
      }

      function Fe() {
        return e.multiple ? [] : re.value ? null : ie.value ?? null
      }

      function pe() {
        oe.value?.focus({
          preventScroll: !0
        })
      }

      function N() {
        pe(), Q()
      }

      function De() {
        q.value || (pe(), se())
      }
      return D({
        handleToggleMenu: se,
        onClickOutsideCallback: x
      }), he(n => {
        W.value = n !== "desktop"
      }, "device"), we(() => {
        ue()
      }), Ue(() => e.modelValue, () => {
        ue()
      }), (n, t) => {
        const g = Ge,
          Z = Qe,
          Ke = ll,
          fe = Je;
        return i(), _("div", {
          ref_key: "vSelectRef",
          ref: ee,
          class: r([l(o).VSelect, l(Te)])
        }, [e?.label ? (i(), _("div", {
          key: 0,
          class: r(l(o).label)
        }, [z("div", {
          class: r(l(o).text),
          innerHTML: l(Le)
        }, null, 10, sl), e?.info ? (i(), v(Z, {
          key: 0,
          class: r([l(o).icon, l(o)._label]),
          text: e.info,
          onClick: t[0] || (t[0] = B(() => {}, ["stop"]))
        }, {
          activator: c(() => [p(g, {
            name: "info"
          })]),
          _: 1
        }, 8, ["class", "text"])) : m("", !0)], 2)) : m("", !0), e?.onlyOptions ? m("", !0) : (i(), _("div", {
          key: 1,
          class: r([l(o).field, "v-select-field"]),
          onClick: B(De, ["stop"])
        }, [e?.prefixIcon ? (i(), v(g, {
          key: 0,
          class: r([l(o).icon, l(o)._prefix]),
          name: e?.prefixIcon
        }, null, 8, ["class", "name"])) : m("", !0), e.theme !== "clear" ? (i(), _("input", {
          key: 1,
          ref_key: "inputRef",
          ref: oe,
          class: r(l(o).nativeInput),
          type: "text",
          value: e.displayValue ? e.displayValue : e.valueFilter ? e.valueFilter(l(M) || "") : l(M),
          disabled: l(q),
          readonly: !0,
          name: e.name,
          "aria-label": l(Oe),
          "data-test-id": e.name,
          onFocus: t[1] || (t[1] = (...a) => l(Q) && l(Q)(...a)),
          onKeydown: [t[2] || (t[2] = L(B(a => l(ae)("down"), ["stop", "prevent"]), ["down"])), t[3] || (t[3] = L(B(a => l(ae)("up"), [
            "stop", "prevent"
          ]), ["up"])), t[4] || (t[4] = L(B((...a) => l(ne) && l(ne)(...a), ["prevent"]), ["enter"])), t[5] || (t[5] = L(a => y
            .value = !1, ["esc"])), t[6] || (t[6] = L((...a) => l($) && l($)(...a), ["tab"]))],
          onMouseenter: t[7] || (t[7] = a => te.value = !0),
          onMouseleave: t[8] || (t[8] = a => te.value = !1)
        }, null, 42, il)) : m("", !0), l(G) ? (i(), _("div", {
          key: 2,
          class: r([l(o).textInput, l(o)._selected])
        }, H(e.displayValue ? e.displayValue : e.valueFilter ? e.valueFilter(l(M) || "") : l(M)), 3)) : m("", !0), e?.infoRight ? (i(), v(Z, {
          key: 3,
          class: r([l(o).icon, l(o)._suffix]),
          text: e?.infoRight,
          onClick: t[9] || (t[9] = B(() => {}, ["stop"]))
        }, {
          activator: c(() => [p(g, {
            name: "info"
          })]),
          _: 1
        }, 8, ["class", "text"])) : m("", !0), p(g, {
          class: r(l(o).arrow),
          name: "arrow-down-fill",
          filled: ""
        }, null, 8, ["class"])], 2)), e?.infoTooltip ? (i(), v(Z, {
          key: 2,
          active: l(ge),
          nudge: 10,
          bottom: e?.infoTooltip?.bottom,
          top: e?.infoTooltip?.top,
          class: r(l(o).tooltip),
          hoverable: "",
          "max-width": "28.2rem",
          "z-index": 80,
          onClick: t[10] || (t[10] = B(() => {}, ["stop"]))
        }, {
          activator: c(() => [...t[14] || (t[14] = [z("span", {
            class: "visually-hidden"
          }, null, -1)])]),
          content: c(() => [p(l(b), {
            "info-tooltip": e.infoTooltip,
            onClose: Ne
          }, null, 8, ["info-tooltip"])]),
          _: 1
        }, 8, ["active", "bottom", "top", "class"])) : m("", !0), p(A, {
          name: "dropdown"
        }, {
          default: c(() => [l(y) || e?.onlyOptions ? (i(), _("div", {
            key: 0,
            class: r(l(o).dropdown),
            style: X({
              width: e.dropdownWidth
            })
          }, [p(l(K), {
            resizable: "",
            class: r(l(o).scrollbox),
            style: X({
              maxHeight: e.dropdownHeight
            })
          }, {
            default: c(() => [p(A, {
              name: "fade",
              mode: "out-in"
            }, {
              default: c(() => [(i(), _("div", {
                key: s.animationListKey,
                style: X({
                  maxHeight: e.dropdownHeight
                })
              }, [(i(!0), _(ye, null, ve(l(j), (a, S) => (i(), v(l(w), {
                key: `${S}_${a[e.valueName]}`,
                option: a,
                "has-subtitle": s.hasSubtitle,
                value: l(I),
                "value-name": e.valueName,
                "label-name": e.labelName,
                size: e.size,
                color: e.color,
                theme: "light",
                "is-highlighted": l(V) === S,
                multiple: e.multiple,
                "has-radio": !e.multiple,
                "has-inner": e.hasInner,
                "inner-value": e.innerValue,
                "inner-multiple": e.innerMultiple,
                "inner-reset-label": e.innerResetLabel,
                "chips-small": e.chipsSmall,
                class: r(l(o).listItem),
                "no-description": e.noDescription,
                "next-selected": a?.nextSelected,
                onMouseenter: k => V.value = S,
                onMouseleave: t[11] || (t[11] = k => V.value = -1),
                onClick: () => de(a),
                onSetInner: t[12] || (t[12] = (k, J) => ce(k, J))
              }, {
                default: c(() => [O(n.$slots, "option-content", {
                  option: a
                })]),
                _: 2
              }, 1032, ["option", "has-subtitle", "value", "value-name", "label-name", "size", "color",
                "is-highlighted", "multiple", "has-radio", "has-inner", "inner-value", "inner-multiple",
                "inner-reset-label", "chips-small", "class", "no-description", "next-selected",
                "onMouseenter", "onClick"
              ]))), 128))], 4))]),
              _: 3
            })]),
            _: 3
          }, 8, ["class", "style"])], 6)) : m("", !0)]),
          _: 3
        }), p(A, {
          name: "fade-fast"
        }, {
          default: c(() => [e?.msg && !l(y) && !e.displayErrorInLabel ? (i(), v(Ke, {
            key: 0,
            theme: e.error ? "alert" : e.theme,
            absolute: s.absoluteHint
          }, {
            default: c(() => [Y(H(e.msg), 1)]),
            _: 1
          }, 8, ["theme", "absolute"])) : m("", !0)]),
          _: 1
        }), s.mobileModal && l(W) ? (i(), v(l(E), {
          key: 3,
          align: s.modalParams?.align,
          animation: s.modalParams?.animation,
          "model-value": l(y),
          "onUpdate:modelValue": me
        }, {
          default: c(() => [O(n.$slots, "modal", {
            close: x
          }, () => [p(l(P), {
            ref_key: "filterModalRef",
            ref: le,
            title: s.modalParams?.title,
            "is-back": s.modalParams?.isBack,
            "auto-height": s.modalParams?.autoHeight,
            "swipe-close": s.modalParams?.swipeClose,
            "padding-size": s.paddingSize,
            "is-close": s.modalParams?.isClose,
            "is-close-footer": s.modalParams?.isCloseFooter,
            "is-right-title": s.modalParams?.isRightTitle,
            onBack: x,
            onClose: me,
            onOnBeforeUnmount: ze
          }, Ze({
            default: c(() => [z("div", {
              class: r([l(o).wrapperModal, "v-select-wrapper-modal"])
            }, [n.$slots.tabs ? (i(), _("div", {
              key: 0,
              class: r(l(o).tabs)
            }, [O(n.$slots, "tabs")], 2)) : m("", !0), p(A, {
              name: "fade",
              mode: "out-in"
            }, {
              default: c(() => [(i(), _("div", {
                key: s.animationListKey,
                class: r([l(o).list, l(o)._modal, e.isContacts ? l(o)._isContacts : "", {
                  [l(o)[`_${e.type}`]]: e.type
                }, "v-select-modal-list"])
              }, [(i(!0), _(ye, null, ve(l(j), (a, S) => (i(), v(l(w), {
                key: `${S}_${a[e.valueName]}`,
                option: a,
                value: l(xe),
                "value-name": e.valueName,
                "label-name": e.labelName,
                size: e.modalParams?.sizeOption || e.size,
                color: e?.modalParams?.colorOption || e.color,
                theme: e?.modalParams?.themeOption || e.theme,
                "is-highlighted": l(V) === S,
                multiple: e.multiple,
                "has-inner": e.hasInner,
                "inner-value": e.innerValue,
                "inner-multiple": e.innerMultiple,
                "has-subtitle": s.hasSubtitle,
                "inner-reset-label": e.innerResetLabel,
                class: r(l(o).listItem),
                "chips-small": e.chipsSmall,
                "next-selected": a?.nextSelected,
                "has-radio": !e.multiple,
                "no-description": e.noDescription,
                "no-padding": e.noPadding,
                onMouseenter: k => V.value = S,
                onMouseleave: t[13] || (t[13] = k => V.value = -1),
                onClick: () => de(a),
                onSetInner: (k, J) => ce(k, J)
              }, {
                default: c(() => [O(n.$slots, "option-content", {
                  option: a
                })]),
                _: 2
              }, 1032, ["option", "value", "value-name", "label-name", "size", "color", "theme",
                "is-highlighted", "multiple", "has-inner", "inner-value", "inner-multiple",
                "has-subtitle", "inner-reset-label", "class", "chips-small", "next-selected",
                "has-radio", "no-description", "no-padding", "onMouseenter", "onClick",
                "onSetInner"
              ]))), 128))], 2))]),
              _: 3
            })], 2)]),
            _: 2
          }, [e.modalParams?.isFooter || n.$slots["modal-footer"] ? {
            name: "footer",
            fn: c(() => [O(n.$slots, "modal-footer", {
              onBlur: _e,
              onCloseModal: He
            }, () => [z("div", {
              class: r(l(o).footer)
            }, [e.modalParams?.isOnlyApply ? m("", !0) : (i(), v(fe, {
              key: 0,
              size: "large",
              color: "tertiary",
              "full-width": "",
              disabled: l(Ee),
              onClick: Ae
            }, {
              default: c(() => [Y(H(ul))]),
              _: 1
            }, 8, ["disabled"])), p(fe, {
              size: "large",
              "full-width": "",
              onClick: _e
            }, {
              default: c(() => [Y(H(rl))]),
              _: 1
            })], 2)])]),
            key: "0"
          } : void 0]), 1032, ["title", "is-back", "auto-height", "swipe-close", "padding-size", "is-close", "is-close-footer",
            "is-right-title"
          ])])]),
          _: 3
        }, 8, ["align", "animation", "model-value"])) : m("", !0)], 2)
      }
    }
  }),
  cl = "_VSelect_s9wny_15",
  ml = "__small_s9wny_20",
  _l = "_label_s9wny_20",
  pl = "_field_s9wny_34",
  fl = "__showLabel_s9wny_41",
  yl = "_nativeInput_s9wny_41",
  vl = "_icon_s9wny_47",
  bl = "__prefix_s9wny_47",
  hl = "__suffix_s9wny_50",
  wl = "__label_s9wny_54",
  gl = "_arrow_s9wny_70",
  Sl = "_dropdown_s9wny_73",
  kl = "_scrollbox_s9wny_79",
  Bl = "_listItem_s9wny_82",
  Vl = "__medium_s9wny_90",
  Il = "_textInput_s9wny_140",
  Ml = "__large_s9wny_166",
  xl = "__light_s9wny_224",
  Ll = "__primary_s9wny_224",
  Ol = "__empty_s9wny_254",
  Tl = "__isPlaceholder_s9wny_257",
  Cl = "__disabled_s9wny_261",
  Rl = "__opened_s9wny_274",
  El = "__error_s9wny_278",
  Pl = "__displayErrorInLabel_s9wny_278",
  $l = "_text_s9wny_140",
  Nl = "__grey_s9wny_287",
  zl = "__clear_s9wny_347",
  Hl = "__arrowRight_s9wny_399",
  Al = "__hoveredTooltip_s9wny_412",
  Fl = "_tooltip_s9wny_420",
  Dl = "__onlyOptions_s9wny_432",
  Kl = "__mobileModal_s9wny_446",
  Wl = "__selected_s9wny_497",
  jl = "_modal_s9wny_509",
  ql = "_list_s9wny_82",
  Ul = "__modal_s9wny_518",
  Gl = "__isContacts_s9wny_529",
  Ql = "__compact_s9wny_535",
  Zl = "__project_s9wny_541",
  Jl = "__layouts_s9wny_553",
  Xl = "_footer_s9wny_565",
  Yl = {
    VSelect: cl,
    _small: ml,
    label: _l,
    field: pl,
    _showLabel: fl,
    nativeInput: yl,
    icon: vl,
    _prefix: bl,
    _suffix: hl,
    _label: wl,
    arrow: gl,
    dropdown: Sl,
    scrollbox: kl,
    listItem: Bl,
    _medium: Vl,
    textInput: Il,
    _large: Ml,
    _light: xl,
    _primary: Ll,
    _empty: Ol,
    _isPlaceholder: Tl,
    _disabled: Cl,
    _opened: Rl,
    _error: El,
    _displayErrorInLabel: Pl,
    text: $l,
    _grey: Nl,
    _clear: zl,
    _arrowRight: Hl,
    _hoveredTooltip: Al,
    tooltip: Fl,
    _onlyOptions: Dl,
    _mobileModal: Kl,
    _selected: Wl,
    modal: jl,
    list: ql,
    _modal: Ul,
    _isContacts: Gl,
    _compact: Ql,
    _project: Zl,
    _layouts: Jl,
    footer: Xl
  },
  et = {
    $style: Yl
  },
  st = el(dl, [
    ["__cssModules", et]
  ]);
export {
  st as
  default
};