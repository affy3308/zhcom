import {
  d as S,
  E as g,
  a as O,
  R as I,
  k as E,
  c as v,
  aI as R,
  n,
  g as t,
  w as h,
  o as i,
  e as G,
  b as $,
  l as z,
  W as j,
  f as F,
  q,
  u as H,
  v as y,
  h as T,
  x as Y,
  i as A,
  j as K,
  P as W,
  aw as X,
  a0 as J,
  O as Q,
  an as U,
  bv as Z,
  a3 as d
} from "./DYg5hYBM.js";
import {
  u as ee
} from "./BGn2ZPQ_.js";
import {
  s as B,
  E as M,
  a as te
} from "./9svy7Ab5.js";
import {
  S as ae
} from "./CbqNsXiQ.js";
const oe = ["aria-label"],
  se = ["innerHTML"],
  ne = S({
    __name: "TooltipButton",
    props: {
      type: {
        default: "icon"
      },
      name: {
        default: ""
      },
      nameFill: {
        default: ""
      },
      text: {
        default: ""
      },
      theme: {
        default: I.Light
      },
      color: {
        default: O.Tertiary
      },
      sizeIcon: {
        default: g.LMedium
      },
      size: {
        default: g.Large
      },
      active: {
        type: Boolean,
        default: !1
      },
      disabled: {
        type: Boolean,
        default: !1
      },
      to: {
        default: ""
      },
      target: {
        default: ""
      }
    },
    emits: ["click"],
    setup(k, {
      emit: o
    }) {
      const e = k,
        x = o,
        a = H(),
        c = y(!1),
        m = T(() => [{
          [a._disabled]: e.disabled,
          [a._active]: e.active,
          [a[`_${e.size}`]]: e.size
        }]),
        b = T(() => e.text ? Y(e.text) : "");
      return E(r => {
        c.value = !r
      }, "isDesktop"), (r, l) => {
        const u = j,
          _ = q,
          w = R;
        return i(), v(w, {
          "hide-on-scroll": "",
          "hide-on-click": !1,
          disabled: t(c),
          class: n([t(a).LotTooltipButton, t(m)]),
          "max-width": "22rem",
          "single-line": ""
        }, {
          activator: h(() => [e.type === "icon" ? (i(), $("button", {
            key: 0,
            type: "button",
            class: n([t(a).button, t(a)._icon]),
            "aria-label": t(b),
            onClick: l[0] || (l[0] = p => x("click", p))
          }, [z(u, {
            name: e.name,
            size: e.sizeIcon,
            class: n(t(a).icon)
          }, null, 8, ["name", "size", "class"]), e.nameFill ? (i(), v(u, {
            key: 0,
            name: e.nameFill,
            size: e.sizeIcon,
            class: n([t(a).icon, t(a)._fill])
          }, null, 8, ["name", "size", "class"])) : F("", !0)], 10, oe)) : (i(), v(_, {
            key: 1,
            class: n(t(a).button),
            theme: e.theme,
            color: e.color,
            size: e.size,
            to: e.to,
            target: e.target,
            "aria-label": t(b),
            equal: "",
            onClick: l[1] || (l[1] = p => x("click", p))
          }, {
            default: h(() => [z(u, {
              name: e.name,
              size: e.sizeIcon,
              class: n(t(a).icon)
            }, null, 8, ["name", "size", "class"]), e.nameFill ? (i(), v(u, {
              key: 0,
              name: e.nameFill,
              size: e.sizeIcon,
              class: n([t(a).icon, t(a)._fill])
            }, null, 8, ["name", "size", "class"])) : F("", !0)]),
            _: 1
          }, 8, ["class", "theme", "color", "size", "to", "target", "aria-label"]))]),
          hintContent: h(() => [G("div", {
            class: n(t(a).text),
            innerHTML: e.text
          }, null, 10, se)]),
          _: 1
        }, 8, ["disabled", "class"])
      }
    }
  }),
  le = "_LotTooltipButton_umoda_15",
  ie = "_button_umoda_15",
  ce = "__icon_umoda_22",
  re = "__medium_umoda_34",
  ue = "__large_umoda_38",
  _e = "__active_umoda_42",
  de = "_icon_umoda_42",
  me = "__fill_umoda_45",
  pe = "_text_umoda_72",
  fe = {
    LotTooltipButton: le,
    button: ie,
    _icon: ce,
    _medium: re,
    _large: ue,
    _active: _e,
    icon: de,
    _fill: me,
    text: pe
  },
  ve = {
    $style: fe
  },
  ye = A(ne, [
    ["__cssModules", ve]
  ]),
  he = "heart",
  ze = "heart-fill",
  Te = "Перейти",
  xe = S({
    __name: "LotFavoriteButton",
    props: {
      type: {
        default: "icon"
      },
      theme: {
        default: I.Light
      },
      sizeIcon: {
        default: g.Large
      },
      data: {},
      showModalOnAdd: {
        type: Boolean,
        default: !0
      }
    },
    setup(k) {
      const o = k,
        {
          withCitySlug: e
        } = K(),
        x = e(W.FAVORITES.url),
        a = y(!1),
        c = y(!1),
        m = X(),
        b = J(),
        r = y(!1),
        l = y(null),
        {
          fly: u
        } = ee(),
        _ = T(() => {
          const s = "type" in o.data ? o.data.type : d.Flat;
          return m.favoritesIds[s]?.includes(o.data?.id?.toString() || "")
        }),
        w = T(() => _.value ? "Удалить из избранного" : "Добавить в избранное"),
        p = T(() => {
          let s = "квартиру";
          if ("type" in o.data) switch (o.data.type) {
            case d.Flat:
            default:
              s = "квартиру";
              break;
            case d.Commercial:
              s = "коммерческое помещение";
              break;
            case d.Parking:
              s = "машиноместо";
              break;
            case d.Storage:
              s = "кладовую";
              break
          }
          return `Сохранили ${s} в избранном`
        });

      function C() {
        return "type" in o.data ? o.data.type : d.Flat
      }
      async function N() {
        const s = c.value ? Promise.resolve() : u(l.value);
        await Promise.all([m.addToFavorites(o.data.id, C()), s]), o.showModalOnAdd && c.value && (a.value = !0)
      }
      async function P(s) {
        if (s.preventDefault(), s.stopPropagation(), !o.data || r.value) return;
        const L = Date.now();
        r.value = !0;
        try {
          _.value ? await m.removeFromFavorites(o.data.id, C()) : ("project" in o.data ? B(M.SaveToFavorites, te(o.data, b.location?.name)) : B(M
            .SaveToFavorites), await N())
        } catch (f) {
          console.error("Ошибка при изменении избранного:", f)
        } finally {
          const f = Date.now() - L;
          setTimeout(() => {
            r.value = !1
          }, f > 300 ? 0 : 300)
        }
      }

      function V() {
        a.value = !1
      }
      return E(s => {
        c.value = !s
      }, "isDesktop"), Q(() => _.value, s => {
        !s && a.value && (a.value = !1)
      }), (s, L) => {
        const f = Z,
          D = U;
        return i(), $("div", {
          ref_key: "wrapperRef",
          ref: l,
          class: n(s.$style.wrapper)
        }, [z(ye, {
          type: o.type,
          name: he,
          "name-fill": ze,
          text: t(w),
          active: t(_),
          theme: o.theme,
          size: t(g).Medium,
          "size-icon": o.sizeIcon,
          onClick: P
        }, null, 8, ["type", "text", "active", "theme", "size", "size-icon"]), z(D, null, {
          default: h(() => [z(f, {
            to: "#app"
          }, {
            default: h(() => [t(a) ? (i(), v(ae, {
              key: 0,
              text: t(p),
              url: t(x),
              "text-button": Te,
              onClose: V
            }, null, 8, ["text", "url"])) : F("", !0)]),
            _: 1
          })]),
          _: 1
        })], 2)
      }
    }
  }),
  be = "_wrapper_46tf2_15",
  ge = {
    wrapper: be
  },
  ke = {
    $style: ge
  },
  Be = A(xe, [
    ["__cssModules", ke]
  ]);
export {
  ye as T, Be as _
};