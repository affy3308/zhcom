import {
  I as R,
  B as O,
  D as P,
  d as U,
  au as z,
  O as Y,
  b as H,
  Q as N,
  n as c,
  e as y,
  l as _,
  a1 as Q,
  w as J,
  v as u,
  o as v,
  c as K,
  g as s,
  h as L,
  i as W
} from "./DYg5hYBM.js";
import {
  E as F,
  u as X,
  i as Z,
  k as g,
  h as S,
  j as tt,
  l as et
} from "./C_kF9PTb.js";
import {
  s as ot,
  E as st
} from "./9svy7Ab5.js";
import {
  F as at,
  a as nt
} from "./_k3euvtB.js";
import {
  M as rt
} from "./B2Gox_-q.js";
const E = {
  cusps: [{
    x: 50,
    y: 25
  }, {
    x: 55,
    y: 50
  }, {
    x: 50,
    y: 75
  }, {
    x: 45,
    y: 50
  }],
  controls: [{
    x: 50,
    y: 50
  }, {
    x: 50,
    y: 50
  }, {
    x: 50,
    y: 50
  }, {
    x: 50,
    y: 50
  }]
};

function lt(d) {
  const {
    $gsap: a
  } = R();
  E.cusps.map(e => ({
    ...e
  })), E.controls.map(e => ({
    ...e
  }));
  let l = null;
  O(() => {}), P(() => {
    l?.disconnect(), l = null
  })
}
const it = "/video/background-footer-form.mp4",
  ct = U({
    __name: "FormConsultation",
    props: {
      type: {
        default: F.callback
      },
      title: {
        default: ""
      },
      description: {},
      closable: {
        type: Boolean
      },
      hasTimer: {
        type: Boolean
      },
      officeId: {},
      initOfficeId: {
        type: Boolean
      },
      projectSlug: {},
      initProjectSlug: {
        type: Boolean
      },
      projectId: {},
      initProjectId: {
        type: Boolean
      },
      initialData: {},
      extraFields: {},
      lot: {}
    },
    setup(d) {
      const a = d,
        {
          $fetchData: l
        } = R(),
        e = at?.[a.type] || {},
        C = X(),
        {
          specsRequest: p
        } = z(C),
        i = u(null),
        h = u(null),
        w = u(null),
        B = u(null);
      lt();
      const {
        $v: m,
        state: n,
        loading: $,
        getError: A,
        validate: V,
        submit: b,
        resetForm: k
      } = Z({
        rules: e?.rules,
        initialState: e.state,
        name: e?.name,
        customErrorMessages: g
      });

      function x(t) {
        const o = g?.[t?.$validator];
        return o ? String(typeof o == "function" ? o(t) : o) : null
      }

      function D(t) {
        return typeof t == "string" ? m.value?.[t] : t
      }

      function M(t) {
        const r = D(t)?.$errors?.[0];
        return x(r) ?? (r?.$message ? String(r.$message) : null) ?? A(t) ?? ""
      }
      Y(p, () => f(), {
        immediate: !0
      });
      const j = L(() => ({
        ...e,
        default: {
          ...e.default,
          title: a.title || e.default?.title
        }
      }));
      async function T() {
        await b(I, () => {
          i.value = S.success, ot(st.FormSubmitConsultation)
        }, () => i.value = S.error)
      }
      async function I(t) {
        const o = tt(t, n);
        await l.requests.sendForm(o)
      }

      function G() {
        k(), f()
      }

      function f() {
        const t = p.value;
        t && (Array.isArray(t.contacts_type) && t.contacts_type.length && a.type === F.callback && (n.contacts_type = [t.contacts_type[0].value]), n.topic =
          et(t, a.type))
      }
      return (t, o) => (v(), H("form", {
        ref_key: "rootRef",
        ref: h,
        class: c(t.$style.FormConsultation),
        onSubmit: N(T, ["prevent"])
      }, [y("div", {
        ref_key: "wrapperVideoRef",
        ref: w,
        class: c(t.$style.wrapperVideo)
      }, [_(rt, {
        class: c(t.$style.video),
        video: it,
        loop: "",
        "is-lazy-video": ""
      }, null, 8, ["class"])], 2), y("div", {
        ref_key: "contentRef",
        ref: B,
        class: c(t.$style.content)
      }, [_(Q, {
        name: "fade",
        mode: "out-in"
      }, {
        default: J(() => [(v(), K(nt, {
          key: s(i),
          state: s(n),
          specs: s(p),
          data: s(j),
          status: s(i),
          validate: s(m),
          loading: s($),
          "get-error": M,
          "onUpdate:modelValue": o[0] || (o[0] = (r, q) => s(n)[r] = q),
          onValidateField: s(V),
          onReset: G
        }, null, 8, ["state", "specs", "data", "status", "validate", "loading", "onValidateField"]))]),
        _: 1
      })], 2)], 34))
    }
  }),
  ut = "_FormConsultation_12jlh_15",
  pt = "_wrapperVideo_12jlh_29",
  dt = "_video_12jlh_37",
  mt = "_content_12jlh_44",
  ft = {
    FormConsultation: ut,
    wrapperVideo: pt,
    video: dt,
    content: mt
  },
  yt = {
    $style: ft
  },
  Et = W(ct, [
    ["__cssModules", yt]
  ]);
export {
  Et as F
};