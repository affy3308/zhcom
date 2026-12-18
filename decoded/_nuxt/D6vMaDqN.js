import {
  d as j,
  y as I,
  aY as H,
  aZ as U,
  o as u,
  b as B,
  n as l,
  e as i,
  t as P,
  g as e,
  M as k,
  l as w,
  a1 as X,
  w as M,
  f as y,
  W as Z,
  af as T,
  a_ as G,
  i as x,
  E as F,
  a as J,
  k as K,
  a$ as Q,
  b0 as ee,
  B as oe,
  O,
  c as $,
  a4 as se,
  q as le,
  an as ne,
  b1 as D,
  v as h,
  h as W,
  p as te,
  T as ae
} from "./DYg5hYBM.js";
import "./05mxoqqU.js";
const re = j({
    __name: "VideoPlayerControls",
    props: {
      duration: {
        default: 100
      },
      buffered: {
        default: 0
      },
      modelValue: {}
    },
    emits: ["update:modelValue", "open-fullscreen"],
    setup(C, {
      emit: z
    }) {
      const s = C,
        _ = z,
        c = I("scrubberRef"),
        a = T(0),
        d = T(!1),
        r = G(s, "modelValue", _),
        {
          elementX: f,
          elementWidth: V,
          isOutside: g
        } = H(c);
      U(() => {
        if (g.value) {
          d.value = !1;
          return
        }
        d.value = !0;
        const o = Math.max(0, Math.min(1, f.value / V.value));
        a.value = o * s.duration
      });

      function t(o) {
        return new Date(1e3 * o).toISOString().slice(14, 19)
      }

      function p() {
        r.value = a.value
      }
      return (o, b) => {
        const v = Z;
        return u(), B("div", {
          class: l(o.$style.VideoPlayerControls)
        }, [i("div", {
          class: l(o.$style.time)
        }, P(t(e(r))), 3), i("div", {
          ref_key: "scrubberRef",
          ref: c,
          class: l(o.$style.lineWrap),
          onMousedown: p
        }, [i("div", {
          class: l(o.$style.line)
        }, [i("div", {
          class: l(o.$style.progress),
          style: k({
            transform: `translateX(${e(r)/s.duration*100-100}%)`
          })
        }, null, 6), i("div", {
          class: l(o.$style.buffered),
          style: k({
            transform: `translateX(${s.buffered/s.duration*100-100}%)`
          })
        }, null, 6), w(X, {
          name: "dropdown",
          mode: "out-in"
        }, {
          default: M(() => [e(d) ? (u(), B("div", {
            key: 0,
            class: l(o.$style.tooltip),
            style: k({
              left: `${Math.max(0,Math.min(e(f),e(V)))}px`
            })
          }, P(t(e(a))), 7)) : y("", !0)]),
          _: 1
        })], 2)], 34), i("div", {
          class: l(o.$style.time)
        }, P(t(s.duration)), 3), w(v, {
          name: "fullscreen",
          class: l(o.$style.fullscreen),
          onClick: b[0] || (b[0] = S => _("open-fullscreen"))
        }, null, 8, ["class"])], 2)
      }
    }
  }),
  ie = "_VideoPlayerControls_og2zn_15",
  ue = "_time_og2zn_37",
  ce = "_lineWrap_og2zn_42",
  de = "_line_og2zn_42",
  fe = "_progress_og2zn_58",
  _e = "_buffered_og2zn_81",
  pe = "_tooltip_og2zn_92",
  ve = "_fullscreen_og2zn_105",
  me = {
    VideoPlayerControls: ie,
    time: ue,
    lineWrap: ce,
    line: de,
    progress: fe,
    buffered: _e,
    tooltip: pe,
    fullscreen: ve
  },
  ye = {
    $style: me
  },
  Ve = x(re, [
    ["__cssModules", ye]
  ]),
  ge = ["controls"],
  be = j({
    __name: "VideoPlayer",
    props: {
      video: {},
      videoPreview: {},
      playBtnColor: {
        default: J.Primary
      },
      playBtnSize: {
        default: F.Large
      },
      autoplay: {
        type: Boolean,
        default: !1
      },
      isFirstScreen: {
        type: Boolean,
        default: !1
      }
    },
    setup(C, {
      expose: z
    }) {
      const s = C,
        _ = h(!1);
      K(n => {
        _.value = !n
      }, "isDesktop");
      const c = I("videoRef"),
        {
          playing: a,
          waiting: d,
          buffered: r,
          currentTime: f,
          duration: V,
          ended: g
        } = Q(c, {
          src: s.video
        }),
        t = h(!1),
        p = h({
          x: 0,
          y: 0
        }),
        o = W(() => (!t.value || !a.value) && !d.value),
        b = W(() => r.value.length > 0 ? r.value[r.value.length - 1][1] : 0),
        {
          isFullscreen: v,
          toggle: S
        } = ee(c);

      function m() {
        t.value = !0, _.value ? (R(), a.value = !0) : a.value = !a.value
      }

      function R() {
        v.value || (p.value = {
          x: window.scrollX,
          y: window.scrollY
        }, S())
      }
      return z({
        handleClick: m
      }), oe(() => {
        s.autoplay && m()
      }), O(g, n => {
        n && (t.value = !1)
      }), O(v, n => {
        n || requestAnimationFrame(() => {
          window.scrollTo(p.value.x, p.value.y)
        })
      }), (n, E) => {
        const A = te,
          L = se,
          q = ne,
          N = le;
        return u(), B("div", {
          class: l(n.$style.VideoPlayer)
        }, [w(X, null, {
          default: M(() => [!e(t) && s.videoPreview ? (u(), $(A, {
            key: 0,
            class: l(n.$style.preview),
            image: s.videoPreview,
            sizes: "mobile:100vw tablet:100vw laptop:70vw desktop:50vw",
            alt: e(D).POSTER_ALT,
            "no-lazy": s.isFirstScreen,
            onClick: m
          }, null, 8, ["class", "image", "alt", "no-lazy"])) : y("", !0)]),
          _: 1
        }), i("video", {
          ref_key: "videoRef",
          ref: c,
          crossorigin: "anonymous",
          preload: "metadata",
          class: l(n.$style.video),
          controls: e(v),
          onClick: m
        }, null, 10, ge), e(d) ? (u(), $(L, {
          key: 0,
          class: l(n.$style.loader),
          size: e(F).Custom
        }, null, 8, ["class", "size"])) : y("", !0), w(q, null, {
          default: M(() => [e(t) && !e(g) ? (u(), $(Ve, {
            key: 0,
            modelValue: e(f),
            "onUpdate:modelValue": E[0] || (E[0] = Y => ae(f) ? f.value = Y : null),
            duration: e(V),
            buffered: e(b),
            onOpenFullscreen: R
          }, null, 8, ["modelValue", "duration", "buffered"])) : y("", !0)]),
          _: 1
        }), e(o) ? (u(), $(N, {
          key: 1,
          class: l(n.$style.button),
          size: s.playBtnSize,
          color: s.playBtnColor,
          "postfix-icon": "play",
          equal: "",
          "aria-label": e(D).PLAY,
          onClick: m
        }, null, 8, ["class", "size", "color", "aria-label"])) : y("", !0)], 2)
      }
    }
  }),
  $e = "_VideoPlayer_f2h4j_15",
  we = "_preview_f2h4j_22",
  Ce = "_button_f2h4j_36",
  ze = "_loader_f2h4j_37",
  Pe = "_video_f2h4j_50",
  ke = {
    VideoPlayer: $e,
    preview: we,
    button: Ce,
    loader: ze,
    video: Pe
  },
  he = {
    $style: ke
  },
  Se = x(be, [
    ["__cssModules", he]
  ]);
export {
  Se as
  default
};