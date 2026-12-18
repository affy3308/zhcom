import m from "./CEhZRjgH.js";
import {
  a as u
} from "./CDL1m2HR.js";
import {
  d as g,
  o as h,
  c as _,
  w as f,
  l as y,
  m as B,
  g as o,
  r as b,
  i as w
} from "./DYg5hYBM.js";
const v = g({
    __name: "CeilingHeightFilter",
    props: {
      disabled: {
        type: Boolean,
        default: !1
      },
      specs: {},
      facets: {},
      values: {},
      name: {},
      count: {},
      fullWidth: {
        type: Boolean,
        default: !1
      },
      isDropdown: {
        type: Boolean
      },
      isModal: {
        type: Boolean
      },
      isAdaptive: {
        type: Boolean
      },
      isExtended: {
        type: Boolean
      },
      hasLabel: {
        type: Boolean,
        default: !1
      },
      label: {
        default: "Высота потолков, м"
      },
      infoTooltip: {},
      value: {},
      placeholder: {
        default: "Любая"
      },
      resetLabel: {
        default: "Любая"
      },
      dropdownWidth: {
        default: ""
      },
      dropdownHeight: {},
      size: {},
      loading: {
        type: Boolean
      },
      multiple: {
        type: Boolean
      },
      theme: {},
      bgColor: {},
      fullWidthWrapper: {
        type: Boolean
      },
      arrowRight: {
        type: Boolean
      },
      isOnlyApply: {
        type: Boolean
      },
      closeOnSelect: {
        type: Boolean
      },
      isButtonApplySelect: {
        type: Boolean
      }
    },
    emits: ["change", "close"],
    setup(s, {
      emit: i
    }) {
      const e = s,
        t = i,
        {
          getComponent: n,
          getAttrs: d,
          classList: p
        } = u(e, "");
      return (r, l) => {
        const c = m;
        return h(), _(b(o(n)), B(o(d), {
          class: [r.$style.CeilingHeightFilter, o(p)]
        }), {
          default: f(() => [y(c, {
            name: "ceiling_height",
            placeholder: e.placeholder,
            "reset-label": e.resetLabel,
            label: e.label,
            disabled: e.loading || e.disabled,
            "mobile-modal": e.isModal || e.isAdaptive,
            "model-value": e.values?.ceiling_height,
            specs: e.specs?.ceiling_height,
            facets: e.facets?.ceiling_height,
            "dropdown-width": e.dropdownWidth,
            "modal-params": {
              title: e.label,
              isBack: !0,
              isFooter: !0
            },
            "arrow-right": e.isModal || e.isAdaptive,
            multiple: "",
            onClose: l[0] || (l[0] = a => t("close", !1)),
            "onUpdate:modelValue": l[1] || (l[1] = a => t("change", a))
          }, null, 8, ["placeholder", "reset-label", "label", "disabled", "mobile-modal", "model-value", "specs", "facets", "dropdown-width",
            "modal-params", "arrow-right"
          ])]),
          _: 1
        }, 16, ["class"])
      }
    }
  }),
  C = "_CeilingHeightFilter_14nvz_15",
  F = "__isDropdown_14nvz_18",
  W = "__fullWidth_14nvz_22",
  H = {
    CeilingHeightFilter: C,
    _isDropdown: F,
    _fullWidth: W
  },
  A = {
    $style: H
  },
  z = w(v, [
    ["__cssModules", A]
  ]);
export {
  z as C
};