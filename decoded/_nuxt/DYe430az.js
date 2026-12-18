import R from "./DqLUb6vT.js";
import E from "./CEhZRjgH.js";
import {
  d as w,
  v as z,
  E as v,
  k as I,
  o as u,
  b as _,
  n as l,
  g as r,
  c as C,
  f as F,
  l as h,
  h as P,
  i as M,
  p as W,
  e as k,
  q as N,
  R as G,
  a as Y,
  w as L,
  W as X,
  s as A,
  t as S,
  r as j,
  F as O,
  G as q,
  A as B,
  a8 as J,
  a7 as K,
  a4 as Q,
  m as V,
  N as H,
  u as Z,
  S as x
} from "./DYg5hYBM.js";
import {
  P as ee
} from "./BRds-034.js";
import {
  P as te
} from "./4xPXkeEe.js";
import {
  P as U
} from "./DjZMmgTU.js";
import {
  _ as se
} from "./CkhpGIdL.js";
import {
  u as oe
} from "./CCLFCdBn.js";
const le = w({
    __name: "NewsFilter",
    props: {
      specs: {},
      facets: {},
      values: {},
      count: {},
      fullWidth: {
        type: Boolean
      },
      isDropdown: {
        type: Boolean
      },
      isModal: {
        type: Boolean
      },
      hasLabel: {
        type: Boolean
      },
      label: {},
      value: {},
      placeholder: {},
      infoTooltip: {}
    },
    emits: ["change"],
    setup(e, {
      emit: n
    }) {
      const d = e,
        t = n,
        s = z(null),
        m = z(null),
        p = z(v.Large),
        b = P(() => {
          let c = [{
            label: "Все",
            value: null
          }];
          const f = d.specs?.category;
          return f?.length && (c = [...c, ...f]), c
        }),
        o = P(() => d.values?.category || m.value);

      function y(c) {
        t("change", c)
      }
      async function g(c) {
        c.category !== s.value && (s.value = c.category, y({
          category: s.value
        }))
      }
      return I(c => {
        p.value = c ? v.Small : v.Large
      }, "isMobile"), (c, f) => {
        const i = R,
          a = E;
        return u(), _("div", {
          class: l(c.$style.NewsFilter)
        }, [r(b)?.length > 2 ? (u(), C(i, {
          key: 0,
          "model-value": r(o),
          specs: r(b),
          facets: e.facets?.category,
          size: r(v).Medium,
          name: "category",
          border: "",
          class: l(c.$style.categoriesDesktop),
          "onUpdate:modelValue": f[0] || (f[0] = $ => g($))
        }, null, 8, ["model-value", "specs", "facets", "size", "class"])) : F("", !0), r(b)?.length > 2 ? (u(), C(a, {
          key: 1,
          name: "category",
          label: "Тип новости",
          class: l(c.$style.categoriesMobile),
          multiple: "",
          placeholder: "Все",
          "title-modal": "Тип новости",
          "mobile-modal": "",
          "dropdown-width": "24.4rem",
          "modal-params": {
            title: "Тип новости",
            align: "bottom",
            swipeClose: !0,
            isCloseFooter: !0,
            isClose: !1,
            sizeOption: r(p),
            animation: "slide_bottom"
          },
          "reset-label": "Все",
          facets: e.facets?.category,
          specs: e.specs?.category,
          "model-value": e.values.category,
          "onUpdate:modelValue": f[1] || (f[1] = $ => t("change", $))
        }, null, 8, ["class", "modal-params", "facets", "specs", "model-value"])) : F("", !0), h(a, {
          name: "projects",
          label: "Проект",
          class: l(c.$style.selectProject),
          multiple: "",
          "dropdown-width": "24.4rem",
          placeholder: "Все проекты",
          "mobile-modal": "",
          "reset-label": "Все проекты",
          facets: e.facets?.projects,
          specs: e.specs.projects,
          "model-value": e.values.project,
          "modal-params": {
            title: "Выберите проект",
            swipeClose: !0,
            isClose: !1,
            sizeOption: r(p),
            animation: "slide_bottom",
            isCloseFooter: !0,
            align: "bottom"
          },
          "onUpdate:modelValue": f[2] || (f[2] = $ => t("change", $))
        }, null, 8, ["class", "facets", "specs", "model-value", "modal-params"]), h(a, {
          name: "year",
          label: "Год",
          "dropdown-width": "24.4rem",
          class: l(c.$style.selectYear),
          placeholder: "Все года",
          multiple: "",
          "reset-label": "Все года",
          "modal-params": {
            title: "Выберите год",
            swipeClose: !0,
            isClose: !1,
            sizeOption: r(p),
            animation: "slide_bottom",
            isCloseFooter: !0,
            align: "bottom"
          },
          "title-modal": "Год",
          "mobile-modal": "",
          facets: e.facets?.year,
          specs: e.specs.year,
          "model-value": e.values.year,
          "onUpdate:modelValue": f[3] || (f[3] = $ => t("change", $))
        }, null, 8, ["class", "modal-params", "facets", "specs", "model-value"])], 2)
      }
    }
  }),
  ae = "_NewsFilter_1ag6h_15",
  ne = "_selectProject_1ag6h_25",
  ie = "_selectYear_1ag6h_29",
  re = "_categoriesDesktop_1ag6h_34",
  ce = "_categoriesMobile_1ag6h_39",
  de = {
    NewsFilter: ae,
    selectProject: ne,
    selectYear: ie,
    categoriesDesktop: re,
    categoriesMobile: ce
  },
  ue = {
    $style: de
  },
  me = M(le, [
    ["__cssModules", ue]
  ]),
  pe = [{
    name: "news",
    component: me,
    props: {
      hasLabel: !1
    }
  }],
  fe = w({
    __name: "MediaFilter",
    props: {
      specs: {},
      facets: {},
      values: {},
      count: {},
      fullWidth: {
        type: Boolean
      },
      isDropdown: {
        type: Boolean
      },
      isModal: {
        type: Boolean
      },
      hasLabel: {
        type: Boolean
      },
      label: {},
      value: {},
      placeholder: {},
      infoTooltip: {}
    },
    emits: ["change"],
    setup(e, {
      emit: n
    }) {
      const d = z(v.Large),
        t = n;
      return I(s => {
        d.value = s ? v.Small : v.Large
      }, "isMobile"), (s, m) => {
        const p = E;
        return u(), _("div", {
          class: l(s.$style.MediaFilter)
        }, [h(p, {
          name: "year",
          label: "Год",
          "mobile-modal": "",
          "dropdown-width": "24.4rem",
          class: l(s.$style.selectYear),
          placeholder: "Все года",
          multiple: "",
          "modal-params": {
            title: "Выберите год",
            swipeClose: !0,
            isClose: !1,
            sizeOption: r(d),
            isCloseFooter: !0,
            align: "bottom",
            animation: "slide_bottom"
          },
          "reset-label": "Все года",
          facets: e.facets?.year,
          specs: e.specs.year,
          "model-value": e.values.year,
          "onUpdate:modelValue": m[0] || (m[0] = b => t("change", b))
        }, null, 8, ["class", "modal-params", "facets", "specs", "model-value"])], 2)
      }
    }
  }),
  ye = "_MediaFilter_1nwde_15",
  ge = "_selectYear_1nwde_25",
  _e = {
    MediaFilter: ye,
    selectYear: ge
  },
  $e = {
    $style: _e
  },
  ve = M(fe, [
    ["__cssModules", $e]
  ]),
  be = [{
    name: "media",
    component: ve,
    props: {
      hasLabel: !1
    }
  }],
  he = w({
    __name: "PromosFilter",
    props: {
      specs: {},
      facets: {},
      values: {},
      count: {},
      fullWidth: {
        type: Boolean
      },
      isDropdown: {
        type: Boolean
      },
      isModal: {
        type: Boolean
      },
      hasLabel: {
        type: Boolean
      },
      label: {},
      value: {},
      placeholder: {},
      infoTooltip: {}
    },
    emits: ["change"],
    setup(e, {
      emit: n
    }) {
      const d = e,
        t = n,
        s = z(v.Large),
        m = z(null),
        p = P(() => {
          const i = [{
              label: "Все",
              value: null
            }],
            a = d.specs?.unlimited ?? [];
          return [...i, ...a]
        }),
        b = P(() => d.values?.unlimited ?? null),
        o = P(() => (d.specs?.unlimited ?? []).map(a => ({
          ...a,
          value: typeof a.value == "boolean" ? String(a.value) : a.value
        }))),
        y = P(() => (d.facets?.unlimited ?? []).map(a => typeof a == "boolean" ? String(a) : a)),
        g = P(() => {
          const i = d.values?.unlimited;
          return typeof i == "boolean" ? String(i) : i ?? null
        });

      function c(i) {
        let a = null;
        i === null ? a = null : typeof i == "object" && "unlimited" in i ? a = i.unlimited : a = i, !(a === m.value || a === b.value) && (m.value = a, t(
          "change", {
            unlimited: a
          }))
      }

      function f(i) {
        const a = i && typeof i == "object" ? i.unlimited : i;
        let $;
        a === "true" ? $ = !0 : a === "false" ? $ = !1 : $ = a ?? null, t("change", {
          unlimited: $
        })
      }
      return I(i => {
        s.value = i ? v.Small : v.Large
      }, "isMobile"), (i, a) => {
        const $ = R,
          T = E;
        return u(), _("div", {
          class: l(i.$style.PromosFilter)
        }, [h($, {
          "model-value": r(b),
          specs: r(p),
          facets: e.facets?.unlimited,
          size: r(v).Medium,
          border: "",
          class: l(i.$style.categoriesDesktop),
          "onUpdate:modelValue": c
        }, null, 8, ["model-value", "specs", "facets", "size", "class"]), h(T, {
          name: "unlimited",
          label: "Формат акций",
          class: l(i.$style.categoriesMobile),
          placeholder: "Все",
          "title-modal": "Формат акций",
          "mobile-modal": "",
          "dropdown-width": "24.4rem",
          "modal-params": {
            title: "Выберите формат акции",
            swipeClose: !0,
            isClose: !1,
            sizeOption: r(s),
            isCloseFooter: !0,
            animation: "slide_bottom",
            align: "bottom"
          },
          "reset-label": "Все",
          facets: r(y),
          specs: r(o),
          "model-value": r(g),
          "onUpdate:modelValue": f
        }, null, 8, ["class", "modal-params", "facets", "specs", "model-value"]), h(T, {
          name: "projects",
          label: "Проект",
          "dropdown-width": "24.4rem",
          class: l(i.$style.selectProject),
          multiple: "",
          placeholder: "Все проекты",
          "mobile-modal": "",
          "reset-label": "Все проекты",
          facets: e.facets?.projects,
          specs: e.specs.projects,
          "model-value": e.values.projects,
          "modal-params": {
            title: "Выберите проект",
            swipeClose: !0,
            isClose: !1,
            sizeOption: r(s),
            animation: "slide_bottom",
            isCloseFooter: !0,
            align: "bottom"
          },
          "onUpdate:modelValue": a[0] || (a[0] = D => t("change", D))
        }, null, 8, ["class", "facets", "specs", "model-value", "modal-params"]), h(T, {
          name: "category",
          label: "Тип акции",
          multiple: "",
          class: l(i.$style.selectType),
          placeholder: "Все акции",
          "title-modal": "Тип акции",
          "mobile-modal": "",
          "dropdown-width": "24.4rem",
          "modal-params": {
            title: "Выберите тип акции",
            swipeClose: !0,
            isClose: !1,
            isCloseFooter: !0,
            sizeOption: r(s),
            animation: "slide_bottom",
            align: "bottom"
          },
          "reset-label": "Все акции",
          facets: e.facets?.category,
          specs: e.specs?.category,
          "model-value": e.values.category,
          "onUpdate:modelValue": a[1] || (a[1] = D => t("change", D))
        }, null, 8, ["class", "modal-params", "facets", "specs", "model-value"])], 2)
      }
    }
  }),
  Ce = "_PromosFilter_1ua1r_15",
  we = "_categoriesDesktop_1ua1r_27",
  Me = "_selectProject_1ua1r_32",
  Fe = "_selectType_1ua1r_36",
  Pe = "_categoriesMobile_1ua1r_40",
  ke = {
    PromosFilter: Ce,
    categoriesDesktop: we,
    selectProject: Me,
    selectType: Fe,
    categoriesMobile: Pe
  },
  Be = {
    $style: ke
  },
  ze = M(he, [
    ["__cssModules", Be]
  ]),
  Le = [{
    name: "promos",
    component: ze,
    props: {
      hasLabel: !1
    }
  }],
  Ht = {
    desktop: pe
  },
  Wt = {
    desktop: be
  },
  Gt = {
    desktop: Le
  };

function Te(e, n = 9, d = 5) {
  function t(o) {
    const y = [...o];
    let g = 0;
    return e.itemsPromo.value?.forEach((c, f) => {
      const i = (f + 1) * (n - 1) + f + g,
        a = y.length - 1;
      i >= a || (y.splice(i, 0, {
        ...c,
        id: `promo_${c.id}_${f}`,
        type_card: "promo",
        wide: c.wide
      }), g++)
    }), y
  }

  function s(o) {
    const y = [...o];
    let g = 1;
    return o.forEach((c, f) => {
      const i = f + g;
      c.wide && (i !== d * 2 + 1 && p(y, f, f - g + 1), g++)
    }), y
  }

  function m(o) {
    const y = [...o];
    if (e.items.value.length < e.count) {
      let g = y.reduce((c, f) => f.wide ? c + 2 : c + 1, 0);
      g %= d, y.length -= g
    }
    return y
  }

  function p(o, y, g) {
    if (y >= 0 && y < o.length && g >= 0 && g < o.length) {
      const c = o[y];
      o[y] = o[g], o[g] = c
    } else console.error("Invalid index provided.")
  }
  return {
    list: P(() => {
      if (e.itemsPromo.value?.length) {
        let o = [...e.items.value];
        return o = t(o), o = s(o), o = m(o), o
      }
      return e.items.value
    })
  }
}
const Se = ["innerHTML"],
  Ve = ["innerHTML"],
  je = w({
    __name: "MediaPromoCard",
    props: {
      data: {},
      row: {
        type: Boolean
      },
      noLazy: {
        type: Boolean
      }
    },
    setup(e) {
      return (n, d) => {
        const t = W,
          s = X,
          m = N;
        return u(), _("div", {
          class: l(n.$style.MediaPromoCard)
        }, [e.data.image ? (u(), C(t, {
          key: 0,
          class: l(n.$style.image),
          image: e.data.image,
          alt: e.data.title || "Изображение",
          sizes: "mobile:100vw tablet:100vw laptop:50vw desktop:40vw",
          "no-lazy": e.noLazy,
          "no-preview": e.noLazy
        }, null, 8, ["class", "image", "alt", "no-lazy", "no-preview"])) : F("", !0), k("div", {
          class: l(n.$style.content)
        }, [k("div", {
          class: l(n.$style.top)
        }, [e.data.title ? (u(), _("div", {
          key: 0,
          class: l(n.$style.title),
          innerHTML: e.data.title
        }, null, 10, Se)) : F("", !0), e.data.description ? (u(), _("div", {
          key: 1,
          class: l(n.$style.description),
          innerHTML: e.data.description
        }, null, 10, Ve)) : F("", !0)], 2), e.data.link ? (u(), C(m, {
          key: 0,
          size: r(v).Medium,
          color: r(Y).Tertiary,
          theme: r(G).Grey,
          to: e.data.link,
          target: "_blank"
        }, {
          default: L(() => [e.data.iconName ? (u(), C(s, {
            key: 0,
            class: l(n.$style.icon),
            name: e.data.iconName
          }, null, 8, ["class", "name"])) : F("", !0), A(" " + S(e.data.btnText), 1)]),
          _: 1
        }, 8, ["size", "color", "theme", "to"])) : F("", !0)], 2)], 2)
      }
    }
  }),
  De = "_MediaPromoCard_1hde8_15",
  Ee = "_content_1hde8_32",
  Ie = "_top_1hde8_43",
  Ne = "_title_1hde8_60",
  Ae = "_image_1hde8_68",
  Oe = "_description_1hde8_76",
  qe = "_icon_1hde8_92",
  Ue = {
    MediaPromoCard: De,
    content: Ee,
    top: Ie,
    title: Ne,
    image: Ae,
    description: Oe,
    icon: qe
  },
  Re = {
    $style: Ue
  },
  Ye = M(je, [
    ["__cssModules", Re]
  ]),
  He = w({
    __name: "PromoCardMediaBase",
    props: {
      data: {},
      row: {
        type: Boolean
      },
      noLazy: {
        type: Boolean
      }
    },
    setup(e) {
      return (n, d) => (u(), _("div", {
        class: l(n.$style.PromoCardMediaBase)
      }, [(u(), C(j(e.data?.wide ? te : Ye), {
        data: e.data,
        row: e.row,
        "no-lazy": e.noLazy
      }, null, 8, ["data", "row", "no-lazy"]))], 2))
    }
  }),
  We = "_PromoCardMediaBase_1oecj_15",
  Ge = {
    PromoCardMediaBase: We
  },
  Xe = {
    $style: Ge
  },
  Je = M(He, [
    ["__cssModules", Xe]
  ]),
  Ke = w({
    __name: "PublicationsCardsList",
    props: {
      items: {},
      loading: {
        type: Boolean,
        default: !1
      },
      promoList: {
        default: () => []
      },
      link: {},
      promoEach: {
        default: 9
      },
      cardsInRow: {
        default: 5
      }
    },
    setup(e) {
      const n = e,
        {
          list: d
        } = Te({
          count: n.items.length,
          items: B(() => n.items),
          itemsPromo: B(() => n.promoList || [])
        }, n.promoEach ?? 9, n.cardsInRow ?? 5);
      return (t, s) => (u(), _("div", {
        class: l(t.$style.PublicationsCardsList)
      }, [(u(!0), _(O, null, q(r(d), (m, p) => (u(), C(j(m.type_card === "promo" ? Je : ee), {
        key: `item_${m.id}_${p}`,
        class: l([t.$style.card, {
          [t.$style._wide]: m?.wide
        }]),
        loading: e.loading,
        "no-lazy": p <= 4,
        data: m,
        link: e.link,
        "height-auto": ""
      }, null, 8, ["class", "loading", "no-lazy", "data", "link"]))), 128))], 2))
    }
  }),
  Qe = "_PublicationsCardsList_6j965_15",
  Ze = "_card_6j965_34",
  xe = "__wide_6j965_37",
  et = {
    PublicationsCardsList: Qe,
    card: Ze,
    _wide: xe
  },
  tt = {
    $style: et
  },
  st = M(Ke, [
    ["__cssModules", tt]
  ]),
  ot = w({
    __name: "PublicationsList",
    props: {
      items: {},
      loading: {
        type: Boolean
      },
      promoList: {
        default: () => []
      },
      link: {},
      promoEach: {
        default: 9
      },
      cardsInRow: {
        default: 5
      }
    },
    emits: ["append"],
    setup(e, {
      emit: n
    }) {
      const d = n,
        t = {
          handler: m,
          threshold: .5
        };

      function s() {
        d("append")
      }

      function m(p) {
        p[0].isIntersecting && s()
      }
      return (p, b) => {
        const o = Q,
          y = J("intersect");
        return u(), _("div", {
          class: l(p.$style.PublicationsList)
        }, [(u(), C(j(st), {
          items: e.items,
          loading: e.loading,
          "promo-list": e.promoList,
          link: e.link,
          "promo-each": e.promoEach,
          "cards-in-row": e.cardsInRow
        }, null, 8, ["items", "loading", "promo-list", "link", "promo-each", "cards-in-row"])), e.loading ? K((u(), _("div", {
          key: 0,
          class: l(p.$style.pagination)
        }, [h(o, {
          size: "custom",
          class: l(p.$style.loading)
        }, null, 8, ["class"])], 2)), [
          [y, t]
        ]) : F("", !0)], 2)
      }
    }
  }),
  lt = "_pagination_1usza_15",
  at = "_loading_1usza_22",
  nt = {
    pagination: lt,
    loading: at
  },
  it = {
    $style: nt
  },
  Xt = M(ot, [
    ["__cssModules", it]
  ]),
  rt = w({
    __name: "FilterDesktopConstructor",
    props: {
      state: {},
      defaultValues: {},
      applyParams: {},
      usedFiltersCount: {},
      hideFilters: {},
      filterParams: {}
    },
    setup(e) {
      return (n, d) => (u(), _("div", {
        class: l(n.$style.FilterDesktopConstructor)
      }, [k("div", {
        class: l(n.$style.wrapper)
      }, [(u(!0), _(O, null, q(e.filterParams?.desktop, t => (u(), _("div", {
        key: t.name
      }, [(u(), C(j(t.component), V({
        ref_for: !0
      }, t.props || {}, {
        specs: e.state.specs,
        facets: e.state.facets,
        values: e.state.values,
        onChange: d[0] || (d[0] = s => n.$emit("change", s))
      }), null, 16, ["specs", "facets", "values"]))]))), 128))], 2)], 2))
    }
  }),
  ct = {},
  dt = {
    $style: ct
  },
  ut = M(rt, [
    ["__cssModules", dt]
  ]),
  mt = w({
    __name: "FilterApplyTemplate",
    props: {
      values: {},
      defaultValues: {
        default: () => ({})
      },
      specs: {},
      disabled: {
        type: Boolean,
        default: !1
      },
      exceptions: {
        default: () => []
      },
      dictionaryFunction: {},
      isModal: {
        type: Boolean,
        default: !1
      },
      noPadding: {
        type: Boolean
      },
      noBorder: {
        type: Boolean
      },
      countFilterText: {
        default: ""
      },
      noContainer: {
        type: Boolean,
        default: !1
      }
    },
    emits: ["change"],
    setup(e, {
      expose: n,
      emit: d
    }) {
      const t = e,
        {
          options: s,
          resetFields: m
        } = oe(B(() => t.dictionaryFunction), B(() => t.values), B(() => t.defaultValues), B(() => t.exceptions), B(() => t.specs)),
        p = d;

      function b(c) {
        p("change", {
          ...t.values,
          ...m(c)
        })
      }
      n({
        options: s
      });
      const o = Z(),
        y = P(() => [{
          [o._modal]: t.isModal,
          [o._noPadding]: t.noPadding,
          [o._noBorder]: t.noBorder
        }]),
        g = z("small");
      return (c, f) => {
        const i = N;
        return r(s).length ? (u(), _("div", {
          key: 0,
          class: l([r(o).FilterApplyTemplate, r(y)])
        }, [k("div", {
          class: l(r(o).count)
        }, S(e.countFilterText), 3), k("div", {
          class: l(r(o).wrapper)
        }, [k("div", {
          class: l(r(o).options)
        }, [(u(!0), _(O, null, q(r(s), (a, $) => (u(), _("div", {
          key: $,
          class: l(r(o).option)
        }, [h(i, {
          chips: "",
          "prefix-icon": "close",
          size: r(g),
          disabled: e.disabled,
          onClick: T => b(a.fields)
        }, {
          default: L(() => [A(S(a.label), 1)]),
          _: 2
        }, 1032, ["size", "disabled", "onClick"])], 2))), 128))], 2), k("div", {
          class: l(r(o).btns)
        }, [H(c.$slots, "btns")], 2)], 2)], 2)) : F("", !0)
      }
    }
  }),
  pt = "_FilterApplyTemplate_1tq2d_15",
  ft = "__modal_1tq2d_29",
  yt = "__noPadding_1tq2d_32",
  gt = "__noBorder_1tq2d_35",
  _t = "_options_1tq2d_39",
  $t = "_option_1tq2d_39",
  vt = "_close_1tq2d_68",
  bt = "_btns_1tq2d_73",
  ht = "_wrapper_1tq2d_81",
  Ct = "_count_1tq2d_93",
  wt = {
    FilterApplyTemplate: pt,
    _modal: ft,
    _noPadding: yt,
    _noBorder: gt,
    options: _t,
    option: $t,
    close: vt,
    btns: bt,
    wrapper: ht,
    count: Ct
  },
  Mt = {
    $style: wt
  },
  Ft = M(mt, [
    ["__cssModules", Mt]
  ]),
  Pt = "Сбросить всё",
  kt = w({
    __name: "FilterApply",
    props: {
      values: {},
      defaultValues: {
        default: () => ({})
      },
      specs: {},
      disabled: {
        type: Boolean,
        default: !1
      },
      exceptions: {
        default: () => []
      },
      dictionaryFunction: {},
      isModal: {
        type: Boolean,
        default: !1
      },
      noContainer: {
        type: Boolean,
        default: !1
      }
    },
    emits: ["change", "reset"],
    setup(e, {
      emit: n
    }) {
      const d = n;
      return (t, s) => {
        const m = N;
        return u(), C(Ft, V(t.$props, {
          "is-modal": e.isModal,
          "no-container": e.noContainer,
          class: t.$style.FilterDesktopApply,
          onChange: s[1] || (s[1] = p => t.$emit("change", p))
        }), {
          btns: L(() => [h(m, {
            class: l(t.$style.reset),
            size: r(v).Small,
            color: r(Y).Tertiary,
            onClick: s[0] || (s[0] = p => d("reset"))
          }, {
            default: L(() => [A(S(Pt))]),
            _: 1
          }, 8, ["class", "size", "color"])]),
          _: 1
        }, 16, ["is-modal", "no-container", "class"])
      }
    }
  }),
  Bt = {},
  zt = {
    $style: Bt
  },
  Lt = M(kt, [
    ["__cssModules", zt]
  ]),
  Tt = w({
    __name: "FilterConstructor",
    props: {
      hasApply: {
        type: Boolean,
        default: !1
      },
      pluralForm: {
        default: () => U.publications
      },
      chessboardStep: {},
      scrollerIsHidden: {
        type: Boolean,
        default: !1
      },
      genplanStep: {},
      isCommercial: {
        type: Boolean
      },
      state: {},
      defaultValues: {},
      applyParams: {},
      usedFiltersCount: {},
      hideFilters: {},
      filterParams: {}
    },
    setup(e) {
      const n = e,
        d = P(() => {
          const t = n.state.count,
            s = x(t ?? 0, U.publications);
          return t ? `Нашли ${t} ${s} с такими параметрами:` : `Не нашли ${s} с такими параметрами:`
        });
      return (t, s) => (u(), _("div", {
        class: l(t.$style.FilterConstructor)
      }, [k("div", {
        class: l(t.$style.wrapper)
      }, [k("div", {
        class: l(t.$style.filter)
      }, [h(ut, V(t.$props, {
        onChange: s[0] || (s[0] = m => t.$emit("change", m)),
        onReset: s[1] || (s[1] = m => t.$emit("reset"))
      }), null, 16), H(t.$slots, "actions")], 2), h(se, {
        appear: "",
        disappear: ""
      }, {
        default: L(() => [e.hasApply ? (u(), C(Lt, V({
          key: 0
        }, e.applyParams, {
          values: e.state.values,
          "default-values": e.defaultValues,
          specs: e.state.specs,
          "count-filter-text": r(d),
          onChange: s[2] || (s[2] = m => t.$emit("change", m)),
          onReset: s[3] || (s[3] = m => t.$emit("reset"))
        }), null, 16, ["values", "default-values", "specs", "count-filter-text"])) : F("", !0)]),
        _: 1
      })], 2)], 2))
    }
  }),
  St = "_FilterConstructor_12sgy_15",
  Vt = "_wrapper_12sgy_21",
  jt = "_filter_12sgy_28",
  Dt = {
    FilterConstructor: St,
    wrapper: Vt,
    filter: jt
  },
  Et = {
    $style: Dt
  },
  Jt = M(Tt, [
    ["__cssModules", Et]
  ]);
export {
  Jt as F, Xt as P, Ht as a, Wt as b, Gt as f
};