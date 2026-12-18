import {
  d as Y,
  a as P,
  R as S,
  v as _,
  E as s,
  k as Z,
  o as a,
  b as c,
  n as l,
  g as t,
  l as y,
  p as ee,
  m as $,
  f as r,
  e as te,
  c as u,
  r as oe,
  w as C,
  F as E,
  s as H,
  t as I,
  W as ne,
  q as B,
  a2 as ae,
  u as ie,
  z as se,
  h as n,
  i as le
} from "./DYg5hYBM.js";
import {
  E as re
} from "./C_kF9PTb.js";
import {
  _ as _e
} from "./BMM3Vo6i.js";
import {
  V as ce
} from "./CQnCLBmU.js";
import de from "./D6vMaDqN.js";
import {
  C as ue
} from "./u0WIFOQS.js";
import {
  g as me
} from "./CGr6UNLw.js";
const ve = ["innerHTML"],
  pe = ["innerHTML"],
  fe = ["innerHTML"],
  be = Y({
    __name: "BentoCard",
    props: {
      id: {
        default: 0
      },
      order: {},
      title: {
        default: ""
      },
      image: {
        default: ""
      },
      text: {
        default: ""
      },
      description: {
        default: ""
      },
      btn_text: {
        default: ""
      },
      btn_link: {
        default: ""
      },
      link: {
        default: ""
      },
      size: {
        default: 0
      },
      isProject: {
        type: Boolean,
        default: !1
      },
      slug: {
        default: ""
      },
      noLazy: {
        type: Boolean
      },
      isBanner: {
        type: Boolean,
        default: !1
      },
      themeBtn: {
        default: S.Light
      },
      colorBtn: {
        default: P.Primary
      },
      isCustomIconSize: {
        type: Boolean,
        default: !1
      },
      card_with_form: {
        type: Boolean,
        default: !1
      },
      orange_card: {
        type: Boolean,
        default: !1
      },
      isClickable: {
        type: Boolean,
        default: !1
      },
      video: {}
    },
    emits: ["openModal"],
    setup(v, {
      emit: q
    }) {
      const e = v,
        O = q,
        o = ie(),
        h = _(s.Large),
        m = _(s.Large),
        j = _(s.LMedium),
        p = _(!1),
        f = _(!1),
        z = _(!1),
        b = _(null),
        N = se("promoCursorAnimated", void 0),
        D = n(() => !e.btn_link && !e.image && !e.link),
        R = n(() => e.isBanner && !e.btn_link && !e.text && !e.link && !e.description),
        A = n(() => e.orange_card && !e.text && !e.btn_link && !e.link),
        F = n(() => R.value || A.value),
        G = n(() => e.image && !e.orange_card),
        k = n(() => !!e.isClickable && !!e.title),
        x = n(() => !e.card_with_form && k.value),
        W = n(() => [{
          [o[`_size-${e.size}`]]: e.size,
          [o._small]: D.value,
          [o._banner]: F.value,
          [o._project]: e.isProject,
          [o._hover]: x.value,
          [o._overlay]: G.value,
          [o._video]: e?.video
        }]),
        J = n(() => [{
          [o._white]: e.image && !e.text
        }]),
        M = n(() => [{
          [o._right]: !e.btn_text
        }]),
        w = n(() => e.isProject || e.isCustomIconSize ? "arrow-right-fill" : "play"),
        K = n(() => e.isCustomIconSize ? "custom" : j.value),
        Q = n(() => {
          if (!e.btn_text) return e.card_with_form ? "Записаться на экскурсию" : e.video ? "Смотреть видео" : "Подробнее"
        }),
        L = n(() => e.card_with_form ? {
          is: _e,
          formType: re.tourOfTheProject
        } : e.video ? {
          is: B
        } : {
          is: B,
          to: e.btn_link || e.link,
          target: "_blank"
        });

      function U() {
        if (z.value && b.value) {
          b.value?.handleClick();
          return
        }
        p.value = !0
      }
      const X = () => {
        if (!e.card_with_form && (e.btn_link || e.link && !e.isProject)) {
          const d = e.btn_link || e.link;
          return window.open(d, "_blank")
        }
        e.video && U(), k.value && O("openModal", e.id)
      };
      return Z(d => {
        const i = d === "desktop",
          g = d === "mobile";
        z.value = d !== "desktop", h.value = i ? s.Large : s.Medium, j.value = i ? s.LMedium : s.Medium, i ? m.value = s.Large : g ? m.value = s.Small : m
          .value = s.Medium
      }, "device"), (d, i) => {
        const g = ee,
          T = ne;
        return a(), c("div", {
          class: l([t(o).BentoCard, t(W)]),
          onMouseenter: i[1] || (i[1] = V => f.value = !0),
          onMouseleave: i[2] || (i[2] = V => f.value = !1),
          onClick: X
        }, [e.image ? (a(), c("div", {
          key: 0,
          class: l(t(o).background)
        }, [y(g, $({
          class: t(o).image,
          sizes: "mobile:100vw tablet:100vw laptop:100vw desktop:100vw",
          image: e.image,
          alt: e.title
        }, t(me)(e.noLazy)), null, 16, ["class", "image", "alt"])], 2)) : r("", !0), te("div", {
          class: l(t(o).content)
        }, [e.title ? (a(), c("div", {
          key: 0,
          class: l([t(o).title, t(J)]),
          innerHTML: e.title
        }, null, 10, ve)) : r("", !0), e.text ? (a(), c("div", {
          key: 1,
          class: l(t(o).description),
          innerHTML: e.text
        }, null, 10, pe)) : r("", !0), e.description ? (a(), c("div", {
          key: 2,
          class: l(t(o).description),
          innerHTML: e.description
        }, null, 10, fe)) : r("", !0)], 2), e.btn_link || e.link && !e.isProject || e?.video ? (a(), u(oe(t(L).is), $({
          key: 1,
          class: [t(o).button, t(M)],
          color: v.colorBtn,
          size: t(h),
          theme: v.themeBtn,
          equal: !e.btn_text,
          hover: t(x) ? t(f) : !1,
          "aria-label": t(Q)
        }, t(L)), {
          default: C(() => [e.btn_text ? (a(), c(E, {
            key: 0
          }, [H(I(e.btn_text), 1)], 64)) : (a(), u(T, {
            key: 1,
            name: t(w),
            size: t(K)
          }, null, 8, ["name", "size"]))]),
          _: 1
        }, 16, ["class", "color", "size", "theme", "equal", "hover", "aria-label"])) : r("", !0), t(k) ? (a(), u(B, {
          key: 2,
          class: l([t(o).button, t(M)]),
          size: t(m),
          color: t(P).Tertiary,
          theme: t(S).Grey,
          equal: !e.btn_text,
          "aria-label": e.btn_text ? void 0 : "Подробнее"
        }, {
          default: C(() => [e.btn_text ? (a(), c(E, {
            key: 0
          }, [H(I(e.btn_text), 1)], 64)) : (a(), u(T, {
            key: 1,
            name: t(w),
            size: "custom"
          }, null, 8, ["name"]))]),
          _: 1
        }, 8, ["class", "size", "color", "theme", "equal", "aria-label"])) : r("", !0), y(ae, {
          "model-value": t(p)
        }, {
          default: C(() => [y(ce, {
            video: e?.video,
            preview: e.image,
            onClose: i[0] || (i[0] = V => p.value = !1)
          }, null, 8, ["video", "preview"])]),
          _: 1
        }, 8, ["model-value"]), e.video ? (a(), u(de, {
          key: 3,
          ref_key: "videoRef",
          ref: b,
          video: e.video,
          "video-preview": e.image,
          class: l(t(o).video)
        }, null, 8, ["video", "video-preview", "class"])) : r("", !0), t(N) ? (a(), u(ue, {
          key: 4
        })) : r("", !0)], 34)
      }
    }
  }),
  ke = "_BentoCard_pt0tj_15",
  ge = "__overlay_pt0tj_27",
  ye = "__hover_pt0tj_39",
  Ce = "_title_pt0tj_43",
  Be = "__banner_pt0tj_73",
  he = "_content_pt0tj_78",
  je = "__small_pt0tj_90",
  ze = "_description_pt0tj_104",
  xe = "__project_pt0tj_120",
  Me = "__video_pt0tj_120",
  we = "_button_pt0tj_167",
  Le = "_background_pt0tj_179",
  Te = "_image_pt0tj_185",
  Ve = "__white_pt0tj_215",
  Pe = "__right_pt0tj_255",
  Se = "_video_pt0tj_266",
  $e = {
    BentoCard: ke,
    _overlay: ge,
    _hover: ye,
    "_size-4": "__size-4_pt0tj_43",
    title: Ce,
    _banner: Be,
    content: he,
    _small: je,
    description: ze,
    _project: xe,
    _video: Me,
    button: we,
    background: Le,
    image: Te,
    _white: Ve,
    _right: Pe,
    video: Se
  },
  Ee = {
    $style: $e
  },
  Ae = le(be, [
    ["__cssModules", Ee]
  ]);
export {
  Ae as B
};