import {
  d as f,
  b as _,
  N as m,
  n as v,
  o as A,
  aF as i,
  v as a,
  i as g
} from "./DYg5hYBM.js";
import "./05mxoqqU.js";
const x = ["data-test-id"],
  V = f({
    __name: "VAccordion",
    props: {
      multiple: {
        type: Boolean,
        default: !1
      },
      name: {
        default: ""
      }
    },
    setup(u) {
      const l = u,
        o = a([]),
        n = a(null);
      i("vAccordionRegister", r), i("vAccordionUnregister", d), i("vAccordionSetOpen", p);

      function r(e) {
        o.value.push(e)
      }

      function d(e) {
        !l.multiple && n.value === e && (n.value = null);
        const t = o.value.findIndex(s => s.uid === e.uid);
        o.value.splice(t, 1)
      }

      function p(e, t) {
        if (!l.multiple) {
          for (let s = 0; s < o.value.length; s++) {
            const c = o.value[s];
            t && c.uid !== e.uid && c.exposed.toggle(!1)
          }
          t ? n.value = e : n.value = null
        }
      }
      return (e, t) => (A(), _("div", {
        class: v(e.$style.VAccordion),
        "data-test-id": l.name
      }, [m(e.$slots, "default")], 10, x))
    }
  }),
  h = "_VAccordion_1054i_15",
  y = {
    VAccordion: h
  },
  B = {
    $style: y
  },
  C = g(V, [
    ["__cssModules", B]
  ]);
export {
  C as
  default
};