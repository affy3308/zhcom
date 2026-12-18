import {
  d as C,
  b as u,
  n as i,
  g as a,
  e as h,
  M as P,
  F as $,
  G as L,
  v as g,
  o as d,
  u as A,
  h as t,
  i as F
} from "./DYg5hYBM.js";
const I = ["onClick", "onMouseenter"],
  X = 5,
  D = C({
    __name: "VSliderPaginationBullets",
    props: {
      theme: {
        default: "light"
      },
      slidesLength: {
        default: 0
      },
      slidesPerView: {
        default: 1
      },
      disabled: {
        type: Boolean,
        default: !1
      },
      currentIndex: {
        default: 0
      },
      isShadow: {
        type: Boolean,
        default: !1
      },
      min: {
        default: 0
      },
      max: {
        default: 0
      },
      isAddLeadingZero: {
        type: Boolean,
        default: !1
      }
    },
    emits: ["bullet-click", "bullet-mouse-enter"],
    setup(b, {
      emit: M
    }) {
      const s = b,
        _ = M,
        n = A(),
        y = g(null),
        B = g(null),
        k = t(() => [{
          [n[`_${s.theme}`]]: !!s.theme,
          [n._disabled]: s.disabled
        }]),
        f = t(() => Math.max(0, Math.floor(s.slidesLength ?? 0))),
        S = t(() => Math.max(1, Math.floor(s.slidesPerView ?? 1))),
        r = t(() => f.value === 0 ? 0 : Math.max(1, f.value - S.value + 1)),
        p = t(() => Math.min(r.value, X)),
        v = t(() => {
          const e = Math.floor(s.currentIndex ?? 0);
          return r.value === 0 || e < 0 ? 0 : e > r.value - 1 ? r.value - 1 : e
        }),
        V = t(() => {
          const e = r.value,
            o = p.value;
          if (e <= o) return 0;
          const c = Math.floor(o / 2);
          let l = v.value - c;
          const m = e - o;
          return l < 0 && (l = 0), l > m && (l = m), l
        }),
        w = t(() => Array.from({
          length: r.value
        }, (e, o) => o)),
        x = t(() => ({
          "--visible-count": p.value,
          transform: `translateX(calc(${-V.value} * (var(--bullet-width) + var(--gap))))`
        }));

      function z(e) {
        return v.value === e
      }
      return (e, o) => (d(), u("div", {
        ref_key: "main",
        ref: y,
        class: i([a(n).VSliderPaginationBullets, ...a(k)]),
        "aria-hidden": "true"
      }, [h("div", {
        ref_key: "pagination",
        ref: B,
        class: i(a(n).container)
      }, [h("div", {
        class: i(a(n).wrapper),
        style: P(a(x))
      }, [(d(!0), u($, null, L(a(w), c => (d(), u("div", {
        key: c,
        class: i([a(n).bullet, {
          [a(n)._active]: z(c)
        }]),
        onClick: l => _("bullet-click", c),
        onMouseenter: l => _("bullet-mouse-enter", c)
      }, null, 42, I))), 128))], 6)], 2)], 2))
    }
  }),
  E = "_VSliderPaginationBullets_70ccz_15",
  G = "__dark_70ccz_23",
  N = "_bullet_70ccz_23",
  O = "__active_70ccz_26",
  T = "_container_70ccz_30",
  Z = "_center_70ccz_36",
  j = "_wrapper_70ccz_44",
  q = {
    VSliderPaginationBullets: E,
    _dark: G,
    bullet: N,
    _active: O,
    container: T,
    center: Z,
    wrapper: j
  },
  H = {
    $style: q
  },
  K = F(D, [
    ["__cssModules", H]
  ]);
export {
  K as V
};