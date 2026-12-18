import {
  d as S,
  E as _,
  k as z,
  o as g,
  c as y,
  w as i,
  l as d,
  g as l,
  e as c,
  n as p,
  t as D,
  aI as W,
  W as M,
  f as F,
  m as V,
  r as A,
  v as b,
  h,
  i as I
} from "./DYg5hYBM.js";
import L from "./CEhZRjgH.js";
import {
  T as N
} from "./CCijRdYA.js";
import {
  T as O
} from "./BCBCw00c.js";
import {
  a as E
} from "./CDL1m2HR.js";
import "./05mxoqqU.js";
import "./CoCZ-Ffj.js";
import "./CdAr2hZX.js";
import "./BDPKx9dD.js";
const H = {
    class: "option-label"
  },
  P = S({
    __name: "TagsSelectFilter",
    props: {
      disabled: {
        type: Boolean,
        default: !1
      },
      nameTags: {
        default: ""
      },
      noDescription: {
        type: Boolean,
        default: !0
      },
      withHint: {
        type: Boolean,
        default: !1
      },
      isBack: {
        type: Boolean,
        default: !0
      },
      modalTitle: {
        default: ""
      },
      sizeOption: {
        default: _.Medium
      },
      typeModal: {
        default: "default"
      },
      labelName: {
        default: "label"
      },
      paddingSize: {
        default: _.Large
      },
      theme: {
        default: "light"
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
        default: "Назначение помещения"
      },
      infoTooltip: {},
      value: {},
      placeholder: {
        default: "Любое"
      },
      resetLabel: {
        default: "Любое"
      },
      dropdownWidth: {},
      dropdownHeight: {},
      size: {},
      loading: {
        type: Boolean
      },
      multiple: {
        type: Boolean
      },
      bgColor: {},
      fullWidthWrapper: {
        type: Boolean
      },
      arrowRight: {
        type: Boolean,
        default: !1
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
    setup(r, {
      emit: B
    }) {
      const e = r,
        u = B,
        v = b(!1),
        m = b(!1),
        {
          getComponent: w,
          getAttrs: T,
          classList: $
        } = E(e, ""),
        f = h(() => e.name !== "tags" ? "" : e.specs?.tags?.[0]?.group_advantages?.find(s => s.name === e.nameTags)?.title),
        k = h(() => {
          const {
            name: o,
            nameTags: s,
            specs: n
          } = e;
          return o !== "tags" ? n?.[o] : n.tags?.[0]?.group_advantages?.find(a => a.name === s)?.choices?.map(a => ({
            value: a.value,
            label: a.label,
            image: a.image,
            description: a.description,
            showInfo: !!a.description
          }))
        });
      return z(o => {
        m.value = o !== "desktop"
      }, "device"), (o, s) => {
        const n = M,
          a = W,
          C = L;
        return g(), y(A(l(w)), V(l(T), {
          class: [o.$style.TagsSelectFilter, l($)]
        }), {
          default: i(() => [d(C, {
            name: "tags",
            placeholder: e.placeholder,
            "reset-label": e.resetLabel,
            label: e.label || l(f),
            disabled: e.loading || e.disabled,
            "mobile-modal": e.isModal || l(m),
            "model-value": e.values?.tags,
            type: r.typeModal,
            specs: l(k),
            facets: e.facets?.tags,
            "dropdown-width": e.dropdownWidth,
            "modal-params": {
              title: e.modalTitle || l(f) || e.label,
              isBack: e.isBack,
              isFooter: !0,
              sizeOption: e.sizeOption
            },
            "no-description": r.noDescription,
            "arrow-right": l(m),
            theme: e.theme,
            multiple: "",
            "padding-size": e.paddingSize,
            "onUpdate:modelValue": s[0] || (s[0] = t => u("change", t)),
            onClose: s[1] || (s[1] = t => u("close", !1))
          }, {
            "option-content": i(({
              option: t
            }) => [c("div", {
              class: p(o.$style.option)
            }, [c("span", H, D(t[e.labelName || "label"]), 1), t.showInfo && (r.withHint && t?.description || t?.label) ? (g(), y(N, {
              key: 0,
              "tooltip-modal": "",
              "is-close-footer": ""
            }, {
              content: i(() => [c("div", {
                class: p(o.$style.modalContent)
              }, [d(O, {
                "info-tooltip": t
              }, null, 8, ["info-tooltip"])], 2)]),
              default: i(() => [d(a, {
                class: p(o.$style.tooltip),
                disabled: l(v),
                "max-width": "22rem",
                hoverable: "",
                "hint-props": {
                  image: t?.image,
                  title: t?.label,
                  text: t?.description
                }
              }, {
                activator: i(() => [d(n, {
                  class: p([o.$style.icon, o.$style._info, o.$style._desktop]),
                  name: "info",
                  size: "custom"
                }, null, 8, ["class"])]),
                _: 1
              }, 8, ["class", "disabled", "hint-props"]), c("span", {
                class: p([o.$style.icon, o.$style._info, o.$style._mobile])
              }, [d(n, {
                name: "info",
                size: "custom"
              })], 2)]),
              _: 2
            }, 1024)) : F("", !0)], 2)]),
            _: 1
          }, 8, ["placeholder", "reset-label", "label", "disabled", "mobile-modal", "model-value", "type", "specs", "facets", "dropdown-width",
            "modal-params", "no-description", "arrow-right", "theme", "padding-size"
          ])]),
          _: 1
        }, 16, ["class"])
      }
    }
  }),
  R = "_TagsSelectFilter_1a327_15",
  U = "__isDropdown_1a327_18",
  j = "__fullWidth_1a327_22",
  q = "_icon_1a327_27",
  x = "__info_1a327_27",
  G = "__desktop_1a327_31",
  J = "__mobile_1a327_35",
  K = "_option_1a327_46",
  Q = "_modalContent_1a327_52",
  X = {
    TagsSelectFilter: R,
    _isDropdown: U,
    _fullWidth: j,
    icon: q,
    _info: x,
    _desktop: G,
    _mobile: J,
    option: K,
    modalContent: Q
  },
  Y = {
    $style: X
  },
  de = I(P, [
    ["__cssModules", Y]
  ]);
export {
  de as
  default
};