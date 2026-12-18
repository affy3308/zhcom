import {
  d as F,
  j as Z,
  O as Q,
  k as R,
  o as l,
  b as _,
  n as a,
  e as p,
  t as g,
  g as e,
  f as v,
  l as S,
  E as j,
  R as W,
  c as B,
  q as H,
  a as M,
  w as I,
  s as A,
  F as U,
  P,
  v as w,
  h as f,
  S as ee,
  i as G,
  A as te,
  B as oe,
  D as se,
  G as J,
  m as ae,
  y as ne,
  u as K,
  C as le,
  $ as re,
  Q as Y,
  W as ie,
  aA as ce,
  _ as _e,
  aB as X,
  aC as ue
} from "./DYg5hYBM.js";
import {
  _ as pe
} from "./Buiez19i.js";
import de from "./BC6SpXNi.js";
import me from "./DqLUb6vT.js";
import {
  u as fe
} from "./CcqFabbn.js";
import {
  t as ye
} from "./Ddx0zIlr.js";
import {
  P as ge
} from "./DjZMmgTU.js";
import ve from "./ByLlojrO.js";
import {
  u as je
} from "./ohxVmN6G.js";
import {
  g as be
} from "./CGr6UNLw.js";
import {
  M as $e
} from "./B2Gox_-q.js";
const ke = "Все",
  Ce = "О проекте",
  Pe = "Смотреть галерею",
  Se = F({
    __name: "ProjectCardExpander",
    props: {
      project: {},
      isOpen: {
        type: Boolean
      },
      isProjectMapCard: {
        type: Boolean,
        default: !1
      }
    },
    setup(k) {
      const o = k,
        {
          withCitySlug: t
        } = Z(),
        u = {
          QUARTER: "квартала",
          DATE: "Сдача до"
        },
        h = w(null),
        b = w("desktop"),
        d = w(!1),
        T = w(!1),
        $ = [{
          label: "Студии",
          value: "0"
        }, {
          label: "1к",
          value: "1"
        }, {
          label: "1к+",
          value: "2e"
        }, {
          label: "2к",
          value: "2"
        }, {
          label: "2к+",
          value: "3e"
        }, {
          label: "3к",
          value: "3"
        }, {
          label: "3к+",
          value: "4e"
        }, {
          label: "4к",
          value: "4"
        }],
        n = [{
          label: "Машино-места",
          value: "parking"
        }, {
          label: "Кладовые",
          value: "storage"
        }, {
          label: "Коммерция",
          value: "commercial"
        }],
        q = f(() => {
          const s = o.project?.estate_info ?? {};
          return $.filter(({
            value: c
          }) => {
            const E = s?.[c]?.count;
            return E !== null && E !== "0"
          })
        }),
        C = f(() => n.filter(s => {
          const c = o.project.estate_info?.[s.value]?.count;
          return c !== null && c !== "0"
        })),
        y = f(() => {
          if (!o.project.completion_quarter && !o.project?.completion_year) return "";
          const s = new Date().getFullYear();
          return Number(o.project?.completion_year) < s ? "Сдан" : o.project.completion_quarter && o.project?.completion_year ?
            `${u.DATE} ${ye(o.project.completion_quarter)} ${u.QUARTER} ${o.project?.completion_year} г.` : ""
        }),
        m = f(() => `${ke} ${o.project.flat_count} ${ee(o.project.flat_count,ge.flats)}`),
        z = f(() => b.value === "mobile" || b.value !== "tablet" && o.isProjectMapCard ? null : m.value),
        O = f(() => d.value ? M.Tertiary : M.Secondary),
        L = f(() => T.value ? j.Large : j.Medium);

      function D(s, c = "") {
        if (!s) {
          window.open(t(`${P.FLATS.url}?project=${o.project.slug}`), "_blank");
          return
        }
        window.open(t(`${P.FLATS.url}?project=${o.project.slug}&${c}=${s}`), "_blank")
      }

      function i(s) {
        s || window.open(t(`${P.COMMERCIAL.url}?project=${o.project.slug}`), "_blank"), window.open(t(`${P[s.toUpperCase()].url}?project=${o.project.slug}`),
          "_blank")
      }

      function r(s) {
        if (o.isProjectMapCard) return;
        const {
          animate: c
        } = fe({
          element: h.value,
          isActive: s
        });
        c()
      }
      return Q(() => o.isOpen, () => r(o.isOpen)), R(s => {
        typeof s == "string" && (b.value = s)
      }, "device"), R(s => {
        d.value = !s
      }, "isDesktop"), R(s => {
        T.value = !!s
      }, "isTablet"), (s, c) => {
        const E = me,
          N = H;
        return l(), _("div", {
          ref_key: "contentRef",
          ref: h,
          class: a([s.$style.ProjectCardExpander, o.isProjectMapCard ? s.$style._map : ""])
        }, [p("div", {
          class: a(s.$style.container)
        }, [o.project.released ? v("", !0) : (l(), _("div", {
          key: 0,
          class: a(s.$style.completion)
        }, g(e(y)), 3)), S(E, {
          class: a(s.$style.rooms),
          specs: e(q),
          "model-value": "all",
          theme: e(W).Grey,
          size: o.isProjectMapCard ? e(j).Small : e(j).Medium,
          type: "fused",
          "full-width": "",
          "full-width-wrapper": "",
          "reset-label": e(z),
          "onUpdate:modelValue": c[0] || (c[0] = x => D(x, "custom_rooms"))
        }, null, 8, ["class", "specs", "theme", "size", "reset-label"]), !o.project.released && e(C).length ? (l(), B(E, {
          key: 1,
          class: a(s.$style.rooms),
          specs: e(C),
          "model-value": "all",
          size: o.isProjectMapCard ? e(j).Small : e(j).Medium,
          type: "fused",
          border: "",
          "full-width": "",
          "full-width-wrapper": "",
          "onUpdate:modelValue": c[1] || (c[1] = x => i(x))
        }, null, 8, ["class", "specs", "size"])) : v("", !0), p("div", {
          class: a([s.$style.footer, {
            [s.$style._released]: o.project.released
          }])
        }, [o.project.released ? (l(), B(N, {
          key: 0,
          size: e(L),
          color: e(M).Tertiary,
          "full-width": ""
        }, {
          default: I(() => [A(g(Pe))]),
          _: 1
        }, 8, ["size", "color"])) : (l(), _(U, {
          key: 1
        }, [S(N, {
          to: e(t)(`${e(P).PROJECTS.url}${o.project.slug}/`),
          size: e(L),
          class: a(s.$style.btn),
          target: "_blank",
          "full-width": ""
        }, {
          default: I(() => [A(g(Ce))]),
          _: 1
        }, 8, ["to", "size", "class"]), S(N, {
          to: e(t)(`${e(P).FLATS.url}?project=${o.project.slug}`),
          color: e(O),
          size: e(L),
          class: a(s.$style.btn),
          target: "_blank",
          "full-width": ""
        }, {
          default: I(() => [A(g(e(m)), 1)]),
          _: 1
        }, 8, ["to", "color", "size", "class"])], 64))], 2)], 2)], 2)
      }
    }
  }),
  we = "_ProjectCardExpander_tgo6h_15",
  Te = "__map_tgo6h_19",
  qe = "_completion_tgo6h_22",
  Ee = "_container_tgo6h_25",
  he = "_footer_tgo6h_41",
  Me = "_rooms_tgo6h_68",
  Be = "__released_tgo6h_96",
  ze = "_btn_tgo6h_101",
  Le = {
    ProjectCardExpander: we,
    _map: Te,
    completion: qe,
    container: Ee,
    footer: he,
    rooms: Me,
    _released: Be,
    btn: ze
  },
  Ne = {
    $style: Le
  },
  xe = G(Se, [
    ["__cssModules", Ne]
  ]),
  Re = {
    class: "swiper-wrapper"
  },
  Ie = ["onMouseenter"],
  Ae = F({
    __name: "BaseImageSlider",
    props: {
      images: {},
      sizes: {
        default: "mobile:100vw tablet:50vw laptop:50vw desktop:50vw"
      },
      config: {
        default: () => ({
          effect: "fade",
          slidesPerView: 1
        })
      },
      contain: {
        type: Boolean,
        default: !1
      },
      hasPaginationOverlay: {
        type: Boolean,
        default: !1
      },
      noLazy: {
        type: Boolean,
        default: !1
      },
      alt: {
        default: ""
      }
    },
    setup(k) {
      const o = k,
        t = ne("sliderRef"),
        u = K(),
        h = f(() => [{
          [u._contain]: o.contain,
          [u._overlay]: o.hasPaginationOverlay
        }]),
        {
          activeIndex: b,
          handleInitSlider: d,
          destroySlider: T,
          changeSlideByIndex: $
        } = je(te(() => o.images), {
          sliderRef: t
        }, {
          ...o.config,
          nested: !0
        });
      return oe(async () => {
        await le(), d()
      }), se(() => {
        T()
      }), (n, q) => {
        const C = ve;
        return l(), _("div", {
          class: a([e(u).BaseImageSlider, e(h)])
        }, [p("div", {
          ref_key: "sliderRef",
          ref: t,
          class: a(["swiper-container", e(u).slider])
        }, [p("div", Re, [(l(!0), _(U, null, J(o.images, (y, m) => (l(), B($e, ae({
          key: y.id,
          active: m === e(b),
          image: y.image
        }, {
          ref_for: !0
        }, m === 0 ? e(be)(o.noLazy) : {}, {
          alt: o.alt || "Изображение",
          sizes: o.sizes,
          class: "swiper-slide",
          loop: "",
          contain: k.contain
        }), null, 16, ["active", "image", "alt", "sizes", "contain"]))), 128))])], 2), o.images?.length > 1 ? (l(), B(C, {
          key: 0,
          class: a(e(u).pagination),
          color: e(M).Secondary,
          active: e(b),
          count: o.images.length,
          type: "dotted",
          clickable: "",
          onChange: e($)
        }, null, 8, ["class", "color", "active", "count", "onChange"])) : v("", !0), o.images?.length > 1 ? (l(), _("ul", {
          key: 1,
          class: a(e(u).slideNavigation),
          onMouseleave: q[0] || (q[0] = y => e($)(0))
        }, [(l(!0), _(U, null, J(k.images, (y, m) => (l(), _("li", {
          key: `slideNavigation_${m}`,
          onMouseenter: z => e($)(m)
        }, null, 40, Ie))), 128))], 34)) : v("", !0)], 2)
      }
    }
  }),
  Oe = "_BaseImageSlider_1qi8f_15",
  De = "__contain_1qi8f_20",
  Ve = "_slider_1qi8f_20",
  Ue = "_image_1qi8f_25",
  Fe = "__overlay_1qi8f_29",
  Ge = "_pagination_1qi8f_48",
  Je = "_slideNavigation_1qi8f_71",
  Ye = {
    BaseImageSlider: Oe,
    _contain: De,
    slider: Ve,
    image: Ue,
    _overlay: Fe,
    pagination: Ge,
    slideNavigation: Je
  },
  Xe = {
    $style: Ye
  },
  Ze = G(Ae, [
    ["__cssModules", Xe]
  ]),
  Qe = "arrow-right-fill",
  We = "Подробнее",
  He = "К проекту",
  Ke = "Завершён",
  et = F({
    __name: "ProjectCard",
    props: {
      project: {
        default: null
      },
      isLoader: {
        type: Boolean
      },
      sizes: {
        default: "mobile:100vw tablet:100vw laptop:50vw desktop:50vw"
      },
      isProjectMapDetail: {
        type: Boolean,
        default: !1
      },
      activeClickedProjectId: {
        default: null
      },
      noLazy: {
        type: Boolean,
        default: !1
      },
      isNewTab: {
        type: Boolean,
        default: !1
      }
    },
    emits: ["closeMapDetail", "changeActiveClickedProjectId", "hover"],
    setup(k, {
      emit: o
    }) {
      const t = k,
        u = o,
        h = re(),
        {
          withCitySlug: b
        } = Z(),
        d = w(!1),
        T = w(j.Large),
        $ = w(!1),
        n = K(),
        q = f(() => t.project.tags.length ? t.project.tags.map(i => ({
          label: i?.title,
          color: "grey",
          iconContent: i?.icon_content
        })) : []);

      function C(i, r = !1) {
        $.value && r || (d.value && !r && !t.isNewTab && h.push(`/projects/${t.project.slug}/`), d.value = i, u("changeActiveClickedProjectId", t.project.id))
      }
      const y = {
          desktop: 4,
          mobile: 3
        },
        m = w(y.desktop),
        z = f(() => {
          if (!t.project?.completion_quarter && !t.project?.completion_year) return "";
          const i = new Date().getFullYear();
          return Number(t.project?.completion_year) < i ? "Сдан" : `До ${ue(t.project.completion_quarter)} кв. ${t.project.completion_year} г.`
        }),
        O = f(() => d.value ? He : We);

      function L() {
        $.value || u("hover", t.project)
      }

      function D(i) {
        const r = b(`${P.PROJECTS.url}${t.project.slug}/`);
        if (!t.isNewTab) {
          X(r);
          return
        }
        i.target.closest(`.${n.link}`) || X(r, {
          open: {
            target: "_blank"
          }
        })
      }
      return R(i => {
        $.value = !i, m.value = i ? y.desktop : y.mobile
      }, "isDesktop"), R(i => {
        T.value = i ? j.Small : j.Large
      }, "isMobile"), Q(() => t.activeClickedProjectId, () => {
        t.activeClickedProjectId !== t.project.id && (d.value = !1)
      }), (i, r) => {
        const s = ie,
          c = H,
          E = pe,
          N = de,
          x = _e;
        return l(), _("div", {
          class: a([e(n).ProjectCard, t.isProjectMapDetail ? e(n)._map : ""]),
          onMouseenter: L,
          onClick: D
        }, [p("div", {
          class: a(e(n).container)
        }, [S(c, {
          class: a(e(n).close),
          equal: "",
          color: e(M).Tertiary,
          theme: e(W).Grey,
          "aria-label": "Закрыть карточку проекта",
          onClick: r[0] || (r[0] = Y(V => u("closeMapDetail"), ["stop", "prevent"]))
        }, {
          default: I(() => [S(s, {
            name: "close"
          })]),
          _: 1
        }, 8, ["class", "color", "theme"]), p("div", {
          class: a(e(n).imageZone)
        }, [e(q) ? (l(), B(E, {
          key: 0,
          visible: e(m),
          items: e(q),
          class: a(e(n).tags),
          color: "white",
          size: e(j).Small
        }, null, 8, ["visible", "items", "class", "size"])) : v("", !0), t.project?.slides?.length ? (l(), B(Ze, {
          key: 1,
          images: t.project?.slides,
          class: a(e(n).slider),
          "no-lazy": t.noLazy,
          alt: t.project?.name,
          "has-pagination-overlay": ""
        }, null, 8, ["images", "class", "no-lazy", "alt"])) : v("", !0)], 2), p("div", {
          class: a(e(n).content),
          onMouseenter: r[3] || (r[3] = V => C(!0, !0)),
          onMouseleave: r[4] || (r[4] = V => C(!1, !0))
        }, [p("div", {
          class: a(e(n).row)
        }, [p("div", {
          class: a([e(n).title, {
            [e(n)._released]: t.project?.released
          }])
        }, [t.project?.name ? (l(), _("span", {
          key: 0,
          class: a(e(n).name)
        }, g(t.project?.name), 3)) : v("", !0), t.project?.released ? (l(), _("span", {
          key: 1,
          class: a(e(n).released)
        }, g(Ke), 2)) : t.project?.flat_min_price ? (l(), _("span", {
          key: 2,
          class: a(e(n).minPrice)
        }, " от " + g(e(ce)(t.project?.flat_min_price)) + " млн ₽ ", 3)) : v("", !0)], 2), S(N, {
          color: e(M).Secondary,
          size: e(T),
          icon: Qe,
          class: a(e(n).textButton),
          onClick: r[1] || (r[1] = V => C(!e(d)))
        }, {
          default: I(() => [A(g(e(O)), 1)]),
          _: 1
        }, 8, ["color", "size", "class"])], 2), p("div", {
          class: a([e(n).row, e(n)._justifyStart, {
            [e(n)._column]: t.isProjectMapDetail
          }])
        }, [p("div", {
          class: a([e(n).flex, t.isProjectMapDetail ? e(n)._map : ""])
        }, [t.project?.address ? (l(), _("span", {
          key: 0,
          class: a(e(n).text)
        }, g(t.project?.address), 3)) : v("", !0)], 2), p("div", {
          class: a(e(n).flex)
        }, [e(z) && !t.project?.released ? (l(), _("span", {
          key: 0,
          class: a([e(n).text, e(n).quartal])
        }, g(e(z)), 3)) : v("", !0)], 2)], 2), p("div", {
          class: a(e(n).footer),
          onClick: r[2] || (r[2] = Y(() => {}, ["stop"]))
        }, [S(xe, {
          project: t.project,
          "is-open": e(d),
          "is-project-map-card": t.isProjectMapDetail
        }, null, 8, ["project", "is-open", "is-project-map-card"])], 2)], 34)], 2), S(x, {
          to: e(b)(`${e(P).PROJECTS.url}${k.project.slug}/`),
          class: a(e(n).link),
          "aria-label": t.project?.name,
          target: t.isNewTab ? "_blank" : void 0
        }, null, 8, ["to", "class", "aria-label", "target"])], 34)
      }
    }
  }),
  tt = "_ProjectCard_1iyqb_15",
  ot = "_link_1iyqb_22",
  st = "__map_1iyqb_34",
  at = "_title_1iyqb_34",
  nt = "_footer_1iyqb_41",
  lt = "_close_1iyqb_44",
  rt = "_imageZone_1iyqb_56",
  it = "_row_1iyqb_72",
  ct = "__column_1iyqb_78",
  _t = "_quartal_1iyqb_88",
  ut = "_text_1iyqb_95",
  pt = "_container_1iyqb_101",
  dt = "_textButton_1iyqb_119",
  mt = "_content_1iyqb_122",
  ft = "_flex_1iyqb_132",
  yt = "__hidden_1iyqb_143",
  gt = "__visible_1iyqb_146",
  vt = "_tags_1iyqb_208",
  jt = "_slider_1iyqb_223",
  bt = "__released_1iyqb_245",
  $t = "_name_1iyqb_253",
  kt = "_released_1iyqb_254",
  Ct = "_minPrice_1iyqb_274",
  Pt = "__justifyStart_1iyqb_303",
  St = {
    ProjectCard: tt,
    link: ot,
    _map: st,
    title: at,
    footer: nt,
    close: lt,
    imageZone: rt,
    row: it,
    _column: ct,
    quartal: _t,
    text: ut,
    container: pt,
    textButton: dt,
    content: mt,
    flex: ft,
    _hidden: yt,
    _visible: gt,
    tags: vt,
    slider: jt,
    _released: bt,
    name: $t,
    released: kt,
    minPrice: Ct,
    _justifyStart: Pt
  },
  wt = {
    $style: St
  },
  It = G(et, [
    ["__cssModules", wt]
  ]);
export {
  It as P
};