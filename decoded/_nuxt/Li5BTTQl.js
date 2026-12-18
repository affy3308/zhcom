import {
  d as Q,
  b as o,
  g as t,
  n as l,
  f as y,
  e as d,
  l as h,
  w as $,
  a1 as E,
  c as W,
  F as J,
  G as K,
  Q as C,
  W as O,
  q as P,
  h as _,
  o as a,
  t as F,
  bu as X,
  u as Y,
  A as c,
  i as Z
} from "./DYg5hYBM.js";
import ee from "./D-WPymRQ.js";
import {
  u as te
} from "./CBzAmvCj.js";
import "./05mxoqqU.js";
import "./BBpftny1.js";
const se = ["innerHTML"],
  le = ["for", "data-test-id"],
  ne = ["id", "accept", "multiple", "name"],
  ae = ["innerHTML"],
  oe = ["innerHTML"],
  ie = Q({
    __name: "VFile",
    props: {
      label: {
        default: "Выбрать файл"
      },
      mobileLabel: {
        default: "Выбрать файл"
      },
      fieldLabel: {
        default: ""
      },
      size: {
        default: "medium"
      },
      theme: {
        default: "light"
      },
      placeholder: {
        default: "Выберите файл в формате <br> .jpg, .png, .pdf до 10 МБайт"
      },
      maxFilesCount: {
        default: 1
      },
      maxFileSize: {
        default: 10485760
      },
      maxSizeErrorText: {
        default: "Размер прикреплённого файла не должен превышать"
      },
      fileTypes: {
        default: () => ["image/png", "image/jpeg", "image/bmp", "application/pdf"]
      },
      fileTypeError: {
        default: "Принимаются только форматы изображений (png, jpeg, bmp, pdf)"
      },
      duplicateFileError: {
        default: "Этот файл уже загружен"
      },
      serverError: {
        default: ""
      },
      disabled: {
        type: Boolean,
        default: !1
      },
      info: {
        default: ""
      },
      name: {
        default: ""
      },
      required: {
        type: Boolean
      }
    },
    emits: ["change"],
    setup(r, {
      emit: M
    }) {
      const s = r,
        B = M,
        f = Y(),
        k = X(),
        {
          fileName: V,
          currentFiles: i,
          acceptedTypes: w,
          error: b,
          handleFileChange: x,
          handleDelete: T,
          fileExt: H
        } = te(B, c(() => s.label), "", c(() => s.placeholder), c(() => s.serverError), c(() => s.fileTypes), c(() => s.maxFilesCount), c(() => s
          .maxFileSize), c(() => s.maxSizeErrorText), c(() => s.fileTypeError)),
        p = _(() => !!b.value || !!s.serverError),
        S = _(() => [{
          [f[`_${s.theme}`]]: s.theme,
          [f[`_${s.size}`]]: s.size,
          [f._active]: i.value.length,
          [f._disabled]: s.disabled,
          [f._error]: p.value
        }]),
        u = _(() => s.maxFilesCount > 1),
        D = _(() => u.value && i.value.length >= s.maxFilesCount),
        v = _(() => {
          switch (!0) {
            case p.value:
              return "close";
            case !!i.value?.length:
              return "checkbox";
            default:
              return "upload"
          }
        }),
        g = _(() => {
          switch (!0) {
            case p.value:
              return {
                title: "Произошла ошибка", button: "Попробовать еще раз"
              };
            case !!(!u.value && i.value?.length):
              return {
                title: "Файл загружен", button: "Удалить файл", text: "Файл загружен"
              };
            default:
              return {
                title: s.label, button: "Выбрать файл", text: s.placeholder
              }
          }
        }),
        I = _(() => s.required ? s.fieldLabel + "<span>*</span>" : s.fieldLabel);

      function N(e) {
        !u.value && i.value?.length && T(e)
      }

      function q(e, n) {
        const j = n ? e.dataTransfer?.files : e.target?.files;
        return Array.from(j ?? [])
      }

      function R(e) {
        return i.value.some(n => n.name === e.name && n.size === e.size && n.lastModified === e.lastModified)
      }

      function L(e, n) {
        u.value && q(e, n).some(R) ? b.value = s.duplicateFileError : x(e, n), e.target instanceof HTMLInputElement && (e.target.value = "")
      }
      return (e, n) => {
        const j = O,
          A = P,
          U = ee;
        return a(), o("div", {
          class: l([e.$style.VFile, t(S)])
        }, [r.fieldLabel ? (a(), o("div", {
          key: 0,
          class: l(e.$style.heading),
          innerHTML: t(I)
        }, null, 10, se)) : y("", !0), d("div", {
          class: l(e.$style.wrapper),
          onDrop: n[1] || (n[1] = C(m => L(m, !0), ["prevent"])),
          onDragover: C(() => {}, ["prevent"])
        }, [d("div", {
          class: l(e.$style.container)
        }, [d("label", {
          for: `file_${t(k)}`,
          class: l(e.$style.label),
          "data-test-id": r.name
        }, [d("input", {
          id: `file_${t(k)}`,
          ref: "fileRef",
          type: "file",
          class: l(e.$style.input),
          accept: t(w),
          multiple: t(u),
          name: r.name,
          onChange: n[0] || (n[0] = m => L(m, !1))
        }, null, 42, ne), d("span", {
          class: l(e.$style.header)
        }, [d("span", {
          class: l(e.$style.cont)
        }, [(a(), o("span", {
          key: t(v),
          class: l([e.$style.icon, e.$style[`_${t(v)}`]])
        }, [h(j, {
          name: t(v),
          size: "custom"
        }, null, 8, ["name"])], 2))], 2)], 2), h(E, {
          mode: "out-in",
          name: "fade"
        }, {
          default: $(() => [(a(), o("div", {
            key: t(g).title,
            class: l(e.$style.content)
          }, [d("div", {
            class: l(e.$style.title),
            innerHTML: t(g).text
          }, null, 10, ae), !t(p) && !t(u) && t(i).length ? (a(), o("span", {
            key: 0,
            class: l(e.$style.name)
          }, F(t(V)) + "." + F(t(H)), 3)) : y("", !0), t(p) ? (a(), o("div", {
            key: 1,
            class: l(e.$style.error),
            innerHTML: t(b) || r.serverError
          }, null, 10, oe)) : y("", !0)], 2))]),
          _: 1
        }), t(D) ? y("", !0) : (a(), W(A, {
          key: 0,
          class: l(e.$style.btn),
          tag: "span",
          "full-width": "",
          theme: "grey",
          color: "tertiary",
          disabled: r.disabled,
          onClick: N
        }, {
          default: $(() => [h(E, {
            mode: "out-in",
            name: "fade"
          }, {
            default: $(() => [(a(), o("span", {
              key: t(g).button
            }, F(t(g).button), 1))]),
            _: 1
          })]),
          _: 1
        }, 8, ["class", "disabled"]))], 10, le), t(u) && t(i).length ? (a(), o("ul", {
          key: 0,
          class: l(e.$style.list)
        }, [(a(!0), o(J, null, K(t(i), (m, z) => (a(), o("li", {
          key: `${m.name}_${z}`
        }, [h(U, {
          class: l(e.$style.file),
          file: m,
          size: r.size,
          theme: r.theme,
          onDelete: G => t(T)(G, z)
        }, null, 8, ["class", "file", "size", "theme", "onDelete"])]))), 128))], 2)) : y("", !0)], 2)], 34)], 2)
      }
    }
  }),
  re = "_VFile_1gyjs_16",
  ce = "__medium_1gyjs_19",
  ue = "_heading_1gyjs_19",
  de = "_label_1gyjs_25",
  _e = "_header_1gyjs_28",
  me = "_icon_1gyjs_32",
  fe = "_title_1gyjs_36",
  pe = "_name_1gyjs_42",
  ye = "_error_1gyjs_43",
  ge = "__light_1gyjs_52",
  he = "__close_1gyjs_66",
  be = "__checkbox_1gyjs_69",
  ve = "__disabled_1gyjs_81",
  je = "_wrapper_1gyjs_84",
  $e = "__error_1gyjs_96",
  Fe = "_list_1gyjs_105",
  ke = "_file_1gyjs_109",
  Te = "_container_1gyjs_113",
  Le = "_cont_1gyjs_113",
  ze = "_rect_1gyjs_147",
  Ee = "__multi_1gyjs_160",
  Ce = "_content_1gyjs_172",
  Me = "_input_1gyjs_193",
  Be = {
    VFile: re,
    _medium: ce,
    heading: ue,
    label: de,
    header: _e,
    icon: me,
    title: fe,
    name: pe,
    error: ye,
    _light: ge,
    _close: he,
    _checkbox: be,
    _disabled: ve,
    wrapper: je,
    _error: $e,
    list: Fe,
    file: ke,
    container: Te,
    cont: Le,
    rect: ze,
    _multi: Ee,
    content: Ce,
    input: Me
  },
  Ve = {
    $style: Be
  },
  Ie = Z(ie, [
    ["__cssModules", Ve]
  ]);
export {
  Ie as
  default
};