import {
  d as E,
  R as _,
  o as n,
  b as l,
  n as o,
  g as e,
  e as d,
  l as u,
  p as N,
  m as w,
  b2 as z,
  f as c,
  E as v,
  t as g,
  x as b,
  _ as P,
  az as M,
  u as I,
  h as r,
  aB as L,
  i as D
} from "./DYg5hYBM.js";
import {
  _ as S
} from "./Buiez19i.js";
import {
  f as y
} from "./j5Nkb1Ev.js";
import {
  I as V
} from "./B6WKjoCW.js";

function j() {
  function m(t, a) {
    const s = [];
    if (t?.chanel && s.push({
        label: t.chanel
      }), t?.remaining_days === null && s.push({
        label: "Постоянная",
        iconBefore: "time"
      }), t?.end_date)
      if (a === "long") {
        const i = y(t.end_date, "$d.$m.$y");
        s.push({
          label: `до ${i} г.`,
          iconBefore: "time"
        })
      } else {
        const i = y(t.end_date, "$j $e");
        s.push({
          label: `до ${i}`,
          iconBefore: "time"
        })
      } return t?.category_name && s.push({
      label: t.category_name,
      iconBefore: "border"
    }), t?.projects && t.projects?.length && t.projects.forEach(i => s.push({
      label: i.name || i
    })), s
  }
  return {
    getTagsName: m
  }
}
const G = E({
    __name: "PublicationsCard",
    props: {
      data: {},
      link: {
        default: null
      },
      heightAuto: {
        type: Boolean,
        default: !1
      },
      theme: {
        default: _.Light
      }
    },
    setup(m) {
      const t = m,
        a = I(),
        {
          getTagsName: s
        } = j(),
        i = r(() => [{
          [a._textCard]: t.data.description,
          [a._heightAuto]: !t.data.image && t.heightAuto,
          [a._grey]: t.theme === _.Grey
        }]),
        k = r(() => t.theme === _.Grey ? "white" : "grey"),
        h = r(() => s(t.data)),
        C = r(() => {
          const f = t.data.date ?? t.data.created_at;
          return y(f, "$j $e $y")
        }),
        T = r(() => t.data.description && !t.data.image),
        p = r(() => `${t.link}${t.data.id}/`);

      function $() {
        p.value && L(p.value, {
          open: {
            target: "_blank"
          }
        })
      }
      return (f, at) => {
        const B = N,
          x = S,
          A = P;
        return n(), l("article", {
          class: o([e(a).PublicationsCard, e(i)]),
          onClick: $
        }, [d("div", {
          class: o(e(a).wrapper)
        }, [t.data.image ? (n(), l("div", {
          key: 0,
          class: o(e(a).imageWrapper)
        }, [u(B, w(e(V).lazy, {
          class: e(a).image,
          image: t.data.image,
          sizes: "mobile:100vw tablet:50vw laptop:25vw desktop:25vw",
          alt: t.data?.title || e(z).IMAGE_ALT
        }), null, 16, ["class", "image", "alt"])], 2)) : c("", !0), d("div", {
          class: o(e(a).content)
        }, [e(h)?.length ? (n(), l("div", {
          key: 0,
          class: o(e(a).tags)
        }, [u(x, {
          size: e(v).Small,
          theme: e(_).Dark,
          visible: "auto",
          color: e(k),
          items: e(h),
          "icon-size": e(v).Small,
          "params-hidden": {
            tooltip: {
              bottom: !0,
              nudge: -38,
              offsetY: 8
            }
          }
        }, null, 8, ["size", "theme", "color", "items", "icon-size"])], 2)) : c("", !0), t.data.title ? (n(), l("div", {
          key: 1,
          class: o(e(a).titleBlock)
        }, [d("div", null, [t.data.title ? (n(), l("div", {
          key: 0,
          class: o(e(a).title)
        }, g(e(b)(t.data.title)), 3)) : c("", !0)])], 2)) : c("", !0), e(T) ? (n(), l("div", {
          key: 2,
          class: o(e(a).description)
        }, g(e(b)(t.data.description)), 3)) : c("", !0), d("div", {
          class: o(e(a).date)
        }, g(e(C)), 3)], 2)], 2), u(A, {
          "aria-label": e(M).MORE,
          to: e(p),
          target: "_blank",
          class: "visually-hidden"
        }, null, 8, ["aria-label", "to"])], 2)
      }
    }
  }),
  O = "_PublicationsCard_1vtty_15",
  W = "__textCard_1vtty_44",
  R = "_tags_1vtty_44",
  X = "_description_1vtty_45",
  F = "__heightAuto_1vtty_55",
  U = "__grey_1vtty_59",
  Y = "_imageWrapper_1vtty_62",
  q = "_content_1vtty_67",
  H = "_title_1vtty_72",
  J = "_wrapper_1vtty_82",
  K = "_image_1vtty_62",
  Q = "_titleBlock_1vtty_130",
  Z = "_date_1vtty_183",
  tt = {
    PublicationsCard: O,
    _textCard: W,
    tags: R,
    description: X,
    _heightAuto: F,
    _grey: U,
    imageWrapper: Y,
    content: q,
    title: H,
    wrapper: J,
    image: K,
    titleBlock: Q,
    date: Z
  },
  et = {
    $style: tt
  },
  lt = D(G, [
    ["__cssModules", et]
  ]);
export {
  lt as P, j as u
};