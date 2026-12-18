import {
  I as G,
  v as n,
  d as ce,
  u as de,
  E as v,
  y as pe,
  k as q,
  O as D,
  o as p,
  c as E,
  a2 as me,
  w as m,
  l as c,
  ab as ve,
  n as l,
  g as e,
  ag as _e,
  q as fe,
  a as R,
  W as ge,
  b as w,
  F as S,
  s as B,
  t as T,
  f as x,
  a1 as be,
  G as O,
  p as Ce,
  e as ye,
  h as f,
  C as we,
  i as ke
} from "./DYg5hYBM.js";
import {
  g as Ve,
  R as xe
} from "./BUe94zkF.js";
import he from "./D6vMaDqN.js";

function Me() {
  const {
    $fetchData: h
  } = G(), g = n([]), s = n(!1), b = n("");
  async function o() {
    if (!g.value.length) try {
      g.value = await h.progress.getCameras()
    } catch (t) {
      console.warn("[useProgressCameras] GET request failed: ", t)
    }
  }

  function k(t, _) {
    if (!t || _ === void 0 || _ === "") return null;
    const i = g.value.find(u => u.project === t && String(u.building) === String(_));
    return i ? Ve(i.rutube_link || i.link) : null
  }

  function C(t) {
    t && (b.value = t, s.value = !0)
  }
  return {
    cameras: g,
    isRutubeOpen: s,
    activeRutubeUrl: b,
    fetchCameras: o,
    matchCameraEmbed: k,
    openRutube: C
  }
}
const U = "Online-камеры",
  Pe = ce({
    __name: "CardModalPeriod",
    props: {
      modelValue: {
        type: Boolean,
        default: !1
      },
      id: {
        default: null
      },
      onlineCamera: {
        default: ""
      },
      isVisibleProjectBtn: {
        type: Boolean,
        default: !0
      },
      initialSlide: {
        default: 0
      }
    },
    emits: ["update:modelValue", "click"],
    setup(h, {
      emit: g
    }) {
      const s = h,
        b = g,
        o = de(),
        k = n(v.Large),
        C = n(v.Medium),
        t = n(null),
        _ = n(s.id ?? null),
        i = n(!1),
        u = n(!1),
        j = n(!1),
        A = n([]),
        $ = n(null),
        {
          isRutubeOpen: N,
          activeRutubeUrl: X,
          fetchCameras: H,
          matchCameraEmbed: J,
          openRutube: K
        } = Me(),
        W = pe("galleryModal"),
        Q = f(() => [{
          [o._nextVisible]: !t.value?.next_progress,
          [o._prevVisible]: !t.value?.previous_progress
        }]),
        Y = f(() => u.value ? "К проекту" : "Перейти к проекту"),
        Z = f(() => {
          const a = t.value?.previous_progress;
          return a ? u.value ? "Назад" : ` ${a.month} ${a.year}` : "Назад"
        }),
        ee = f(() => {
          const a = t.value?.next_progress;
          return a ? u.value ? "Далее" : `${a.month} ${a.year}` : "Далее"
        }),
        ae = f(() => u.value ? `Дом ${t.value?.building}, ${t.value?.month_letter} ${t.value?.year}` : t.value?.project.name),
        I = f(() => s.onlineCamera || t.value?.project?.online_camera_url || ""),
        M = f(() => J(t.value?.project?.name, t.value?.building));

      function te(a, r) {
        A.value[r] = a
      }

      function oe() {
        const a = $.value;
        a !== null && ($.value = null, requestAnimationFrame(() => {
          const r = A.value[a];
          r && r.scrollIntoView({
            behavior: "smooth",
            block: "center"
          })
        }))
      }
      async function P(a, r) {
        if (!a) return;
        const {
          $fetchData: V
        } = G();
        A.value = [], $.value = r !== void 0 && r > 0 ? r : null, i.value = !0;
        try {
          t.value = await V.progress.getProgressById(a)
        } catch (y) {
          console.warn("[fetchProgressById] GET request failed: ", y)
        } finally {
          i.value = !1
        }
      }

      function F() {
        return !!(t.value?.previous_progress && t.value.previous_progress.id)
      }

      function L() {
        return !!(t.value?.next_progress && t.value.next_progress.id)
      }
      async function re() {
        if (!F() || i.value) return;
        const a = t.value.previous_progress.id;
        await P(a)
      }
      async function le() {
        if (!L() || i.value) return;
        const a = t.value.next_progress.id;
        await P(a)
      }

      function ne() {
        K(M.value)
      }

      function se(a) {
        N.value = a, a || we(() => W.value?.focus())
      }
      return q(a => {
        u.value = !a
      }, "isDesktop"), q(a => {
        k.value = a ? v.Medium : v.Large, C.value = a ? v.Small : v.Medium, j.value = a
      }, "isMobile"), D(() => s.modelValue, a => {
        a && _.value && (P(_.value, s.initialSlide), H()), a || (t.value = null)
      }, {
        immediate: !0
      }), D(() => s.id, a => {
        _.value = a ?? null, s.modelValue && a && P(a)
      }, {
        immediate: !0
      }), (a, r) => {
        const V = ge,
          y = fe,
          ie = Ce;
        return p(), E(me, {
          ref_key: "galleryModal",
          ref: W,
          "model-value": s.modelValue,
          animation: "slide_bottom",
          "onUpdate:modelValue": r[2] || (r[2] = d => b("update:modelValue", d))
        }, {
          default: m(() => [c(ve, {
            "is-close": "",
            "padding-size": e(v).Xs,
            "padding-footer-size": e(v).Small,
            title: e(ae),
            size: e(k),
            class: l([e(o).CardModalPeriod, e(Q)]),
            onClose: r[1] || (r[1] = d => b("update:modelValue", !1))
          }, _e({
            footer: m(() => [ye("div", {
              class: l(e(o).modalFooterWrapper)
            }, [c(y, {
              color: e(R).Tertiary,
              size: e(C),
              disabled: !F() || e(i),
              class: l(e(o).prev),
              onClick: re
            }, {
              default: m(() => [c(V, {
                size: "custom",
                class: l(e(o).iconNav),
                name: "arrow-left-fill"
              }, null, 8, ["class"]), B(" " + T(e(Z)), 1)]),
              _: 1
            }, 8, ["color", "size", "disabled", "class"]), h.isVisibleProjectBtn ? (p(), E(y, {
              key: 0,
              class: l(e(o).buttonProject),
              size: e(C),
              "full-width": e(j),
              onClick: r[0] || (r[0] = d => b("click"))
            }, {
              default: m(() => [B(T(e(Y)), 1)]),
              _: 1
            }, 8, ["class", "size", "full-width"])) : x("", !0), c(y, {
              color: e(R).Tertiary,
              size: e(C),
              disabled: !L() || e(i),
              class: l(e(o).next),
              onClick: le
            }, {
              default: m(() => [B(T(e(ee)) + " ", 1), c(V, {
                size: "custom",
                class: l(e(o).iconNav),
                name: "arrow-right-fill"
              }, null, 8, ["class"])]),
              _: 1
            }, 8, ["color", "size", "disabled", "class"])], 2)]),
            default: m(() => [c(be, {
              name: "fade-fast",
              mode: "out-in",
              onAfterEnter: oe
            }, {
              default: m(() => [(p(), w("div", {
                key: e(t)?.id,
                class: l(e(o).modalContentWrapper)
              }, [e(t)?.videos?.length ? (p(!0), w(S, {
                  key: 0
                }, O(e(t).videos, (d, z) => (p(), w("div", {
                  key: z,
                  class: l([e(o).videoWrapper, e(o).wrapper])
                }, [d?.video_file ? (p(), E(he, {
                  key: 0,
                  video: d.video_file,
                  "video-preview": d.image,
                  class: l(e(o).video)
                }, null, 8, ["video", "video-preview", "class"])) : x("", !0)], 2))), 128)) : x("", !0), e(t)?.images
                ?.length ? (p(!0), w(S, {
                  key: 1
                }, O(e(t).images, (d, z) => (p(), w("div", {
                  key: z,
                  ref_for: !0,
                  ref: ue => te(ue, z),
                  class: l([e(o).modalWrapper, e(o).wrapper])
                }, [c(ie, {
                  image: d.image,
                  alt: "Изображение проекта",
                  sizes: "mobile:100vw tablet:100vw laptop:70vw desktop:50vw",
                  class: l(e(o).modalImage)
                }, null, 8, ["image", "class"])], 2))), 128)) : x("", !0)
              ], 2))]),
              _: 1
            }), c(xe, {
              "model-value": e(N),
              "embed-url": e(X),
              "onUpdate:modelValue": se
            }, null, 8, ["model-value", "embed-url"])]),
            _: 2
          }, [e(M) || e(I) ? {
            name: "header",
            fn: m(() => [c(y, {
              class: l(e(o).btnCamera),
              size: e(k),
              color: e(R).Tertiary,
              equal: e(u),
              to: e(M) ? void 0 : e(I),
              target: e(M) ? void 0 : "_blank",
              "aria-label": U,
              onClick: ne
            }, {
              default: m(() => [c(V, {
                size: "custom",
                class: l(e(o).icon),
                name: "camera"
              }, null, 8, ["class"]), e(u) ? x("", !0) : (p(), w(S, {
                key: 0
              }, [B(T(U))], 64))]),
              _: 1
            }, 8, ["class", "size", "color", "equal", "to", "target"])]),
            key: "0"
          } : void 0]), 1032, ["padding-size", "padding-footer-size", "title", "size", "class"])]),
          _: 1
        }, 8, ["model-value"])
      }
    }
  }),
  ze = "_CardModalPeriod_99rn2_15",
  Be = "__nextVisible_99rn2_15",
  Te = "_next_99rn2_15",
  Ae = "__prevVisible_99rn2_19",
  $e = "_prev_99rn2_19",
  Ee = "_modalContentWrapper_99rn2_24",
  Re = "_wrapper_99rn2_46",
  Se = "_btnCamera_99rn2_71",
  je = "_icon_99rn2_77",
  Ne = "_video_99rn2_82",
  We = "_modalImage_99rn2_86",
  Ie = "_modalFooterWrapper_99rn2_94",
  Fe = "_wrapperAdaptiveMenu_99rn2_109",
  Le = "_wrapperAdaptiveSelect_99rn2_115",
  qe = "_wrapperAdaptiveBtn_99rn2_127",
  De = "_buttonProject_99rn2_162",
  Oe = "_iconNav_99rn2_173",
  Ue = {
    CardModalPeriod: ze,
    _nextVisible: Be,
    next: Te,
    _prevVisible: Ae,
    prev: $e,
    modalContentWrapper: Ee,
    wrapper: Re,
    btnCamera: Se,
    icon: je,
    video: Ne,
    modalImage: We,
    modalFooterWrapper: Ie,
    wrapperAdaptiveMenu: Fe,
    wrapperAdaptiveSelect: Le,
    wrapperAdaptiveBtn: qe,
    buttonProject: De,
    iconNav: Oe
  },
  Ge = {
    $style: Ue
  },
  Xe = ke(Pe, [
    ["__cssModules", Ge]
  ]),
  Qe = Object.freeze(Object.defineProperty({
    __proto__: null,
    default: Xe
  }, Symbol.toStringTag, {
    value: "Module"
  }));
export {
  Xe as C, Qe as a, Me as u
};