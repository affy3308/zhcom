import {
  d as m,
  u as w,
  o as n,
  b as i,
  n as s,
  g as c,
  e as r,
  c as _,
  p as g,
  W as M,
  f as a,
  t as o,
  h as f,
  i as v
} from "./DYg5hYBM.js";
const z = m({
    __name: "MainMenuProjectCard",
    props: {
      icon: {
        default: ""
      },
      image: {
        default: ""
      },
      title: {
        default: ""
      },
      description: {
        default: ""
      },
      district: {
        default: ""
      }
    },
    setup(l) {
      const t = l,
        e = w(),
        d = f(() => [{
          [e._withIcon]: t.icon
        }]);
      return (b, D) => {
        const p = g,
          u = M;
        return n(), i("div", {
          class: s([c(e).MainMenuProjectCard, c(d)])
        }, [r("div", {
          class: s(c(e).wrapperImage)
        }, [t.image ? (n(), _(p, {
          key: 0,
          class: s(c(e).image),
          image: t.image,
          width: 120,
          height: 120,
          alt: t?.title || "Изображение",
          "no-lazy": ""
        }, null, 8, ["class", "image", "alt"])) : t.icon ? (n(), _(u, {
          key: 1,
          class: s(c(e).icon),
          name: t.icon,
          size: "custom"
        }, null, 8, ["class", "name"])) : a("", !0)], 2), r("div", {
          class: s(c(e).container)
        }, [t.title ? (n(), i("p", {
          key: 0,
          class: s(c(e).title)
        }, o(t.title), 3)) : a("", !0), t.description || t.district ? (n(), i("div", {
          key: 1,
          class: s(c(e).info)
        }, [t.description ? (n(), i("p", {
          key: 0,
          class: s(c(e).price)
        }, o(t.description), 3)) : a("", !0), t.description && t.district ? (n(), i("span", {
          key: 1,
          class: s(c(e).circle)
        }, null, 2)) : a("", !0), t.district ? (n(), i("p", {
          key: 2,
          class: s(c(e).district)
        }, o(t.district), 3)) : a("", !0)], 2)) : a("", !0)], 2)], 2)
      }
    }
  }),
  y = "_MainMenuProjectCard_vz5w0_15",
  k = "_wrapperImage_vz5w0_26",
  C = "_image_vz5w0_36",
  I = "_icon_vz5w0_41",
  h = "_container_vz5w0_56",
  j = "_title_vz5w0_66",
  P = "_info_vz5w0_85",
  x = "_circle_vz5w0_107",
  B = "_district_vz5w0_114",
  V = "__withIcon_vz5w0_120",
  $ = {
    MainMenuProjectCard: y,
    wrapperImage: k,
    image: C,
    icon: I,
    container: h,
    title: j,
    info: P,
    circle: x,
    district: B,
    _withIcon: V
  },
  N = {
    $style: $
  },
  L = v(z, [
    ["__cssModules", N]
  ]);
export {
  L as M
};