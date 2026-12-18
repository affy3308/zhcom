import C from "./CEhZRjgH.js";
import {
  d as x,
  v as i,
  E as r,
  k as S,
  o as k,
  c as D,
  w as O,
  l as z,
  g as t,
  m as L,
  r as M,
  h as n,
  u as $,
  i as W
} from "./DYg5hYBM.js";
import {
  u as T
} from "./BOh68NPo.js";
import {
  a as E
} from "./CDL1m2HR.js";
import {
  u as V
} from "./D027xuDK.js";
import "./CoCZ-Ffj.js";
import "./05mxoqqU.js";
import "./CdAr2hZX.js";
import "./BDPKx9dD.js";
import "./C_kF9PTb.js";
import "./9svy7Ab5.js";
import "./DFbZ7N5D.js";
import "./BkaYJT2R.js";
import "./CkhpGIdL.js";
import "./BSLaN7Kk.js";
import "./C4ukvIDm.js";
import "./Li5BTTQl.js";
import "./D-WPymRQ.js";
import "./BBpftny1.js";
import "./CBzAmvCj.js";
import "./DqLUb6vT.js";
import "./BNnbVc4E.js";
import "./BP6h3vKQ.js";
import "./DUAkSe4l.js";
import "./CetFCjsH.js";
import "./B499eCia.js";
import "./BYvkOuQo.js";
const H = x({
    __name: "RoomFilter",
    props: {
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
        default: "Комнатность"
      },
      infoTooltip: {},
      value: {},
      placeholder: {
        default: "Любая"
      },
      resetLabel: {},
      dropdownWidth: {},
      dropdownHeight: {
        default: "24rem"
      },
      size: {},
      loading: {
        type: Boolean
      },
      multiple: {
        type: Boolean,
        default: !0
      },
      theme: {},
      bgColor: {},
      fullWidthWrapper: {
        type: Boolean
      },
      arrowRight: {
        type: Boolean,
        default: !1
      },
      isOnlyApply: {
        type: Boolean,
        default: !1
      },
      closeOnSelect: {
        type: Boolean,
        default: !0
      },
      isButtonApplySelect: {
        type: Boolean,
        default: !1
      }
    },
    emits: ["change", "reset", "close"],
    setup(m, {
      expose: c,
      emit: u
    }) {
      const e = m,
        {
          getDefaultFunctionFormattingJoin: d
        } = T(),
        a = u,
        p = i(r.Medium),
        f = i("Любая"),
        l = i(!1),
        y = n(() => {
          const o = d(e.values, e.specs, {
            custom_rooms: []
          }, "custom_rooms");
          if (o?.label) return `${o?.label}}`
        }),
        h = n(() => {
          const o = e.specs.custom_rooms ?? [];
          return o ? Array.isArray(o) ? o.map(s => ({
            ...s,
            subtitle: s?.comment
          })) : [] : []
        }),
        _ = $(),
        {
          getComponent: b,
          classList: g,
          getAttrs: w
        } = E(e, y),
        {
          rootRef: v,
          focusRoot: B
        } = V();
      c({
        focus: B
      });

      function R(o) {
        a("change", o)
      }
      return S(o => {
        l.value = o !== "desktop", p.value = o === "mobile" ? r.Xs : r.Medium
      }, "device"), (o, s) => {
        const F = C;
        return k(), D(M(t(b)), L(t(w), {
          ref_key: "rootRef",
          ref: v,
          class: [t(_).RoomFilter, t(g)]
        }), {
          default: O(() => [z(F, {
            name: "custom_rooms",
            placeholder: e.placeholder,
            label: e.label,
            "reset-label": e.resetLabel ?? t(f),
            disabled: e.loading,
            "mobile-modal": "",
            "is-button-apply-select": e.isButtonApplySelect && t(l),
            "dropdown-height": e.dropdownHeight,
            "model-value": e.values?.custom_rooms,
            specs: t(h),
            multiple: e.multiple,
            facets: e.facets.custom_rooms,
            "dropdown-width": e.dropdownWidth,
            "modal-params": {
              title: e.label,
              isBack: !0,
              isFooter: !0,
              isRightTitle: !0,
              sizeOption: t(p),
              isOnlyApply: e.isOnlyApply && t(l)
            },
            theme: e.theme,
            "has-subtitle": "",
            "close-on-select": e.closeOnSelect,
            "padding-size": t(r).Xs,
            "arrow-right": t(l),
            "onUpdate:modelValue": R,
            onReset: s[0] || (s[0] = A => a("reset")),
            onClose: s[1] || (s[1] = A => a("close", !1))
          }, null, 8, ["placeholder", "label", "reset-label", "disabled", "is-button-apply-select", "dropdown-height", "model-value", "specs",
            "multiple", "facets", "dropdown-width", "modal-params", "theme", "close-on-select", "padding-size", "arrow-right"
          ])]),
          _: 1
        }, 16, ["class"])
      }
    }
  }),
  X = "_RoomFilter_17fvt_15",
  J = "__isDropdown_17fvt_18",
  N = {
    RoomFilter: X,
    _isDropdown: J
  },
  P = {
    $style: N
  },
  be = W(H, [
    ["__cssModules", P]
  ]);
export {
  be as
  default
};