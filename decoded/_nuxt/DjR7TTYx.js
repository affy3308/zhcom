import S from "./BC6SpXNi.js";
import {
  d as x,
  bn as I,
  D as $,
  b as o,
  n as t,
  g as s,
  e as n,
  l as u,
  w as v,
  N as B,
  f as p,
  a1 as b,
  y as F,
  al as N,
  am as f,
  o as i,
  s as R,
  t as k,
  a7 as V,
  ad as L,
  F as T,
  G as D,
  Q as z,
  u as j,
  v as E,
  h as G,
  i as O
} from "./DYg5hYBM.js";
const Q = ["onClick"],
  U = x({
    __name: "MenuPageMobile",
    props: {
      menuItems: {},
      visibleFixed: {
        type: Boolean
      },
      name: {},
      flatCount: {},
      linkBtn: {},
      buttonText: {},
      activeId: {},
      isStatic: {
        type: Boolean,
        default: !1
      }
    },
    emits: ["select"],
    setup(_, {
      emit: M
    }) {
      const l = _,
        w = M,
        e = j(),
        m = F("vMenuRef"),
        a = E(!1),
        h = G(() => [{
          [e._active]: a.value,
          [e._visible]: l.visibleFixed,
          [e._shadow]: !a.value
        }]);

      function y(c) {
        w("select", c), a.value = !1, f()
      }
      const g = () => {
        l.isStatic || (a.value = !a.value, a.value ? N() : f())
      };

      function r() {
        a.value = !1, f()
      }
      return I(m, () => {
        a.value && r()
      }), $(() => {
        a.value && r()
      }), (c, oe) => {
        const C = S;
        return i(), o("div", {
          ref_key: "vMenuRef",
          ref: m,
          class: t([s(e).MenuPageMobile, s(h)])
        }, [n("div", {
          class: t(s(e).header)
        }, [u(C, {
          class: t(s(e).select),
          disabled: !1,
          icon: l.isStatic ? void 0 : "arrow-down-fill",
          type: "menuProject",
          size: "large",
          "always-interacting": "",
          onClick: g
        }, {
          default: v(() => [R(k(_.name), 1)]),
          _: 1
        }, 8, ["class", "icon"]), c.$slots.buttons ? (i(), o("div", {
          key: 0,
          class: t(s(e).buttons)
        }, [B(c.$slots, "buttons")], 2)) : p("", !0), u(b, {
          name: "fade",
          mode: "out-in",
          persisted: ""
        }, {
          default: v(() => [V(n("div", {
            key: "dropdown",
            class: t(s(e).dropdown)
          }, [n("div", {
            "data-scroll-lock-scrollable": "",
            class: t([s(e).list, "custom-scrollbar"])
          }, [n("ul", {
            ref: "listRef",
            class: t(s(e).tabs),
            role: "tablist"
          }, [(i(!0), o(T, null, D(_.menuItems, (d, P) => (i(), o("li", {
            key: `${d.id}_${P}`,
            class: t([s(e).linkItem, {
              [s(e)._active]: d.id === l.activeId
            }]),
            onClick: ne => y(d)
          }, [n("div", {
            class: t(s(e).link)
          }, k(d.title), 3)], 10, Q))), 128))], 2)], 2)], 2), [
            [L, s(a) && l.visibleFixed]
          ])]),
          _: 1
        })], 2), u(b, {
          name: "fade",
          mode: "out-in"
        }, {
          default: v(() => [s(a) ? (i(), o("div", {
            key: 0,
            class: t(s(e).overlay),
            onMousedown: z(r, ["self"])
          }, null, 34)) : p("", !0)]),
          _: 1
        })], 2)
      }
    }
  }),
  q = "_MenuPageMobile_19pac_15",
  A = "__visible_19pac_31",
  H = "__active_19pac_35",
  J = "_header_19pac_35",
  K = "_select_19pac_38",
  W = "__shadow_19pac_41",
  X = "_dropdown_19pac_45",
  Y = "_list_19pac_63",
  Z = "_linkItem_19pac_108",
  ee = "_link_19pac_108",
  se = "_overlay_19pac_143",
  ae = "_tabs_19pac_155",
  te = {
    MenuPageMobile: q,
    _visible: A,
    _active: H,
    header: J,
    select: K,
    _shadow: W,
    dropdown: X,
    list: Y,
    linkItem: Z,
    link: ee,
    overlay: se,
    tabs: ae
  },
  le = {
    $style: te
  },
  de = O(U, [
    ["__cssModules", le]
  ]);
export {
  de as M
};