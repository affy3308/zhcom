import {
  d as H,
  o as r,
  b as i,
  n,
  e as I,
  f as c,
  l as D,
  g as u,
  x as O,
  p as L,
  i as V,
  I as G,
  B as X,
  D as U,
  k as j,
  N as x,
  F as J,
  G as K,
  c as E,
  v as W,
  az as Q,
  h as Y,
  C as Z,
  m as ee
} from "./DYg5hYBM.js";
import {
  S as q
} from "./05mxoqqU.js";
const te = ["innerHTML"],
  se = ["innerHTML"],
  ae = H({
    __name: "AdvantagesCard",
    props: {
      id: {},
      order: {},
      title: {},
      description: {},
      image: {}
    },
    setup(g) {
      const s = g;
      return (t, k) => {
        const d = L;
        return r(), i("div", {
          class: n(t.$style.AdvantageCard)
        }, [I("div", {
          class: n(t.$style.content)
        }, [s?.title ? (r(), i("div", {
          key: 0,
          class: n([t.$style.title, t.$style.text]),
          innerHTML: s.title
        }, null, 10, te)) : c("", !0), s?.description ? (r(), i("div", {
          key: 1,
          class: n([t.$style.description, t.$style.text]),
          innerHTML: s.description
        }, null, 10, se)) : c("", !0)], 2), g.image ? (r(), i("div", {
          key: 0,
          class: n(t.$style.image)
        }, [D(d, {
          image: g.image,
          class: n(t.$style.image),
          sizes: "mobile:100vw tablet:100vw laptop:100vw desktop:100vw",
          alt: u(O)(s?.title) || "Изображение"
        }, null, 8, ["image", "class", "alt"])], 2)) : c("", !0)], 2)
      }
    }
  }),
  ne = "_AdvantageCard_1s7mc_15",
  oe = "_content_1s7mc_36",
  re = "_title_1s7mc_53",
  ie = "_description_1s7mc_68",
  le = "_image_1s7mc_84",
  ce = {
    AdvantageCard: ne,
    content: oe,
    title: re,
    description: ie,
    image: le
  },
  de = {
    $style: ce
  },
  me = V(ae, [
    ["__cssModules", de]
  ]),
  pe = ["innerHTML"],
  ge = H({
    __name: "SectionAdvantages",
    props: {
      data: {},
      isEager: {
        type: Boolean
      }
    },
    setup(g) {
      const s = g,
        {
          $gsap: t
        } = G(),
        k = W(!1);
      let d, b;
      const $ = W(null),
        w = W(null),
        M = Y(() => k.value ? s.data?.image_adaptive ?? s.data?.image : s.data?.image);

      function N() {
        if (!t || !$.value || !w.value) return;
        t.registerPlugin(q), d?.kill(), d = t.matchMedia();
        const e = $.value,
          a = w.value,
          f = (m, _, P = !1) => {
            const z = () => {
                const o = getComputedStyle(a);
                return parseFloat(o.columnGap || o.gap) || 0
              },
              F = () => {
                const o = a.children[0];
                return o ? o.getBoundingClientRect().width : 0
              },
              B = () => e.clientWidth;
            if (P) {
              const o = () => Math.max(0, a.scrollWidth - B()),
                p = () => {
                  const l = F(),
                    h = z(),
                    S = B(),
                    v = o(),
                    C = l * m + h * Math.max(0, m - 1);
                  let R = S - C;
                  return R = Math.max(0, Math.min(R, v)), R
                },
                T = () => -o(),
                A = () => p() + o();
              t.set(a, {
                x: p()
              });
              const y = t.fromTo(a, {
                x: () => p()
              }, {
                x: () => T(),
                ease: "none",
                immediateRender: !1,
                scrollTrigger: {
                  trigger: e,
                  start: _,
                  end: () => `+=${A()}`,
                  pin: e,
                  scrub: 1,
                  invalidateOnRefresh: !0,
                  onRefresh: l => {
                    l.progress === 0 && t.set(a, {
                      x: p()
                    })
                  }
                }
              });
              return requestAnimationFrame(() => q.refresh()), () => {
                y.scrollTrigger?.kill(), y.kill(), t.set(a, {
                  clearProps: "transform"
                })
              }
            } else {
              const o = e.clientWidth,
                p = F(),
                T = z(),
                A = a.scrollWidth,
                y = p * m + T * Math.max(0, m - 1),
                l = Math.max(0, o - y),
                h = o - A,
                S = Math.abs(l - h);
              t.set(a, {
                x: l
              });
              const v = t.fromTo(a, {
                x: l
              }, {
                x: h,
                ease: "none",
                immediateRender: !1,
                scrollTrigger: {
                  trigger: e,
                  start: _,
                  end: `+=${S}`,
                  pin: e,
                  refreshPriority: 1,
                  scrub: 1,
                  invalidateOnRefresh: !0,
                  onRefresh: C => {
                    C.progress === 0 && t.set(a, {
                      x: l
                    })
                  }
                }
              });
              return requestAnimationFrame(() => q.refresh()), () => {
                v.scrollTrigger?.kill(), v.kill(), t.set(a, {
                  clearProps: "transform"
                })
              }
            }
          };
        d.add("(min-width: 1280px)", () => f(1.5, "top 15%", !1)), d.add("(max-width: 1279.98px)", () => f(1.25, "center center"))
      }
      return X(async () => {
        await Z(), b = setTimeout(N, 50)
      }), U(() => {
        clearTimeout(b), d?.kill()
      }), j(e => {
        k.value = !e
      }, "isDesktop"), (e, a) => {
        const f = L;
        return r(), i("section", {
          id: "horizontal-scoll",
          ref_key: "containerRefs",
          ref: $,
          class: n(e.$style.SectionAdvantages)
        }, [I("div", {
          class: n([e.$style.wrapper, "horizontal-scoll-wrapper", {
            [e.$style._withFooter]: e.$slots.footer
          }])
        }, [s.data.title || e.$slots.action ? (r(), i("div", {
          key: 0,
          class: n([e.$style.head, "container"])
        }, [s.data.title ? (r(), i("h2", {
          key: 0,
          class: n(e.$style.title),
          innerHTML: s.data.title
        }, null, 10, pe)) : c("", !0), x(e.$slots, "action")], 2)) : c("", !0), s.data.cards?.length ? (r(), i("div", {
          key: 1,
          ref_key: "trackRef",
          ref: w,
          class: n(e.$style.cards)
        }, [(r(!0), i(J, null, K(s.data.cards, (m, _) => (r(), E(me, ee({
          key: `${m.id}-${_}`
        }, {
          ref_for: !0
        }, m), null, 16))), 128))], 2)) : c("", !0), e.$slots.footer ? (r(), i("div", {
          key: 2,
          class: n(e.$style.footer)
        }, [x(e.$slots, "footer")], 2)) : c("", !0)], 2), u(M) ? (r(), E(f, {
          ref: "imageRef",
          key: u(M),
          class: n(e.$style.image),
          image: u(M),
          alt: u(Q).IMAGE,
          sizes: "mobile:300vw tablet:300vw laptop:100vw desktop:100vw",
          "no-lazy": s.isEager,
          "no-preview": s.isEager
        }, null, 8, ["class", "image", "alt", "no-lazy", "no-preview"])) : c("", !0)], 2)
      }
    }
  }),
  ue = "_SectionAdvantages_pkfyq_15",
  fe = "_wrapper_pkfyq_36",
  _e = "__withFooter_pkfyq_55",
  ye = "_cards_pkfyq_58",
  he = "_footer_pkfyq_62",
  ve = "_image_pkfyq_99",
  ke = "_head_pkfyq_108",
  $e = "_title_pkfyq_115",
  we = {
    SectionAdvantages: ue,
    wrapper: fe,
    _withFooter: _e,
    cards: ye,
    footer: he,
    image: ve,
    head: ke,
    title: $e
  },
  Me = {
    $style: we
  },
  Se = V(ge, [
    ["__cssModules", Me]
  ]);
export {
  Se as S
};