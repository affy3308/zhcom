import {
  d as j,
  aX as a,
  k as I,
  c as h,
  q as _,
  m as b,
  w as r,
  o as d,
  b as O,
  s as S,
  t as T,
  F as k,
  f as C,
  N as F,
  l as p,
  g as f,
  a2 as v,
  v as u
} from "./DYg5hYBM.js";
import {
  E as t,
  B as x
} from "./C_kF9PTb.js";
const U = j({
  __name: "FormButton",
  props: {
    formType: {
      default: t.callback
    },
    label: {
      default: ""
    },
    propertyId: {},
    officeId: {
      default: null
    },
    initOfficeId: {
      type: Boolean,
      default: !1
    },
    disabled: {
      type: Boolean,
      default: !1
    },
    fullWidth: {
      type: Boolean,
      default: !1
    },
    projectSlug: {},
    initProjectSlug: {
      type: Boolean
    },
    projectId: {
      default: null
    },
    initProjectId: {
      type: Boolean,
      default: !1
    },
    initialData: {},
    extraFields: {},
    lot: {},
    tag: {},
    to: {},
    target: {},
    size: {},
    theme: {},
    color: {},
    border: {
      type: Boolean
    },
    active: {
      type: Boolean
    },
    equal: {
      type: Boolean
    },
    rounded: {
      type: Boolean
    },
    loading: {
      type: Boolean
    },
    justifyBetween: {
      type: Boolean
    },
    name: {},
    prefixIcon: {},
    postfixIcon: {},
    chips: {
      type: Boolean
    },
    typeAttribute: {},
    hover: {
      type: Boolean
    },
    info: {},
    special: {
      type: Boolean
    },
    chipsSmall: {
      type: Boolean
    },
    hitArea: {
      type: Boolean
    }
  },
  emits: ["open", "close"],
  setup(l, {
    emit: m
  }) {
    const e = l,
      n = m,
      B = {
        [t.callback]: a.CALLBACK,
        [t.signUpOffice]: a.SIGN_UP_OFFICE,
        [t.booking]: a.BOOKING,
        [t.subscribe]: a.SUBSCRIBE,
        [t.tourOfTheProject]: a.TOUR
      },
      i = u(!1),
      s = u("scale"),
      y = () => {
        i.value = !0, n("open")
      },
      c = () => {
        i.value = !1, n("close")
      };
    return I(o => {
      s.value = o ? "scale" : "slide_bottom"
    }, "isDesktop"), (o, E) => {
      const g = _;
      return d(), h(g, b(o.$props, {
        "full-width": l.fullWidth,
        onClick: y
      }), {
        default: r(() => [!o.$slots?.default && !e.prefixIcon ? (d(), O(k, {
          key: 0
        }, [S(T(e.label || B[e.formType]), 1)], 64)) : C("", !0), F(o.$slots, "default"), p(v, {
          "model-value": f(i),
          animation: f(s),
          align: "center",
          "onUpdate:modelValue": c
        }, {
          default: r(() => [p(x, {
            type: l.formType,
            "office-id": e.officeId,
            "init-office-id": e.initOfficeId,
            "init-project-slug": e.initProjectSlug,
            "project-slug": e.projectSlug,
            "init-project-id": e.initProjectId,
            "project-id": e.projectId,
            "initial-data": e.initialData,
            "extra-fields": e.extraFields,
            lot: e.lot,
            onClose: c
          }, null, 8, ["type", "office-id", "init-office-id", "init-project-slug", "project-slug", "init-project-id", "project-id",
            "initial-data", "extra-fields", "lot"
          ])]),
          _: 1
        }, 8, ["model-value", "animation"])]),
        _: 3
      }, 16, ["full-width"])
    }
  }
});
export {
  U as _
};