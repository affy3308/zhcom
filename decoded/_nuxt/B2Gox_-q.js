import {
  d as _,
  bp as B,
  v as i,
  ak as k,
  bq as M,
  O as V,
  b as y,
  n as s,
  g as u,
  c as b,
  f as P,
  p as $,
  o as n,
  h as f,
  C as L,
  i as x
} from "./DYg5hYBM.js";
const R = ["src", "poster", "loop"],
  S = "200px",
  O = _({
    __name: "MediaSlide",
    props: {
      video: {
        default: ""
      },
      poster: {
        default: ""
      },
      image: {
        default: ""
      },
      title: {
        default: ""
      },
      sizes: {
        default: ""
      },
      active: {
        type: Boolean
      },
      shadowsPosition: {},
      noLazy: {
        type: Boolean
      },
      nativeLazy: {
        type: Boolean
      },
      noPreview: {
        type: Boolean
      },
      fetchpriority: {},
      preload: {
        type: Boolean
      },
      loop: {
        type: Boolean
      },
      contain: {
        type: Boolean
      },
      alt: {
        default: ""
      },
      isFixedImage: {
        type: Boolean,
        default: !1
      },
      isLazyVideo: {
        type: Boolean,
        default: !1
      }
    },
    emits: ["video-ended"],
    setup(e, {
      emit: m
    }) {
      const a = e,
        h = B(),
        l = i(null),
        t = i(null),
        d = i(!a.isLazyVideo);
      if (a.isLazyVideo) {
        const {
          stop: o
        } = k(l, ([r]) => {
          r?.isIntersecting && (d.value = !0, o())
        }, {
          rootMargin: S
        })
      }
      a.poster && a.preload && M({
        link: [{
          rel: "preload",
          as: "image",
          href: a.poster,
          fetchpriority: "high"
        }]
      });
      const v = f(() => {
          const o = {
            width: 400,
            quality: 20,
            blur: 30
          };
          return h(a.image || "", o)
        }),
        g = f(() => a.poster || (a.image ? v.value : void 0));
      V(() => a.active, async o => {
        await L(), t.value && (o ? p() : c())
      });

      function p() {
        t.value?.play()
      }

      function c() {
        t.value?.pause()
      }
      const w = m;

      function z() {
        c(), w("video-ended")
      }
      return (o, r) => {
        const I = $;
        return n(), y("div", {
          ref_key: "rootRef",
          ref: l,
          class: s([o.$style.MediaSlide, {
            [o.$style._shadows]: e.shadowsPosition,
            [o.$style[`_shadows-${e.shadowsPosition}`]]: e.shadowsPosition,
            [o.$style._fixedImage]: e.isFixedImage
          }])
        }, [e.video ? (n(), y("video", {
          key: 0,
          ref_key: "videoRef",
          ref: t,
          class: s([o.$style.image]),
          src: u(d) ? e.video : void 0,
          autoplay: !0,
          playsinline: !0,
          poster: u(g),
          muted: !0,
          loop: e.loop,
          "webkit-playsinline": "",
          preload: "none",
          onEnded: z
        }, null, 42, R)) : e.image ? (n(), b(I, {
          key: 1,
          class: s([o.$style.image]),
          sizes: e.sizes,
          image: e.image,
          "no-lazy": e.noLazy,
          "native-lazy": e.nativeLazy,
          "no-preview": e.noPreview,
          fetchpriority: e.fetchpriority,
          preload: e.preload,
          contain: e.contain,
          alt: e.alt
        }, null, 8, ["class", "sizes", "image", "no-lazy", "native-lazy", "no-preview", "fetchpriority", "preload", "contain", "alt"])) : P("", !0)], 2)
      }
    }
  }),
  C = "_MediaSlide_17oe3_15",
  E = "__shadows_17oe3_22",
  q = "__fixedImage_17oe3_37",
  A = "_image_17oe3_53",
  F = {
    MediaSlide: C,
    _shadows: E,
    "_shadows-both": "__shadows-both_17oe3_31",
    "_shadows-bottom": "__shadows-bottom_17oe3_34",
    _fixedImage: q,
    image: A
  },
  N = {
    $style: F
  },
  D = x(O, [
    ["__cssModules", N]
  ]);
export {
  D as M
};