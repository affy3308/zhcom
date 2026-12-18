import {
  h as u,
  v as j,
  d as M,
  a0 as N,
  j as x,
  E as S,
  k as I,
  o as a,
  b as k,
  n as i,
  e as T,
  t as y,
  f as v,
  g as e,
  c as g,
  q as R,
  w as $,
  s as V,
  a as A,
  P as F,
  S as P,
  i as D,
  a7 as J,
  m as X,
  r as W,
  aj as Y,
  a8 as q,
  u as G
} from "./DYg5hYBM.js";
import {
  V as U
} from "./gAH66b7x.js";
import {
  P as z
} from "./DjZMmgTU.js";

function K(t, h, f, p, l, b, r) {
  const s = j(null),
    C = j(!1),
    d = j(),
    m = u(() => f[0]),
    _ = u(() => ({
      parentObject: p || {},
      childObjects: l,
      hoveredObject: s.value,
      containerData: d.value,
      fitToScreen: h,
      currentStep: m,
      project: p || {},
      cityOffices: l,
      alwaysVisible: b,
      isTinyStroke: r
    }));

  function n(c) {
    s.value = c
  }

  function w(c, B = !1) {
    const E = c?.toElement,
      H = B ? "visual__hover" : "visual__tooltip";
    !E?.classList.contains(H) && !E?.closest("." + H) && (s.value = null)
  }

  function o() {
    if (t.value) {
      const c = t.value?.getBoundingClientRect();
      d.value = {
        ...d.value,
        visualOffsetX: c?.left || 0,
        visualOffsetY: c?.top + window.scrollY || 0,
        visualWidth: t.value?.offsetWidth || 0,
        visualHeight: t.value?.offsetHeight || 0
      }
    }
  }
  async function O(c) {
    s.value = c
  }
  return {
    hoveredObject: s,
    loading: C,
    containerData: d,
    currentStep: m,
    objectsProps: _,
    setHoveredObject: n,
    clearHoveredObject: w,
    updateContainerParams: o,
    handleChangeObject: O
  }
}
const L = {
    CLOSE: "Закрыть",
    PROJECTS: "Смотреть проекты в городе",
    MORE: "Читать подробнее"
  },
  Q = M({
    __name: "VisualOfficeTooltip",
    props: {
      hoveredObject: {},
      parentObject: {},
      moreLink: {
        default: ""
      }
    },
    emits: ["on-change-object", "on-close-tooltip"],
    setup(t, {
      emit: h
    }) {
      const f = h,
        p = N(),
        {
          withCitySlug: l
        } = x(),
        b = j(!1),
        r = j(!1),
        s = j(S.Large),
        C = u(() => p.city.find(o => o.ref_id === t.hoveredObject.ref_id)?.slug ?? ""),
        d = u(() => l(F.PROJECTS.url, C.value)),
        m = u(() => `${Number(t.hoveredObject.projects_count)} ${P(Number(t.hoveredObject.projects_count),z.projects)}`),
        _ = u(() => `${Number(t.hoveredObject.office_count)} ${P(Number(t.hoveredObject.office_count),z.offices)}`),
        n = u(() => t.hoveredObject.projects_count >= 1);

      function w() {
        f("on-change-object", null), window.open(d.value, "_blank")
      }
      return I(o => {
        const O = o === "desktop";
        b.value = !O, r.value = !O, s.value = o === "mobile" ? S.Medium : S.Large
      }, "device"), (o, O) => {
        const c = R;
        return a(), k("div", {
          class: i(o.$style.VisualOfficeTooltip)
        }, [T("div", {
          class: i(o.$style.top)
        }, [t.hoveredObject.name ? (a(), k("div", {
          key: 0,
          class: i(o.$style.city)
        }, y(t.hoveredObject.name), 3)) : v("", !0), t.hoveredObject.about_company_description ? (a(), k("div", {
          key: 1,
          class: i(o.$style.desk)
        }, y(t.hoveredObject.about_company_description), 3)) : v("", !0)], 2), T("div", {
          class: i(o.$style.text)
        }, [e(m) ? (a(), k("span", {
          key: 0,
          class: i(o.$style.project)
        }, y(e(m)), 3)) : v("", !0), e(_) ? (a(), k("span", {
          key: 1,
          class: i(o.$style.office)
        }, y(e(_)), 3)) : v("", !0)], 2), T("div", {
          class: i([o.$style.bottom, {
            [o.$style._row]: t.moreLink
          }])
        }, [t.moreLink ? (a(), g(c, {
          key: 0,
          class: i(o.$style.button),
          size: e(s),
          "full-width": e(r),
          to: t.moreLink,
          target: "_blank"
        }, {
          default: $(() => [V(y(e(L).MORE), 1)]),
          _: 1
        }, 8, ["class", "size", "full-width", "to"])) : e(n) ? (a(), g(c, {
          key: 1,
          class: i(o.$style.button),
          size: e(s),
          "full-width": e(r),
          onClick: w
        }, {
          default: $(() => [V(y(e(L).PROJECTS), 1)]),
          _: 1
        }, 8, ["class", "size", "full-width"])) : v("", !0), e(b) ? (a(), g(c, {
          key: 2,
          class: i(o.$style.button),
          size: e(s),
          color: e(A).Tertiary,
          "full-width": "",
          onClick: O[0] || (O[0] = B => f("on-close-tooltip"))
        }, {
          default: $(() => [V(y(e(L).CLOSE), 1)]),
          _: 1
        }, 8, ["class", "size", "color"])) : v("", !0)], 2)], 2)
      }
    }
  }),
  Z = "_VisualOfficeTooltip_1wccm_15",
  ee = "_city_1wccm_31",
  te = "_text_1wccm_56",
  oe = "_project_1wccm_76",
  se = "_office_1wccm_80",
  ne = "_desk_1wccm_96",
  ce = "_bottom_1wccm_120",
  ie = "__row_1wccm_130",
  le = "_button_1wccm_133",
  ae = {
    VisualOfficeTooltip: Z,
    city: ee,
    text: te,
    project: oe,
    office: se,
    desk: ne,
    bottom: ce,
    _row: ie,
    button: le
  },
  re = {
    $style: ae
  },
  ue = D(Q, [
    ["__cssModules", re]
  ]),
  fe = M({
    __name: "Visual",
    props: {
      firstStepPreviewInfo: {},
      fitToScreen: {
        type: Boolean
      },
      fixedHeight: {
        type: Boolean,
        default: !1
      },
      cityOffices: {
        default: () => []
      },
      alwaysVisible: {
        type: Boolean
      },
      isTinyStroke: {
        type: Boolean
      },
      moreLink: {
        default: ""
      }
    },
    setup(t) {
      const h = j(null),
        f = G(),
        p = Y([{
          name: "offices",
          fetchFunctionName: "",
          childObjectsField: "",
          parentIdField: ""
        }]),
        {
          objectsProps: l,
          updateContainerParams: b,
          setHoveredObject: r,
          clearHoveredObject: s,
          handleChangeObject: C
        } = K(h, t.fitToScreen, p, t.firstStepPreviewInfo, t.cityOffices, t.alwaysVisible, t.isTinyStroke),
        d = u(() => [{
          [f._fixedHeight]: t.fixedHeight
        }]),
        m = u(() => U);
      return (_, n) => {
        const w = q("resize");
        return J((a(), k("div", {
          ref_key: "containerRef",
          ref: h,
          class: i([e(f).Visual, e(d)])
        }, [t.cityOffices?.length && e(l)?.containerData ? (a(), g(W(e(m)), X({
          key: 0,
          class: e(f).objects,
          "is-show-scroll-bar": !1,
          "is-tooltip-outside": ""
        }, e(l), {
          onOnHover: e(r),
          onOnLeave: e(s),
          onOnTooltipLeave: n[2] || (n[2] = o => e(s)(o, !0)),
          onOnCloseTooltip: n[3] || (n[3] = o => e(r)(null)),
          onOnImageLoaded: e(b)
        }), {
          tooltip: $(() => [e(l)?.hoveredObject ? (a(), g(ue, {
            key: `tooltip-${e(l)?.hoveredObject?.name}`,
            "hovered-object": e(l).hoveredObject,
            "parent-object": e(l).parentObject,
            "more-link": t.moreLink,
            onOnChangeObject: n[0] || (n[0] = o => e(C)(o)),
            onOnCloseTooltip: n[1] || (n[1] = o => e(r)(null))
          }, null, 8, ["hovered-object", "parent-object", "more-link"])) : v("", !0)]),
          _: 1
        }, 16, ["class", "onOnHover", "onOnLeave", "onOnImageLoaded"])) : v("", !0)], 2)), [
          [w, e(b)]
        ])
      }
    }
  }),
  de = "_Visual_1benp_15",
  ve = "__fixedHeight_1benp_20",
  be = {
    Visual: de,
    _fixedHeight: ve
  },
  me = {
    $style: be
  },
  he = D(fe, [
    ["__cssModules", me]
  ]);
export {
  he as V
};