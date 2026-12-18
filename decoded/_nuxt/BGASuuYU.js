import W from "./CEhZRjgH.js";
import {
  d as Y,
  v as y,
  E as i,
  k as z,
  o as k,
  c as M,
  r as $,
  g as a,
  m as j,
  w as x,
  l as L,
  h as u,
  i as O
} from "./DYg5hYBM.js";
import {
  a as T
} from "./CDL1m2HR.js";
const E = Y({
    __name: "CompletionYearFilter",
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
        default: "Срок сдачи"
      },
      infoTooltip: {},
      value: {},
      placeholder: {
        default: "Любой"
      },
      resetLabel: {},
      dropdownWidth: {},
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
    setup(_, {
      emit: h
    }) {
      const o = _,
        d = h,
        {
          getComponent: b,
          getAttrs: g,
          classList: v
        } = T(o, ""),
        m = y(i.Medium),
        c = y(!1),
        C = u(() => {
          const e = o.facets?.completion_year;
          return Array.isArray(e) ? e : []
        }),
        B = u(() => {
          const e = o.specs?.completion_year ?? [],
            s = (() => {
              const t = o.facets?.completion_quarter;
              return t ? Array.isArray(t) ? t : typeof t == "object" && "choices" in t ? t.choices ?? [] : [] : []
            })();
          return e.map(t => {
            const r = s.find(p => p.year === String(t.value))?.quarters ?? [];
            return {
              ...t,
              inner_specs: t?.quarters ?? [],
              inner_facets: r
            }
          })
        });

      function w() {
        const e = o.specs?.completion_year;
        return Array.isArray(e) ? e : []
      }

      function A(e) {
        return e === null ? [] : Array.isArray(e) ? e : [e]
      }

      function f(e) {
        return e === null ? "" : String(e)
      }

      function S() {
        const e = o.values?.completion_year;
        if (e === null) return o.placeholder;
        const s = w().find(n => n.value === e),
          t = f(s?.label ?? e),
          r = A(o.values?.completion_quarter);
        if (r.length === 0) return t;
        const p = s?.quarters ?? [],
          F = r.map(n => {
            const D = p.find(V => String(V.value) === String(n));
            return f(D?.label ?? n)
          });
        return `${t}, ${F.join(", ")}`
      }
      const q = u(S);
      return z(e => {
        m.value = e === "mobile" ? i.Xs : i.Medium, c.value = e !== "desktop"
      }, "device"), (e, l) => {
        const s = W;
        return k(), M($(a(b)), j(a(g), {
          class: [e.$style.CompletionYearFilter, a(v)]
        }), {
          default: x(() => [L(s, {
            name: "completion_year",
            "inner-name": "completion_quarter",
            "inner-reset-label": "Все кварталы",
            placeholder: o.placeholder,
            "reset-label": "Любой",
            label: o.label,
            "close-on-select": !1,
            "display-value": a(q),
            disabled: o.loading || o.disabled,
            "mobile-modal": o.isModal || a(c),
            "model-value": o.values?.completion_year,
            specs: a(B),
            facets: a(C),
            "dropdown-width": o.dropdownWidth,
            multiple: !1,
            "modal-params": {
              title: o.label,
              isBack: !0,
              isFooter: !0,
              isRightTitle: !0,
              sizeOption: a(m)
            },
            "padding-size": a(i).Xs,
            "arrow-right": a(c),
            "inner-value": o.values?.completion_quarter,
            "has-inner": "",
            "chips-small": "",
            "onUpdate:modelValue": l[0] || (l[0] = t => d("change", t)),
            onClose: l[1] || (l[1] = t => d("close", !1))
          }, null, 8, ["placeholder", "label", "display-value", "disabled", "mobile-modal", "model-value", "specs", "facets", "dropdown-width",
            "modal-params", "padding-size", "arrow-right", "inner-value"
          ])]),
          _: 1
        }, 16, ["class"])
      }
    }
  }),
  Q = "_CompletionYearFilter_jb5m3_15",
  R = "__isDropdown_jb5m3_18",
  X = "__fullWidth_jb5m3_22",
  H = {
    CompletionYearFilter: Q,
    _isDropdown: R,
    _fullWidth: X
  },
  N = {
    $style: H
  },
  I = O(E, [
    ["__cssModules", N]
  ]);
export {
  I as C
};