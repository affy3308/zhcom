import g from "./D9SaPWtq.js";
import {
  h as f,
  d as B,
  v as F,
  o as N,
  c as P,
  w,
  l as M,
  n as C,
  g as i,
  m as R,
  r as S,
  u as W,
  i as A
} from "./DYg5hYBM.js";
import {
  a as L
} from "./CDL1m2HR.js";
import {
  u as O
} from "./D027xuDK.js";

function k(s, t, r, e) {
  const p = f(() => {
      const a = s() ?? {
          min: 0,
          max: 0
        },
        o = t(),
        c = r();
      let l = a.min,
        n = a.max;
      return Number.isFinite(o) && o > 0 && (l = Math.min(l, o), n = Math.max(n, o)), Number.isFinite(c) && c > 0 && (l = Math.min(l, c), n = Math.max(n,
      c)), {
        min: l,
        max: n
      }
    }),
    m = f(() => {
      const a = e?.(),
        o = s();
      return o ? {
        min: b(t(), a?.min, o.min),
        max: b(r(), a?.max, o.max)
      } : a
    });
  return {
    effectiveSpecs: p,
    effectiveFacets: m
  }
}

function _(s) {
  const t = Number(s);
  return Number.isFinite(t) && t > 0
}

function b(s, t, r) {
  return _(s) || !_(t) ? r : Number(t)
}
const z = B({
    __name: "PriceFilter",
    props: {
      priceKey: {
        default: "original_price"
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
        default: "Стоимость, млн ₽"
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
    setup(s, {
      expose: t,
      emit: r
    }) {
      const e = s,
        p = F(e.label),
        m = W(),
        a = f(() => [{
          [m._fullwidth]: e.fullWidth
        }]),
        {
          getComponent: o,
          getAttrs: c
        } = L(e, p),
        {
          rootRef: l,
          focusRoot: n
        } = O(),
        y = r,
        {
          effectiveSpecs: x,
          effectiveFacets: v
        } = k(() => e.specs?.[e.priceKey], () => Number(e.values?.price_min), () => Number(e.values?.price_max), () => e.facets?.[e.priceKey]);
      return t({
        focus: n
      }), (V, d) => {
        const h = g;
        return N(), P(S(i(o)), R({
          ref_key: "rootRef",
          ref: l
        }, i(c), {
          class: [i(m).PriceFilter, i(a)]
        }), {
          default: w(() => [M(h, {
            specs: i(x),
            facets: i(v),
            "value-min": Number(e.values?.price_min),
            "value-max": Number(e.values?.price_max),
            "value-filter": u => (Number(u) / 1e6).toFixed(1).toString(),
            "value-parser": u => Number((Number(u) * 1e6).toFixed(1)),
            "decimal-count": 1,
            label: e.label,
            class: C(i(m).range),
            disabled: e.loading,
            onChange: d[0] || (d[0] = u => y("change", {
              price_min: u?.min,
              price_max: u?.max
            }))
          }, null, 8, ["specs", "facets", "value-min", "value-max", "value-filter", "value-parser", "label", "class", "disabled"])]),
          _: 1
        }, 16, ["class"])
      }
    }
  }),
  K = "_PriceFilter_fxc5u_15",
  T = "__fullwidth_fxc5u_15",
  $ = {
    PriceFilter: K,
    _fullwidth: T
  },
  j = {
    $style: $
  },
  D = A(z, [
    ["__cssModules", j]
  ]),
  J = Object.freeze(Object.defineProperty({
    __proto__: null,
    default: D
  }, Symbol.toStringTag, {
    value: "Module"
  }));
export {
  D as P, J as a, k as u
};