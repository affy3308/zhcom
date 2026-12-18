import {
  aw as H,
  H as Z,
  h as n,
  a3 as G,
  ae as R,
  aC as z,
  d as E,
  u as M,
  o as a,
  c as B,
  w as T,
  g as e,
  b as l,
  n as r,
  e as $,
  l as k,
  q as ee,
  Q as oe,
  s as C,
  t as g,
  f as u,
  a1 as te,
  i as I,
  aI as se,
  a as ne,
  R as re,
  W as ae,
  E as K,
  F as V,
  G as A
} from "./DYg5hYBM.js";
import {
  g as le
} from "./DrhyrGKP.js";
import {
  T as ce
} from "./CCijRdYA.js";
import {
  _ as ie
} from "./Buiez19i.js";
import {
  F as D,
  c as S
} from "./BGn2ZPQ_.js";

function U(o) {
  const s = H(),
    t = Z(),
    c = n(() => `${o.area} м²`),
    p = [{
      value: "0",
      label: "Студия"
    }, {
      value: "1",
      label: "1 комнатная"
    }, {
      value: "2e",
      label: "1+ комнатная"
    }, {
      value: "2",
      label: "2 комнатная"
    }, {
      value: "3e",
      label: "2+ комнатная"
    }, {
      value: "3",
      label: "3 комнатная"
    }, {
      value: "4e",
      label: "3+ комнатная"
    }, {
      value: "4",
      label: "4 комнатная"
    }],
    _ = new Map(p.map(({
      value: i,
      label: m
    }) => [i, m])),
    d = n(() => {
      const {
        euro: i,
        rooms: m,
        type: X,
        number: Q,
        custom_rooms: J
      } = o;
      if (X === G.Commercial) return `Помещение №${Q}, `;
      const Y = String(J ?? ""),
        x = _.get(Y);
      return x || (m === 0 ? "Студия" : `${m}-комнатная${i?" евро":""}`)
    }),
    v = n(() => {
      const {
        floor: i,
        section: m
      } = o;
      return !i || !m ? "" : String(i.number) ? `${i.number} из ${m.floors_count} эт.` : ""
    }),
    b = n(() => {
      const {
        number_on_floor: i
      } = o;
      return i ? `№${i}` : ""
    }),
    O = n(() => o.building ? `Дом ${o.building.number}` : ""),
    f = n(() => o.section ? `Секция ${o.section?.number}` : ""),
    h = n(() => o?.number ? `№${o.number}` : ""),
    L = n(() => o.mortgage_payment ? `${R(o.mortgage_payment)} ₽/мес.` : ""),
    j = n(() => o.is_ready ? "Сдан" : o.building?.completion_year ?
      `Заселение до ${z(Number(o.building.completion_quarter)||4)} квартала ${o.building.completion_year}` : ""),
    N = n(() => o.is_ready ? "Сдан" : o.building?.completion_year ? `До ${z(Number(o.building.completion_quarter)||4)} кв. ${o.building.completion_year}.` :
    ""),
    w = n(() => {
      const i = [];
      return Object.keys(D).forEach(m => {
        o[m] && i.push({
          label: D[m]
        })
      }), i
    }),
    F = n(() => o.status === S.PAID_BOOKED || o.status === S.FREE_BOOKED),
    y = n(() => o.status === S.SALE_SOON),
    P = n(() => o.status === S.SOLD),
    W = n(() => s.removedFavoritesIds.includes(o.id.toString()) && t.fullPath?.includes("favorites"));
  return {
    title: d,
    area: c,
    floor: v,
    building: O,
    section: f,
    mortgageMinPayment: L,
    completion: j,
    completionShort: N,
    numberOnFloor: b,
    tags: w,
    isBooked: F,
    isSold: P,
    isRemovedFromFavorites: W,
    flatNumber: h,
    isSaleSoon: y
  }
}
const ue = "Вы удалили объект<br>из избранного",
  _e = "Восстановить",
  me = E({
    __name: "FavoritesRemovedOverlay",
    props: {
      data: {},
      fallbackType: {
        default: G.Flat
      }
    },
    setup(o) {
      const s = o,
        t = M(),
        c = H(),
        {
          isRemovedFromFavorites: p
        } = U(s.data);
      async function _() {
        await c.addToFavorites(s.data.id, s.data.type || s.fallbackType)
      }
      return (d, v) => {
        const b = ee;
        return a(), B(te, {
          name: "fade"
        }, {
          default: T(() => [e(p) ? (a(), l("div", {
            key: 0,
            class: r(e(t).FavoritesRemovedOverlay)
          }, [$("div", {
            innerHTML: ue
          }), k(b, {
            size: "small",
            color: "tertiary",
            theme: "accent",
            "full-width": "",
            tag: "span",
            onClick: oe(_, ["prevent", "stop"])
          }, {
            default: T(() => [C(g(_e))]),
            _: 1
          })], 2)) : u("", !0)]),
          _: 1
        })
      }
    }
  }),
  pe = "_FavoritesRemovedOverlay_udqil_15",
  de = {
    FavoritesRemovedOverlay: pe
  },
  ve = {
    $style: de
  },
  Xe = I(me, [
    ["__cssModules", ve]
  ]),
  fe = "Цена со скидкой",
  q = "При оплате наличными<br> и в ипотеку по базовым ставкам.<br> Не суммируется с другими акциями",
  ye = E({
    __name: "LotCardPrice",
    props: {
      data: {},
      size: {
        default: "medium"
      },
      direction: {
        default: "row"
      }
    },
    setup(o) {
      const s = o,
        t = M(),
        c = n(() => le(s.data)),
        p = n(() => c.value.price),
        _ = n(() => c.value.oldPrice),
        d = n(() => _.value !== null),
        v = n(() => [{
          [t._discount]: d.value,
          [t[`_${s.size}`]]: s.size,
          [t[`_${s.direction}`]]: s.direction
        }]);
      return (b, O) => {
        const f = ae,
          h = se;
        return a(), l("div", {
          class: r([e(t).LotCardPrice, e(v)])
        }, [e(p) ? (a(), l("p", {
          key: 0,
          class: r(e(t).prices)
        }, [$("span", {
          class: r(e(t).price)
        }, g(e(R)(e(p))) + " ₽", 3), e(d) ? (a(), l("span", {
          key: 0,
          class: r(e(t).oldPrice)
        }, g(e(R)(e(_))) + " ₽ ", 3)) : u("", !0)], 2)) : u("", !0), e(d) ? (a(), B(ce, {
          key: 1,
          class: r(e(t).tooltip),
          "modal-title": fe,
          "is-close-footer": ""
        }, {
          content: T(() => [$("div", {
            class: r(e(t).hint),
            innerHTML: q
          }, null, 2)]),
          default: T(() => [k(h, {
            theme: e(re).Light,
            color: e(ne).Primary,
            nudge: 14,
            "offset-x": 32,
            "max-width": "25rem",
            hoverable: ""
          }, {
            activator: T(() => [k(f, {
              name: "mock-information",
              size: e(K).SMedium,
              class: r(e(t).icon)
            }, null, 8, ["size", "class"])]),
            hintContent: T(() => [$("div", {
              class: r(e(t).hint),
              innerHTML: q
            }, null, 2)]),
            _: 1
          }, 8, ["theme", "color"])]),
          _: 1
        }, 8, ["class"])) : u("", !0)], 2)
      }
    }
  }),
  ge = "_LotCardPrice_1mhvj_15",
  be = "_prices_1mhvj_20",
  he = "_price_1mhvj_20",
  Te = "_oldPrice_1mhvj_27",
  $e = "__discount_1mhvj_31",
  Le = "__columnReverse_1mhvj_34",
  Pe = "__small_1mhvj_38",
  Ce = "__lSmall_1mhvj_53",
  Oe = "__medium_1mhvj_89",
  Se = "_icon_1mhvj_115",
  je = "_hint_1mhvj_119",
  Fe = {
    LotCardPrice: ge,
    prices: be,
    price: he,
    oldPrice: Te,
    _discount: $e,
    _columnReverse: Le,
    _small: Pe,
    _lSmall: Ce,
    _medium: Oe,
    icon: Se,
    hint: je
  },
  Re = {
    $style: Fe
  },
  Qe = I(ye, [
    ["__cssModules", Re]
  ]);

function ke() {
  function o(s) {
    return !Array.isArray(s) || s.length === 0 ? [] : s.map(c => ({
      label: c.title || c.name,
      iconSize: K.Medium,
      iconImage: c.icon,
      iconContent: c.icon_content
    }))
  }
  return {
    getTagsName: o
  }
}
const Ee = E({
    __name: "LotCardProjectInfo",
    props: {
      withTags: {
        type: Boolean,
        default: !0
      },
      paramsTag: {
        default: () => ({
          visible: "auto"
        })
      },
      data: {},
      loading: {
        type: Boolean
      },
      isCompare: {
        type: Boolean
      },
      row: {
        type: Boolean
      },
      noLazy: {
        type: Boolean
      },
      isLcp: {
        type: Boolean
      },
      type: {},
      isTooltip: {
        type: Boolean
      }
    },
    setup(o) {
      const s = o,
        t = M(),
        {
          building: c,
          section: p,
          completionShort: _,
          numberOnFloor: d,
          floor: v,
          flatNumber: b
        } = U(s.data),
        {
          getTagsName: O
        } = ke(),
        f = n(() => [_.value, c.value, p.value, v.value, b.value].filter(Boolean)),
        h = n(() => O(s.data?.tags)),
        L = n(() => [c.value, p.value, v.value, d.value].filter(Boolean)),
        j = n(() => [{
          [t._row]: s.row
        }]);
      return (N, w) => {
        const F = ie;
        return a(), l("div", {
          class: r([e(t).LotCardProjectInfo, e(j)])
        }, [$("div", {
          class: r(e(t).info)
        }, [s.data?.project?.name ? (a(), l("p", {
          key: 0,
          class: r(e(t).project)
        }, [C(g(s.data.project.name) + " ", 1), e(_) ? (a(), l("span", {
          key: 0,
          class: r(e(t).completion)
        }, [$("span", {
          class: r(e(t).separator)
        }, null, 2), C(" " + g(e(_)), 1)], 2)) : u("", !0)], 2)) : u("", !0), e(f).length ? (a(), l("ul", {
          key: 1,
          class: r(e(t).list)
        }, [(a(!0), l(V, null, A(e(f), (y, P) => (a(), l("li", {
          key: y,
          class: r(e(t).item)
        }, [C(g(y) + " ", 1), P < e(f).length - 1 ? (a(), l("span", {
          key: 0,
          class: r(e(t).separator)
        }, null, 2)) : u("", !0)], 2))), 128))], 2)) : u("", !0), e(L).length ? (a(), l("ul", {
          key: 2,
          class: r([e(t).list, e(t)._adaptive])
        }, [(a(!0), l(V, null, A(e(L), (y, P) => (a(), l("li", {
          key: y,
          class: r(e(t).item)
        }, [C(g(y) + " ", 1), P < e(L).length - 1 ? (a(), l("span", {
          key: 0,
          class: r(e(t).separator)
        }, null, 2)) : u("", !0)], 2))), 128))], 2)) : u("", !0)], 2), s.withTags ? (a(), l("div", {
          key: 0,
          class: r(e(t).tags)
        }, [e(h)?.length ? (a(), B(F, {
          key: 0,
          visible: s.paramsTag?.visible || "auto",
          items: e(h),
          color: "grey",
          size: "small"
        }, null, 8, ["visible", "items"])) : u("", !0)], 2)) : u("", !0)], 2)
      }
    }
  }),
  Me = "_LotCardProjectInfo_v7iro_15",
  Be = "_info_v7iro_20",
  Ie = "_project_v7iro_25",
  Ne = "_completion_v7iro_34",
  we = "_list_v7iro_44",
  xe = "_item_v7iro_45",
  ze = "__adaptive_v7iro_57",
  Ve = "_tags_v7iro_61",
  Ae = "_separator_v7iro_64",
  De = {
    LotCardProjectInfo: Me,
    info: Be,
    project: Ie,
    completion: Ne,
    list: we,
    item: xe,
    _adaptive: ze,
    tags: Ve,
    separator: Ae
  },
  qe = {
    $style: De
  },
  Je = I(Ee, [
    ["__cssModules", qe]
  ]);
export {
  Xe as F, Qe as L, Je as a, ke as b, U as u
};