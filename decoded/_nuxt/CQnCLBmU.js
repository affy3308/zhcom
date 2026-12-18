import {
  d as _,
  o as p,
  b as v,
  n as s,
  e as l,
  l as t,
  q as m,
  g as u,
  az as y,
  w as V,
  W as M,
  Q as f,
  i as C
} from "./DYg5hYBM.js";
import $ from "./D6vMaDqN.js";
const w = _({
    __name: "VideoModal",
    props: {
      video: {},
      preview: {},
      autoplay: {
        type: Boolean
      }
    },
    emits: ["close"],
    setup(a, {
      emit: i
    }) {
      const n = i;
      return (o, e) => {
        const d = M,
          r = m;
        return p(), v("div", {
          class: s(o.$style.VideoModal),
          onClick: e[2] || (e[2] = c => n("close"))
        }, [l("div", {
          class: s(o.$style.close)
        }, [t(r, {
          rounded: "",
          theme: "grey",
          color: "tertiary",
          equal: "",
          "aria-label": u(y).CLOSE,
          onClick: e[0] || (e[0] = c => n("close"))
        }, {
          default: V(() => [t(d, {
            name: "close",
            size: "sLarge"
          })]),
          _: 1
        }, 8, ["aria-label"])], 2), l("div", {
          class: s(o.$style.container),
          onClick: e[1] || (e[1] = f(() => {}, ["stop"]))
        }, [t($, {
          "video-preview": a.preview,
          video: a.video,
          autoplay: a.autoplay,
          class: s(o.$style.video)
        }, null, 8, ["video-preview", "video", "autoplay", "class"])], 2)], 2)
      }
    }
  }),
  z = "_VideoModal_16zra_15",
  k = "_container_16zra_25",
  B = "_close_16zra_36",
  b = "_video_16zra_54",
  g = {
    VideoModal: z,
    container: k,
    close: B,
    video: b
  },
  E = {
    $style: g
  },
  q = C(w, [
    ["__cssModules", E]
  ]);
export {
  q as V
};