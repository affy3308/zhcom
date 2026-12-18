const __vite__mapDeps = (i, m = __vite__mapDeps, d = (m.f || (m.f = ["./BrFBQQtp.js", "./DVPKXqeZ.js", "./DYg5hYBM.js", "./05mxoqqU.js", "./entry.Dqy4xDL9.css",
  "./VTimePickerItem.CvRmOC3Q.css", "./DN7QOGUg.js", "./VTimePicker.CFG990Vv.css", "./VCalendarPickerPopup.BAkwGu6p.css"
]))) => i.map(i => d[i]);
import {
  bn as A,
  v,
  O as D,
  Z as o,
  B as O,
  h as C,
  d as W,
  A as B,
  k as z,
  b as U,
  e as $,
  l as y,
  g as a,
  n as h,
  w as T,
  a1 as F,
  c as R,
  a2 as H,
  f as Y,
  o as M,
  a7 as Z,
  ad as j,
  q as G,
  E as J,
  s as K,
  t as Q,
  ab as X,
  U as ee,
  V as ae,
  u as te,
  i as oe
} from "./DYg5hYBM.js";
import le from "./BP6h3vKQ.js";
import "./05mxoqqU.js";
import "./DUAkSe4l.js";
import "./CetFCjsH.js";
import "./CoCZ-Ffj.js";
import "./B499eCia.js";

function se() {
  const n = v(null),
    r = v(!1);
  return A(n, () => {
    r.value && (r.value = !1)
  }), {
    picker: n,
    isPopupVisible: r
  }
}

function ie(n, r, f, e) {
  const s = v(null),
    t = v(""),
    d = v("");
  D(s, () => {
    m()
  }), D(t, () => {
    m()
  }), D(() => o(r), () => {
    if (o(r))
      if (o(f) && o(e)) {
        const i = o(r)?.split(", ");
        s.value = u(i?.[0] || ""), t.value = i?.[1] || ""
      } else o(f) ? s.value = u(o(r) || "") : o(e) && (t.value = o(r) || "");
    else s.value = null, t.value = "", d.value = ""
  }, {
    immediate: !0
  });

  function u(i) {
    const c = i.split(".");
    return new Date(Number(c[2]), Number(c[1]) - 1, Number(c[0]))
  }

  function m() {
    let i = "";
    if (o(f) && s.value) {
      const p = s.value.toLocaleString("default", {
          year: "numeric"
        }),
        w = s.value.toLocaleString("default", {
          month: "2-digit"
        });
      i = `${s.value.toLocaleString("default",{day:"2-digit"})}.${w}.${p}`
    }
    let c = "";
    o(e) && t.value && (c = o(f) ? `, ${t.value}` : t.value), d.value = `${i}${c}`, n("update:modelValue", d.value)
  }

  function _(i = !0) {
    const c = new Date;
    if (i) s.value = c;
    else {
      const p = new Date;
      p.setDate(c.getDate() + 1), s.value = p
    }
  }
  return {
    date: s,
    time: t,
    dateString: d,
    setTodayTomorrowDate: _
  }
}

function ne(n, r, f, e) {
  const s = v([!0, !0]),
    t = C(() => {
      const u = new Date;
      return u.setDate(u.getDate() + 1), u.toDateString() === o(r)?.toDateString() ? "tomorrow" : new Date().toDateString() === o(r)?.toDateString() ?
        "today" : ""
    });
  O(() => {
    o(f) && setTimeout(() => {
      d()
    }, 0)
  }), D(() => o(n), () => {
    o(n) && d()
  }), D(() => o(e), () => {
    o(e) || d()
  });

  function d() {
    const u = o(f)?.querySelector(".is-today");
    if (u) {
      const m = u.nextElementSibling;
      s.value[0] = !u.querySelector(".vc-disabled"), s.value[1] = !m?.querySelector(".vc-disabled")
    }
  }
  return {
    todayTomorrowFacets: s,
    todayTomorrowStatus: t
  }
}
const re = "Применить",
  de = W({
    __name: "VCalendarPicker",
    props: {
      modelValue: {},
      disabled: {
        type: Boolean
      },
      hasDate: {
        type: Boolean,
        default: !0
      },
      hasTime: {
        type: Boolean
      },
      msg: {},
      info: {},
      label: {},
      placeholder: {
        default: "ДД.ММ.ГГГГ"
      },
      availableTime: {},
      disabledDates: {},
      error: {
        type: Boolean
      },
      theme: {
        default: "light"
      },
      alignLeft: {
        type: Boolean
      },
      mobileModal: {
        type: Boolean,
        default: !0
      },
      required: {
        type: Boolean
      },
      name: {
        default: ""
      },
      timePickerLabel: {
        default: "Выберите удобное время:"
      },
      modalParams: {
        default: () => ({})
      },
      suffixIcon: {
        default: "calendar"
      },
      availableDates: {
        default: () => []
      },
      absoluteHint: {
        type: Boolean,
        default: !0
      }
    },
    emits: ["update:modelValue"],
    setup(n, {
      emit: r
    }) {
      const f = ee(() => ae(() => import("./BrFBQQtp.js"), __vite__mapDeps([0, 1, 2, 3, 4, 5, 6, 7, 8]), import.meta.url)),
        e = n,
        s = r,
        t = te(),
        d = v(!1),
        {
          picker: u,
          isPopupVisible: m
        } = se(),
        {
          date: _,
          time: i,
          dateString: c,
          setTodayTomorrowDate: p
        } = ie(s, B(() => e.modelValue), e.hasDate, e.hasTime),
        {
          todayTomorrowStatus: w,
          todayTomorrowFacets: P
        } = ne(B(() => e.modelValue), _, u, e.disabled),
        g = v(!1),
        x = C(() => [{
          [t._disabled]: e.disabled,
          [t._error]: e.error,
          [t._left]: e.alignLeft,
          [t[`_${e.theme}`]]: e.theme,
          [t._mobileModal]: e.mobileModal && d.value
        }]),
        L = C(() => m.value ? "" : e.msg),
        q = C(() => e.hasDate && e.hasTime ? "dateTime" : e.hasDate && !e.hasTime ? "date" : e.hasTime && !e.hasDate ? "time" : null);

      function V(k) {
        _.value = k, e.availableTime?.find(l => l.value === i.value) || (i.value = ""), m.value = !1
      }

      function S(k) {
        i.value = k?.toString() || "", m.value = !1
      }

      function E() {
        if (d.value) {
          g.value = !0;
          return
        }
        m.value = !m.value
      }
      return z(k => {
        d.value = !k
      }, "isDesktop"), (k, l) => {
        const N = le,
          I = G;
        return M(), U("div", {
          ref_key: "picker",
          ref: u,
          class: h([a(t).VCalendarPicker, a(x)])
        }, [$("div", {
          class: h(a(t).input)
        }, [y(N, {
          label: e.label,
          "suffix-icon": n.suffixIcon,
          "suffix-color": "dark",
          info: e.info,
          mask: a(q) || void 0,
          premask: !1,
          placeholder: e.placeholder,
          "model-value": a(c) ?? void 0,
          disabled: e.disabled,
          error: e.error,
          msg: a(L),
          theme: e.theme,
          name: e.name,
          readonly: "",
          "absolute-hint": n.absoluteHint,
          pointer: "",
          calendar: "",
          required: e.required,
          onInputClick: E
        }, null, 8, ["label", "suffix-icon", "info", "mask", "placeholder", "model-value", "disabled", "error", "msg", "theme", "name",
          "absolute-hint", "required"
        ])], 2), y(F, {
          name: "fade-fast",
          persisted: ""
        }, {
          default: T(() => [Z(y(a(f), {
            class: h(a(t).popup),
            label: e.label,
            "time-picker-label": e.timePickerLabel,
            theme: e.theme,
            date: a(_),
            time: a(i),
            "available-time": e.availableTime,
            "available-dates": e.availableDates,
            "disabled-dates": e.disabledDates,
            "today-tomorrow-facets": a(P),
            "today-tomorrow-status": a(w),
            "has-date": e.hasDate,
            "has-time": e.hasTime,
            onChangeDate: V,
            onChangeTime: S,
            onClickToday: l[0] || (l[0] = b => a(p)(!0)),
            onClickTomorrow: l[1] || (l[1] = b => a(p)(!1))
          }, null, 8, ["class", "label", "time-picker-label", "theme", "date", "time", "available-time", "available-dates",
            "disabled-dates", "today-tomorrow-facets", "today-tomorrow-status", "has-date", "has-time"
          ]), [
            [j, a(m)]
          ])]),
          _: 1
        }), e.mobileModal && a(d) ? (M(), R(H, {
          key: 0,
          "model-value": a(g),
          animation: "slide_bottom",
          align: "bottom",
          "onUpdate:modelValue": l[7] || (l[7] = b => m.value = !1)
        }, {
          default: T(() => [y(X, {
            title: n.modalParams?.title,
            "is-back": n.modalParams?.isBack,
            "is-right-title": n.modalParams?.isRightTitle,
            onBack: l[5] || (l[5] = b => g.value = !1),
            onClose: l[6] || (l[6] = b => g.value = !1)
          }, {
            footer: T(() => [y(I, {
              round: "",
              border: "",
              "full-width": "",
              size: a(J).Large,
              class: h(a(t).btn),
              onClick: l[4] || (l[4] = b => g.value = !1)
            }, {
              default: T(() => [K(Q(re))]),
              _: 1
            }, 8, ["size", "class"])]),
            default: T(() => [$("div", {
              class: h(a(t).modalWrapper)
            }, [y(a(f), {
              class: h(a(t).popup),
              "mobile-modal": e.mobileModal,
              theme: e.theme,
              date: a(_),
              time: a(i),
              "available-time": e.availableTime,
              "available-dates": e.availableDates,
              "time-picker-label": e.timePickerLabel,
              "disabled-dates": e.disabledDates,
              "today-tomorrow-facets": a(P),
              "today-tomorrow-status": a(w),
              "has-date": e.hasDate,
              "has-time": e.hasTime,
              onChangeDate: V,
              onChangeTime: S,
              onClickToday: l[2] || (l[2] = b => a(p)(!0)),
              onClickTomorrow: l[3] || (l[3] = b => a(p)(!1))
            }, null, 8, ["class", "mobile-modal", "theme", "date", "time", "available-time", "available-dates",
              "time-picker-label", "disabled-dates", "today-tomorrow-facets", "today-tomorrow-status", "has-date", "has-time"
            ])], 2)]),
            _: 1
          }, 8, ["title", "is-back", "is-right-title"])]),
          _: 1
        }, 8, ["model-value"])) : Y("", !0)], 2)
      }
    }
  }),
  ue = "_VCalendarPicker_kmmfu_15",
  me = "__light_kmmfu_20",
  ce = "_popup_kmmfu_20",
  fe = "__disabled_kmmfu_27",
  pe = "__left_kmmfu_30",
  ve = "__mobileModal_kmmfu_34",
  be = "_modalWrapper_kmmfu_53",
  _e = {
    VCalendarPicker: ue,
    _light: me,
    popup: ce,
    _disabled: fe,
    _left: pe,
    _mobileModal: ve,
    modalWrapper: be
  },
  ke = {
    $style: _e
  },
  Pe = oe(de, [
    ["__cssModules", ke]
  ]);
export {
  Pe as
  default
};