import {
  d as f,
  b,
  n as _,
  l as s,
  q as h,
  m as r,
  w as i,
  ag as S,
  o as g,
  N as p,
  v as V,
  i as v
} from "./DYg5hYBM.js";
import k from "./CEhZRjgH.js";
import "./05mxoqqU.js";
import "./CoCZ-Ffj.js";
import "./CdAr2hZX.js";
import "./BDPKx9dD.js";
const N = f({
    __name: "VSelectBtn",
    props: {
      buttonProps: {
        default: () => ({
          theme: "dark",
          color: "secondary",
          size: "medium",
          equal: !0
        })
      },
      name: {},
      specs: {},
      facets: {},
      modelValue: {
        type: [String, Number, Boolean, null, Array, Object]
      },
      size: {},
      theme: {},
      color: {},
      valueName: {},
      labelName: {},
      placeholder: {},
      resetLabel: {},
      multiple: {
        type: Boolean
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
        type: [String, Number, Boolean, null, Array]
      },
      innerMultiple: {
        type: Boolean
      },
      innerResetLabel: {},
      mobileModal: {
        type: Boolean
      },
      innerFiltersOuter: {
        type: Boolean
      },
      absoluteHint: {
        type: Boolean
      },
      isButtonApplySelect: {
        type: Boolean
      },
      modalParams: {},
      valueFilter: {},
      arrowRight: {
        type: Boolean
      },
      displayErrorInLabel: {
        type: Boolean
      },
      dropdownWidth: {},
      dropdownHeight: {},
      noPadding: {
        type: Boolean
      },
      type: {},
      noDescription: {
        type: Boolean
      },
      paddingSize: {},
      infoTooltip: {},
      hasSubtitle: {
        type: Boolean
      },
      displayValue: {},
      closeOnSelect: {
        type: Boolean
      },
      isHoverableTooltip: {
        type: Boolean
      },
      chipsSmall: {
        type: Boolean
      },
      isStylePlaceholder: {
        type: Boolean
      },
      isContacts: {
        type: Boolean
      }
    },
    emits: ["update:modelValue"],
    setup(n, {
      emit: d
    }) {
      const o = n,
        m = d,
        t = V(null),
        c = () => {
          t.value && t.value.handleToggleMenu()
        };
      return (e, a) => {
        const u = h,
          y = k;
        return g(), b("div", {
          class: _(e.$style.VSelectBtn)
        }, [s(u, r(o.buttonProps, {
          disabled: o.disabled || n.specs?.length === 0,
          onClick: c
        }), {
          default: i(() => [p(e.$slots, "default")]),
          _: 3
        }, 16, ["disabled"]), s(y, r({
          ref_key: "selectRef",
          ref: t,
          class: "visually-hidden"
        }, {
          ...o
        }, {
          "mobile-modal": "",
          "onUpdate:modelValue": a[0] || (a[0] = l => m("update:modelValue", l))
        }), S({
          _: 2
        }, [e.$slots.modalFooter ? {
          name: "modal-footer",
          fn: i(({
            onBlur: l,
            onCloseModal: B
          }) => [p(e.$slots, "modalFooter", {
            onBlur: l,
            onCloseModal: B
          })]),
          key: "0"
        } : void 0]), 1040)], 2)
      }
    }
  }),
  P = {},
  $ = {
    $style: P
  },
  x = v(N, [
    ["__cssModules", $]
  ]);
export {
  x as
  default
};