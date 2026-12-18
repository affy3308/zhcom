import {
  d,
  a as m,
  E as o,
  I as $,
  b as v,
  n as M,
  l,
  g as p,
  an as T,
  w as u,
  o as c,
  bv as E,
  c as _,
  f as I,
  bz as N,
  v as S,
  h as b,
  i as f
} from "./DYg5hYBM.js";
import {
  T as y
} from "./CpkD8FxF.js";
import {
  S as w
} from "./CbqNsXiQ.js";
const D = "share",
  g = "Ссылка скопирована",
  A = d({
    __name: "CopyLink",
    props: {
      type: {
        default: "icon"
      },
      sizeIcon: {
        default: o.LMedium
      },
      link: {
        default: ""
      },
      text: {
        default: ""
      },
      textCopied: {
        default: ""
      },
      size: {
        default: o.Large
      },
      color: {
        default: m.Tertiary
      },
      theme: {}
    },
    setup(s) {
      const e = s,
        {
          $device: i
        } = $(),
        {
          isCopied: r,
          copyTextToClipboard: C
        } = N(),
        n = S(!1),
        x = b(() => r.value ? e.textCopied : e.text);

      function k(a) {
        C(a), !i.isDesktop && (n.value = !0)
      }
      return (a, t) => {
        const z = E,
          L = T;
        return c(), v("div", {
          class: M(a.$style.LotCopyLink)
        }, [l(y, {
          type: e.type,
          name: D,
          text: p(x),
          size: e.size,
          "size-icon": e.sizeIcon,
          color: e.color,
          theme: e.theme,
          onClick: t[0] || (t[0] = h => k(e.link))
        }, null, 8, ["type", "text", "size", "size-icon", "color", "theme"]), l(L, null, {
          default: u(() => [l(z, {
            to: "#app"
          }, {
            default: u(() => [p(n) ? (c(), _(w, {
              key: 0,
              text: g,
              "icon-name": "checkbox",
              onClose: t[1] || (t[1] = h => n.value = !1)
            })) : I("", !0)]),
            _: 1
          })]),
          _: 1
        })], 2)
      }
    }
  }),
  B = "_LotCopyLink_15sin_15",
  V = {
    LotCopyLink: B
  },
  F = {
    $style: V
  },
  H = f(A, [
    ["__cssModules", F]
  ]),
  O = "download",
  P = d({
    __name: "DownloadPDF",
    props: {
      type: {
        default: "icon"
      },
      sizeIcon: {
        default: o.LMedium
      },
      link: {
        default: ""
      },
      text: {
        default: ""
      },
      size: {
        default: o.Large
      },
      color: {
        default: m.Tertiary
      },
      theme: {}
    },
    setup(s) {
      const e = s;
      return (i, r) => (c(), _(y, {
        type: e.type,
        name: O,
        text: e.text,
        size: e.size,
        "size-icon": e.sizeIcon,
        color: e.color,
        theme: e.theme,
        to: e.link,
        target: "_blank"
      }, null, 8, ["type", "text", "size", "size-icon", "color", "theme", "to"]))
    }
  }),
  U = {},
  X = {
    $style: U
  },
  J = f(P, [
    ["__cssModules", X]
  ]);
export {
  H as C, J as D
};