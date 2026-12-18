import {
  Z as l,
  v as q,
  h as y,
  C as G,
  d as J,
  bt as X,
  A as f,
  b as S,
  e as D,
  c as x,
  n as i,
  g as n,
  f as h,
  m as Y,
  Q as U,
  w as b,
  l as g,
  a1 as N,
  W as ee,
  aI as te,
  q as ae,
  o as d,
  s as ne,
  t as le,
  u as oe,
  x as re,
  i as se
} from "./DYg5hYBM.js";
import ue from "./DUAkSe4l.js";
import _e from "./CetFCjsH.js";
import ie from "./CoCZ-Ffj.js";
import {
  m as ce,
  s as K,
  a as E,
  n as de
} from "./B499eCia.js";
import "./05mxoqqU.js";

function pe(p, r, e, V, a, B, I, P, z, $, A, m) {
  const w = q(!1),
    s = q(""),
    c = y(() => l(r) || l(m) ? E(l(e), s.value) : l(e)),
    L = y(() => {
      if (!l(r) && !l(m)) return "";
      if (c.value.length) {
        const t = new RegExp("^.{0," + c.value.length + "}", "g");
        return s.value.replace(t, `<span>${c.value}</span>`).replace(/#/g, "&ensp;")
      } else return s.value.replace(/#/g, "&ensp;")
    }),
    T = y(() => {
      const t = {
        type: "text",
        maxlength: 524288,
        autocomplete: "on",
        readonly: l(P),
        ...l(z),
        class: ""
      };
      return t?.id && delete t.id, (l(r) || l(m)) && (t.maxlength = s.value.length), l(I) && (l(r) ? t.type = de.includes(l(r)) ? "tel" : "text" : t.type = l(
        I)), l(I) === "number" && delete t.maxlength, l(B) && (t.autocomplete = l(B)), l(a) || (t.autocomplete = "off"), t
    });

  function C(t) {
    w.value = !0, l(r) && l(r) === "phone" && !c.value && G(() => {
      K(t.target, c.value.length)
    }), p("focus", t)
  }

  function F(t) {
    w.value = !1, p("blur", t), l(r) && l(r) === "phone" && (c.value === "+" || c.value === "+7") && p("update:modelValue", "")
  }

  function M(t) {
    if (p("input", t), l(r) || l(m)) {
      let u = t.target.selectionEnd || 0;
      const o = t.target.value[u - 1];
      if (l(r) === "phone" && Number(t.target.value.charAt(0)) === 8 && (t.target.value = "+7"), t.target.value = E(t.target.value, s.value), u !== 0)
        for (; u < t.target.value.length && t.target.value.charAt(u - 1) !== o;) u++;
      if (K(t.target, u), l(r) === "percent" ? (t.target.value === "00" && (t.target.value = "1"), t.target.value = parseFloat(t.target.value) > 100 ? "100%" :
          t.target.value + "%") : l(r) === "months" && parseFloat(t.target.value) > 360 && (t.target.value = "360"), t.target.value !== c.value) {
        const v = l(A) ? t.target.value : E(t.target.value, s.value, !1);
        p("update:modelValue", v);
        return
      }
    }
    p("update:modelValue", t.target.value)
  }

  function H(t) {
    l($) && !/^[а-яёa-z\s]+$/i.test(t.key) && t.key !== "Backspace" && t.preventDefault()
  }

  function k(t) {
    const u = t?.clipboardData?.getData("text"),
      o = t.target;
    l(r) === "phone" && u?.[0] === "8" && (o.value = u.replace(/8/, "+7")), s.value && (o.value = E(o.value, s.value)), p("input", o.value)
  }

  function W() {
    p("update:modelValue", "")
  }
  if (l(r) || l(m)) try {
    if (s.value = ce[l(r)] || l(m) || "", !s.value) throw new Error(`VInput: mask-utils: mask ${l(r)} not found`)
  } catch (t) {
    console.log(t)
  }
  return {
    currentMask: s,
    isFocused: w,
    inputValue: c,
    currentPremask: L,
    attributes: T,
    onFocus: C,
    onBlur: F,
    onInput: M,
    onKeyDown: H,
    onPaste: k,
    clear: W
  }
}
const fe = ["aria-label", "value", "placeholder", "name", "data-test-id"],
  he = ["innerHTML"],
  ye = ["innerHTML"],
  me = J({
    __name: "VInput",
    props: {
      size: {
        default: "medium"
      },
      sizeClearBtn: {
        default: "medium"
      },
      color: {
        default: "primary"
      },
      theme: {
        default: "light"
      },
      type: {
        default: "text"
      },
      modelValue: {
        default: ""
      },
      autocomplete: {
        type: [Boolean, String],
        default: !0
      },
      autocompleteName: {
        default: ""
      },
      label: {
        default: ""
      },
      placeholder: {
        default: ""
      },
      msg: {
        default: ""
      },
      prefixIcon: {
        default: ""
      },
      suffixIcon: {
        default: ""
      },
      suffixColor: {
        default: ""
      },
      mask: {
        default: ""
      },
      customMask: {
        default: ""
      },
      premask: {
        type: Boolean,
        default: !0
      },
      keepMasked: {
        type: Boolean,
        default: !0
      },
      error: {
        type: Boolean
      },
      disabled: {
        type: Boolean
      },
      info: {},
      infoRight: {},
      readonly: {
        type: Boolean
      },
      arrowState: {
        type: [Boolean, null],
        default: null
      },
      pointer: {
        type: Boolean
      },
      required: {
        type: Boolean
      },
      name: {},
      isSearch: {
        type: Boolean,
        default: !1
      },
      absoluteHint: {
        type: Boolean,
        default: !1
      },
      isClearBtn: {
        type: Boolean,
        default: !1
      },
      statusBorder: {
        type: Boolean,
        default: !1
      },
      results: {
        default: null
      },
      fullWidth: {
        type: Boolean,
        default: !1
      },
      calendar: {
        type: Boolean,
        default: !1
      },
      lettersOnly: {
        type: Boolean,
        default: !1
      },
      displayErrorInLabel: {
        type: Boolean
      },
      displayPlaceholdaerInLabel: {
        type: Boolean,
        default: !0
      }
    },
    emits: ["focus", "blur", "input", "input-click", "update:modelValue", "search-update"],
    setup(p, {
      emit: r
    }) {
      const e = p,
        V = r,
        a = oe(),
        B = X(),
        {
          isFocused: I,
          currentMask: P,
          inputValue: z,
          currentPremask: $,
          attributes: A,
          onFocus: m,
          onBlur: w,
          onInput: s,
          onKeyDown: c,
          onPaste: L,
          clear: T
        } = pe(V, f(() => e.mask), f(() => e.modelValue), f(() => e.label), f(() => e.autocomplete), f(() => e.autocompleteName), f(() => e.type), f(() => e
          .readonly), B, f(() => e.lettersOnly), f(() => e.keepMasked), f(() => e.customMask)),
        C = y(() => e.label ? e.required ? e.label + "<span>*</span>" : e.label : ""),
        F = y(() => {
          const u = typeof B["aria-label"] == "string" ? B["aria-label"] : "";
          return re(e.label || "") || u || e.placeholder || void 0
        }),
        M = y(() => !e.displayPlaceholdaerInLabel || !e.placeholder || e.error && e.displayErrorInLabel ? !1 : !!z.value),
        H = y(() => M.value ? e.placeholder : ""),
        k = y(() => e.error && e.displayErrorInLabel ? e.msg : C.value ? C.value : H.value),
        W = y(() => e.error && e.displayErrorInLabel ? !1 : e.msg),
        t = y(() => [{
          [a[`_${e.theme}`]]: e.theme,
          [a[`_${e.color}`]]: e.color,
          [a[`_${e.size}`]]: e.size,
          [a._active]: e.modelValue,
          [a._focused]: I.value,
          [a._disabled]: e.disabled,
          [a._error]: e.error,
          [a._showLabel]: !!k.value,
          [a._hasPrefixIcon]: e.prefixIcon,
          [a._pointer]: e.pointer,
          [a._arrowUp]: e.arrowState,
          [a._search]: e.isSearch,
          [a._hasArrow]: e.arrowState !== null,
          [a._hideMask]: !e.modelValue && e.placeholder,
          [a._success]: e.mask && !e.error && P.value.length === z.value.length,
          [a.statusBorder]: e.statusBorder,
          [a._clearBtn]: e.isClearBtn,
          [a._fillWidth]: e.fullWidth,
          [a._labelError]: e.displayErrorInLabel,
          [a._placeholderLabel]: M.value,
          [a._hasLabel]: e.label
        }]);
      return (u, o) => {
        const v = ee,
          R = te,
          O = ae,
          Q = ue,
          Z = _e,
          j = ie;
        return d(), S("div", {
          class: i([n(a).VInput, n(t)])
        }, [D("div", {
          class: i(n(a).inner),
          onClick: o[5] || (o[5] = _ => V("input-click", _))
        }, [e.prefixIcon ? (d(), x(v, {
          key: 0,
          class: i([n(a).icon, n(a)._prefix, {
            [n(a)._calendar]: e.calendar
          }]),
          name: e.prefixIcon
        }, null, 8, ["class", "name"])) : h("", !0), D("input", Y(n(A), {
          "aria-label": n(F),
          class: n(a).native,
          tabindex: 0,
          value: n(z),
          placeholder: e.placeholder,
          name: e.name,
          "data-test-id": e.name,
          onBlur: o[0] || (o[0] = (..._) => n(w) && n(w)(..._)),
          onFocus: o[1] || (o[1] = (..._) => n(m) && n(m)(..._)),
          onInput: o[2] || (o[2] = (..._) => n(s) && n(s)(..._)),
          onKeydown: o[3] || (o[3] = (..._) => n(c) && n(c)(..._)),
          onPaste: o[4] || (o[4] = U((..._) => n(L) && n(L)(..._), ["stop"]))
        }), null, 16, fe), e.suffixIcon ? (d(), x(v, {
          key: 1,
          class: i([n(a).icon, n(a).suffix, {
            [n(a)[`_${e.suffixColor}`]]: e.suffixColor,
            [n(a)._calendar]: e.calendar
          }]),
          name: e.suffixIcon
        }, null, 8, ["class", "name"])) : h("", !0), e.infoRight ? (d(), x(R, {
          key: 2,
          class: i(n(a).icon),
          text: e.infoRight
        }, {
          activator: b(() => [g(v, {
            name: "mock-information"
          })]),
          _: 1
        }, 8, ["class", "text"])) : h("", !0), e.arrowState !== null ? (d(), x(v, {
          key: 3,
          class: i([n(a).icon, n(a)._arrow, {
            [n(a)._up]: e.arrowState
          }]),
          name: "mock-arrow-down-fill"
        }, null, 8, ["class"])) : h("", !0), e.premask ? (d(), S("div", {
          key: 4,
          class: i(n(a).premask),
          innerHTML: n($)
        }, null, 10, he)) : h("", !0)], 2), n(z) && e.isClearBtn ? (d(), x(O, {
          key: 0,
          class: i(n(a).clearBtn),
          size: e.sizeClearBtn,
          border: "",
          round: "",
          equal: "",
          "aria-label": "Очистить поле",
          onClick: n(T)
        }, {
          default: b(() => [g(v, {
            size: "medium",
            name: "close"
          })]),
          _: 1
        }, 8, ["class", "size", "onClick"])) : h("", !0), g(N, {
          name: "fade",
          mode: "out-in"
        }, {
          default: b(() => [n(k) ? (d(), S("div", {
            key: 0,
            class: i(n(a).label)
          }, [D("div", {
            class: i(n(a).text),
            innerHTML: n(k)
          }, null, 10, ye), e.info ? (d(), x(R, {
            key: 0,
            class: i(n(a).icon),
            text: e.info
          }, {
            activator: b(() => [g(v, {
              name: "mock-information"
            })]),
            _: 1
          }, 8, ["class", "text"])) : h("", !0)], 2)) : h("", !0)]),
          _: 1
        }), g(N, {
          name: "dropdown"
        }, {
          default: b(() => [e.isSearch && e.results && e.results.length ? (d(), S("div", {
            key: 0,
            class: i(n(a).dropdown),
            onMousedown: o[7] || (o[7] = U(() => {}, ["stop", "prevent"]))
          }, [g(Z, {
            class: i(n(a).scrollbox),
            resizable: ""
          }, {
            default: b(() => [g(Q, {
              results: e.results,
              onClick: o[6] || (o[6] = _ => V("search-update", _))
            }, null, 8, ["results"])]),
            _: 1
          }, 8, ["class"])], 34)) : h("", !0)]),
          _: 1
        }), g(N, {
          name: "fade-fast"
        }, {
          default: b(() => [n(W) ? (d(), x(j, {
            key: 0,
            absolute: e.isSearch || e.absoluteHint,
            theme: e.error ? "alert" : e.theme
          }, {
            default: b(() => [ne(le(e.msg), 1)]),
            _: 1
          }, 8, ["absolute", "theme"])) : h("", !0)]),
          _: 1
        })], 2)
      }
    }
  }),
  ve = "_VInput_yznhn_15",
  be = "__medium_yznhn_20",
  ge = "__showLabel_yznhn_20",
  xe = "_inner_yznhn_20",
  Be = "_premask_yznhn_24",
  ze = "_native_yznhn_27",
  we = "_label_yznhn_63",
  Ie = "_icon_yznhn_73",
  ke = "__prefix_yznhn_81",
  Ve = "__arrow_yznhn_84",
  Le = "__light_yznhn_92",
  Ce = "__primary_yznhn_92",
  Me = "__error_yznhn_92",
  Se = "__disabled_yznhn_92",
  Ee = "__success_yznhn_92",
  Pe = "__arrowUp_yznhn_95",
  $e = "__hasArrow_yznhn_98",
  Ae = "__focused_yznhn_98",
  Te = "__active_yznhn_136",
  Fe = "__labelError_yznhn_145",
  He = "__secondary_yznhn_149",
  We = "__tertiary_yznhn_207",
  De = "_dropdown_yznhn_276",
  Ne = "__search_yznhn_299",
  Re = "__hasLabel_yznhn_302",
  qe = "_statusBorder_yznhn_308",
  Ue = "__hasPrefixIcon_yznhn_327",
  Ke = "__pointer_yznhn_334",
  Oe = "__hideMask_yznhn_345",
  Qe = "__clearBtn_yznhn_348",
  Ze = "__fillWidth_yznhn_352",
  je = "__calendar_yznhn_387",
  Ge = "__up_yznhn_418",
  Je = "_scrollbox_yznhn_440",
  Xe = "_clearBtn_yznhn_444",
  Ye = {
    VInput: ve,
    _medium: be,
    _showLabel: ge,
    inner: xe,
    premask: Be,
    native: ze,
    label: we,
    icon: Ie,
    _prefix: ke,
    _arrow: Ve,
    _light: Le,
    _primary: Ce,
    _error: Me,
    _disabled: Se,
    _success: Ee,
    _arrowUp: Pe,
    _hasArrow: $e,
    _focused: Ae,
    _active: Te,
    _labelError: Fe,
    _secondary: He,
    _tertiary: We,
    dropdown: De,
    _search: Ne,
    _hasLabel: Re,
    statusBorder: qe,
    _hasPrefixIcon: Ue,
    _pointer: Ke,
    _hideMask: Oe,
    _clearBtn: Qe,
    _fillWidth: Ze,
    _calendar: je,
    _up: Ge,
    scrollbox: Je,
    clearBtn: Xe
  },
  et = {
    $style: Ye
  },
  st = se(me, [
    ["__cssModules", et]
  ]);
export {
  st as
  default
};