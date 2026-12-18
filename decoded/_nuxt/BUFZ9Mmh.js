import {
  a3 as b,
  h as g,
  Z as P,
  aC as E,
  aA as L,
  d as C,
  v as I,
  E as u,
  k as D,
  o as a,
  b as i,
  n as r,
  e as n,
  g as o,
  c as w,
  p as S,
  f as d,
  t as j,
  F as B,
  G as h,
  l as F,
  q as V,
  i as M
} from "./DYg5hYBM.js";

function q({
  project: c,
  type: v = b.Flat
}) {
  const t = g(() => {
      const s = P(c);
      return !s?.completion_quarter || !s?.completion_year ? "" : `До ${E(s.completion_quarter)} кв. ${s.completion_year} г.`
    }),
    m = g(() => {
      const s = P(c),
        p = v === b.Flat ? s.flat_min_price : s?.property_data?.min_price;
      return p ? `от ${L(Number(p))} млн ₽` : ""
    }),
    l = g(() => [t.value, m.value].filter(Boolean));
  return {
    completionProperty: t,
    minPriceText: m,
    district: l
  }
}
const A = "Фото проекта",
  N = "/images/contacts/default-card.png",
  G = C({
    __name: "ParkingProjectListCard",
    props: {
      project: {},
      type: {
        default: b.Flat
      }
    },
    emits: ["choice:project"],
    setup(c, {
      emit: v
    }) {
      const t = c,
        m = v,
        {
          district: l,
          minPriceText: s
        } = q({
          project: t.project,
          type: t.type
        }),
        p = I(u.Large),
        z = g(() => t?.project?.image ?? N);

      function k(e, _, y) {
        m("choice:project", {
          slug: e,
          name: _,
          buildings: y
        })
      }
      return D(e => {
        p.value = e === "mobile" ? u.Small : e === "tablet" ? u.Medium : u.Large
      }, "device"), (e, _) => {
        const y = S,
          $ = V;
        return a(), i("div", {
          class: r(e.$style.ParkingProjectListCard),
          onClick: _[0] || (_[0] = f => k(t.project?.slug, t.project?.name, t.project?.buildings))
        }, [n("div", {
          class: r(e.$style.wrapperSubTitle)
        }, [o(z) ? (a(), w(y, {
          key: 0,
          image: o(z),
          width: 200,
          alt: A,
          "no-lazy": "",
          "no-preview": "",
          class: r(e.$style.bgImage)
        }, null, 8, ["image", "class"])) : d("", !0), n("div", {
          class: r(e.$style.adaptiveInfo)
        }, [n("span", {
          class: r(e.$style.projectSubTitle)
        }, j(c.project.name), 3), o(s) ? (a(), i("div", {
          key: 0,
          class: r(e.$style.adaptiveList)
        }, [n("p", {
          class: r(e.$style.adaptiveDescriptionElement)
        }, j(o(s)), 3)], 2)) : d("", !0)], 2)], 2), n("div", {
          class: r(e.$style.wrapperDescription)
        }, [o(l).length ? (a(), i("ul", {
          key: 0,
          class: r(e.$style.list)
        }, [(a(!0), i(B, null, h(o(l), (f, T) => (a(), i("li", {
          key: f,
          class: r(e.$style.descriptionElement)
        }, [n("span", null, j(f), 1), T < o(l).length - 1 ? (a(), i("span", {
          key: 0,
          class: r(e.$style.seporator)
        }, null, 2)) : d("", !0)], 2))), 128))], 2)) : d("", !0)], 2), F($, {
          equal: "",
          size: o(p),
          rounded: "",
          color: "tertiary",
          "prefix-icon": "arrow-right-fill",
          "aria-label": t.project?.name ? `Выбрать ${t.project.name}` : "Выбрать проект"
        }, null, 8, ["size", "aria-label"])], 2)
      }
    }
  }),
  U = "_ParkingProjectListCard_gzrov_15",
  X = "_wrapperSubTitle_gzrov_36",
  Z = "_projectSubTitle_gzrov_51",
  H = "_wrapperDescription_gzrov_74",
  J = "_descriptionElement_gzrov_83",
  K = "_separator_gzrov_101",
  O = "_bgImage_gzrov_105",
  Q = "_seporator_gzrov_127",
  R = "_list_gzrov_142",
  W = "_adaptiveList_gzrov_153",
  Y = "_adaptiveDescriptionElement_gzrov_168",
  x = "_firstItem_gzrov_182",
  ee = "_adaptiveInfo_gzrov_199",
  te = {
    ParkingProjectListCard: U,
    wrapperSubTitle: X,
    projectSubTitle: Z,
    wrapperDescription: H,
    descriptionElement: J,
    separator: K,
    bgImage: O,
    seporator: Q,
    list: R,
    adaptiveList: W,
    adaptiveDescriptionElement: Y,
    firstItem: x,
    adaptiveInfo: ee
  },
  re = {
    $style: te
  },
  oe = M(G, [
    ["__cssModules", re]
  ]);
export {
  oe as P
};