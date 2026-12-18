import {
  d as V,
  k as E,
  b as _,
  n as o,
  g as t,
  e as f,
  c as w,
  p as q,
  f as y,
  l as v,
  w as k,
  q as W,
  o as n,
  x as Z,
  W as O,
  E as j,
  a as C,
  R as T,
  v as h,
  i as L,
  I as D,
  J as R,
  K as A,
  L as I,
  a8 as N,
  F,
  G,
  a7 as Q,
  h as S,
  H as X,
  X as x,
  O as J,
  t as K,
  a2 as U,
  y as Y
} from "./DYg5hYBM.js";
import {
  a as tt
} from "./DF5yIbFE.js";
import {
  M as et
} from "./FIbWrEfA.js";
import {
  A as st
} from "./ZnHkEbVh.js";
import {
  P as ot
} from "./DPY2Ihsp.js";
import {
  S as at
} from "./DXaGXnlD.js";
import "./05mxoqqU.js";
import "./B_FrSr8r.js";
import "./DrhyrGKP.js";
import "./DqLUb6vT.js";
import "./BNnbVc4E.js";
import "./BDPKx9dD.js";
import "./L7L0zSgD.js";
import "./BMM3Vo6i.js";
import "./C_kF9PTb.js";
import "./9svy7Ab5.js";
import "./DFbZ7N5D.js";
import "./BkaYJT2R.js";
import "./CoCZ-Ffj.js";
import "./CkhpGIdL.js";
import "./BSLaN7Kk.js";
import "./C4ukvIDm.js";
import "./Li5BTTQl.js";
import "./D-WPymRQ.js";
import "./BBpftny1.js";
import "./CBzAmvCj.js";
import "./CEhZRjgH.js";
import "./CdAr2hZX.js";
import "./BP6h3vKQ.js";
import "./DUAkSe4l.js";
import "./CetFCjsH.js";
import "./B499eCia.js";
import "./BYvkOuQo.js";
import "./UvsoLgVa.js";
import "./C2cQi9n_.js";
import "./Dk95tMNb.js";
import "./Buiez19i.js";
import "./BCBCw00c.js";
import "./CCijRdYA.js";
import "./BC6SpXNi.js";
import "./CcqFabbn.js";
import "./Ddx0zIlr.js";
import "./DjZMmgTU.js";
import "./ByLlojrO.js";
import "./ohxVmN6G.js"; /* empty css        */
import "./S6Jkq2uJ.js";
import "./CGr6UNLw.js";
import "./B6WKjoCW.js";
import "./B2Gox_-q.js";
import "./BGASuuYU.js";
import "./CDL1m2HR.js";
import "./DY51sjqO.js";
import "./Dz2fExCP.js";
import "./BSx5z1MT.js";
import "./ChTxpRiN.js";
import "./CMKdtzIs.js";
import "./FFb1ww2e.js";
import "./xajqwHTC.js";
import "./BCMz2uo3.js";
import "./BncWbtIk.js";
import "./DKZjhNTj.js";
import "./BpfvUJn4.js";
import "./CxVDg4Ni.js";
const rt = ["viewBox"],
  it = ["d"],
  nt = ["innerHTML"],
  lt = ["innerHTML"],
  H = "arrow-right-fill",
  pt = V({
    __name: "ProjectsPromoBanner",
    props: {
      banner: {}
    },
    emits: ["openModal"],
    setup(z, {
      emit: m
    }) {
      const s = z,
        u = m,
        l = {
          desktop: {
            width: 680,
            height: 226,
            path: "M0 9.89871e-06V113V226L522.311 226V62.5365H680V0L0 9.89871e-06ZM539.793 142.979H680V79.7741H539.793V142.979ZM539.793 226H680V160.216H539.793V226Z"
          },
          adaptive: {
            width: 525,
            height: 220,
            path: "M-137 9.63591e-06V110V220L371.485 220V60.8763H525V0L-137 9.63591e-06ZM388.504 139.183H525V77.6562H388.504V139.183ZM388.504 220H525V155.963H388.504V220Z"
          }
        },
        a = h({
          width: l.desktop.width,
          height: l.desktop.height,
          path: l.desktop.path
        });
      return E(e => {
        a.value = e ? l.desktop : l.adaptive
      }, "isDesktop"), (e, d) => {
        const p = q,
          c = O,
          b = W;
        return n(), _("div", {
          class: o(e.$style.ProjectsPromoBanner),
          onClick: d[1] || (d[1] = r => u("openModal"))
        }, [(n(), _("svg", {
          xmlns: "http://www.w3.org/2000/svg",
          viewBox: `0 0 ${t(a).width} ${t(a).height}`,
          fill: "none",
          class: o(e.$style.substrate)
        }, [f("path", {
          d: t(a).path,
          fill: "#FF6022"
        }, null, 8, it)], 10, rt)), s?.banner?.image ? (n(), w(p, {
          key: 0,
          image: s.banner.image,
          "no-lazy": "",
          "no-preview": "",
          sizes: "mobile:100vw tablet:100vw laptop:100vw desktop:100vw",
          alt: t(Z)(s.banner.title),
          class: o(e.$style.image)
        }, null, 8, ["image", "alt", "class"])) : y("", !0), s?.banner?.title ? (n(), _("div", {
          key: 1,
          class: o(e.$style.title),
          innerHTML: s.banner?.title
        }, null, 10, nt)) : y("", !0), f("div", {
          class: o(e.$style.about)
        }, [s?.banner?.subtitle ? (n(), _("div", {
          key: 0,
          class: o(e.$style.subtitle),
          innerHTML: s.banner.subtitle
        }, null, 10, lt)) : y("", !0), v(b, {
          size: t(j).Large,
          equal: "",
          border: "",
          theme: t(T).Grey,
          color: t(C).Tertiary,
          class: o([e.$style.button, e.$style._desktop]),
          "aria-label": "Подробнее"
        }, {
          default: k(() => [v(c, {
            name: H,
            size: t(j).LMedium
          }, null, 8, ["size"])]),
          _: 1
        }, 8, ["size", "theme", "color", "class"]), v(b, {
          size: t(j).Medium,
          equal: "",
          border: "",
          theme: t(T).Grey,
          color: t(C).Tertiary,
          class: o([e.$style.button, e.$style._mobile]),
          "aria-label": "Подробнее",
          onClick: d[0] || (d[0] = r => u("openModal"))
        }, {
          default: k(() => [v(c, {
            name: H
          })]),
          _: 1
        }, 8, ["size", "theme", "color", "class"])], 2)], 2)
      }
    }
  }),
  ct = "_ProjectsPromoBanner_15zsj_15",
  mt = "_button_15zsj_28",
  ut = "__desktop_15zsj_32",
  dt = "__mobile_15zsj_40",
  _t = "_image_15zsj_82",
  vt = "_substrate_15zsj_99",
  bt = "_title_15zsj_112",
  gt = "_subtitle_15zsj_130",
  ht = "_about_15zsj_149",
  yt = {
    ProjectsPromoBanner: ct,
    button: mt,
    _desktop: ut,
    _mobile: dt,
    image: _t,
    substrate: vt,
    title: bt,
    subtitle: gt,
    about: ht
  },
  ft = {
    $style: yt
  },
  $t = L(pt, [
    ["__cssModules", ft]
  ]),
  Pt = ["id"],
  jt = V({
    __name: "ProjectsQualityModal",
    emits: ["close"],
    async setup(z, {
      emit: m
    }) {
      let s, u;
      const l = m,
        a = h(null),
        {
          $fetchData: e
        } = D(),
        {
          data: d,
          error: p
        } = ([s, u] = R(async () => A("getProjectsStandards", async () => {
          const [r] = await Promise.all([e.projects.getProjectsStandards()]);
          return {
            projectsStandards: r
          }
        })), s = await s, u(), s);
      p.value ? I(p.value, "[fetchProjectsData/SSR] SSR request error") : a.value = d?.value?.projectsStandards;
      const c = S(() => a?.value?.length ? a.value.map(r => ({
          label: r?.title,
          value: `id-${r.id}`
        })) : []),
        b = S(() => String(c.value[0]?.value) || null);
      return (r, $) => {
        const M = N("intersect");
        return n(), w(et, {
          "tabs-specs": t(c),
          "initial-tab": t(b),
          onClose: $[0] || ($[0] = P => l("close"))
        }, {
          default: k(({
            observerOptions: P
          }) => [t(a)?.length ? (n(), _("div", {
            key: 0,
            class: o(r.$style.list)
          }, [(n(!0), _(F, null, G(t(a), i => (n(), _("div", {
            key: `group-${i.id}`,
            class: o(r.$style.sectionWrapper)
          }, [Q(f("div", {
            id: `id-${String(i.id)}`,
            class: o(r.$style.sectionAnchor),
            "aria-hidden": "true"
          }, null, 10, Pt), [
            [M, P]
          ]), v(st, {
            title: i.tab.title,
            description: i.tab.description,
            images: [i.tab?.image_1, i.tab?.image_2].filter(Boolean),
            class: o(r.$style.cardItem)
          }, null, 8, ["title", "description", "images", "class"])], 2))), 128))], 2)) : y("", !0)]),
          _: 1
        }, 8, ["tabs-specs", "initial-tab"])
      }
    }
  }),
  wt = "_list_h9b7l_15",
  kt = "_sectionWrapper_h9b7l_34",
  zt = "_sectionAnchor_h9b7l_49",
  Mt = "_cardItem_h9b7l_59",
  St = {
    list: wt,
    sectionWrapper: kt,
    sectionAnchor: zt,
    cardItem: Mt
  },
  Vt = {
    $style: St
  },
  Lt = L(jt, [
    ["__cssModules", Vt]
  ]),
  Bt = {
    class: "visually-hidden"
  },
  Ct = V({
    __name: "index",
    async setup(z) {
      let m, s;
      const {
        $fetchData: u
      } = D(), {
        query: l
      } = X(), a = h(null), e = h(!1), d = h(l.view || "listAndMap"), p = h([]), c = Y("storiesListRef"), {
        data: b,
        error: r
      } = ([m, s] = R(() => A("getProjectsPage", () => u.projects.getProjectsPage())), m = await m, s(), m);
      r.value ? I(r.value, "[fetchProjectsData/SSR] SSR request error") : a.value = b?.value ?? null;
      const {
        data: $
      } = x("getProjectsStories", () => u.stories.getResults(), {
        server: !1,
        default: () => ({
          results: []
        })
      });
      J($, i => {
        p.value = i?.results || []
      }, {
        immediate: !0
      });
      const M = S(() => `Новостройки Железно в ${tt()}`);

      function P() {
        p.value?.length && c.value && c.value.openStories(0)
      }
      return (i, g) => (n(), _("div", {
        class: o([i.$style.ProjectsPage, "page", "container"])
      }, [f("h1", Bt, K(t(M)), 1), f("div", {
        class: o(i.$style.banner)
      }, [t(a)?.start_banner ? (n(), w($t, {
        key: 0,
        banner: t(a).start_banner,
        onOpenModal: g[0] || (g[0] = B => e.value = !0)
      }, null, 8, ["banner"])) : y("", !0)], 2), v(ot, {
        "view-type": t(d),
        "has-promo": "",
        onTooltipClick: P
      }, null, 8, ["view-type"]), t(p)?.length ? (n(), w(at, {
        key: 0,
        ref_key: "storiesListRef",
        ref: c,
        list: t(p),
        size: t(j).Large,
        class: o(i.$style.hiddenStories)
      }, null, 8, ["list", "size", "class"])) : y("", !0), v(U, {
        "model-value": t(e),
        align: "top",
        "onUpdate:modelValue": g[2] || (g[2] = B => e.value = !1)
      }, {
        default: k(() => [v(Lt, {
          onClose: g[1] || (g[1] = B => e.value = !1)
        })]),
        _: 1
      }, 8, ["model-value"])], 2))
    }
  }),
  Tt = "_ProjectsPage_3nzzr_15",
  Ht = "_banner_3nzzr_19",
  Dt = "_hiddenStories_3nzzr_34",
  Rt = {
    ProjectsPage: Tt,
    banner: Ht,
    hiddenStories: Dt
  },
  At = {
    $style: Rt
  },
  Xe = L(Ct, [
    ["__cssModules", At]
  ]);
export {
  Xe as
  default
};