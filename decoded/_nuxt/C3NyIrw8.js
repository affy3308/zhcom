const __vite__mapDeps = (i, m = __vite__mapDeps, d = (m.f || (m.f = ["./DYg5hYBM.js", "./05mxoqqU.js", "./entry.Dqy4xDL9.css", "./BJQ765bV.js",
  "./SliderImageModal.C3rlMwAJ.css"
]))) => i.map(i => d[i]);
import {
  d as T,
  v as B,
  E as y,
  k as H,
  b as m,
  n as s,
  e as u,
  c as _,
  p as Z,
  m as J,
  g as e,
  f as d,
  l as v,
  q as G,
  o as l,
  R as W,
  a as U,
  h as k,
  i as h,
  y as Q,
  F as ee,
  G as te,
  $ as se,
  t as P,
  w as I,
  N as oe,
  T as ae,
  az as le,
  s as ie,
  b2 as R,
  U as E,
  V as N
} from "./DYg5hYBM.js";
import {
  _ as ne
} from "./Buiez19i.js";
import {
  n as re
} from "./nuNBjvV0.js";
import {
  f as ce
} from "./j5Nkb1Ev.js";
import {
  u as de
} from "./CH6JMn2Y.js";
import {
  u as me
} from "./BRds-034.js";
import ue from "./CzQPJOoD.js";
import {
  I as A
} from "./B6WKjoCW.js";
import ge from "./D6vMaDqN.js";
import {
  I as _e
} from "./jVrcCeTC.js";
import {
  P as ye
} from "./4xPXkeEe.js";
import {
  u as pe
} from "./bwvCOahy.js";
const be = ["innerHTML"],
  $e = T({
    __name: "PublicationsImageBlock",
    props: {
      image: {
        default: ""
      },
      text: {
        default: ""
      },
      isLcp: {
        type: Boolean,
        default: !1
      }
    },
    emits: ["openModal"],
    setup(o, {
      emit: g
    }) {
      const a = o,
        r = g,
        i = B(y.Large),
        p = k(() => a.image ? [{
          image: a.image
        }] : []),
        n = () => {
          a.image && r("openModal", {
            slides: p.value,
            image: a.image
          })
        };
      return H(c => {
        i.value = c ? y.Small : y.Medium
      }, "isMobile"), (c, L) => {
        const w = Z,
          C = G;
        return l(), m("div", {
          class: s(c.$style.PublicationsImageBlock)
        }, [u("div", {
          class: s(c.$style.imageBox)
        }, [u("div", {
          class: s(c.$style.imageWrapper)
        }, [a.image ? (l(), _(w, J({
          key: 0,
          class: c.$style.image
        }, a.isLcp ? e(A).priority : e(A).lazy, {
          image: a.image,
          sizes: "mobile:100vw tablet:100vw laptop:70vw desktop:50vw",
          alt: "Изображение публикации"
        }), null, 16, ["class", "image"])) : d("", !0)], 2), v(C, {
          color: e(U).Tertiary,
          theme: e(W).Grey,
          size: e(i),
          class: s(c.$style.btn),
          equal: "",
          rounded: "",
          "prefix-icon": "fullscreen",
          "aria-label": "Открыть изображение на весь экран",
          onClick: n
        }, null, 8, ["color", "theme", "size", "class"])], 2), a.text ? (l(), m("div", {
          key: 0,
          class: s([c.$style.text, "containerMobile"]),
          innerHTML: a.text
        }, null, 10, be)) : d("", !0)], 2)
      }
    }
  }),
  ve = "_PublicationsImageBlock_18r9e_15",
  ke = "_imageBox_18r9e_26",
  fe = "_imageWrapper_18r9e_31",
  Pe = "_image_18r9e_26",
  Be = "_btn_18r9e_59",
  Me = "_text_18r9e_79",
  Te = {
    PublicationsImageBlock: ve,
    imageBox: ke,
    imageWrapper: fe,
    image: Pe,
    btn: Be,
    text: Me
  },
  he = {
    $style: Te
  },
  j = h($e, [
    ["__cssModules", he]
  ]);
var M = (o => (o.Gallery = "gallery", o.Video = "video", o.Image = "image", o.Text = "text", o))(M || {});
const we = ["innerHTML"],
  Ve = T({
    __name: "PublicationsVideoBlock",
    props: {
      video: {},
      preview: {},
      text: {}
    },
    setup(o) {
      return (g, a) => (l(), m("div", {
        class: s(g.$style.PublicationsVideoBlock)
      }, [o.video ? (l(), _(ge, {
        key: 0,
        video: o.video,
        "video-preview": o.preview ?? "",
        class: s(g.$style.video)
      }, null, 8, ["video", "video-preview", "class"])) : d("", !0), o.text ? (l(), m("div", {
        key: 1,
        class: s(g.$style.text),
        innerHTML: o.text
      }, null, 10, we)) : d("", !0)], 2))
    }
  }),
  Le = "_PublicationsVideoBlock_1l9ks_15",
  Ce = "_video_1l9ks_21",
  Ie = "_text_1l9ks_37",
  De = {
    PublicationsVideoBlock: Le,
    video: Ce,
    text: Ie
  },
  ze = {
    $style: De
  },
  Se = h(Ve, [
    ["__cssModules", ze]
  ]),
  xe = T({
    __name: "PublicationsSliderBlock",
    props: {
      slides: {}
    },
    emits: ["openModal"],
    setup(o, {
      emit: g
    }) {
      const a = o,
        r = g,
        i = Q("sliderRef"),
        p = n => {
          typeof n == "number" ? r("openModal", {
            slides: a.slides,
            index: n
          }) : r("openModal", {
            slides: a.slides,
            image: n
          })
        };
      return (n, c) => (l(), m("div", {
        class: s(n.$style.PublicationSliderBlock)
      }, [u("div", {
        class: s(n.$style.imageContainer)
      }, [o.slides?.length ? (l(), _(_e, {
        key: 0,
        ref_key: "sliderRef",
        ref: i,
        "open-on-index": !1,
        slides: a.slides,
        class: s(n.$style.slider),
        sizes: "mobile:100vw tablet:100vw laptop:90vw desktop:90vw",
        "auto-play": "",
        onOpenModal: p
      }, null, 8, ["slides", "class"])) : d("", !0)], 2)], 2))
    }
  }),
  qe = "_imageContainer_1nnoc_15",
  Oe = "_slider_1nnoc_33",
  Re = {
    imageContainer: qe,
    slider: Oe
  },
  Ee = {
    $style: Re
  },
  Ne = h(xe, [
    ["__cssModules", Ee]
  ]),
  Ae = ["innerHTML"],
  He = T({
    __name: "PublicationsDetailBody",
    props: {
      blocks: {}
    },
    emits: ["openModal"],
    setup(o) {
      const g = o;
      return (a, r) => (l(), m("div", {
        class: s(a.$style.PublicationsDetailBody)
      }, [(l(!0), m(ee, null, te(g.blocks, (i, p) => (l(), m("div", {
        key: p
      }, [i.category === e(M).Image && i.image ? (l(), _(j, {
        key: 0,
        image: i.image,
        text: i.text,
        class: s(a.$style.marginBottom),
        onOpenModal: r[0] || (r[0] = n => a.$emit("openModal", n))
      }, null, 8, ["image", "text", "class"])) : d("", !0), i.category === e(M).Text && i.text ? (l(), m("div", {
        key: 1,
        class: s([a.$style.text, a.$style.background, a.$style.marginBottom, "containerMobile"]),
        innerHTML: i.text
      }, null, 10, Ae)) : i.category === e(M).Gallery && i.slides?.length ? (l(), _(Ne, {
        key: 2,
        slides: i?.slides,
        class: s(a.$style.marginBottom),
        onOpenModal: r[1] || (r[1] = n => a.$emit("openModal", n))
      }, null, 8, ["slides", "class"])) : i.category === e(M).Video && i.video ? (l(), _(Se, {
        key: 3,
        video: i.video,
        preview: i.preview,
        class: s(a.$style.marginBottom),
        text: i.text
      }, null, 8, ["video", "preview", "class", "text"])) : d("", !0)]))), 128))], 2))
    }
  }),
  Ge = "_PublicationsDetailBody_w7lyf_15",
  We = "_marginBottom_w7lyf_20",
  Ue = "_btn_w7lyf_29",
  je = "_text_w7lyf_37",
  Fe = "_background_w7lyf_45",
  Xe = {
    PublicationsDetailBody: Ge,
    marginBottom: We,
    btn: Ue,
    text: je,
    background: Fe
  },
  Ke = {
    $style: Xe
  },
  Ye = h(He, [
    ["__cssModules", Ke]
  ]),
  Ze = {
    class: "visually-hidden"
  },
  Je = ["innerHTML"],
  Qe = T({
    __name: "PublicationsDetailTemplate",
    props: {
      detailPage: {},
      isPromo: {
        type: Boolean,
        default: !0
      },
      isDirectButtonLink: {
        type: Boolean,
        default: !1
      }
    },
    setup(o) {
      const g = E(() => N(() => import("./DYg5hYBM.js").then(t => t.bZ), __vite__mapDeps([0, 1, 2]), import.meta.url)),
        a = E(() => N(() => import("./BJQ765bV.js"), __vite__mapDeps([3, 0, 1, 2, 4]), import.meta.url)),
        r = o,
        {
          getLotsPath: i
        } = de(),
        p = se(),
        n = B(y.Large),
        c = B(!1),
        L = B(0),
        w = B([]),
        {
          getTagsName: C
        } = me(),
        {
          telegramRedirect: F
        } = pe(),
        D = k(() => C(r.detailPage, "long")),
        z = k(() => {
          const t = r.detailPage?.date ?? r.detailPage?.created_at ?? "";
          return t ? ce(t, "$j $e $y") : ""
        }),
        S = k(() => ({
          ...re,
          link: F ?? null
        })),
        x = k(() => {
          const t = r.detailPage?.button_url;
          return t ? r.isDirectButtonLink ? t.trim() : i(t) : null
        }),
        X = k(() => r.detailPage?.button_text && x.value),
        q = t => {
          const {
            slides: b,
            index: f,
            image: V
          } = t;
          w.value = b;
          let $ = 0;
          if (typeof f == "number") $ = f;
          else if (V) {
            const O = b.findIndex(Y => Y.image === V);
            $ = O >= 0 ? O : 0
          }
          L.value = $, c.value = !0
        };

      function K() {
        p.back()
      }
      return H(t => {
        n.value = t ? y.Large : y.Medium
      }, "isDesktop"), (t, b) => {
        const f = G,
          V = ne;
        return l(), m("section", {
          class: s(t.$style.PublicationsDetailTemplate)
        }, [u("h1", Ze, P(o.detailPage?.title), 1), u("div", {
          class: s(t.$style.top)
        }, [u("div", {
          class: s([t.$style.header, "containerMobile"])
        }, [v(f, {
          color: e(U).Tertiary,
          size: e(y).Large,
          equal: "",
          rounded: "",
          class: s(t.$style.btnBack),
          "prefix-icon": "arrow-left-fill",
          "aria-label": e(le).BACK,
          onClick: K
        }, null, 8, ["color", "size", "class", "aria-label"]), u("div", {
          class: s(t.$style.tags)
        }, [e(D)?.length ? (l(), m("div", {
          key: 0,
          class: s(t.$style.tagsCategory)
        }, [v(V, {
          size: e(y).Small,
          theme: e(W).Dark,
          color: "grey",
          items: e(D),
          visible: 1,
          "icon-size": e(y).Small
        }, null, 8, ["size", "theme", "items", "icon-size"])], 2)) : d("", !0), e(z) ? (l(), m("div", {
          key: 1,
          class: s(t.$style.date)
        }, P(e(z)), 3)) : d("", !0)], 2)], 2), u("div", {
          class: s([t.$style.content, t.$style.containerPub])
        }, [u("div", {
          class: s([t.$style.title, "containerMobile"])
        }, P(o.detailPage?.title), 3), u("div", {
          class: s(t.$style.main)
        }, [o.detailPage?.image ? (l(), _(j, {
          key: 0,
          image: o.detailPage.image,
          class: s(t.$style.marginBottom),
          "is-lcp": "",
          onOpenModal: q
        }, null, 8, ["image", "class"])) : d("", !0), o.detailPage?.description ? (l(), m("div", {
          key: 1,
          class: s([t.$style.description, t.$style.marginBottom, "containerMobile"]),
          innerHTML: o.detailPage.description
        }, null, 10, Je)) : d("", !0), e(S)?.link && o.isPromo ? (l(), _(ye, {
          key: 2,
          data: e(S),
          class: s(t.$style.marginBottom)
        }, null, 8, ["data", "class"])) : d("", !0), o.detailPage?.blocks?.length ? (l(), _(Ye, {
          key: 3,
          blocks: o.detailPage.blocks,
          onOpenModal: q
        }, null, 8, ["blocks"])) : d("", !0), u("div", {
          class: s([t.$style.buttons, "containerMobile"])
        }, [e(X) ? (l(), _(f, {
          key: 0,
          size: e(n),
          to: e(x),
          target: "_blank"
        }, {
          default: I(() => [ie(P(o.detailPage?.button_text), 1)]),
          _: 1
        }, 8, ["size", "to"])) : d("", !0), oe(t.$slots, "buttons", {
          size: e(n)
        }), v(ue, {
          class: s(t.$style.share),
          text: e(R).SHARE,
          size: e(n)
        }, null, 8, ["class", "text", "size"])], 2)], 2)], 2)], 2), v(e(g), {
          modelValue: e(c),
          "onUpdate:modelValue": b[1] || (b[1] = $ => ae(c) ? c.value = $ : null),
          align: "top"
        }, {
          default: I(() => [v(e(a), {
            slides: e(w),
            "current-image-index": e(L),
            onClose: b[0] || (b[0] = $ => c.value = !1)
          }, {
            buttons: I(() => [u("p", {
              class: s(t.$style.titleModal)
            }, P(e(R).GALLERY), 3)]),
            _: 1
          }, 8, ["slides", "current-image-index"])]),
          _: 1
        }, 8, ["modelValue"])], 2)
      }
    }
  }),
  et = "_PublicationsDetailTemplate_aqtec_15",
  tt = "_header_aqtec_18",
  st = "_tags_aqtec_31",
  ot = "_tagsCategory_aqtec_52",
  at = "_containerPub_aqtec_58",
  lt = "_btnBack_aqtec_65",
  it = "_title_aqtec_70",
  nt = "_top_aqtec_97",
  rt = "_description_aqtec_111",
  ct = "_date_aqtec_126",
  dt = "_marginBottom_aqtec_136",
  mt = "_main_aqtec_151",
  ut = "_buttons_aqtec_156",
  gt = "_titleModal_aqtec_161",
  _t = {
    PublicationsDetailTemplate: et,
    header: tt,
    tags: st,
    tagsCategory: ot,
    containerPub: at,
    btnBack: lt,
    title: it,
    top: nt,
    description: rt,
    date: ct,
    marginBottom: dt,
    main: mt,
    buttons: ut,
    titleModal: gt
  },
  yt = {
    $style: _t
  },
  Vt = h(Qe, [
    ["__cssModules", yt]
  ]);
export {
  Vt as P
};