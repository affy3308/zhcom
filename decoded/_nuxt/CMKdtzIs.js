import E from "./FFb1ww2e.js";
import {
  d as j,
  E as m,
  R as O,
  a as z,
  v as D,
  a0 as V,
  k as A,
  b as d,
  n as a,
  g as t,
  c as w,
  w as I,
  r as R,
  e as y,
  t as p,
  f as b,
  o as s,
  F as h,
  s as $,
  aJ as C,
  u as N,
  h as g,
  y as P,
  i as F
} from "./DYg5hYBM.js";
const W = j({
    __name: "SelectCity",
    props: {
      withTooltip: {
        type: Boolean,
        default: !0
      },
      mobileModal: {
        type: Boolean,
        default: !1
      },
      modalOption: {
        default: () => ({})
      },
      buttonOption: {
        default: () => ({
          size: "custom",
          color: z.Tertiary,
          border: !1,
          theme: O.Dark,
          hitArea: !0
        })
      },
      iconRightOption: {
        default: () => ({
          name: "arrow-down-fill",
          size: m.Large
        })
      },
      title: {},
      titleMobile: {},
      titleMobileTwo: {
        default: ""
      },
      size: {
        default: "large"
      },
      hasPadding: {
        type: Boolean,
        default: !0
      },
      project: {
        default: ""
      },
      isLargeTitle: {
        type: Boolean,
        default: !1
      },
      isWrapCity: {
        type: Boolean,
        default: !1
      },
      titleTag: {
        default: "div"
      }
    },
    emits: ["city-changed"],
    setup(n, {
      emit: S
    }) {
      const e = n,
        L = S,
        i = N(),
        f = D(m.Large),
        v = P("citySelect"),
        r = V();

      function k(o) {
        r.setLocation(o), L("city-changed", o)
      }
      const T = g(() => {
          const o = r.city ?? [];
          if (!o.length) return [];
          const u = r.location?.ref_id?.toString() ?? null,
            l = o.map(_ => ({
              label: _.abbreviation || _.name,
              value: String(_.ref_id),
              prepositional: _.prepositional
            }));
          if (!u) return l;
          const c = l.findIndex(_ => _.value === u);
          return c <= 0 ? l : [l[c], ...l.slice(0, c), ...l.slice(c + 1)]
        }),
        x = g(() => {
          const o = r.location;
          return !o || o.id === null ? C.LABEL : r.location.prepositional
        }),
        M = g(() => [{
          [i[`_${e.size}`]]: e.size,
          [i._largeTitle]: e.isLargeTitle,
          [i._wrapCity]: e.isWrapCity
        }]),
        B = g(() => ({
          title: C.MODAL_TITLE,
          autoHeight: !0,
          swipeClose: !0,
          isClose: !1,
          animation: "slide_bottom",
          align: "bottom",
          sizeOption: f
        }));
      return A(o => {
        f.value = o ? m.Small : m.Large
      }, "isMobile"), (o, u) => {
        const l = E;
        return s(), d("div", {
          class: a([t(i).SelectCity, t(M)])
        }, [(s(), w(R(e.titleTag), {
          class: a(t(i).title)
        }, {
          default: I(() => [e.title === e.titleMobile ? (s(), d(h, {
            key: 0
          }, [$(p(e.title), 1)], 64)) : (s(), d(h, {
            key: 1
          }, [y("span", {
            class: a([t(i).titleText, t(i)._desktop])
          }, p(e.title), 3), y("span", {
            class: a([t(i).titleText, t(i)._adaptive])
          }, p(e.titleMobile), 3)], 64))]),
          _: 1
        }, 8, ["class"])), y("div", {
          class: a(t(i).row)
        }, [n.titleMobileTwo ? (s(), d("span", {
          key: 0,
          class: a([t(i).title, t(i)._mobile])
        }, p(n.titleMobileTwo), 3)) : b("", !0), n.project ? (s(), d("span", {
          key: 1,
          class: a(t(i).project)
        }, p(n.project), 3)) : b("", !0), t(T)?.length && !n.project ? (s(), w(l, {
          key: 2,
          ref_key: "citySelect",
          ref: v,
          class: a(t(i).dropdown),
          value: t(r).location?.ref_id?.toString(),
          specs: t(T),
          "overflow-visible": "",
          color: t(z).Primary,
          "button-option": e.buttonOption,
          "size-label": e.size,
          "icon-right-option": e.iconRightOption,
          "modal-option": t(B),
          position: "right",
          label: t(x) ?? t(C).LABEL,
          "additional-label-filter": () => "",
          "dropdown-width": "24.4rem",
          "dropdown-height": "auto",
          "is-close-footer": "",
          size: t(f),
          "has-padding": e.hasPadding,
          "is-large-label": e.isLargeTitle,
          "onUpdate:modelValue": u[0] || (u[0] = c => k(c))
        }, null, 8, ["class", "value", "specs", "color", "button-option", "size-label", "icon-right-option", "modal-option", "label", "size",
          "has-padding", "is-large-label"
        ])) : b("", !0)], 2)], 2)
      }
    }
  }),
  H = "_SelectCity_1uzti_15",
  J = "__medium_1uzti_18",
  U = "_title_1uzti_18",
  X = "_project_1uzti_19",
  Y = "__large_1uzti_51",
  q = "__small_1uzti_76",
  G = "__xLarge_1uzti_100",
  K = "__largeTitle_1uzti_115",
  Q = "__wrapCity_1uzti_123",
  Z = "__mobile_1uzti_126",
  tt = "_titleText_1uzti_158",
  et = "__adaptive_1uzti_158",
  it = "__desktop_1uzti_162",
  ot = "_row_1uzti_170",
  lt = {
    SelectCity: H,
    _medium: J,
    title: U,
    project: X,
    _large: Y,
    _small: q,
    _xLarge: G,
    _largeTitle: K,
    _wrapCity: Q,
    _mobile: Z,
    titleText: tt,
    _adaptive: et,
    _desktop: it,
    row: ot
  },
  at = {
    $style: lt
  },
  rt = F(W, [
    ["__cssModules", at]
  ]);
export {
  rt as S
};