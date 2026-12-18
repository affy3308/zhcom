import {
  d as pe,
  k as _t,
  o as O,
  c as D,
  q as He,
  g as s,
  n as F,
  w as ie,
  l as oe,
  W as ht,
  v as T,
  i as fe,
  aN as wt,
  I as Re,
  B as Ge,
  D as We,
  C as je,
  b as U,
  e as ee,
  t as ne,
  f as Q,
  u as Ae,
  h as E,
  ao as Tt,
  F as he,
  s as De,
  aO as Ye,
  aP as Mt,
  O as Se,
  a1 as Pt,
  a7 as jt,
  N as Me,
  a8 as kt,
  m as ae,
  aI as Bt,
  Q as yt,
  aQ as Oe,
  G as Ze,
  E as At,
  ae as Lt,
  aR as Vt,
  aS as It,
  z as Je,
  aF as Qe,
  aj as Le,
  T as Ue,
  aT as Dt,
  aU as Ut,
  aV as Nt,
  Z as Fe,
  aW as qt,
  au as zt,
  a0 as Ht,
  Y as Gt,
  aa as Wt,
  p as Kt,
  az as Xt,
  A as Yt
} from "./DYg5hYBM.js";
import {
  a as Zt,
  s as ve,
  E as be
} from "./9svy7Ab5.js";
import {
  p as Jt
} from "./DFbZ7N5D.js";
import Qt from "./BkaYJT2R.js";
import {
  _ as ea
} from "./CkhpGIdL.js";
import ta from "./BSLaN7Kk.js";
import aa from "./C4ukvIDm.js";
import ra from "./Li5BTTQl.js";
import $t from "./CEhZRjgH.js";
import na from "./DqLUb6vT.js";
import oa from "./BP6h3vKQ.js";
import sa from "./BYvkOuQo.js";
const la = pe({
    __name: "CloseBtn",
    props: {
      color: {
        default: "tertiary"
      },
      theme: {
        default: "grey"
      }
    },
    emits: ["close"],
    setup(t, {
      emit: r
    }) {
      const e = t,
        a = r,
        n = T("large"),
        l = T("lMedium");

      function i() {
        a("close")
      }
      return _t(c => {
        const f = c === "desktop",
          u = c === "mobile";
        n.value = u ? "medium" : "large", l.value = f ? "lMedium" : u ? "sMedium" : "medium"
      }, "device"), (c, f) => {
        const u = ht,
          g = He;
        return O(), D(g, {
          class: F(c.$style.CloseBtn),
          size: s(n),
          theme: e.theme,
          color: e.color,
          equal: "",
          "aria-label": "Закрыть",
          onClick: i
        }, {
          default: ie(() => [oe(u, {
            class: F(c.$style.icon),
            size: s(l),
            name: "close"
          }, null, 8, ["class", "size"])]),
          _: 1
        }, 8, ["class", "size", "theme", "color"])
      }
    }
  }),
  ia = "_CloseBtn_19zgd_15",
  ca = {
    CloseBtn: ia
  },
  ua = {
    $style: ca
  },
  vt = fe(la, [
    ["__cssModules", ua]
  ]);
var _ = (t => (t.callback = "callback", t.booking = "booking", t.signUpOffice = "sign_up_office", t.subscribe = "subscribe", t.mortgage = "mortgage", t
  .tradeIn = "trade_in", t.sendResume = "send_resume", t.tourOfTheProject = "tour_of_the_project", t.cooperation = "cooperation", t.siteRaiting =
  "site_raiting", t.contactingUs = "contacting_us", t.careerSpecialist = "career_specialist", t.careerStudent = "career_student", t.referral = "referral", t
  .landPlot = "land_plot", t.tourSignUp = "tour_sign_up", t))(_ || {});
const da = 'Соглашаюсь на <a href="/privacy/" target="_blank">Обработку персональных данных</a>',
  ma = 'Соглашаюсь на <a href="/mailing/" target="_blank">Получение рекламно-информационных рассылок</a>';

function et(t, r) {
  var e = Object.keys(t);
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(t);
    r && (a = a.filter(function(n) {
      return Object.getOwnPropertyDescriptor(t, n).enumerable
    })), e.push.apply(e, a)
  }
  return e
}

function Ce(t) {
  for (var r = 1; r < arguments.length; r++) {
    var e = arguments[r] != null ? arguments[r] : {};
    r % 2 ? et(Object(e), !0).forEach(function(a) {
      pa(t, a, e[a])
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(e)) : et(Object(e)).forEach(function(a) {
      Object.defineProperty(t, a, Object.getOwnPropertyDescriptor(e, a))
    })
  }
  return t
}

function pa(t, r, e) {
  return r in t ? Object.defineProperty(t, r, {
    value: e,
    enumerable: !0,
    configurable: !0,
    writable: !0
  }) : t[r] = e, t
}

function ke(t) {
  return typeof t == "function"
}

function Ne(t) {
  return t !== null && typeof t == "object" && !Array.isArray(t)
}

function Ve(t) {
  return ke(t.$validator) ? Ce({}, t) : {
    $validator: t
  }
}

function bt(t) {
  return typeof t == "object" ? t.$valid : t
}

function St(t) {
  return t.$validator || t
}

function fa(t, r) {
  if (!Ne(t)) throw new Error(`[@vuelidate/validators]: First parameter to "withParams" should be an object, provided ${typeof t}`);
  if (!Ne(r) && !ke(r)) throw new Error("[@vuelidate/validators]: Validator must be a function or object with $validator parameter");
  const e = Ve(r);
  return e.$params = Ce(Ce({}, e.$params || {}), t), e
}

function ga(t, r) {
  if (!ke(t) && typeof s(t) != "string") throw new Error(
    `[@vuelidate/validators]: First parameter to "withMessage" should be string or a function returning a string, provided ${typeof t}`);
  if (!Ne(r) && !ke(r)) throw new Error("[@vuelidate/validators]: Validator must be a function or object with $validator parameter");
  const e = Ve(r);
  return e.$message = t, e
}

function _a(t) {
  let r = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : [];
  const e = Ve(t);
  return Ce(Ce({}, e), {}, {
    $async: !0,
    $watchTargets: r
  })
}

function ha(t) {
  return {
    $validator(r) {
      for (var e = arguments.length, a = new Array(e > 1 ? e - 1 : 0), n = 1; n < e; n++) a[n - 1] = arguments[n];
      return s(r).reduce((l, i, c) => {
        const f = Object.entries(i).reduce((u, g) => {
          let [$, v] = g;
          const b = t[$] || {},
            o = Object.entries(b).reduce((p, h) => {
              let [M, L] = h;
              const R = St(L).call(this, v, i, c, ...a),
                N = bt(R);
              if (p.$data[M] = R, p.$data.$invalid = !N || !!p.$data.$invalid, p.$data.$error = p.$data.$invalid, !N) {
                let k = L.$message || "";
                const X = L.$params || {};
                typeof k == "function" && (k = k({
                  $pending: !1,
                  $invalid: !N,
                  $params: X,
                  $model: v,
                  $response: R
                })), p.$errors.push({
                  $property: $,
                  $message: k,
                  $params: X,
                  $response: R,
                  $model: v,
                  $pending: !1,
                  $validator: M
                })
              }
              return {
                $valid: p.$valid && N,
                $data: p.$data,
                $errors: p.$errors
              }
            }, {
              $valid: !0,
              $data: {},
              $errors: []
            });
          return u.$data[$] = o.$data, u.$errors[$] = o.$errors, {
            $valid: u.$valid && o.$valid,
            $data: u.$data,
            $errors: u.$errors
          }
        }, {
          $valid: !0,
          $data: {},
          $errors: {}
        });
        return {
          $valid: l.$valid && f.$valid,
          $data: l.$data.concat(f.$data),
          $errors: l.$errors.concat(f.$errors)
        }
      }, {
        $valid: !0,
        $data: [],
        $errors: []
      })
    },
    $message: r => {
      let {
        $response: e
      } = r;
      return e ? e.$errors.map(a => Object.values(a).map(n => n.map(l => l.$message)).reduce((n, l) => n.concat(l), [])) : []
    }
  }
}
const Ee = t => {
    if (t = s(t), Array.isArray(t)) return !!t.length;
    if (t == null) return !1;
    if (t === !1) return !0;
    if (t instanceof Date) return !isNaN(t.getTime());
    if (typeof t == "object") {
      for (let r in t) return !0;
      return !1
    }
    return !!String(t).length
  },
  Ke = t => (t = s(t), Array.isArray(t) ? t.length : typeof t == "object" ? Object.keys(t).length : String(t).length);

function ge() {
  for (var t = arguments.length, r = new Array(t), e = 0; e < t; e++) r[e] = arguments[e];
  return a => (a = s(a), !Ee(a) || r.every(n => (n.lastIndex = 0, n.test(a))))
}
var K = Object.freeze({
  __proto__: null,
  forEach: ha,
  len: Ke,
  normalizeValidatorObject: Ve,
  regex: ge,
  req: Ee,
  unwrap: s,
  unwrapNormalizedValidator: St,
  unwrapValidatorResponse: bt,
  withAsync: _a,
  withMessage: ga,
  withParams: fa
});
ge(/^[a-zA-Z]*$/);
ge(/^[a-zA-Z0-9]*$/);
ge(/^\d*(\.\d+)?$/);
const ya =
  /^(?:[A-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[A-z0-9!#$%&'*+/=?^_`{|}~-]+)*|"(?:[\x01-\x08\x0b\x0c\x0e-\x1f\x21\x23-\x5b\x5d-\x7f]|[\x01-\x09\x0b\x0c\x0e-\x7f])*")@(?:(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z0-9]{2,}(?:[a-z0-9-]*[a-z0-9])?|\[(?:(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.){3}(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?|[a-z0-9-]*[a-z0-9]:(?:[\x01-\x08\x0b\x0c\x0e-\x1f\x21-\x5a\x53-\x7f]|\\[\x01-\x09\x0b\x0c\x0e-\x7f])+)\])$/i;
var $a = ge(ya),
  _e = {
    $validator: $a,
    $message: "Value is not a valid email address",
    $params: {
      type: "email"
    }
  };

function va(t) {
  return r => !Ee(r) || Ke(r) <= s(t)
}

function W(t) {
  return {
    $validator: va(t),
    $message: r => {
      let {
        $params: e
      } = r;
      return `The maximum length allowed is ${e.max}`
    },
    $params: {
      max: t,
      type: "maxLength"
    }
  }
}

function ba(t) {
  return r => !Ee(r) || Ke(r) >= s(t)
}

function Sa(t) {
  return {
    $validator: ba(t),
    $message: r => {
      let {
        $params: e
      } = r;
      return `This field should be at least ${e.min} characters long`
    },
    $params: {
      min: t,
      type: "minLength"
    }
  }
}

function xa(t) {
  return typeof t == "string" && (t = t.trim()), Ee(t)
}
var S = {
  $validator: xa,
  $message: "Value is required",
  $params: {
    type: "required"
  }
};

function Ea(t) {
  return r => s(r) === s(t)
}

function Oa(t) {
  let r = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : "other";
  return {
    $validator: Ea(t),
    $message: e => `The value must be equal to the ${r} value`,
    $params: {
      equalTo: t,
      otherName: r,
      type: "sameAs"
    }
  }
}
const Ra =
  /^(?:(?:(?:https?|ftp):)?\/\/)(?:\S+(?::\S*)?@)?(?:(?!(?:10|127)(?:\.\d{1,3}){3})(?!(?:169\.254|192\.168)(?:\.\d{1,3}){2})(?!172\.(?:1[6-9]|2\d|3[0-1])(?:\.\d{1,3}){2})(?:[1-9]\d?|1\d\d|2[01]\d|22[0-3])(?:\.(?:1?\d{1,2}|2[0-4]\d|25[0-5])){2}(?:\.(?:[1-9]\d?|1\d\d|2[0-4]\d|25[0-4]))|(?:(?:[a-z0-9\u00a1-\uffff][a-z0-9\u00a1-\uffff_-]{0,62})?[a-z0-9\u00a1-\uffff]\.)+(?:[a-z\u00a1-\uffff]{2,}\.?))(?::\d{2,5})?(?:[/?#]\S*)?$/i;
var Fa = ge(Ra),
  xt = {
    $validator: Fa,
    $message: "The value is not a valid URL address",
    $params: {
      type: "url"
    }
  };

function Ca(t) {
  return r => !Ee(r) || (!/\s/.test(r) || r instanceof Date) && +r >= +s(t)
}

function wa(t) {
  return {
    $validator: Ca(t),
    $message: r => {
      let {
        $params: e
      } = r;
      return `The minimum value allowed is ${e.min}`
    },
    $params: {
      min: t,
      type: "minValue"
    }
  }
}
var Ta = ge(/(^[0-9]*$)|(^-[0-9]+$)/),
  Ma = {
    $validator: Ta,
    $message: "Value is not an integer",
    $params: {
      type: "integer"
    }
  };
ge(/^[-]?\d*(\.\d+)?$/);

function Y(t, r) {
  const e = {
    ...r.state,
    request_type: t
  };
  return {
    ...r,
    state: e
  }
}
const $e = K.withMessage("Необходимо согласие на обработку персональных данных", Oa(!0)),
  ye = K.withMessage("Используйте только кириллицу", K.regex(/^[а-яё\s-]+$/iu)),
  Pa = K.withMessage("ИНН должен состоять из 10 цифр для юр. лица и из 12 цифр ― для физ. лица", t => K.req(t) ? /^(?:\d{10}|\d{12})$/.test(String(t).trim()) :
    !0),
  ja = K.withMessage("Кадастровый номер должен быть в формате АА:ВВ:CCCCCCC:КК, например 77:01:0001001:1234", t => K.req(t) ? /^\d{2}:\d{2}:\d{6,7}:\d{1,7}$/
    .test(String(t).trim()) : !0),
  ka = K.withMessage("Введите положительное число, например 1250.5", t => {
    if (!K.req(t)) return !0;
    const r = String(t).trim().replace(",", ".");
    return /^\d+(\.\d+)?$/.test(r) && Number(r) > 0
  }),
  Ba = K.withMessage("Укажите площадь числом, например 34.5", K.regex(/^\d{1,5}(?:\.\d{1,2})?$/));

function io(t, r, e) {
  const [a = "", ...n] = t.replace(/,/g, ".").replace(/[^\d.]/g, "").split("."), l = a.slice(0, r);
  return n.length ? `${l}.${n.join("").slice(0,e)}` : l
}
const xe = t => K.withMessage(`Мин. количество символов — ${t}`, Sa(t)),
  Aa = K.withMessage("Необходимо поставить оценку", t => {
    if (t == null || t === "") return !1;
    const r = typeof t == "number" ? t : Number(String(t).trim());
    return Number.isFinite(r) && !Number.isNaN(r) && r !== 0
  });

function La(t, r) {
  const e = new FormData;
  return Object.entries(r).forEach(([a, n]) => {
    n !== null && (Array.isArray(n) ? n.forEach(l => e.append(a, l)) : n instanceof File || n instanceof Blob ? e.append(a, n) : typeof n == "object" ? e
      .append(a, JSON.stringify(n)) : e.append(a, String(n)))
  }), t && e.append("yandex_token", t), e.append("from_page", window.location.href), e
}

function Te(t, r) {
  return typeof t == "function" ? t(r ?? "") : t
}

function tt(t, r) {
  const e = t.request_type?.find(a => a.value === r)?.label;
  return e ? t.topic?.find(a => a.label === e)?.value ?? null : null
}

function qe(t) {
  const r = t.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (r) {
    const [, a, n, l] = r;
    return {
      year: Number(a),
      month: Number(n),
      day: Number(l)
    }
  }
  const e = t.match(/^(\d{2})\.(\d{2})\.(\d{4})$/);
  if (e) {
    const [, a, n, l] = e;
    return {
      year: Number(l),
      month: Number(n),
      day: Number(a)
    }
  }
  return null
}

function Va(t) {
  const r = t.match(/^(\d{2}):(\d{2})(?::(\d{2}))?$/);
  if (!r) return null;
  const [, e, a, n] = r;
  return {
    hour: Number(e),
    minute: Number(a),
    second: Number(n ?? "0")
  }
}

function Ia(...t) {
  return t.every(r => !Number.isNaN(r))
}

function Da(t, r) {
  const e = String(t ?? "").trim(),
    a = String(r ?? "").trim();
  if (!e || !a) return "";
  const n = qe(e),
    l = Va(a);
  if (!n || !l) return "";
  const {
    year: i,
    month: c,
    day: f
  } = n, {
    hour: u,
    minute: g,
    second: $
  } = l;
  if (!Ia(i, c, f, u, g, $)) return "";
  const v = new Date(Date.UTC(i, c - 1, f, u, g, $, 0));
  return Number.isNaN(v.getTime()) ? "" : v.toISOString()
}
const at = ["января", "февраля", "марта", "апреля", "мая", "июня", "июля", "августа", "сентября", "октября", "ноября", "декабря"];

function Ua(t, r) {
  const e = qe(t),
    a = qe(r) ?? e;
  if (!e || !a) return "";
  const n = at[e.month - 1],
    l = at[a.month - 1];
  return !n || !l ? "" : e.year !== a.year ? `${e.day} ${n} ${e.year} г. – ${a.day} ${l} ${a.year} г.` : e.month !== a.month ?
    `${e.day} ${n} – ${a.day} ${l} ${a.year} г.` : `${e.day===a.day?`${e.day}`:`${e.day}–${a.day}`} ${l} ${a.year} г.`
}
const Na = wt("common", function() {
    const t = T(null),
      r = T(null),
      e = T(null),
      a = T(""),
      n = T(null);
    let l = null,
      i = null,
      c = null,
      f = null;
    async function u() {
      if (l) return l;
      if (t.value) return;
      const {
        $fetchData: o
      } = Re();
      l = (async () => {
        try {
          const p = await o.requests.getSpecs();
          p.length && (t.value = Jt(p))
        } catch (p) {
          console.warn("[useCommonStore/fetchRequestSpecs] GET request failed: ", p)
        }
      })();
      try {
        await l
      } finally {
        l = null
      }
    }
    async function g(o = !1) {
      if (i) return i;
      if (!o && n.value?.length) return;
      const {
        $fetchData: p
      } = Re();
      i = (async () => {
        try {
          const h = await p.officeAppointmentModule.getData();
          h.length && (n.value = h)
        } catch (h) {
          console.warn("[useCommonStore/fetchOfficeAppointment] GET request failed: ", h)
        }
      })();
      try {
        await i
      } finally {
        i = null
      }
    }
    async function $() {
      if (c) return c;
      if (r.value) return;
      const {
        $fetchData: o
      } = Re();
      c = (async () => {
        try {
          const p = await o.contactsInfo.getData();
          p.length && (r.value = p[0], a.value = p?.[0]?.phone)
        } catch (p) {
          console.warn("[useCommonStore/fetchContactsInfo] GET request failed: ", p)
        }
      })();
      try {
        await c
      } finally {
        c = null
      }
    }
    async function v() {
      if (f) return f;
      if (e.value) return;
      const {
        $fetchData: o
      } = Re();
      f = (async () => {
        try {
          const p = await o.promotionSettings.getData();
          p && (e.value = p)
        } catch (p) {
          console.warn("[useCommonStore/fetchPromotionSettings] GET request failed: ", p)
        }
      })();
      try {
        await f
      } finally {
        f = null
      }
    }

    function b(o) {
      a.value = o
    }
    return {
      contactsInfo: r,
      specsRequest: t,
      promotionSettings: e,
      phoneCallTouch: a,
      officeAppointment: n,
      fetchRequestSpecs: u,
      fetchOfficeAppointment: g,
      fetchContactsInfo: $,
      fetchPromotionSettings: v,
      setPhoneCallTouch: b
    }
  }),
  we = t => t.replace(/\D/g, "").length === 11;
var re = (t => (t.success = "success", t.error = "error", t))(re || {});
const Z = "Отправить",
  co = "Реферальная программа",
  J = {
    title: "Техническая ошибка",
    description: "Извините, произошла ошибка на стороне сервера. Пожалуйста, попробуйте отправить заявку ещё раз.",
    action: "Попробовать ещё раз"
  },
  qa = 409,
  rt = {
    title: "Ошибка",
    description: "Данное время уже занято. Пожалуйста, выберите другое время"
  },
  za = {
    [re.error]: "/images/form/error.png",
    [re.success]: "/images/form/success.png"
  },
  Ha = {
    required: "Поле должно быть заполнено",
    cyrillic: "Используйте только кириллицу",
    phone: "Некорректный формат",
    email: "Email должен быть в формате ex@info.com",
    areaDecimal: "Укажите площадь числом, например 34.5",
    url: "Введите правильный URL."
  },
  de = {
    name: {
      required: S,
      minLength: xe(2),
      maxLength: W(50),
      cyrillic: ye
    },
    phone: {
      required: S,
      phone: we
    },
    agreement: {
      mustBeTrue: $e
    }
  },
  Ga = {
    project: {
      required: S
    }
  },
  Wa = {
    address: {
      required: S,
      maxLength: W(250)
    },
    floor: {
      required: S
    },
    area: {
      required: S,
      areaDecimal: Ba
    },
    rooms: {
      required: S
    },
    apartment_condition: {
      required: S
    },
    text: {
      maxLength: W(1e3)
    },
    files: {}
  },
  uo = {
    contacts_type: {
      required: S
    }
  },
  Ka = {
    email: {
      required: S,
      email: _e
    },
    text: {
      required: S,
      maxLength: W(1e3)
    },
    resume: {
      required: S
    }
  },
  Xa = {
    inn_company: {
      required: S,
      innStrict: Pa
    },
    email: {
      required: S,
      email: _e
    },
    company_name: {
      required: S
    },
    position_on_company: {
      required: S
    },
    text: {
      required: S,
      maxLength: W(1e3)
    },
    commercial_offer: {
      required: S
    }
  },
  Ya = {
    telegram: {
      required: S
    },
    email: {
      required: S,
      email: _e
    },
    text: {
      maxLength: W(1e3)
    },
    resume: {},
    resume_link: {
      url: xt
    }
  },
  Za = {
    age: {
      required: S
    },
    city_name: {
      required: S
    },
    telegram: {
      required: S
    },
    email: {
      required: S,
      email: _e
    },
    graduation_year: {},
    study_format: {
      required: S
    },
    text: {
      required: S,
      maxLength: W(1e3)
    },
    resume: {},
    resume_link: {
      url: xt
    }
  },
  nt = 5,
  ot = 10,
  Ja = 1e3,
  st = {
    required: S,
    minLength: xe(2),
    maxLength: W(40),
    cyrillic: ye
  },
  Qa = {
    first_name: st,
    last_name: st,
    patronymic: {
      maxLength: W(40),
      cyrillic: ye
    },
    applicant_type: {
      required: S
    },
    phone: {
      required: S,
      phone: we
    },
    email: {
      required: S,
      email: _e
    },
    region: {
      required: S
    },
    cadastral_number: {
      required: S,
      cadastralNumber: ja
    },
    land_plot_name: {
      required: S,
      maxLength: W(255)
    },
    land_plot_area: {
      required: S,
      positiveDecimal: ka
    },
    files: {},
    text: {
      maxLength: W(Ja)
    },
    agreement: {
      mustBeTrue: $e
    }
  },
  er = {
    text: {
      maxLength: W(1e3)
    },
    stars: {
      required: Aa
    },
    agreement: {
      mustBeTrue: $e
    }
  },
  tr = {
    email: {
      required: S,
      email: _e
    },
    agreement: {
      mustBeTrue: $e
    }
  },
  ar = {
    name: {
      required: S,
      minLength: xe(2),
      maxLength: W(50),
      cyrillic: ye
    },
    email: {
      required: S,
      email: _e
    },
    text: {
      required: S,
      maxLength: W(1e3)
    },
    agreement: {
      mustBeTrue: $e
    }
  },
  rr = {
    name: {
      required: S,
      minLength: xe(2),
      maxLength: W(50),
      cyrillic: ye
    },
    phone: {
      required: S,
      phone: we
    },
    agreement: {
      mustBeTrue: $e
    },
    office_id: {
      required: S
    },
    date: {
      required: S
    },
    time: {
      required: S
    }
  },
  nr = {
    name: {
      required: S,
      minLength: xe(2),
      maxLength: W(150),
      cyrillic: ye
    },
    phone: {
      required: S,
      phone: we
    },
    city: {
      required: S
    },
    referrer_name: {
      required: S,
      minLength: xe(2),
      maxLength: W(150),
      cyrillic: ye
    },
    referrer_phone: {
      required: S,
      phone: we
    },
    referrer_address: {
      required: S,
      maxLength: W(250)
    },
    agreement: {
      mustBeTrue: $e
    }
  },
  or = {
    email: {
      required: S,
      email: _e
    },
    contacts_type: {
      required: S
    },
    tour: {
      selected: K.withMessage("Необходимо выбрать тур", S)
    },
    tariff: {
      selected: K.withMessage("Необходимо выбрать тариф", S)
    },
    tickets_count: {
      required: S,
      integer: K.withMessage("Укажите целое число", Ma),
      minValue: K.withMessage("Минимум 1 билет", wa(1))
    }
  },
  Et = [_.callback, _.tourSignUp],
  y = {
    name: {
      type: "text",
      name: "name",
      placeholder: "Имя",
      required: !0
    },
    companyName: {
      type: "text",
      name: "company_name",
      placeholder: "Название компании",
      required: !0
    },
    innCompany: {
      type: "text",
      name: "inn_company",
      placeholder: "ИНН компании",
      maxlength: 12,
      inputmode: "numeric",
      required: !0
    },
    positionOnCompany: {
      type: "text",
      name: "position_on_company",
      placeholder: "Ваша должность",
      required: !0
    },
    phone: {
      type: "phone",
      name: "phone",
      placeholder: "Телефон",
      mask: "phone",
      required: !0
    },
    email: {
      type: "email",
      name: "email",
      placeholder: "Email",
      autocompleteName: "email",
      required: !0
    },
    text: {
      type: "textarea",
      name: "text",
      placeholder: "Расскажите нам о себе и своем опыте",
      required: !0
    },
    resume: {
      type: "resume",
      name: "resume",
      maxLength: 1,
      placeholder: "Выберите файл резюме в формате <br> .jpg, .png, .pdf до 10 МБайт",
      typeFiles: ["application/pdf", "image/png", "image/jpeg"],
      required: !0
    },
    project: {
      type: "project",
      name: "project",
      label: "Проект",
      placeholder: "Не выбран",
      reset: "",
      required: !0
    },
    date: {
      type: "date",
      name: "date",
      label: "Дата",
      placeholder: "ДД.ММ.ГГГГ",
      reset: "",
      required: !0
    },
    office: {
      type: "office",
      name: "office_id",
      label: "Офис продаж",
      placeholder: "Не выбран",
      reset: "",
      required: !0
    },
    tour: {
      type: "tour",
      name: "tour",
      label: "Тур",
      placeholder: "Не выбран",
      reset: "",
      required: !0
    },
    tariff: {
      type: "tariff",
      name: "tariff",
      label: "Тариф",
      placeholder: "Не выбран",
      reset: "",
      required: !0
    },
    ticketsCount: {
      type: "text",
      name: "tickets_count",
      placeholder: "Количество билетов",
      inputmode: "numeric",
      maxlength: 3,
      required: !0
    },
    time: {
      type: "time",
      name: "time",
      label: "Время",
      placeholder: "00:00",
      reset: "",
      required: !0
    },
    telegram: {
      type: "text",
      name: "telegram",
      placeholder: "Телеграм @username",
      required: !0
    },
    resumeSource: {
      type: "resume-source",
      name: "resume",
      label: "Резюме",
      file: {
        type: "resume",
        name: "resume",
        maxLength: 1,
        placeholder: "Выберите файл резюме в формате <br> .jpg, .png, .pdf до 10 МБайт",
        typeFiles: ["application/pdf", "image/png", "image/jpeg"]
      },
      link: {
        type: "text",
        name: "resume_link",
        placeholder: "Ссылка на резюме"
      }
    }
  },
  lt = {
    title: "Анкета отправлена",
    description: t =>
      `Благодарим за интерес к сотрудничеству! <br> Рассмотрим вашу заявку в ближайшее время и вернёмся с ответом, который отправим на эл. почту <span>${t}</span>`
  },
  sr = {
    [_.careerSpecialist]: Y(_.careerSpecialist, {
      name: "BaseFormModal",
      state: {
        name: "",
        phone: "",
        telegram: "",
        email: "",
        desired_position: "",
        resume: null,
        resume_link: "",
        text: "",
        topic: null,
        agreement: !1
      },
      rules: {
        ...de,
        ...Ya
      },
      staticFieldsProps: {
        name: {
          ...y.name,
          placeholder: "ФИО"
        },
        phone: {
          ...y.phone
        },
        telegram: {
          ...y.telegram
        },
        email: {
          ...y.email
        },
        desired_position: {
          type: "text",
          name: "desired_position",
          placeholder: "Интересующая должность"
        },
        resume: {
          ...y.resumeSource
        },
        text: {
          ...y.text,
          placeholder: "Сопроводительное письмо",
          required: !1
        }
      },
      default: {
        title: "Анкета для специалистов",
        action: Z
      },
      success: lt,
      error: J
    }),
    [_.careerStudent]: Y(_.careerStudent, {
      name: "BaseFormModal",
      state: {
        name: "",
        age: "",
        city_name: "",
        phone: "",
        telegram: "",
        email: "",
        education_organization: "",
        specialty: "",
        graduation_year: "",
        study_format: null,
        development_direction: "",
        text: "",
        resume: null,
        resume_link: "",
        topic: null,
        agreement: !1
      },
      rules: {
        ...de,
        ...Za
      },
      staticFieldsProps: {
        name: {
          ...y.name,
          placeholder: "Фамилия и имя"
        },
        age: {
          type: "text",
          name: "age",
          placeholder: "Возраст",
          maxlength: 3,
          inputmode: "numeric",
          required: !0
        },
        city_name: {
          type: "text",
          name: "city_name",
          placeholder: "Город",
          required: !0
        },
        phone: {
          ...y.phone
        },
        telegram: {
          ...y.telegram
        },
        email: {
          ...y.email
        },
        education_organization: {
          type: "text",
          name: "education_organization",
          placeholder: "Образовательная организация"
        },
        specialty: {
          type: "text",
          name: "specialty",
          placeholder: "Специальность"
        },
        graduation_year: {
          type: "text",
          name: "graduation_year",
          placeholder: "Год окончания обучения",
          maxlength: 4,
          inputmode: "numeric"
        },
        study_format: {
          type: "select",
          name: "study_format",
          label: "Формат",
          placeholder: "Выбери формат программы",
          reset: "",
          required: !0
        },
        development_direction: {
          type: "text",
          name: "development_direction",
          placeholder: "В каком направлении тебе интересно развиваться?",
          mobilePlaceholder: "Направление развития"
        },
        text: {
          ...y.text,
          placeholder: "Что нам стоит знать о тебе?"
        },
        resume: {
          ...y.resumeSource
        }
      },
      default: {
        title: "Анкета для студентов",
        action: Z
      },
      success: lt,
      error: J
    })
  },
  lr = {
    [_.callback]: Y(_.callback, {
      name: "BaseFormModal",
      state: {
        name: "",
        phone: "",
        topic: null,
        project: null,
        agreement: !1,
        mailing: !1,
        contacts_type: [],
        text: ""
      },
      rules: de,
      staticFieldsProps: {
        name: {
          ...y.name
        },
        phone: {
          ...y.phone
        }
      },
      default: {
        title: "Заказать консультацию",
        description: "Служба поддержки работает <br> ежедневно с 9:00 до 21:00",
        action: Z
      },
      success: {
        title: "Заявка отправлена",
        description: t => `Ваша заявка на номер <span>${t}</span> успешно отправлена. Скоро позвоним и ответим на все ваши вопросы.`
      },
      error: J
    }),
    [_.tradeIn]: Y(_.tradeIn, {
      name: "BaseFormModal",
      state: {
        name: "",
        phone: "",
        address: "",
        floor: "",
        area: "",
        rooms: "studio",
        apartment_condition: null,
        text: "",
        files: [],
        topic: null,
        agreement: !1
      },
      rules: {
        ...de,
        ...Wa
      },
      staticFieldsProps: {
        name: {
          ...y.name
        },
        phone: {
          ...y.phone
        },
        address: {
          name: "address",
          placeholder: "Адрес",
          required: !0
        },
        floor: {
          name: "floor",
          placeholder: "Этаж",
          mask: "number",
          maxlength: 3,
          required: !0
        },
        area: {
          name: "area",
          placeholder: "Общая площадь, м²",
          inputmode: "decimal",
          required: !0
        },
        rooms: {
          name: "rooms",
          label: "Количество комнат",
          required: !0
        },
        apartment_condition: {
          name: "apartment_condition",
          label: "Состояние квартиры",
          placeholder: "Не выбрано",
          required: !0
        },
        text: {
          name: "text",
          placeholder: "Дополнительный комментарий"
        },
        files: {
          name: "files",
          placeholder: "Загрузите до 5-ти файлов <br>в формате.jpg,.png,.pdf до 10 МБайт каждый",
          maxFilesCount: 5,
          maxFileSize: 10485760,
          maxSizeErrorText: "Размер файла не должен превышать",
          fileTypes: ["image/jpeg", "image/png", "application/pdf"],
          fileTypeError: "Принимаются только файлы .jpg, .png, .pdf"
        }
      },
      default: {
        title: "Оценить квартиру",
        description: "Вы потратите всего 5 минут, а результат отправим в течение 2-х рабочих дней по номеру телефона",
        action: Z
      },
      success: {
        title: "Заявка отправлена",
        description: t => `Рассмотрим Вашу заявку в ближайшее время и пришлём результат оценки в SMS-сообщении на номер <span>${t}</span>.`
      },
      error: J
    }),
    [_.sendResume]: Y(_.sendResume, {
      name: "BaseFormModal",
      state: {
        name: "",
        phone: "",
        email: "",
        text: "",
        topic: null,
        agreement: !1,
        resume: null
      },
      rules: {
        ...de,
        ...Ka
      },
      staticFieldsProps: {
        name: {
          ...y.name
        },
        phone: {
          ...y.phone
        },
        email: {
          ...y.email
        },
        resume: {
          ...y.resume
        },
        text: {
          ...y.text
        }
      },
      default: {
        title: "Отправить резюме",
        action: Z
      },
      success: {
        title: "Резюме отправлено",
        description: t =>
          `Благодарим за интерес к работе в нашей компании! Будем рассматривать резюме около пяти рабочих дней и позвоним по вашему номеру <span>${t}</span>, чтобы сообщить решение.`
      },
      error: J
    }),
    [_.tourOfTheProject]: Y(_.tourOfTheProject, {
      name: "BaseFormModal",
      state: {
        name: "",
        phone: "",
        project: null,
        topic: null,
        agreement: !1,
        mailing: !1
      },
      rules: {
        ...de,
        ...Ga
      },
      staticFieldsProps: {
        name: {
          ...y.name
        },
        phone: {
          ...y.phone
        },
        project: {
          ...y.project
        }
      },
      default: {
        title: "Записаться на экскурсию",
        description: "Проведём экскурсию по готовым домам и кварталам, где расскажем о преимуществах жизни в наших проектах",
        action: Z
      },
      success: {
        title: "Заявка отправлена",
        description: t => `Ваша заявка на экскурсию в <span>${t}</span> успешно отправлена. Скоро позвоним вам, чтобы подтвердить визит.`
      },
      error: J
    }),
    [_.cooperation]: Y(_.cooperation, {
      name: "BaseFormModal",
      state: {
        name: "",
        phone: "",
        email: "",
        company_name: "",
        inn_company: "",
        position_on_company: "",
        investment_variant: null,
        text: "",
        commercial_offer: null,
        topic: null,
        agreement: !1
      },
      rules: {
        ...de,
        ...Xa
      },
      staticFieldsProps: {
        name: {
          ...y.name
        },
        phone: {
          ...y.phone
        },
        email: {
          ...y.email
        },
        company_name: {
          ...y.companyName
        },
        inn_company: {
          ...y.innCompany
        },
        position_on_company: {
          ...y.positionOnCompany
        },
        investment_variant: {
          type: "select",
          name: "investment_variant",
          label: "Вариант инвестирования",
          placeholder: "Не выбран",
          isExtra: !0
        },
        commercial_offer: {
          ...y.resume,
          name: "commercial_offer",
          placeholder: "Выберите файл коммерческого предложения в формате\u2028.jpg, .png, .pdf до 10 МБайт"
        },
        text: {
          ...y.text,
          placeholder: "Дополнительный комментарий"
        }
      },
      default: {
        title: "Сотрудничать с нами",
        action: Z
      },
      success: {
        title: "Заявка отправлена",
        description: t =>
          `Благодарим за интерес к сотрудничеству! Рассмотрим вашу заявку в ближайшее время и вернёмся с ответом, который отправим на эл. почту <span>${t}</span>.`
      },
      error: J
    }),
    [_.siteRaiting]: Y(_.siteRaiting, {
      name: "BaseFormModal",
      state: {
        text: "",
        stars: null,
        topic: null,
        agreement: !1
      },
      rules: er,
      staticFieldsProps: {
        text: {
          ...y.text,
          placeholder: "Оставьте комментарий, предложение, вопрос или рекомендацию о том, что мы можем улучшить в будущем"
        }
      },
      default: {
        title: "Насколько вам удобно пользоваться нашим сайтом?",
        action: Z
      },
      success: {
        title: "Спасибо за участие в опросе!",
        description: "Это помогает нам улучшать опыт взаимодействия с&nbsp;сайтом и делать его еще удобнее и информативнее."
      },
      error: J
    }),
    [_.subscribe]: Y(_.subscribe, {
      name: "BaseFormModal",
      state: {
        email: "",
        topic: null,
        agreement: !1,
        mailing: !1
      },
      rules: tr,
      staticFieldsProps: {
        email: {
          ...y.email
        }
      },
      default: {
        title: "Подписаться на рассылку",
        description: "Подписывайтесь на нашу рассылку со смыслом",
        action: Z
      },
      success: {
        title: "Подписка на рассылку оформлена",
        description: t => `Спасибо за интерес к нашим новостям! Вы будете получать их на электронную почту <span>${t}</span>.`
      },
      error: J
    }),
    [_.contactingUs]: Y(_.contactingUs, {
      name: "BaseFormModal",
      state: {
        name: "",
        email: "",
        text: "",
        topic: null,
        agreement: !1
      },
      rules: ar,
      staticFieldsProps: {
        name: {
          ...y.name
        },
        email: {
          ...y.email
        },
        text: {
          ...y.text,
          placeholder: "Введите текст своего обращения"
        }
      },
      default: {
        title: "Написать нам",
        action: Z
      },
      success: {
        title: "Обращение отправлено",
        description: t => `Спасибо за ваше обращение. Рассмотрим его в скором времени и направим ответ на вашу почту <span>${t}</span>.`
      },
      error: J
    }),
    [_.signUpOffice]: Y(_.signUpOffice, {
      name: "BaseFormModal",
      state: {
        name: "",
        phone: "",
        office_id: "",
        date: "",
        time: ""
      },
      rules: {
        ...rr
      },
      staticFieldsProps: {
        name: {
          ...y.name
        },
        phone: {
          ...y.phone
        },
        office_id: {
          ...y.office
        },
        date: {
          ...y.date
        },
        time: {
          ...y.time
        }
      },
      default: {
        title: "Записаться в офис",
        action: Z
      },
      success: {
        title: "Обращение отправлено",
        description: t => `Заявка на запись в <span>${t}</span> успешно отправлена. Скоро позвоним вам, чтобы подтвердить визит.`
      },
      otpInfo: {
        title: "Введите код из СМС",
        description: "Это нужно для того, чтобы мы смогли подтвердить вашу заявку на посещение офиса"
      },
      error: J
    }),
    [_.mortgage]: Y(_.mortgage, {
      name: "BaseFormModal",
      state: {
        name: "",
        phone: "",
        project: null,
        topic: null,
        agreement: !1,
        mailing: !1,
        contacts_type: [],
        mortgage_type: "",
        initial_payment: null,
        payment_in_month: null,
        rate: null,
        term: null,
        text: ""
      },
      rules: de,
      staticFieldsProps: {
        name: {
          ...y.name
        },
        phone: {
          ...y.phone
        }
      },
      default: {
        title: "Заказать консультацию",
        description: "Служба поддержки работает <br> ежедневно с 9:00 до 21:00",
        action: Z
      },
      success: {
        title: "Заявка отправлена",
        description: t => `Ваша заявка на номер <span>${t}</span> успешно отправлена. Скоро позвоним и ответим на все ваши вопросы.`
      },
      error: J
    }),
    ...sr,
    [_.landPlot]: Y(_.landPlot, {
      name: "BaseFormModal",
      state: {
        first_name: "",
        last_name: "",
        patronymic: "",
        applicant_type: null,
        phone: "",
        email: "",
        region: null,
        cadastral_number: "",
        land_plot_name: "",
        land_plot_area: "",
        files: [],
        text: "",
        topic: null,
        agreement: !1
      },
      rules: Qa,
      staticFieldsProps: {
        first_name: {
          ...y.name,
          name: "first_name"
        },
        last_name: {
          ...y.name,
          name: "last_name",
          placeholder: "Фамилия"
        },
        patronymic: {
          ...y.name,
          name: "patronymic",
          placeholder: "Отчество",
          required: !1
        },
        applicant_type: {
          type: "select",
          name: "applicant_type",
          label: "Тип заявителя",
          placeholder: "Не выбран",
          reset: "",
          isModalTitleLeft: !0,
          isModalOnlyApply: !0,
          required: !0
        },
        phone: {
          ...y.phone
        },
        email: {
          ...y.email
        },
        region: {
          type: "select",
          name: "region",
          label: "Регион",
          placeholder: "Не выбран",
          reset: "",
          isModalTitleLeft: !0,
          required: !0
        },
        cadastral_number: {
          type: "text",
          name: "cadastral_number",
          placeholder: "Кадастровый номер",
          autocomplete: !1,
          required: !0
        },
        land_plot_name: {
          type: "text",
          name: "land_plot_name",
          placeholder: "Наименование участка",
          maxlength: 255,
          autocomplete: !1,
          required: !0
        },
        land_plot_area: {
          type: "text",
          name: "land_plot_area",
          placeholder: "Площадь м²",
          inputmode: "decimal",
          autocomplete: !1,
          required: !0
        },
        files: {
          type: "files",
          name: "files",
          maxFilesCount: nt,
          maxFileSize: ot * 1024 * 1024,
          fileTypes: ["application/pdf", "image/png", "image/jpeg"],
          fileTypeError: "Принимаются только файлы в формате .jpg, .png, .pdf",
          placeholder: `Выберите до ${nt}-ти файлов в формате .jpg, .png, .pdf до ${ot} МБайт каждый`
        },
        text: {
          ...y.text,
          placeholder: "Расскажите об особенностях участка",
          required: !1
        }
      },
      default: {
        title: "Предложить земельный участок",
        action: Z,
        isTitleEllipsis: !0
      },
      success: {
        title: "Предложение отправлено",
        description: "Спасибо! Мы изучим информацию о&nbsp;земельном участке и&nbsp;свяжемся с&nbsp;вами, если предложение соответствует нашим требованиям."
      },
      error: J
    }),
    [_.referral]: Y(_.referral, {
      name: "BaseFormModal",
      state: {
        name: "",
        phone: "",
        city: "",
        referrer_name: "",
        referrer_phone: "",
        referrer_address: "",
        topic: null,
        agreement: !1
      },
      rules: nr,
      staticFieldsProps: {
        name: {
          ...y.name,
          placeholder: "ФИО"
        },
        phone: {
          ...y.phone
        },
        city: {
          type: "select",
          name: "city",
          label: "Ваш город",
          placeholder: "Не выбран",
          required: !0,
          dropdownHeight: "22.4rem"
        },
        referrer_name: {
          ...y.name,
          name: "referrer_name",
          placeholder: "ФИО"
        },
        referrer_phone: {
          ...y.phone,
          name: "referrer_phone"
        },
        referrer_address: {
          type: "text",
          name: "referrer_address",
          placeholder: "Адрес проживания в Железно",
          required: !0
        }
      },
      default: {
        title: "Участвовать в программе",
        action: Z
      },
      success: {
        title: "Заявка отправлена",
        description: t => `Ваша заявка на номер <span>${t}</span> успешно отправлена. Скоро позвоним для подтверждения участия.`
      },
      error: J
    }),
    [_.tourSignUp]: Y(_.tourSignUp, {
      name: "BaseFormModal",
      state: {
        name: "",
        phone: "",
        email: "",
        topic: null,
        contacts_type: [],
        tour: null,
        tariff: null,
        tickets_count: "1",
        agreement: !1
      },
      rules: {
        ...de,
        ...or
      },
      staticFieldsProps: {
        name: {
          ...y.name
        },
        phone: {
          ...y.phone
        },
        email: {
          ...y.email
        },
        tour: {
          ...y.tour
        },
        tariff: {
          ...y.tariff
        },
        tickets_count: {
          ...y.ticketsCount
        }
      },
      default: {
        title: "Записаться на тур",
        action: Z
      },
      success: {
        title: "Заявка отправлена",
        description: t =>
          `Благодарим за ваш интерес к нашим турам. Ваши билеты и всю дополнительную информацию направим на вашу электронную почту <span>${t}</span>.`
      },
      error: J
    })
  };

function ir(t) {
  const r = T(null),
    e = T(!1),
    a = T(!1),
    n = 1;
  let l = 0;

  function i() {
    const g = r.value;
    g && (e.value = g.scrollHeight - g.clientHeight > n)
  }

  function c() {
    const g = r.value;
    g && (a.value = g.scrollTop + g.clientHeight >= g.scrollHeight - n)
  }

  function f() {
    r.value && (l && cancelAnimationFrame(l), l = requestAnimationFrame(() => {
      i(), c(), l = 0
    }))
  }
  async function u() {
    await je(), i(), c()
  }
  return Ge(async () => {
    await je(), i()
  }), We(() => {
    l && cancelAnimationFrame(l)
  }), {
    scrollRef: r,
    hasScroll: e,
    atBottom: a,
    onScroll: f,
    updateHasScroll: i,
    refresh: u
  }
}
const cr = ["innerHTML"],
  ur = pe({
    __name: "AgreementCheckbox",
    props: {
      modelValue: {
        type: Boolean,
        default: !1
      },
      disabled: {
        type: Boolean,
        default: !1
      },
      error: {
        type: Boolean,
        default: !1
      },
      msg: {
        default: ""
      },
      color: {
        default: "primary"
      },
      theme: {
        default: "light"
      },
      name: {
        default: "agreement"
      },
      text: {
        default: da
      }
    },
    emits: ["update:model-value"],
    setup(t, {
      emit: r
    }) {
      const e = t,
        a = Ae(),
        n = r,
        l = E(() => [{
          [a[`_${e.color}`]]: e.color,
          [a._error]: e.error
        }]);
      return (i, c) => {
        const f = Qt,
          u = ea;
        return O(), U("div", {
          class: F([s(a).AgreementCheckbox, s(l)])
        }, [oe(f, {
          name: t.name,
          class: F(s(a).checkbox),
          "model-value": e.modelValue,
          error: e.error,
          color: e.color,
          theme: e.theme,
          disabled: e.disabled,
          "onUpdate:modelValue": c[0] || (c[0] = g => n("update:model-value", g))
        }, {
          default: ie(() => [ee("span", {
            class: F(s(a).agreementText),
            innerHTML: t.text
          }, null, 10, cr)]),
          _: 1
        }, 8, ["name", "class", "model-value", "error", "color", "theme", "disabled"]), oe(u, {
          appear: "",
          disappear: ""
        }, {
          default: ie(() => [e.error ? (O(), U("p", {
            key: 0,
            class: F(s(a).textError)
          }, ne(e.msg), 3)) : Q("", !0)]),
          _: 1
        })], 2)
      }
    }
  }),
  dr = "_AgreementCheckbox_qzqdn_15",
  mr = "__primary_qzqdn_15",
  pr = "__secondary_qzqdn_20",
  fr = "__error_qzqdn_25",
  gr = "_checkbox_qzqdn_25",
  _r = "_agreementText_qzqdn_28",
  hr = "_textError_qzqdn_47",
  yr = {
    AgreementCheckbox: dr,
    _primary: mr,
    _secondary: pr,
    _error: fr,
    checkbox: gr,
    agreementText: _r,
    textError: hr
  },
  $r = {
    $style: yr
  },
  it = fe(ur, [
    ["__cssModules", $r]
  ]),
  vr = globalThis.setInterval,
  br = pe({
    __name: "BaseFormModalBottom",
    props: {
      status: {
        default: null
      },
      action: {
        default: ""
      },
      timeValue: {
        default: 10
      },
      loading: {
        type: Boolean,
        default: !1
      },
      agreementData: {
        default: () => ({})
      },
      agreementMailingData: {
        default: () => ({})
      },
      hasMailingCheckbox: {
        type: Boolean,
        default: !1
      },
      hasTimer: {
        type: Boolean,
        default: !0
      }
    },
    emits: ["click", "close", "update:agreement", "update:mailingAgreement"],
    setup(t, {
      emit: r
    }) {
      const e = t,
        a = r;
      let n = null;
      const l = T(e.timeValue);

      function i() {
        n = vr(() => {
          l.value <= 0 ? (c(), a("close")) : l.value -= 1
        }, 1e3)
      }

      function c() {
        n && (clearInterval(n), n = null, l.value = e.timeValue)
      }
      const f = E(() => {
        const u = l.value % 60;
        return Mt(u)
      });
      return Ge(() => {
        e.status === re.success && e.hasTimer ? i() : c()
      }), Tt(() => {
        c()
      }), (u, g) => {
        const $ = He;
        return O(), U("div", {
          class: F(u.$style.BaseFormBottom)
        }, [e.status === s(re).success ? (O(), U(he, {
          key: 0
        }, [e.hasTimer ? (O(), U("p", {
          key: 0,
          class: F(u.$style.timeText)
        }, [De(ne(s(Ye).AUTO_CLOSE) + " ", 1), ee("span", {
          class: F(u.$style.time)
        }, " 00:" + ne(s(f)) + " " + ne(s(Ye).SECONDS), 3)], 2)) : Q("", !0)], 64)) : (O(), U(he, {
          key: 1
        }, [e.action ? (O(), D($, {
          key: 0,
          loading: e.loading,
          type: e.status ? "button" : "submit",
          size: "large",
          "full-width": "",
          onClick: g[0] || (g[0] = v => a("click"))
        }, {
          default: ie(() => [De(ne(e.action), 1)]),
          _: 1
        }, 8, ["loading", "type"])) : Q("", !0), ee("div", {
          class: F(u.$style.checkbox)
        }, [e.status ? Q("", !0) : (O(), D(it, {
          key: 0,
          "model-value": e.agreementData?.value,
          disabled: e.loading,
          error: !!e.agreementData?.error,
          msg: e.agreementData?.error,
          "onUpdate:modelValue": g[1] || (g[1] = v => a("update:agreement", v))
        }, null, 8, ["model-value", "disabled", "error", "msg"])), !e.status && t.hasMailingCheckbox ? (O(), D(it, {
          key: 1,
          "model-value": e.agreementMailingData?.value,
          disabled: e.loading,
          text: s(ma),
          "onUpdate:modelValue": g[2] || (g[2] = v => a("update:mailingAgreement", v))
        }, null, 8, ["model-value", "disabled", "text"])) : Q("", !0)], 2)], 64))], 2)
      }
    }
  }),
  Sr = "_BaseFormBottom_k2w13_15",
  xr = "_timeText_k2w13_25",
  Er = "_time_k2w13_25",
  Or = "_checkbox_k2w13_49",
  Rr = {
    BaseFormBottom: Sr,
    timeText: xr,
    time: Er,
    checkbox: Or
  },
  Fr = {
    $style: Rr
  },
  Cr = fe(br, [
    ["__cssModules", Fr]
  ]),
  wr = ["innerHTML"],
  Tr = ["innerHTML"],
  Mr = pe({
    __name: "BaseFormModalHeader",
    props: {
      title: {
        default: ""
      },
      description: {
        type: [String, Function],
        default: ""
      },
      action: {
        default: ""
      },
      mobileDescription: {
        default: ""
      },
      isClose: {
        type: Boolean,
        default: !0
      },
      titleWidth: {
        type: Boolean,
        default: !0
      },
      isTitleEllipsis: {
        type: Boolean,
        default: !1
      }
    },
    emits: ["close"],
    setup(t, {
      emit: r
    }) {
      const e = t,
        a = r,
        n = Ae(),
        l = E(() => [{
          [n._maxWidth]: e.titleWidth,
          [n._ellipsis]: e.isTitleEllipsis
        }]);
      return (i, c) => (O(), U("div", {
        class: F([s(n).BaseFormHeader, s(l)])
      }, [ee("div", {
        class: F(s(n).top)
      }, [e.title ? (O(), U("div", {
        key: 0,
        class: F(s(n).title),
        innerHTML: e.title
      }, null, 10, wr)) : Q("", !0), e.isClose ? (O(), D(vt, {
        key: 1,
        class: F(s(n).close),
        theme: "light",
        onClose: c[0] || (c[0] = f => a("close"))
      }, null, 8, ["class"])) : Q("", !0)], 2), e.description ? (O(), U("div", {
        key: 0,
        class: F(s(n).description),
        innerHTML: e.description
      }, null, 10, Tr)) : Q("", !0)], 2))
    }
  }),
  Pr = "_BaseFormHeader_1y8f0_15",
  jr = "__maxWidth_1y8f0_26",
  kr = "_title_1y8f0_26",
  Br = "__ellipsis_1y8f0_34",
  Ar = "_top_1y8f0_42",
  Lr = "_close_1y8f0_61",
  Vr = "_description_1y8f0_93",
  Ir = {
    BaseFormHeader: Pr,
    _maxWidth: jr,
    title: kr,
    _ellipsis: Br,
    top: Ar,
    close: Lr,
    description: Vr
  },
  Dr = {
    $style: Ir
  },
  Ur = fe(Mr, [
    ["__cssModules", Dr]
  ]),
  Nr = pe({
    __name: "BaseFormModalTemplate",
    props: {
      title: {
        default: ""
      },
      description: {
        default: ""
      },
      action: {
        default: ""
      },
      type: {
        default: _.callback
      },
      successData: {
        default: () => ({})
      },
      errorData: {
        default: () => ({})
      },
      agreementData: {
        default: () => ({})
      },
      state: {
        default: () => ({})
      },
      specs: {
        default: () => ({})
      },
      loading: {
        type: Boolean,
        default: !1
      },
      hasMailingCheckbox: {
        type: Boolean
      },
      agreementMailingData: {
        default: () => ({})
      },
      step: {
        default: "form"
      },
      hasTimer: {
        type: Boolean,
        default: !0
      },
      isTitleEllipsis: {
        type: Boolean,
        default: !1
      }
    },
    emits: ["close", "repeat", "update:agreement", "update:mailing-agreement"],
    setup(t, {
      expose: r,
      emit: e
    }) {
      const a = t,
        n = Ae(),
        l = e,
        i = T(null),
        c = T(a.title),
        f = T(a.description),
        u = T(a.action),
        {
          scrollRef: g,
          hasScroll: $,
          atBottom: v,
          onScroll: b,
          updateHasScroll: o
        } = ir();

      function p({
        status: V,
        title: R,
        description: N
      }) {
        const k = V === re.success ? a.successData : a.errorData;
        i.value = V, c.value = R ?? k.title;
        const X = N ?? k.description;
        f.value = h(X), u.value = k.action
      }

      function h(V) {
        const R = a.type,
          N = [_.sendResume, _.callback, _.referral, _.tradeIn],
          k = [_.cooperation, _.subscribe, _.contactingUs, _.careerSpecialist, _.careerStudent, _.tourSignUp];
        if (a.state.phone && N.includes(R)) return Te(V, a.state.phone);
        if (a.state.project && R === _.tourOfTheProject) {
          const X = a.specs.project?.find(C => C.value === a.state.project),
            m = X ? `${X.label} (${X.address})` : "";
          return Te(V, m)
        }
        return a.state.email && k.includes(R) ? Te(V, a.state.email) : Te(V, "")
      }

      function M() {
        i.value === re.error && (i.value = null, c.value = a.title, f.value = a.description, u.value = a.action, l("repeat"))
      }
      const L = E(() => [{
        [n[`_${a.type}`]]: a.type,
        [n._hasScroll]: $.value && !v.value,
        [n._status]: !!i.value,
        [n._noOverflow]: a.type === _.signUpOffice || a.type === _.tourOfTheProject
      }]);
      return Se(() => [a.title, a.description], ([V, R]) => {
        c.value = V, f.value = R
      }), r({
        setStatus: p
      }), (V, R) => {
        const N = kt("resize");
        return O(), D(Pt, {
          name: "fade",
          mode: "out-in"
        }, {
          default: ie(() => [(O(), U("div", {
            key: s(i),
            class: F([s(n).BaseFormTemplate, s(L)])
          }, [jt((O(), U("div", {
            ref_key: "scrollRef",
            ref: g,
            "data-scroll-lock-scrollable": "",
            class: F([s(n).scrollable, "custom-scrollbar"]),
            onScrollPassive: R[1] || (R[1] = (...k) => s(b) && s(b)(...k))
          }, [oe(Ur, {
            title: s(c),
            description: s(f),
            "is-title-ellipsis": a.isTitleEllipsis,
            onClose: R[0] || (R[0] = k => l("close"))
          }, null, 8, ["title", "description", "is-title-ellipsis"]), ee("div", {
            class: F(s(n).content)
          }, [t.step === "otp" ? Me(V.$slots, "otp", {}, void 0, void 0, 0) : s(i) ? Me(V.$slots, "status", {
            status: s(i)
          }, void 0, void 0, 2) : Me(V.$slots, "default", {}, void 0, void 0, 1)], 2)], 34)), [
            [N, s(o)]
          ]), oe(Cr, {
            class: F(s(n).bottom),
            action: s(u),
            status: s(i),
            "agreement-data": a.agreementData,
            loading: a.loading,
            "has-mailing-checkbox": t.hasMailingCheckbox,
            "agreement-mailing-data": t.agreementMailingData,
            "has-timer": a.hasTimer,
            onClose: R[2] || (R[2] = k => l("close")),
            onClick: M,
            "onUpdate:agreement": R[3] || (R[3] = k => l("update:agreement", k)),
            "onUpdate:mailingAgreement": R[4] || (R[4] = k => l("update:mailing-agreement", k))
          }, null, 8, ["class", "action", "status", "agreement-data", "loading", "has-mailing-checkbox", "agreement-mailing-data",
            "has-timer"
          ])], 2))]),
          _: 3
        })
      }
    }
  }),
  qr = "_BaseFormTemplate_1n67b_15",
  zr = "__status_1n67b_22",
  Hr = "__hasScroll_1n67b_26",
  Gr = "_bottom_1n67b_26",
  Wr = "__tour_of_the_project_1n67b_29",
  Kr = "_scrollable_1n67b_29",
  Xr = "__noOverflow_1n67b_48",
  Yr = "_content_1n67b_67",
  Zr = {
    BaseFormTemplate: qr,
    _status: zr,
    _hasScroll: Hr,
    bottom: Gr,
    _tour_of_the_project: Wr,
    scrollable: Kr,
    _noOverflow: Xr,
    content: Yr
  },
  Jr = {
    $style: Zr
  },
  Qr = fe(Nr, [
    ["__cssModules", Jr]
  ]),
  mo = {
    RESUME: "Отправить резюме",
    HH: "hh.ru",
    FORM: "Заполнить анкету"
  },
  po = "Преимущества работы у нас",
  fo = {
    stazher: _.careerStudent,
    spetsialist: _.careerSpecialist
  },
  ct = {
    FILE: "Файл",
    LINK: "Ссылка"
  },
  go = {
    START: 17.4,
    END: 138,
    PERIOD: 61.4
  },
  en = pe({
    __name: "BaseFormModalTourSelect",
    props: {
      field: {},
      options: {},
      modelValue: {
        default: null
      },
      error: {
        type: Boolean,
        default: !1
      },
      msg: {
        default: ""
      },
      disabled: {
        type: Boolean,
        default: !1
      },
      isModal: {
        type: Boolean,
        default: !1
      }
    },
    emits: ["update:model-value"],
    setup(t, {
      emit: r
    }) {
      const e = t,
        a = r;

      function n(l) {
        return e.options.find(i => i.value === l.value)
      }
      return (l, i) => {
        const c = ht,
          f = Bt,
          u = $t;
        return O(), D(u, ae({
          "model-value": e.modelValue,
          specs: e.options,
          error: e.error,
          msg: e.msg,
          disabled: e.disabled
        }, e.field, {
          "mobile-modal": e.isModal,
          "arrow-right": e.isModal,
          "modal-params": {
            title: e.field.label,
            isBack: !0,
            isFooter: !0,
            isOnlyApply: !0
          },
          "is-button-apply-select": "",
          "onUpdate:modelValue": i[1] || (i[1] = g => a("update:model-value", g))
        }), {
          "option-content": ie(({
            option: g
          }) => [ee("span", {
            class: F(l.$style.head)
          }, [ee("span", null, ne(g.label), 1), n(g)?.meta ? (O(), U("span", {
            key: 0,
            class: F(l.$style.meta)
          }, ne(n(g)?.meta), 3)) : Q("", !0), n(g)?.hint ? (O(), D(f, {
            key: 1,
            class: F(l.$style.tooltip),
            text: n(g)?.hint,
            "max-width": "26rem"
          }, {
            activator: ie(() => [ee("span", {
              class: F(l.$style.info),
              onClick: i[0] || (i[0] = yt(() => {}, ["stop"]))
            }, [oe(c, {
              name: "info",
              size: "custom"
            })], 2)]),
            _: 1
          }, 8, ["class", "text"])) : Q("", !0)], 2), n(g)?.hint ? (O(), U("span", {
            key: 0,
            class: F(l.$style.hint)
          }, ne(n(g)?.hint), 3)) : Q("", !0)]),
          _: 1
        }, 16, ["model-value", "specs", "error", "msg", "disabled", "mobile-modal", "arrow-right", "modal-params"])
      }
    }
  }),
  tn = "_head_1ogie_15",
  an = "_meta_1ogie_22",
  rn = "_tooltip_1ogie_26",
  nn = "_info_1ogie_35",
  on = "_hint_1ogie_47",
  sn = {
    head: tn,
    meta: an,
    tooltip: rn,
    info: nn,
    hint: on
  },
  ln = {
    $style: sn
  },
  cn = fe(en, [
    ["__cssModules", ln]
  ]),
  un = pe({
    __name: "BaseFormModalFields",
    props: {
      specs: {
        default: () => ({})
      },
      state: {
        default: () => ({})
      },
      fields: {
        default: () => ({})
      },
      validate: {
        default: void 0
      },
      getError: {
        type: Function,
        default: () => () => {}
      },
      type: {
        default: _.callback
      },
      loading: {
        type: Boolean,
        default: !1
      },
      dateSlots: {
        default: () => []
      }
    },
    emits: ["update:model-value", "update:other-model-value", "validate-field", "close"],
    setup(t, {
      emit: r
    }) {
      const e = t,
        a = r,
        n = {
          FILE: "file",
          LINK: "link"
        },
        l = [{
          value: n.FILE,
          label: ct.FILE
        }, {
          value: n.LINK,
          label: ct.LINK
        }],
        i = T(!1),
        c = T(n.FILE);

      function f(m, C, G = !1) {
        const z = C && typeof C == "object" && !(C instanceof File) && !Array.isArray(C) ? C[m] : C,
          x = v(z);
        x ? a("update:model-value", m, x) : (a("update:model-value", m, z), $(m, z)), G && a("validate-field", m)
      }

      function u(m, C) {
        if (C !== c.value) {
          if (c.value = C, C === n.LINK) {
            a("update:other-model-value", m.file?.name ?? "", null);
            return
          }
          a("update:model-value", m.link?.name ?? "", "")
        }
      }

      function g(m) {
        if (!m.mobilePlaceholder) return m;
        const {
          mobilePlaceholder: C,
          ...G
        } = m;
        return i.value ? {
          ...G,
          placeholder: C
        } : G
      }

      function $(m, C) {
        if (e.type !== _.tourSignUp) return;
        const G = e.specs.tariff || [];
        if (m === "tour") {
          const x = G.find(B => B.value === e.state.tariff);
          x && x.tour !== C && a("update:model-value", "tariff", null);
          return
        }
        if (m !== "tariff" || e.state.tour) return;
        const z = G.find(x => x.value === C)?.tour;
        z && a("update:model-value", "tour", z)
      }

      function v(m) {
        if (m !== null) {
          if (typeof File < "u" && m instanceof File) return m;
          if (typeof FileList < "u" && m instanceof FileList) return m.item(0) ?? void 0;
          if (Array.isArray(m) && m.length > 0 && m[0] instanceof File) return m[0]
        }
      }
      const b = E(() => e.type === _.siteRaiting),
        o = E(() => Et.includes(e.type) && e.specs?.contacts_type?.length),
        p = E(() => ({
          tour: (e.specs?.tour || []).map(m => ({
            label: String(m.label),
            value: m.value,
            meta: Ua(m.date_start ?? "", m.date_end ?? ""),
            hint: m.hint
          })),
          tariff: (e.specs?.tariff || []).filter(m => !e.state.tour || m.tour === e.state.tour).map(m => ({
            label: String(m.label),
            value: m.value,
            meta: m.price ? `${Lt(m.price)} ₽` : "",
            hint: m.hint
          }))
        })),
        h = E(() => (e.specs.project || [])?.map(m => ({
          ...m,
          description: m?.address
        }))),
        M = E(() => (e.dateSlots || [])?.map(m => ({
          label: m?.name,
          value: m?.id
        }))),
        L = E(() => e.type !== _.signUpOffice || !e.dateSlots?.length ? [] : e.dateSlots.find(m => m.id === e.state.office_id)?.datetime_slots?.map(m => m
          .date) ?? []),
        V = E(() => {
          const C = String(e.state?.date ?? "").match(/^(\d{2})\.(\d{2})\.(\d{4})$/);
          if (!C) return "";
          const [, G, z, x] = C;
          return `${x}-${z}-${G}`
        }),
        R = E(() => e.type !== _.signUpOffice || !e.state.date ? [] : e.dateSlots.find(m => m.id === e.state.office_id)?.datetime_slots?.find(m => m.date ===
          V.value)?.time_slots?.map(m => ({
          label: m,
          value: m
        })) ?? []);

      function N(m, C) {
        a("update:model-value", C, m)
      }
      const k = E(() => {
        const m = e.state?.contacts_type;
        return Array.isArray(m) ? m[0] : m
      });

      function X(m) {
        k.value !== m && a("update:other-model-value", "contacts_type", m)
      }
      return _t(m => {
        i.value = !m
      }, "isDesktop"), (m, C) => {
        const G = He,
          z = ta,
          x = aa,
          B = ra,
          j = $t,
          q = na,
          H = oa,
          ce = sa;
        return O(), U("div", {
          class: F(m.$style.BaseFormFields)
        }, [s(o) || s(b) ? (O(), U("div", {
          key: 0,
          class: F(m.$style.otherContent)
        }, [s(o) ? (O(), U(he, {
          key: 0
        }, [ee("p", {
          class: F(m.$style.tabsLabel)
        }, ne(s(Oe).CONTACTS_TYPE), 3), ee("div", {
          class: F(m.$style.tabs)
        }, [(O(!0), U(he, null, Ze(e.specs.contacts_type, d => (O(), D(G, {
          key: d.label,
          active: s(k) === d.value,
          disabled: e.loading,
          chips: "",
          "full-width": "",
          onClick: w => X(d.value)
        }, {
          default: ie(() => [De(ne(d.label), 1)]),
          _: 2
        }, 1032, ["active", "disabled", "onClick"]))), 128))], 2)], 64)) : Q("", !0), s(b) ? (O(), D(z, {
          key: 1,
          "model-value": Number(e.state?.stars),
          error: e.validate?.stars?.$error,
          msg: e.validate?.stars?.$errors?.[0]?.$message,
          disabled: e.loading,
          "onUpdate:modelValue": C[0] || (C[0] = d => a("update:other-model-value", "stars", d))
        }, null, 8, ["model-value", "error", "msg", "disabled"])) : Q("", !0)], 2)) : Q("", !0), (O(!0), U(he, null, Ze(e.fields, d => (O(), U(he, {
          key: d.name
        }, [d.type === "textarea" ? (O(), D(x, ae({
            key: 0,
            "model-value": e?.state[d.name]
          }, {
            ref_for: !0
          }, d, {
            error: e.validate?.[d.name]?.$error,
            msg: e?.getError(d.name),
            disabled: e.loading,
            "onUpdate:modelValue": w => f(d.name, w),
            onBlur: w => a("validate-field", d.name)
          }), null, 16, ["model-value", "error", "msg", "disabled", "onUpdate:modelValue", "onBlur"])) : d.type === "resume" ? (O(), D(B,
            ae({
              key: 1,
              ref_for: !0
            }, d, {
              "server-error": e?.getError(d.name),
              disabled: e.loading,
              onChange: w => f(d.name, w, !0)
            }), null, 16, ["server-error", "disabled", "onChange"])) : d.type === "files" ? (O(), D(B, ae({
            key: 2,
            ref_for: !0
          }, d, {
            "server-error": e?.getError(d.name),
            disabled: e.loading,
            onChange: w => a("update:model-value", d.name, w)
          }), null, 16, ["server-error", "disabled", "onChange"])) : d.type === "project" ? (O(), D(j, ae({
            key: 3,
            "model-value": e.state[d.name],
            specs: s(h) || [],
            error: e.validate?.[d.name]?.$error,
            msg: e?.getError(d.name),
            disabled: e.loading
          }, {
            ref_for: !0
          }, d, {
            "mobile-modal": s(i),
            "arrow-right": s(i),
            "modal-params": {
              title: s(Oe).PROJECT,
              isBack: !0,
              isFooter: !0
            },
            "reset-to-empty": "",
            "is-button-apply-select": "",
            "onUpdate:modelValue": w => f(d.name, w)
          }), null, 16, ["model-value", "specs", "error", "msg", "disabled", "mobile-modal", "arrow-right", "modal-params",
            "onUpdate:modelValue"
          ])) : d.type in s(p) ? (O(), D(cn, {
            key: 4,
            field: d,
            options: s(p)[d.type],
            "model-value": e.state[d.name],
            error: e.validate?.[d.name]?.$error,
            msg: e?.getError(d.name) || e.validate?.[d.name]?.$errors?.[0]?.$message,
            disabled: e.loading,
            "is-modal": s(i),
            "onUpdate:modelValue": w => f(d.name, w)
          }, null, 8, ["field", "options", "model-value", "error", "msg", "disabled", "is-modal", "onUpdate:modelValue"])) : d.type ===
          "office" ? (O(), D(j, ae({
            key: 5,
            "model-value": e.state[d.name],
            specs: s(M) || [],
            error: e.validate?.[d.name]?.$error,
            msg: e?.getError(d.name),
            disabled: e.loading,
            "is-style-placeholder": "",
            "is-contacts": ""
          }, {
            ref_for: !0
          }, d, {
            "reset-label": null,
            "mobile-modal": s(i),
            "modal-params": {
              title: s(Oe).OFFICE,
              isBack: !0,
              isRightTitle: !0,
              isFooter: !0,
              isOnlyApply: !0
            },
            "is-button-apply-select": "",
            "onUpdate:modelValue": w => f(d.name, w),
            onClose: C[1] || (C[1] = w => a("close"))
          }), null, 16, ["model-value", "specs", "error", "msg", "disabled", "mobile-modal", "modal-params", "onUpdate:modelValue"])) : d
          .type === "select" ? (O(), D(j, ae({
            key: 6,
            "model-value": e.state[d.name],
            specs: e.specs?.[d.name] || [],
            error: e.validate?.[d.name]?.$error,
            msg: e?.getError(d.name),
            disabled: e.loading
          }, {
            ref_for: !0
          }, d, {
            "mobile-modal": s(i),
            "arrow-right": s(i),
            "modal-params": {
              title: d.label,
              isBack: !0,
              isFooter: !0,
              isRightTitle: d.isModalTitleLeft,
              isOnlyApply: d.isModalOnlyApply
            },
            "reset-to-empty": "",
            "is-button-apply-select": "",
            "onUpdate:modelValue": w => f(d.name, w)
          }), null, 16, ["model-value", "specs", "error", "msg", "disabled", "mobile-modal", "arrow-right", "modal-params",
            "onUpdate:modelValue"
          ])) : d.type === "resume-source" ? (O(), U(he, {
            key: 7
          }, [ee("p", {
            class: F(m.$style.fieldLabel)
          }, ne(d.label), 3), oe(q, {
            class: F(m.$style.segment),
            "model-value": s(c),
            specs: l,
            size: s(At).Small,
            type: "segment",
            "bg-color": "white",
            border: "",
            required: "",
            "full-width": "",
            "onUpdate:modelValue": w => u(d, w)
          }, null, 8, ["class", "model-value", "size", "onUpdate:modelValue"]), s(c) === n.FILE ? (O(), D(B, ae({
            key: 0,
            ref_for: !0
          }, d.file, {
            "server-error": e?.getError(d.file.name),
            disabled: e.loading,
            onChange: w => f(d.file.name, w, !0)
          }), null, 16, ["server-error", "disabled", "onChange"])) : (O(), D(H, ae({
            key: 1,
            "model-value": e?.state[d.link.name]
          }, {
            ref_for: !0
          }, g(d.link), {
            disabled: e.loading,
            error: e.validate?.[d.link.name]?.$error,
            msg: e?.getError(d.link.name),
            "onUpdate:modelValue": w => f(d.link.name, w),
            onBlur: w => a("validate-field", d.link.name)
          }), null, 16, ["model-value", "disabled", "error", "msg", "onUpdate:modelValue", "onBlur"]))], 64)) : d.type === "date" ? (O(), D(
            ce, ae({
              key: 8,
              "model-value": e.state[d.name],
              error: e.validate?.[d.name]?.$error,
              msg: e?.getError(d.name),
              disabled: e.loading || !e.state?.office_id,
              "available-dates": s(L),
              "has-time": s(i),
              "absolute-hint": !1
            }, {
              ref_for: !0
            }, d, {
              "modal-params": {
                title: s(Oe).DATE,
                isRightTitle: !0,
                isBack: !0
              },
              "onUpdate:modelValue": w => N(w, d.name)
            }), null, 16, ["model-value", "error", "msg", "disabled", "available-dates", "has-time", "modal-params",
              "onUpdate:modelValue"])) : d.type === "time" ? (O(), U("div", {
            key: 9,
            class: F(m.$style.time)
          }, [oe(ce, ae({
            "model-value": e.state[d.name],
            error: e.validate?.[d.name]?.$error,
            msg: e?.getError(d.name),
            disabled: e.loading || !e.state?.date,
            "available-time": s(R),
            "has-date": !1,
            "absolute-hint": !1,
            "has-time": "",
            "suffix-icon": "time",
            "modal-params": {
              title: s(Oe).TIME,
              isRightTitle: !0,
              isBack: !0
            }
          }, {
            ref_for: !0
          }, d, {
            "onUpdate:modelValue": w => N(w, d.name)
          }), null, 16, ["model-value", "error", "msg", "disabled", "available-time", "modal-params", "onUpdate:modelValue"])], 2)) : (O(),
            D(H, ae({
              key: 10,
              "model-value": e?.state[d.name]
            }, {
              ref_for: !0
            }, g(d), {
              disabled: e.loading,
              error: e.validate?.[d.name]?.$error,
              msg: e?.getError(d.name) || e.validate?.[d.name]?.$errors?.[0]?.$message,
              "onUpdate:modelValue": w => f(d.name, w),
              onBlur: w => a("validate-field", d.name)
            }), null, 16, ["model-value", "disabled", "error", "msg", "onUpdate:modelValue", "onBlur"]))
        ], 64))), 128))], 2)
      }
    }
  }),
  dn = "_BaseFormFields_1mllg_15",
  mn = "_otherContent_1mllg_22",
  pn = "_tabsLabel_1mllg_35",
  fn = "_tabs_1mllg_35",
  gn = "_address_1mllg_56",
  _n = "_fieldLabel_1mllg_73",
  hn = "_segment_1mllg_83",
  yn = "_time_1mllg_87",
  $n = "_calendarHint_1mllg_93",
  vn = {
    BaseFormFields: dn,
    otherContent: mn,
    tabsLabel: pn,
    tabs: fn,
    address: gn,
    fieldLabel: _n,
    segment: hn,
    time: yn,
    calendarHint: $n
  },
  bn = {
    $style: vn
  },
  Sn = fe(un, [
    ["__cssModules", bn]
  ]);

function ut(t, r) {
  var e = Object.keys(t);
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(t);
    r && (a = a.filter(function(n) {
      return Object.getOwnPropertyDescriptor(t, n).enumerable
    })), e.push.apply(e, a)
  }
  return e
}

function me(t) {
  for (var r = 1; r < arguments.length; r++) {
    var e = arguments[r] != null ? arguments[r] : {};
    r % 2 ? ut(Object(e), !0).forEach(function(a) {
      xn(t, a, e[a])
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(e)) : ut(Object(e)).forEach(function(a) {
      Object.defineProperty(t, a, Object.getOwnPropertyDescriptor(e, a))
    })
  }
  return t
}

function xn(t, r, e) {
  return r in t ? Object.defineProperty(t, r, {
    value: e,
    enumerable: !0,
    configurable: !0,
    writable: !0
  }) : t[r] = e, t
}

function dt(t) {
  let r = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : [];
  return Object.keys(t).reduce((e, a) => (r.includes(a) || (e[a] = s(t[a])), e), {})
}

function Be(t) {
  return typeof t == "function"
}

function En(t) {
  return Dt(t) || Ut(t)
}

function Ot(t, r, e) {
  let a = t;
  const n = r.split(".");
  for (let l = 0; l < n.length; l++) {
    if (!a[n[l]]) return e;
    a = a[n[l]]
  }
  return a
}

function Ie(t, r, e) {
  return E(() => t.some(a => Ot(r, a, {
    [e]: !1
  })[e]))
}

function mt(t, r, e) {
  return E(() => t.reduce((a, n) => {
    const l = Ot(r, n, {
      [e]: !1
    })[e] || [];
    return a.concat(l)
  }, []))
}

function Rt(t, r, e, a) {
  return t.call(a, s(r), s(e), a)
}

function Ft(t) {
  return t.$valid !== void 0 ? !t.$valid : !t
}

function On(t, r, e, a, n, l, i) {
  let {
    $lazy: c,
    $rewardEarly: f
  } = n, u = arguments.length > 7 && arguments[7] !== void 0 ? arguments[7] : [], g = arguments.length > 8 ? arguments[8] : void 0, $ = arguments.length > 9 ?
    arguments[9] : void 0, v = arguments.length > 10 ? arguments[10] : void 0;
  const b = T(!!a.value),
    o = T(0);
  e.value = !1;
  const p = Se([r, a].concat(u, v), () => {
    if (c && !a.value || f && !$.value && !e.value) return;
    let h;
    try {
      h = Rt(t, r, g, i)
    } catch (M) {
      h = Promise.reject(M)
    }
    o.value++, e.value = !!o.value, b.value = !1, Promise.resolve(h).then(M => {
      o.value--, e.value = !!o.value, l.value = M, b.value = Ft(M)
    }).catch(M => {
      o.value--, e.value = !!o.value, l.value = M, b.value = !0
    })
  }, {
    immediate: !0,
    deep: typeof r == "object"
  });
  return {
    $invalid: b,
    $unwatch: p
  }
}

function Rn(t, r, e, a, n, l, i, c) {
  let {
    $lazy: f,
    $rewardEarly: u
  } = a;
  const g = () => ({}),
    $ = E(() => {
      if (f && !e.value || u && !c.value) return !1;
      let v = !0;
      try {
        const b = Rt(t, r, i, l);
        n.value = b, v = Ft(b)
      } catch (b) {
        n.value = b
      }
      return v
    });
  return {
    $unwatch: g,
    $invalid: $
  }
}

function Fn(t, r, e, a, n, l, i, c, f, u, g) {
  const $ = T(!1),
    v = t.$params || {},
    b = T(null);
  let o, p;
  t.$async ? {
    $invalid: o,
    $unwatch: p
  } = On(t.$validator, r, $, e, a, b, n, t.$watchTargets, f, u, g) : {
    $invalid: o,
    $unwatch: p
  } = Rn(t.$validator, r, e, a, b, n, f, u);
  const h = t.$message;
  return {
    $message: Be(h) ? E(() => h(dt({
      $pending: $,
      $invalid: o,
      $params: dt(v),
      $model: r,
      $response: b,
      $validator: l,
      $propertyPath: c,
      $property: i
    }))) : h || "",
    $params: v,
    $pending: $,
    $invalid: o,
    $response: b,
    $unwatch: p
  }
}

function Cn() {
  let t = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
  const r = s(t),
    e = Object.keys(r),
    a = {},
    n = {},
    l = {};
  let i = null;
  return e.forEach(c => {
    const f = r[c];
    switch (!0) {
      case Be(f.$validator):
        a[c] = f;
        break;
      case Be(f):
        a[c] = {
          $validator: f
        };
        break;
      case c === "$validationGroups":
        i = f;
        break;
      case c.startsWith("$"):
        l[c] = f;
        break;
      default:
        n[c] = f
    }
  }), {
    rules: a,
    nestedValidators: n,
    config: l,
    validationGroups: i
  }
}
const wn = "__root";

function Tn(t, r, e, a, n, l, i, c, f) {
  const u = Object.keys(t),
    g = a.get(n, t),
    $ = T(!1),
    v = T(!1),
    b = T(0);
  if (g) {
    if (!g.$partial) return g;
    g.$unwatch(), $.value = g.$dirty.value
  }
  const o = {
    $dirty: $,
    $path: n,
    $touch: () => {
      $.value || ($.value = !0)
    },
    $reset: () => {
      $.value && ($.value = !1)
    },
    $commit: () => {}
  };
  return u.length ? (u.forEach(p => {
      o[p] = Fn(t[p], r, o.$dirty, l, i, p, e, n, f, v, b)
    }), o.$externalResults = E(() => c.value ? [].concat(c.value).map((p, h) => ({
      $propertyPath: n,
      $property: e,
      $validator: "$externalResults",
      $uid: `${n}-externalResult-${h}`,
      $message: p,
      $params: {},
      $response: null,
      $pending: !1
    })) : []), o.$invalid = E(() => {
      const p = u.some(h => s(o[h].$invalid));
      return v.value = p, !!o.$externalResults.value.length || p
    }), o.$pending = E(() => u.some(p => s(o[p].$pending))), o.$error = E(() => o.$dirty.value ? o.$pending.value || o.$invalid.value : !1), o.$silentErrors =
    E(() => u.filter(p => s(o[p].$invalid)).map(p => {
      const h = o[p];
      return Le({
        $propertyPath: n,
        $property: e,
        $validator: p,
        $uid: `${n}-${p}`,
        $message: h.$message,
        $params: h.$params,
        $response: h.$response,
        $pending: h.$pending
      })
    }).concat(o.$externalResults.value)), o.$errors = E(() => o.$dirty.value ? o.$silentErrors.value : []), o.$unwatch = () => u.forEach(p => {
      o[p].$unwatch()
    }), o.$commit = () => {
      v.value = !0, b.value = Date.now()
    }, a.set(n, t, o), o) : (g && a.set(n, t, o), o)
}

function Mn(t, r, e, a, n, l, i) {
  const c = Object.keys(t);
  return c.length ? c.reduce((f, u) => (f[u] = ze({
    validations: t[u],
    state: r,
    key: u,
    parentKey: e,
    resultsCache: a,
    globalConfig: n,
    instance: l,
    externalResults: i
  }), f), {}) : {}
}

function Pn(t, r, e) {
  const a = E(() => [r, e].filter(o => o).reduce((o, p) => o.concat(Object.values(s(p))), [])),
    n = E({
      get() {
        return t.$dirty.value || (a.value.length ? a.value.every(o => o.$dirty) : !1)
      },
      set(o) {
        t.$dirty.value = o
      }
    }),
    l = E(() => {
      const o = s(t.$silentErrors) || [],
        p = a.value.filter(h => (s(h).$silentErrors || []).length).reduce((h, M) => h.concat(...M.$silentErrors), []);
      return o.concat(p)
    }),
    i = E(() => {
      const o = s(t.$errors) || [],
        p = a.value.filter(h => (s(h).$errors || []).length).reduce((h, M) => h.concat(...M.$errors), []);
      return o.concat(p)
    }),
    c = E(() => a.value.some(o => o.$invalid) || s(t.$invalid) || !1),
    f = E(() => a.value.some(o => s(o.$pending)) || s(t.$pending) || !1),
    u = E(() => a.value.some(o => o.$dirty) || a.value.some(o => o.$anyDirty) || n.value),
    g = E(() => n.value ? f.value || c.value : !1),
    $ = () => {
      t.$touch(), a.value.forEach(o => {
        o.$touch()
      })
    },
    v = () => {
      t.$commit(), a.value.forEach(o => {
        o.$commit()
      })
    },
    b = () => {
      t.$reset(), a.value.forEach(o => {
        o.$reset()
      })
    };
  return a.value.length && a.value.every(o => o.$dirty) && $(), {
    $dirty: n,
    $errors: i,
    $invalid: c,
    $anyDirty: u,
    $error: g,
    $pending: f,
    $touch: $,
    $reset: b,
    $silentErrors: l,
    $commit: v
  }
}

function ze(t) {
  let {
    validations: r,
    state: e,
    key: a,
    parentKey: n,
    childResults: l,
    resultsCache: i,
    globalConfig: c = {},
    instance: f,
    externalResults: u
  } = t;
  const g = n ? `${n}.${a}` : a,
    {
      rules: $,
      nestedValidators: v,
      config: b,
      validationGroups: o
    } = Cn(r),
    p = me(me({}, c), b),
    h = a ? E(() => {
      const I = s(e);
      return I ? s(I[a]) : void 0
    }) : e,
    M = me({}, s(u) || {}),
    L = E(() => {
      const I = s(u);
      return a ? I ? s(I[a]) : void 0 : I
    }),
    V = Tn($, h, a, i, g, p, f, L, e),
    R = Mn(v, h, g, i, p, f, L),
    N = {};
  o && Object.entries(o).forEach(I => {
    let [ue, se] = I;
    N[ue] = {
      $invalid: Ie(se, R, "$invalid"),
      $error: Ie(se, R, "$error"),
      $pending: Ie(se, R, "$pending"),
      $errors: mt(se, R, "$errors"),
      $silentErrors: mt(se, R, "$silentErrors")
    }
  });
  const {
    $dirty: k,
    $errors: X,
    $invalid: m,
    $anyDirty: C,
    $error: G,
    $pending: z,
    $touch: x,
    $reset: B,
    $silentErrors: j,
    $commit: q
  } = Pn(V, R, l), H = a ? E({
    get: () => s(h),
    set: I => {
      k.value = !0;
      const ue = s(e),
        se = s(u);
      se && (se[a] = M[a]), Ue(ue[a]) ? ue[a].value = I : ue[a] = I
    }
  }) : null;
  a && p.$autoDirty && Se(h, () => {
    k.value || x();
    const I = s(u);
    I && (I[a] = M[a])
  }, {
    flush: "sync"
  });
  async function ce() {
    return x(), p.$rewardEarly && (q(), await je()), await je(), new Promise(I => {
      if (!z.value) return I(!m.value);
      const ue = Se(z, () => {
        I(!m.value), ue()
      })
    })
  }

  function d(I) {
    return (l.value || {})[I]
  }

  function w() {
    Ue(u) ? u.value = M : Object.keys(M).length === 0 ? Object.keys(u).forEach(I => {
      delete u[I]
    }) : Object.assign(u, M)
  }
  return Le(me(me(me({}, V), {}, {
    $model: H,
    $dirty: k,
    $error: G,
    $errors: X,
    $invalid: m,
    $anyDirty: C,
    $pending: z,
    $touch: x,
    $reset: B,
    $path: g || wn,
    $silentErrors: j,
    $validate: ce,
    $commit: q
  }, l && {
    $getResultsForChild: d,
    $clearExternalResults: w,
    $validationGroups: N
  }), R))
}
class jn {
  constructor() {
    this.storage = new Map
  }
  set(r, e, a) {
    this.storage.set(r, {
      rules: e,
      result: a
    })
  }
  checkRulesValidity(r, e, a) {
    const n = Object.keys(a),
      l = Object.keys(e);
    return l.length !== n.length || !l.every(c => n.includes(c)) ? !1 : l.every(c => e[c].$params ? Object.keys(e[c].$params).every(f => s(a[c].$params[
      f]) === s(e[c].$params[f])) : !0)
  }
  get(r, e) {
    const a = this.storage.get(r);
    if (!a) return;
    const {
      rules: n,
      result: l
    } = a, i = this.checkRulesValidity(r, e, n), c = l.$unwatch ? l.$unwatch : () => ({});
    return i ? l : {
      $dirty: l.$dirty,
      $partial: !0,
      $unwatch: c
    }
  }
}
const Pe = {
    COLLECT_ALL: !0,
    COLLECT_NONE: !1
  },
  pt = Symbol("vuelidate#injectChildResults"),
  ft = Symbol("vuelidate#removeChildResults");

function kn(t) {
  let {
    $scope: r,
    instance: e
  } = t;
  const a = {},
    n = T([]),
    l = E(() => n.value.reduce((g, $) => (g[$] = s(a[$]), g), {}));

  function i(g, $) {
    let {
      $registerAs: v,
      $scope: b,
      $stopPropagation: o
    } = $;
    o || r === Pe.COLLECT_NONE || b === Pe.COLLECT_NONE || r !== Pe.COLLECT_ALL && r !== b || (a[v] = g, n.value.push(v))
  }
  e.__vuelidateInjectInstances = [].concat(e.__vuelidateInjectInstances || [], i);

  function c(g) {
    n.value = n.value.filter($ => $ !== g), delete a[g]
  }
  e.__vuelidateRemoveInstances = [].concat(e.__vuelidateRemoveInstances || [], c);
  const f = Je(pt, []);
  Qe(pt, e.__vuelidateInjectInstances);
  const u = Je(ft, []);
  return Qe(ft, e.__vuelidateRemoveInstances), {
    childResults: l,
    sendValidationResultsToParent: f,
    removeValidationResultsFromParent: u
  }
}

function Ct(t) {
  return new Proxy(t, {
    get(r, e) {
      return typeof r[e] == "object" ? Ct(r[e]) : E(() => r[e])
    }
  })
}
let gt = 0;

function Bn(t, r) {
  var e;
  let a = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : {};
  arguments.length === 1 && (a = t, t = void 0, r = void 0);
  let {
    $registerAs: n,
    $scope: l = Pe.COLLECT_ALL,
    $stopPropagation: i,
    $externalResults: c,
    currentVueInstance: f
  } = a;
  const u = f || ((e = Vt()) === null || e === void 0 ? void 0 : e.proxy),
    g = u ? u.$options : {};
  n || (gt += 1, n = `_vuelidate_${gt}`);
  const $ = T({}),
    v = new jn,
    {
      childResults: b,
      sendValidationResultsToParent: o,
      removeValidationResultsFromParent: p
    } = u ? kn({
      $scope: l,
      instance: u
    }) : {
      childResults: T({})
    };
  if (!t && g.validations) {
    const h = g.validations;
    r = T({}), It(() => {
      r.value = u, Se(() => Be(h) ? h.call(r.value, new Ct(r.value)) : h, M => {
        $.value = ze({
          validations: M,
          state: r,
          childResults: b,
          resultsCache: v,
          globalConfig: a,
          instance: u,
          externalResults: c || u.vuelidateExternalResults
        })
      }, {
        immediate: !0
      })
    }), a = g.validationsConfig || a
  } else {
    const h = Ue(t) || En(t) ? t : Le(t || {});
    Se(h, M => {
      $.value = ze({
        validations: M,
        state: r,
        childResults: b,
        resultsCache: v,
        globalConfig: a,
        instance: u ?? {},
        externalResults: c
      })
    }, {
      immediate: !0
    })
  }
  return u && (o.forEach(h => h($, {
    $registerAs: n,
    $scope: l,
    $stopPropagation: i
  })), We(() => p.forEach(h => h(n)))), E(() => me(me({}, s($.value)), b.value))
}
const An = {
    required: "Пожалуйста, заполните это поле",
    minLength: "Некорректное минимальное количество символов",
    maxLength: "Некорректное максимальное количество символов",
    name: "Некорректное поле",
    first_name: "Некорректное поле",
    last_name: "Некорректное поле",
    patronymic: "Некорректное поле",
    birthday_date: "Некорректный формат",
    phone: "Некорректный номер телефона",
    otp: "Неверный код",
    topic: "Тема не выбрана",
    cyrillic: "Пожалуйста, используйте кириллицу",
    full_name: "Введите полное имя",
    message: "Некорректное поле",
    email: "Некорректный адрес почты",
    server_error: "Произошла ошибка на стороне <br>сервера, попробуйте еще раз",
    hasMessage: "Введите свой вопрос",
    dateTime: "Пожалуйста, выберите дату и время",
    sameAsTrue: "Необходимо согласие на обработку персональных данных",
    mailing: "Необходимо согласие на рассылку",
    thirdParty: "Необходимо согласие с политикой передачи данных третьим лицам",
    cadastral_number: "Введите корректный кадастровый номер",
    requiredDate: "Некорректные данные",
    isAdult: "Вам должно быть не менее 18 лет",
    notInFuture: "Дата не может быть в будущем",
    numeric: "Введите только цифры"
  },
  Ln = {
    "Enter a valid phone number.": "Введите корректный номер телефона."
  };

function Vn(t, r, e, a = "yandex-captcha-container", n = "yandex_token") {
  const l = T(null),
    i = T(null);
  let c;
  We(() => {
    v()
  });

  function f() {
    if (c = window.smartCaptcha, !c || e || !t) throw new Error("[useSmartCaptcha]: SmartCaptcha is not initialized correctly");
    if (l.value = document.getElementById(a), l.value) i.value = c.render(l.value, {
      sitekey: t,
      invisible: !0,
      hl: "ru",
      hideShield: !0,
      test: r
    });
    else throw new Error("[useSmartCaptcha]: Контейнер для smartCaptcha не найден")
  }

  function u(b, o = "SmartCaptcha doesn't work") {
    b(new Error(o))
  }

  function g() {
    try {
      f()
    } catch (o) {
      return o instanceof Error ? console.log(o.message) : console.log(String(o)), "token_placeholder"
    }
    if (typeof i.value != "number") throw new TypeError("SmartCaptcha is not initialized correctly");
    const b = ["network-error", "javascript-error", "token-expired", "challenge-hidden"];
    return new Promise((o, p) => {
      c.execute(i.value), b.forEach(h => {
        c.subscribe(i.value, h, () => {
          u(p, `SmartCaptcha error: ${h}`)
        })
      }), c.subscribe(i.value, "success", () => {
        const h = c.getResponse(i.value);
        h ? (n && (Nt(n).value = h), o(h)) : u(p)
      })
    }).finally(() => {
      v()
    })
  }

  function $() {
    !c || typeof i.value != "number" || c.reset(i.value)
  }

  function v() {
    try {
      c && typeof i.value == "number" && (c.destroy(i.value), i.value = null, l.value = null)
    } catch (b) {
      console.error(b)
    }
  }
  return {
    restartCaptcha: $,
    checkCaptcha: g,
    destroyCaptcha: v
  }
}

function In({
  rules: t,
  initialState: r,
  name: e = "InitialForm",
  captcha: a,
  customErrorMessages: n,
  customErrorMessagesFromBack: l,
  captchaCheckTimeout: i = 3e4
}) {
  const c = {
      ...An,
      ...n
    },
    f = {
      ...Ln,
      ...l
    },
    u = qt(),
    g = u.public.IS_DEV,
    $ = u.public.CAPTCHA,
    v = Le(structuredClone(Fe(r))),
    {
      checkCaptcha: b,
      destroyCaptcha: o
    } = Vn($, !1, g),
    p = T(!1),
    h = T({}),
    M = E(() => {
      const x = typeof t == "function" ? t(v) : Fe(t),
        B = {};
      return Object.keys(x).forEach(j => {
        B[j] = {
          ...x[j],
          serverErrors: () => !h.value[j]
        }
      }), B
    }),
    L = Bn(M, v),
    V = E(() => !L.value.$invalid && !L.value.$pending && L.value.$anyDirty);

  function R(x) {
    const B = L.value;
    if (B?.[x]?.$error) {
      if (h.value[x]) {
        const j = h.value[x];
        if (Array.isArray(j)) {
          const q = j[0],
            H = f[q] || q;
          return String(H)
        }
        return typeof j == "object" && j[x] ? String(j[x]) : String(j)
      } else
        for (const j in c)
          if (B[x][j]?.$invalid) {
            let q = c[j] || B[x][j].$message;
            return j === "minLength" && (q = `Минимальное количество символов ${B[x][j].$params.min}`), j === "maxLength" && (q =
              `Максимальное количество символов ${B[x][j].$params.max}`), q
          }
    }
  }

  function N(x) {
    delete h.value?.[x]
  }

  function k(x) {
    return x.response?.status > 400 ? c.server_error ?? "" : x?.response?._data ? x.response._data : c.server_error ?? ""
  }

  function X(x) {
    N(x), L.value?.[x]?.$touch()
  }

  function m() {
    const x = structuredClone(Fe(r));
    Object.keys(x).forEach(B => {
      B in v && (v[B] = x[B])
    }), L.value.$reset(), h.value = {}
  }
  async function C() {
    if (!navigator.onLine) throw new Error("Network error");
    return Promise.race([b(), new Promise((x, B) => {
      setTimeout(() => {
        o(), B(new Error("Timeout"))
      }, i)
    })])
  }
  async function G(x, B = null, j = null, q = !1) {
    if (L.value.$touch(), !L.value.$invalid) try {
      p.value = !0;
      let H = "";
      a && (H = await C());
      const ce = await x(H);
      B?.(ce || void 0)
    } catch (H) {
      z(H, j, q), console.warn(`[${e}/submit] request failed: `, H)
    } finally {
      p.value = !1
    }
  }

  function z(x, B, j) {
    const q = k(x);
    q && typeof q == "object" && Object.keys(q).some(H => H in v) ? h.value = q : B?.(j ? x : void 0)
  }
  return {
    $v: L,
    state: v,
    getError: R,
    clearServerErrors: N,
    validate: X,
    submit: G,
    loading: p,
    isValid: V,
    resetForm: m
  }
}

function Dn({
  state: t,
  wrapperRef: r,
  successData: e,
  errorData: a,
  fetchRoot: n,
  submit: l,
  successCallback: i
}, c = null) {
  const f = E(() => ({
      status: re.success,
      ...e?.value || e || {}
    })),
    u = E(() => ({
      status: re.error,
      ...a?.value || a || {}
    }));

  function g() {
    Fe(r)?.setStatus(f.value), c && c("submitSuccess"), i && i()
  }
  async function $(b) {
    const o = new FormData;
    Object.keys(t).forEach(p => {
      o.append(p, t[p])
    }), b && o.append("yandex_token", b), await n.sendForm(o)
  }
  async function v(b) {
    await l(o => b ? b(o) : $(o), g, () => Fe(r)?.setStatus(u.value))
  }
  return {
    onSubmit: v
  }
}
const Un = pe({
    __name: "BaseFormModal",
    props: {
      type: {
        default: _.callback
      },
      title: {
        default: ""
      },
      description: {
        default: ""
      },
      closable: {
        type: Boolean,
        default: !0
      },
      hasTimer: {
        type: Boolean,
        default: !0
      },
      officeId: {
        default: null
      },
      initOfficeId: {
        type: Boolean,
        default: !1
      },
      projectSlug: {
        default: null
      },
      initProjectSlug: {
        type: Boolean,
        default: !1
      },
      projectId: {
        default: null
      },
      initProjectId: {
        type: Boolean,
        default: !1
      },
      initialData: {
        default: void 0
      },
      extraFields: {
        default: () => []
      },
      lot: {}
    },
    emits: ["close"],
    setup(t, {
      emit: r
    }) {
      const e = t,
        {
          $fetchData: a
        } = Re(),
        n = Ae(),
        l = r,
        i = lr?.[e.type] || {},
        c = Na(),
        {
          specsRequest: f,
          officeAppointment: u
        } = zt(c),
        g = Ht(),
        $ = T(!1),
        v = T(null),
        {
          $v: b,
          state: o,
          loading: p,
          getError: h,
          validate: M,
          submit: L,
          resetForm: V
        } = In({
          rules: i?.rules,
          initialState: i.state,
          name: i?.name,
          customErrorMessages: Ha
        }),
        {
          onSubmit: R
        } = Dn({
          state: o,
          submit: L,
          wrapperRef: Yt(() => v.value),
          fetchRoot: a.requests,
          successData: i?.success,
          errorData: i?.error
        });

      function N(P, A) {
        if (!P) return;
        const te = o[P];
        if (Array.isArray(te)) {
          if (te.length === 1 && te[0] === A) return;
          o[P] = [A];
          return
        }
        o[P] = A
      }
      async function k() {
        if (e.type === _.signUpOffice) {
          await L(B, () => v.value?.setStatus({
            status: re.success
          }), X, !0);
          return
        }
        await R(B)
      }

      function X(P) {
        if ((P?.response?.status ?? P?.statusCode) === qa) {
          v.value?.setStatus({
            status: re.error,
            title: rt.title,
            description: rt.description
          });
          return
        }
        v.value?.setStatus({
          status: re.error
        })
      }

      function m() {
        V(), H(), C(), G(), z(), q()
      }

      function C() {
        e.type === _.signUpOffice && (!e.initOfficeId || !e.officeId || Object.prototype.hasOwnProperty.call(o, "office_id") && (o.office_id = e.officeId))
      }

      function G() {
        e.type === _.tourOfTheProject && (!e.initProjectSlug || !e.projectSlug || Object.prototype.hasOwnProperty.call(o, "project") && (o.project = e
          .projectSlug))
      }

      function z() {
        e.type === _.callback && (!e.initProjectId || e.projectId === null || e.projectId === void 0 || Object.prototype.hasOwnProperty.call(o, "project") &&
          (o.project = e.projectId))
      }

      function x() {
        const P = u.value?.find(A => A.id === o.office_id);
        return {
          name: o.name,
          phone: o.phone,
          office_id: o.office_id,
          office_name: P?.name || "",
          project_code: P?.project_code || "",
          time_slot: Da(o.date, o.time)
        }
      }
      async function B(P) {
        const A = e.type === _.signUpOffice ? x() : {
            ...o
          },
          te = La(P, A);
        if (e.type === _.signUpOffice) {
          await a.officeAppointmentModule.sendForm(te), j();
          return
        }
        await a.requests.sendForm(te), j()
      }

      function j() {
        const P = e.lot ? Zt(e.lot, g.location?.name) : void 0;
        ({
          [_.callback]: () => ve(be.FormSubmitConsultation, P),
          [_.mortgage]: () => ve(be.FormSubmitConsultation, P),
          [_.tourOfTheProject]: () => ve(be.FormSubmitExcursion, {
            project: o.project ?? void 0
          }),
          [_.signUpOffice]: () => {
            const te = u.value?.find(le => le.id === o.office_id)?.name;
            ve(be.FormSubmitOfficeVisit, {
              office: te
            })
          },
          [_.contactingUs]: () => ve(be.FormSubmitContact),
          [_.subscribe]: () => ve(be.FormSubmitSubscribe)
        })[e.type]?.()
      }

      function q() {
        if (e.initialData)
          for (const [P, A] of Object.entries(e.initialData)) Object.prototype.hasOwnProperty.call(o, P) && (o[P] = A)
      }

      function H() {
        const P = f.value;
        P && (Array.isArray(P.contacts_type) && P.contacts_type.length && Et.includes(e.type) && (o.contacts_type = [P.contacts_type[0].value]), o.topic = tt(
          P, e.type) ?? tt(P, _.callback))
      }

      function ce(P, A) {
        o[P] = A
      }
      const d = E(() => Object.fromEntries(Object.entries(i.staticFieldsProps ?? {}).filter(([P, A]) => !A?.isExtra || e.extraFields.includes(P)).map(([P, {
          isExtra: A,
          ...te
        }]) => [P, te]))),
        w = E(() => ({
          error: b?.value?.agreement?.$errors?.[0]?.$message,
          value: o?.agreement
        })),
        I = E(() => ({
          value: o?.mailing
        })),
        ue = E(() => Object.prototype.hasOwnProperty.call(o, "mailing")),
        se = E(() => [{
          [n._noOverflow]: e.type === _.signUpOffice || e.type === _.tourOfTheProject
        }]),
        Xe = E(() => ({
          title: e.title || i?.default?.title,
          description: e.description || i?.default?.description
        }));
      return Ge(async () => {
        e.type === _.signUpOffice && ($.value = !0, await c.fetchOfficeAppointment(!0), $.value = !1), H(), C(), G(), z(), q()
      }), (P, A) => {
        const te = Kt;
        return O(), U("div", {
          class: F([s(n).BaseFormModal, s(se)])
        }, [e.closable ? (O(), D(vt, {
          key: 0,
          class: F(s(n).close),
          onClose: A[0] || (A[0] = le => l("close"))
        }, null, 8, ["class"])) : Q("", !0), ee("form", {
          class: F(s(n).main),
          onSubmit: yt(k, ["prevent"])
        }, [oe(Qr, {
          ref_key: "wrapper",
          ref: v,
          state: s(o),
          title: s(Xe).title,
          description: s(Xe).description,
          action: s(i)?.default?.action,
          "has-timer": e.hasTimer,
          "is-title-ellipsis": s(i)?.default?.isTitleEllipsis,
          "error-data": s(i)?.error,
          "success-data": s(i)?.success,
          "agreement-data": s(w),
          "agreement-mailing-data": s(I),
          "has-mailing-checkbox": s(ue),
          type: e.type,
          "date-slots": s(u),
          specs: s(f),
          loading: s(p) || s($),
          onClose: A[2] || (A[2] = le => l("close")),
          onRepeat: m,
          "onUpdate:agreement": A[3] || (A[3] = le => s(o).agreement = le),
          "onUpdate:mailingAgreement": A[4] || (A[4] = le => s(o).mailing = le)
        }, {
          status: ie(({
            status: le
          }) => [ee("div", {
            class: F(s(n).wrapperImage)
          }, [oe(te, {
            image: s(za)[le],
            class: F(s(n).image),
            width: 400,
            height: 400,
            alt: s(Xt).IMAGE,
            "no-lazy": "",
            "no-preview": "",
            contain: ""
          }, null, 8, ["image", "class", "alt"])], 2)]),
          default: ie(() => [Me(P.$slots, "fields", Gt(Wt({
            state: s(o),
            fields: s(d),
            getError: s(h),
            validate: s(b),
            loading: s(p) || s($),
            updateField: ce,
            validateField: s(M)
          })), () => [oe(Sn, {
            state: s(o),
            fields: s(d),
            specs: s(f),
            "get-error": s(h),
            type: e.type,
            validate: s(b),
            loading: s(p) || s($),
            "date-slots": s(u),
            "onUpdate:modelValue": ce,
            "onUpdate:otherModelValue": N,
            onValidateField: s(M),
            onClose: A[1] || (A[1] = le => l("close"))
          }, null, 8, ["state", "fields", "specs", "get-error", "type", "validate", "loading", "date-slots", "onValidateField"])])]),
          _: 3
        }, 8, ["state", "title", "description", "action", "has-timer", "is-title-ellipsis", "error-data", "success-data", "agreement-data",
          "agreement-mailing-data", "has-mailing-checkbox", "type", "date-slots", "specs", "loading"
        ])], 34)], 2)
      }
    }
  }),
  Nn = "_BaseFormModal_135s6_15",
  qn = "__noOverflow_135s6_25",
  zn = "_main_135s6_25",
  Hn = "_close_135s6_34",
  Gn = "_wrapperImage_135s6_44",
  Wn = "_image_135s6_51",
  Kn = {
    BaseFormModal: Nn,
    _noOverflow: qn,
    main: zn,
    close: Hn,
    wrapperImage: Gn,
    image: Wn
  },
  Xn = {
    $style: Kn
  },
  _o = fe(Un, [
    ["__cssModules", Xn]
  ]);
export {
  it as A, _o as B, vt as C, J as D, _ as E, co as R, ma as T, go as a, mo as b, po as c, fo as d, Ur as e, Ua as f, ir as g, re as h, In as i, La as j,
  Ha as k, tt as l, Y as m, uo as n, de as o, vr as p, Te as r, io as s, Na as u
};