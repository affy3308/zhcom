import {
  E as k,
  m as L,
  D as q,
  n as w,
  o as D,
  A as h,
  T as P,
  r as R
} from "./C_kF9PTb.js";
import U from "./CEhZRjgH.js";
import B from "./BP6h3vKQ.js";
import {
  d as A,
  k as H,
  o,
  b as i,
  n as l,
  g as s,
  f as d,
  e as $,
  F,
  G as z,
  c as g,
  m as N,
  l as p,
  q as O,
  w as T,
  s as C,
  t as V,
  h as I,
  v as S,
  i as x
} from "./DYg5hYBM.js";
const b = {
    name: {
      type: "text",
      name: "name",
      placeholder: "Имя",
      required: !0
    },
    phone: {
      type: "phone",
      name: "phone",
      placeholder: "Номер телефона",
      mask: "phone",
      required: !0
    },
    contactsType: {
      type: "contacts_type",
      name: "contacts_type",
      label: "Способ связи",
      placeholder: "Не выбран",
      reset: "",
      multiple: !0,
      required: !0,
      modalParams: {
        title: "Выберите способ связи",
        swipeClose: !0,
        isClose: !1,
        sizeOption: "small",
        animation: "slide_bottom"
      }
    }
  },
  ue = {
    [k.callback]: L(k.callback, {
      name: "FormConsultation",
      state: {
        name: "",
        phone: "",
        topic: null,
        agreement: !1,
        contacts_type: []
      },
      rules: {
        ...D,
        ...w
      },
      staticFieldsProps: {
        contacts_type: {
          ...b.contactsType
        },
        name: {
          ...b.name
        },
        phone: {
          ...b.phone
        }
      },
      default: {
        title: "Поможем с подбором<br>квартиры мечты",
        action: "Отправить заявку"
      },
      success: {
        title: "Заявка отправлена",
        description: m => `Ваша заявка на номер <span>${m}</span> успешно отправлена. Скоро позвоним и ответим на все ваши вопросы.`
      },
      error: q
    })
  },
  G = ["innerHTML"],
  X = ["innerHTML"],
  Y = ["innerHTML"],
  J = A({
    __name: "FormConsultationTemplate",
    props: {
      state: {
        default: () => ({})
      },
      specs: {
        default: () => ({})
      },
      data: {
        default: null
      },
      validate: {
        default: () => ({})
      },
      status: {
        default: null
      },
      getError: {
        type: Function,
        default: () => () => {}
      },
      loading: {
        type: Boolean,
        default: !1
      }
    },
    emits: ["repeat", "update:model-value", "validate-field"],
    setup(m, {
      emit: j
    }) {
      const e = m,
        v = j,
        n = I(() => e.status ? e.data?.[e.status] : e.data?.default),
        u = S(!1);

      function c(t, r) {
        const _ = r && typeof r == "object" ? r[t] : r;
        v("update:model-value", t, _), v("validate-field", t)
      }

      function M(t) {
        return e.state?.phone ? R(t, e.state.phone) : t
      }
      return H(t => {
        u.value = !t
      }, "isDesktop"), (t, r) => {
        const _ = U,
          E = B,
          y = O;
        return o(), i("div", {
          class: l(t.$style.FormConsultationTemplate)
        }, [e.status ? (o(), i("div", {
          key: 1,
          class: l(t.$style.status)
        }, [s(n).title ? (o(), i("div", {
          key: 0,
          class: l(t.$style.title),
          innerHTML: s(n).title
        }, null, 10, X)) : d("", !0), s(n).description ? (o(), i("div", {
          key: 1,
          class: l(t.$style.description),
          innerHTML: M(s(n).description)
        }, null, 10, Y)) : d("", !0), s(n).action ? (o(), g(y, {
          key: 2,
          color: "secondary",
          size: "large"
        }, {
          default: T(() => [C(V(s(n).action), 1)]),
          _: 1
        })) : d("", !0)], 2)) : (o(), i("div", {
          key: 0,
          class: l(t.$style.main)
        }, [s(n).title ? (o(), i("div", {
          key: 0,
          class: l(t.$style.title),
          innerHTML: s(n).title
        }, null, 10, G)) : d("", !0), $("div", {
          class: l(t.$style.wrapperFields)
        }, [e.data?.staticFieldsProps ? (o(), i("div", {
          key: 0,
          class: l(t.$style.fields)
        }, [(o(!0), i(F, null, z(e.data.staticFieldsProps, a => (o(), i(F, {
          key: a.type
        }, [a.type === "contacts_type" ? (o(), g(_, N({
          key: 0,
          class: t.$style.item,
          "model-value": e.state[a.name],
          specs: e.specs?.contacts_type || [],
          error: e.validate?.[a.name]?.$error,
          msg: e?.getError(a.name),
          disabled: e.loading,
          "mobile-modal": s(u),
          "arrow-right": s(u)
        }, {
          ref_for: !0
        }, a, {
          "display-error-in-label": "",
          "onUpdate:modelValue": f => c(a.name, f)
        }), null, 16, ["class", "model-value", "specs", "error", "msg", "disabled", "mobile-modal", "arrow-right",
          "onUpdate:modelValue"
        ])) : (o(), g(E, {
          key: 1,
          class: l(t.$style.item),
          "model-value": e.state[a.name],
          name: a.name,
          required: a.required,
          placeholder: a.placeholder,
          disabled: e.loading,
          type: a.type,
          error: e.validate?.[a.name]?.$error,
          msg: e?.getError(a.name) || e.validate?.[a.name]?.$errors?.[0]?.$message,
          mask: a.mask,
          "display-error-in-label": "",
          "onUpdate:modelValue": f => c(a.name, f)
        }, null, 8, ["class", "model-value", "name", "required", "placeholder", "disabled", "type", "error", "msg",
          "mask", "onUpdate:modelValue"
        ]))], 64))), 128)), p(y, {
          class: l(t.$style.button),
          type: "submit",
          "prefix-icon": "send",
          size: "large",
          "aria-label": s(n).action,
          equal: ""
        }, null, 8, ["class", "aria-label"]), p(y, {
          class: l([t.$style.button, t.$style._adaptive]),
          type: "submit",
          size: "large"
        }, {
          default: T(() => [C(V(s(n).action), 1)]),
          _: 1
        }, 8, ["class"])], 2)) : d("", !0), $("div", {
          class: l(t.$style.checkbox)
        }, [p(h, {
          "model-value": e.state?.agreement,
          disabled: e.loading,
          error: e.validate?.agreement?.$error,
          msg: e.getError("agreement") || e.validate?.agreement?.$errors?.[0]?.$message,
          theme: "accent",
          color: "secondary",
          "onUpdate:modelValue": r[0] || (r[0] = a => c("agreement", a))
        }, null, 8, ["model-value", "disabled", "error", "msg"]), p(h, {
          "model-value": e.state?.mailing,
          disabled: e.loading,
          text: s(P),
          name: "mailing",
          theme: "accent",
          color: "secondary",
          "onUpdate:modelValue": r[1] || (r[1] = a => c("mailing", a))
        }, null, 8, ["model-value", "disabled", "text"])], 2)], 2)], 2))], 2)
      }
    }
  }),
  K = "_FormConsultationTemplate_ejpei_15",
  Q = "_main_ejpei_25",
  W = "_title_ejpei_31",
  Z = "_wrapperFields_ejpei_55",
  ee = "_fields_ejpei_62",
  te = "_item_ejpei_69",
  ae = "_button_ejpei_72",
  se = "__adaptive_ejpei_76",
  oe = "_status_ejpei_79",
  le = "_description_ejpei_85",
  ne = "_checkbox_ejpei_129",
  re = {
    FormConsultationTemplate: K,
    main: Q,
    title: W,
    wrapperFields: Z,
    fields: ee,
    item: te,
    button: ae,
    _adaptive: se,
    status: oe,
    description: le,
    checkbox: ne
  },
  ie = {
    $style: re
  },
  _e = x(J, [
    ["__cssModules", ie]
  ]);
export {
  ue as F, _e as a
};