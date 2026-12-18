import T from "./D9SaPWtq.js";
import {
  d as L,
  v as V,
  o as h,
  c as S,
  w as B,
  e as z,
  n as x,
  l as $,
  g as l,
  b as M,
  F as E,
  G as D,
  q as k,
  s as O,
  t as H,
  f as q,
  m as W,
  r as N,
  i as P,
  a0 as G,
  E as I,
  ag as J,
  h as v
} from "./DYg5hYBM.js";
import {
  a as R
} from "./CDL1m2HR.js";
import {
  u as U
} from "./D027xuDK.js";
import {
  u as X
} from "./B1DUrTo9.js";
import K from "./CEhZRjgH.js";
import {
  h as Q
} from "./BGn2ZPQ_.js";
import {
  u as Y
} from "./BOh68NPo.js";
import {
  M as Z
} from "./DiW158_u.js";
var y = (n => (n.NotFirstFloor = "exclude_first_floor", n.NotLastFloor = "exclude_last_floor", n))(y || {});

function ee(n) {
  const {
    values: u,
    facets: d,
    emit: e
  } = n;

  function i(r) {
    return !!d[r]?.includes(!0)
  }

  function m(r) {
    return u[r] === !0
  }

  function f(r, _) {
    e("change", {
      [r]: _ ? "" : !0
    })
  }
  return {
    isChipAvailable: i,
    toggleChip: f,
    isChipActive: m
  }
}
const oe = L({
    __name: "FloorFilter",
    props: {
      specs: {},
      facets: {},
      values: {},
      name: {},
      count: {},
      fullWidth: {
        type: Boolean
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
        default: "Этаж"
      },
      infoTooltip: {},
      value: {},
      placeholder: {},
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
    emits: ["change"],
    setup(n, {
      expose: u,
      emit: d
    }) {
      const e = n,
        i = d,
        m = V(e.label),
        f = {
          [y.NotFirstFloor]: "Не первый",
          [y.NotLastFloor]: "Не последний"
        },
        r = Object.values(y),
        {
          isChipActive: _,
          isChipAvailable: F,
          toggleChip: w
        } = ee({
          facets: e.facets,
          values: e.values,
          emit: i
        }),
        {
          effectiveSpecs: C
        } = X(() => e.specs?.floor, () => Number(e.values?.floor_min), () => Number(e.values?.floor_max)),
        {
          getComponent: A,
          getAttrs: j
        } = R(e, m),
        {
          rootRef: a,
          focusRoot: t
        } = U();
      return u({
        focus: t
      }), (p, o) => {
        const b = T,
          c = k;
        return h(), S(N(l(A)), W({
          ref_key: "rootRef",
          ref: a
        }, l(j), {
          class: [p.$style.FloorFilter, {
            [p.$style._fullwidth]: e.fullWidth
          }]
        }), {
          default: B(() => [z("div", {
            class: x(p.$style.wrapper)
          }, [$(b, {
            specs: l(C),
            facets: e.facets?.floor,
            "value-min": Number(e.values?.floor_min),
            "value-max": Number(e.values?.floor_max),
            label: e.label,
            disabled: e.loading,
            onChange: o[0] || (o[0] = s => i("change", {
              floor_min: s.min,
              floor_max: s.max
            }))
          }, null, 8, ["specs", "facets", "value-min", "value-max", "label", "disabled"]), e.isExtended ? (h(), M("div", {
            key: 0,
            class: x(p.$style.chips)
          }, [(h(!0), M(E, null, D(l(r), s => (h(), S(c, {
            key: s,
            disabled: !l(F)(s),
            active: l(_)(s),
            chips: "",
            size: "small",
            onClick: g => l(w)(s, e.values[s])
          }, {
            default: B(() => [O(H(f[s]), 1)]),
            _: 2
          }, 1032, ["disabled", "active", "onClick"]))), 128))], 2)) : q("", !0)], 2)]),
          _: 1
        }, 16, ["class"])
      }
    }
  }),
  te = "_FloorFilter_12elv_15",
  le = "__fullwidth_12elv_15",
  se = "_wrapper_12elv_19",
  ae = "_chips_12elv_30",
  ne = {
    FloorFilter: te,
    _fullwidth: le,
    wrapper: se,
    chips: ae
  },
  ie = {
    $style: ne
  },
  we = P(oe, [
    ["__cssModules", ie]
  ]),
  re = L({
    __name: "ProjectsFilter",
    props: {
      disabled: {
        type: Boolean,
        default: !1
      },
      isChessScheme: {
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
        default: "Проект и дом"
      },
      infoTooltip: {
        default: null
      },
      value: {},
      placeholder: {
        default: "Любые"
      },
      resetLabel: {
        default: "Любые"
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
    emits: ["change", "reset", "closeTooltip", "close"],
    setup(n, {
      emit: u
    }) {
      const {
        customScheme: d
      } = Y(), e = n, i = u, m = G(), f = v(() => d?.projectJoin(e.values, e.specs)?.label), r = v(() => e.specs?.project?.map(a => ({
        ...a,
        inner_specs: a?.buildings,
        inner_facets: e?.facets?.building
      }))), _ = v(() => {
        const a = e.specs?.project ?? [];
        return new Map(a.map(t => [String(t.value), t]))
      }), F = v(() => {
        const a = Array.isArray(e.values?.project) ? e.values.project : [],
          t = Array.isArray(e.values?.building) ? e.values.building : [],
          p = new Set(t.map(String)),
          o = [];
        return a.forEach(b => {
          if (b === null) return;
          const c = _.value.get(String(b));
          if (!c) return;
          const s = (Array.isArray(c?.buildings) ? c.buildings : []).filter(g => p.has(String(g.value))).map(g => g.label);
          s.length > 0 ? o.push(`${c.label}: ${s.join(", ")}`) : o.push(c.label)
        }), o.join("; ")
      }), {
        getComponent: w,
        getAttrs: C,
        classList: A
      } = R(e, f), j = v(() => e.isChessScheme && e.disabled ? e.infoTooltip : Q);
      return (a, t) => {
        const p = K;
        return h(), S(N(l(w)), W(l(C), {
          class: [a.$style.ProjectsFilter, l(A)]
        }), {
          default: B(() => [$(p, {
            name: "project",
            "inner-name": "building",
            "inner-reset-label": "Все дома",
            placeholder: e.placeholder,
            "reset-label": e.resetLabel,
            label: e.label,
            disabled: e.loading || e.disabled,
            "mobile-modal": e.isModal || e.isAdaptive,
            "model-value": e.values.project,
            specs: l(r),
            facets: e.facets.project,
            "dropdown-width": e.dropdownWidth,
            "display-value": l(F) || "",
            "modal-params": {
              title: e.label,
              isBack: !0,
              isFooter: !0,
              isRightTitle: !0
            },
            "arrow-right": e.isModal || e.isAdaptive,
            "no-padding": e.isModal || e.isAdaptive,
            type: e.isModal || e.isAdaptive ? "project" : "default",
            "has-inner": "",
            "is-hoverable-tooltip": e.isChessScheme,
            multiple: "",
            "info-tooltip": l(j),
            "padding-size": l(I).Xs,
            "inner-multiple": "",
            "inner-value": e.values?.building,
            "onUpdate:modelValue": t[0] || (t[0] = o => i("change", o)),
            onReset: t[1] || (t[1] = o => i("reset")),
            onClickButtonTooltip: t[2] || (t[2] = o => i("closeTooltip")),
            onClose: t[3] || (t[3] = o => i("close", !1))
          }, J({
            _: 2
          }, [e.isModal || e.isAdaptive ? {
            name: "option-content",
            fn: B(({
              option: o
            }) => [$(Z, {
              title: o.value === null ? "Все проекты" : o?.label,
              icon: o.value === null ? "zhelezno-logo" : "",
              district: o.value === null ? `г. ${l(m)?.location?.name}` : "",
              image: o?.image,
              description: o.value === null ? "" : o?.address
            }, null, 8, ["title", "icon", "district", "image", "description"])]),
            key: "0"
          } : void 0]), 1032, ["placeholder", "reset-label", "label", "disabled", "mobile-modal", "model-value", "specs", "facets",
            "dropdown-width", "display-value", "modal-params", "arrow-right", "no-padding", "type", "is-hoverable-tooltip", "info-tooltip",
            "padding-size", "inner-value"
          ])]),
          _: 1
        }, 16, ["class"])
      }
    }
  }),
  pe = "_ProjectsFilter_iob60_15",
  ce = "__isDropdown_iob60_18",
  ue = "__fullWidth_iob60_22",
  de = {
    ProjectsFilter: pe,
    _isDropdown: ce,
    _fullWidth: ue
  },
  me = {
    $style: de
  },
  Ce = P(re, [
    ["__cssModules", me]
  ]);
export {
  we as F, Ce as P
};