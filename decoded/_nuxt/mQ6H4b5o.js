import {
  d as D,
  g as l,
  o as c,
  c as b,
  w as p,
  l as N,
  ag as E,
  b as h,
  F as I,
  G as M,
  q as O,
  n as G,
  s as P,
  t as j,
  f as B,
  m as H,
  r as U,
  h as i,
  i as J
} from "./DYg5hYBM.js";
import K from "./BCMz2uo3.js";
import {
  u as Q
} from "./C_kF9PTb.js";
import {
  a as X
} from "./CDL1m2HR.js";
import "./05mxoqqU.js";
import "./BDPKx9dD.js";
import "./CdAr2hZX.js";
import "./9svy7Ab5.js";
import "./DFbZ7N5D.js";
import "./BkaYJT2R.js";
import "./CoCZ-Ffj.js";
import "./CkhpGIdL.js";
import "./BSLaN7Kk.js";
import "./C4ukvIDm.js";
import "./Li5BTTQl.js";
import "./D-WPymRQ.js";
import "./BBpftny1.js";
import "./CBzAmvCj.js";
import "./CEhZRjgH.js";
import "./DqLUb6vT.js";
import "./BNnbVc4E.js";
import "./BP6h3vKQ.js";
import "./DUAkSe4l.js";
import "./CetFCjsH.js";
import "./B499eCia.js";
import "./BYvkOuQo.js";
const Y = D({
    __name: "TagsFilter",
    props: {
      disabled: {
        type: Boolean,
        default: !1
      },
      additional: {
        default: () => []
      },
      nameTags: {
        default: ""
      },
      isRawTags: {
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
        default: "Формат дома"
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
    setup(d, {
      emit: T
    }) {
      const a = d,
        g = T,
        {
          promotionSettings: V
        } = Q(),
        {
          getComponent: S,
          getAttrs: m,
          classList: A
        } = X(a, "");

      function f(e) {
        return e?.map(t => ({
          ...t,
          info: {
            hintProps: {
              text: t?.description,
              title: t?.label,
              image: t?.image
            },
            zIndex: 1200
          }
        }))
      }

      function w(e) {
        const t = a.facets?.tags;
        if (!Array.isArray(t)) return e;
        const s = new Set([...t, ...[a.values?.tags ?? []].flat()].map(o => String(o)));
        return e?.filter(o => s.has(String(o.value)))
      }

      function F(e) {
        return e?.name === "has_superdiscount" ? V.title : e?.label
      }

      function u(e) {
        const t = a.facets?.[e.name];
        return Array.isArray(t) ? t : []
      }

      function r(e) {
        const t = a.values?.[e.name];
        return e.activeValue === void 0 ? !!t : String(t) === String(e.activeValue)
      }

      function v(e) {
        return e.activeValue !== void 0 ? r(e) || u(e).some(t => String(t) === String(e.activeValue)) : e.name === "has_superdiscount" ? u(e).length > 1 : !0
      }

      function C(e) {
        return e.activeValue !== void 0 ? !1 : u(e).length === 1
      }

      function k(e) {
        const t = e.activeValue === void 0 ? !0 : e.activeValue,
          s = e.inactiveValue === void 0 ? "" : e.inactiveValue,
          o = Object.fromEntries((e.resetNames ?? []).map(n => [n, null]));
        g("change", {
          [e.name]: r(e) ? s : t,
          ...o
        })
      }
      const x = i(() => a.name !== "tags" || a.isRawTags ? "" : a.specs?.tags?.[0]?.group_advantages?.find(t => t.name === a.nameTags)?.title),
        $ = (e, t) => (e?.[t] || []).map(s => ({
          ...s,
          value: s.value.toString()
        })),
        L = (e, t) => e?.[t],
        R = e => f(e.tags?.[0]?.faster_advantages),
        q = (e, t) => {
          const s = e.tags?.[0]?.group_advantages?.find(o => o.name === t);
          return f(s?.choices)
        },
        z = i(() => a.name === "tags" && !a.isRawTags),
        _ = i(() => {
          const {
            name: e,
            nameTags: t,
            specs: s,
            isRawTags: o
          } = a;
          return o ? $(s, e) : e !== "tags" ? L(s, e) : t === "faster_advantages" ? R(s) : q(s, t)
        }),
        y = i(() => z.value ? w(_.value) : _.value),
        W = i(() => !!y.value?.length || a.additional.some(v));
      return (e, t) => {
        const s = O,
          o = K;
        return l(W) ? (c(), b(U(l(S)), H({
          key: 0
        }, l(m), {
          label: d.label || l(x) || l(m)?.label,
          class: [e.$style.TagsFilter, l(A)]
        }), {
          default: p(() => [N(o, {
            name: a.name,
            "model-value": a.values[a.name],
            specs: l(y) || [],
            facets: a.facets[a.name],
            disabled: a.disabled,
            size: "small",
            theme: "light",
            color: "primary",
            multiple: "",
            "onUpdate:modelValue": t[0] || (t[0] = n => g("change", n))
          }, E({
            _: 2
          }, [a.additional?.length ? {
            name: "before",
            fn: p(() => [(c(!0), h(I, null, M(a.additional, n => (c(), h("li", {
              key: n.name
            }, [v(n) ? (c(), b(s, {
              key: 0,
              class: G([e.$style.button, {
                [e.$style[`_${n.name}`]]: n.name,
                [e.$style._active]: r(n)
              }]),
              active: r(n),
              disabled: C(n),
              name: n.name,
              "prefix-icon": n.prefixIcon,
              special: n.special,
              size: "small",
              chips: "",
              onClick: oe => k(n)
            }, {
              default: p(() => [P(j(F(n)), 1)]),
              _: 2
            }, 1032, ["class", "active", "disabled", "name", "prefix-icon", "special", "onClick"])) : B("", !0)]))), 128))]),
            key: "0"
          } : void 0]), 1032, ["name", "model-value", "specs", "facets", "disabled"])]),
          _: 1
        }, 16, ["label", "class"])) : B("", !0)
      }
    }
  }),
  Z = "_TagsFilter_1qvgl_15",
  ee = "_button_1qvgl_23",
  te = "__discount_1qvgl_23",
  ae = "__active_1qvgl_27",
  ne = {
    TagsFilter: Z,
    button: ee,
    _discount: te,
    _active: ae
  },
  se = {
    $style: ne
  },
  Le = J(Y, [
    ["__cssModules", se]
  ]);
export {
  Le as
  default
};