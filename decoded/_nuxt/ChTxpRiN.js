import {
  d as r,
  b,
  n,
  g as t,
  l as a,
  q as p,
  w as i,
  o as f,
  W as V,
  u as y,
  h as z,
  i as B
} from "./DYg5hYBM.js";
import "./05mxoqqU.js";
const C = r({
    __name: "VZoom",
    props: {
      border: {
        type: Boolean,
        default: !1
      },
      disabled: {
        type: Boolean,
        default: !1
      },
      disableIn: {
        type: Boolean,
        default: !1
      },
      disableOut: {
        type: Boolean,
        default: !1
      }
    },
    setup(_) {
      const o = _,
        s = y(),
        c = z(() => [{
          [s._disabled]: o.disabled,
          [s._border]: o.border
        }]);
      return (l, e) => {
        const d = V,
          u = p;
        return f(), b("div", {
          class: n([t(s).VZoom, t(c)])
        }, [a(u, {
          tag: "button",
          color: "custom",
          size: "custom",
          disabled: o.disableIn || o.disabled,
          class: n(t(s).button),
          "aria-label": "Приблизить",
          onClick: e[0] || (e[0] = m => l.$emit("zoom-in"))
        }, {
          default: i(() => [a(d, {
            name: "plus",
            size: "lMedium"
          })]),
          _: 1
        }, 8, ["disabled", "class"]), a(u, {
          tag: "button",
          color: "custom",
          size: "custom",
          disabled: o.disableOut || o.disabled,
          class: n(t(s).button),
          "aria-label": "Отдалить",
          onClick: e[1] || (e[1] = m => l.$emit("zoom-out"))
        }, {
          default: i(() => [a(d, {
            name: "minus",
            size: "lMedium"
          })]),
          _: 1
        }, 8, ["disabled", "class"])], 2)
      }
    }
  }),
  $ = "_VZoom_124j0_15",
  x = "__border_124j0_25",
  M = "_button_124j0_30",
  Z = {
    VZoom: $,
    _border: x,
    button: M
  },
  k = {
    $style: Z
  },
  v = B(C, [
    ["__cssModules", k]
  ]);
export {
  v as
  default
};