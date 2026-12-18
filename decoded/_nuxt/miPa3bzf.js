import {
  H as ae,
  O as ee,
  k as se,
  v as I,
  d as j,
  u as N,
  j as R,
  g as e,
  o as a,
  b as c,
  n as s,
  e as b,
  F as O,
  G as B,
  l as d,
  w as h,
  s as S,
  t as C,
  f as g,
  h as P,
  i as V,
  bz as rt,
  bN as ct,
  aI as qe,
  q as U,
  c as H,
  aq as ye,
  ax as ie,
  B as X,
  C as Ne,
  D as pe,
  M as Pe,
  W as J,
  r as Me,
  _ as x,
  a0 as $e,
  I as Ce,
  E as be,
  aV as ge,
  y as de,
  z as ut,
  P as Se,
  aw as _t,
  an as pt,
  a2 as Re,
  aN as Ue,
  bE as dt,
  m as E,
  aP as mt,
  N as We,
  p as ft,
  aA as _e,
  Y as bt,
  aa as yt,
  a1 as Z,
  S as xe,
  au as $t,
  aG as vt,
  al as Ze,
  am as ke,
  bV as ht,
  a as gt,
  bs as kt,
  bq as Mt,
  aF as he
} from "./DYg5hYBM.js";
import {
  u as ne,
  B as Xe,
  E as Y,
  p as Ct
} from "./C_kF9PTb.js";
import {
  u as Ge
} from "./CK-uzDQ6.js";
import re from "./BC6SpXNi.js";
import {
  u as Te
} from "./CjYzIRGL.js";
import {
  u as W
} from "./CMrNC6Cf.js";
import {
  u as we
} from "./hOlY-xTI.js";
import {
  _ as Tt
} from "./CkhpGIdL.js";
import wt from "./EtK0ZoPd.js";
import {
  p as Ye
} from "./Ddx0zIlr.js";
import Ht from "./FFb1ww2e.js";
import {
  F as Lt
} from "./1vIekQ_K.js";
import {
  _ as te
} from "./BMM3Vo6i.js";
import Pt from "./DGwxBnD3.js";
import St from "./D6j7u_6g.js";
import {
  u as jt,
  a as Vt,
  f as zt
} from "./B9V6-Dxy.js";
import {
  g as je
} from "./05mxoqqU.js";
import {
  d as Ve
} from "./C2cQi9n_.js";
import {
  D as ze
} from "./BgjGhg8G.js";
import {
  _ as Ke
} from "./BCBCw00c.js";
import {
  P as Je
} from "./DjZMmgTU.js";
import {
  M as Qe
} from "./DiW158_u.js";
import {
  u as Ft
} from "./BGn2ZPQ_.js";
import {
  t as et,
  e as Ot,
  u as It
} from "./C3zEoqvr.js";
import "./9svy7Ab5.js";
import "./DFbZ7N5D.js";
import "./BkaYJT2R.js";
import "./CoCZ-Ffj.js";
import "./BSLaN7Kk.js";
import "./C4ukvIDm.js";
import "./Li5BTTQl.js";
import "./D-WPymRQ.js";
import "./BBpftny1.js";
import "./CBzAmvCj.js";
import "./CEhZRjgH.js";
import "./CdAr2hZX.js";
import "./BDPKx9dD.js";
import "./DqLUb6vT.js";
import "./BNnbVc4E.js";
import "./BP6h3vKQ.js";
import "./DUAkSe4l.js";
import "./CetFCjsH.js";
import "./B499eCia.js";
import "./BYvkOuQo.js";
import "./xajqwHTC.js";
import "./BCMz2uo3.js";
import "./_k3euvtB.js";
import "./B2Gox_-q.js";
import "./CcqFabbn.js";
import "./DrhyrGKP.js";
import "./DY51sjqO.js";
import "./CCijRdYA.js";
import "./Sa9WaGrU.js";

function tt() {
  const u = ae(),
    t = W(),
    l = we(),
    n = I(!1);

  function i() {
    requestAnimationFrame(() => {
      n.value = t.isHoveringTabs || t.isHoveringHeaderLinks || t.mainMenuIsOpened || t.isMobileMenuVisiblePopup
    })
  }
  return ee([() => t.isHoveringTabs, () => t.isHoveringHeaderLinks, () => t.mainMenuIsOpened, () => t.isMobileMenuVisiblePopup], () => i(), {
    immediate: !1
  }), ee(() => u.fullPath, () => {
    t.toggleMainMenu(!1), t.setIsHoveringHeaderLinks(!1), t.setIsHoveringTabs(!1)
  }), se(o => {
    (t.mainMenuIsOpened || t.isMobileMenuVisiblePopup) && (t.toggleMainMenu(!!o), t.toggleMobileMenuPopup(!o))
  }, "isDesktop"), {
    menuStore: t,
    headerStore: l,
    overlayIsActive: n
  }
}
const Bt = j({
    __name: "HeaderMenu",
    setup(u) {
      const t = N(),
        {
          menuStore: l,
          onMouseLeave: n,
          onMouseEnterTab: i
        } = Te(),
        {
          overlayIsActive: o
        } = tt(),
        {
          withCityLink: p
        } = R(),
        _ = P(() => [{
          [t._disabled]: l.mainMenuIsOpened
        }]);
      return (r, m) => {
        const y = re;
        return e(l).headerMenu?.tabs ? (a(), c("nav", {
          key: 0,
          class: s([e(t).HeaderMenu, e(_)]),
          onMouseleave: m[0] || (m[0] = (...k) => e(n) && e(n)(...k))
        }, [b("ul", {
          class: s(e(t).list)
        }, [(a(!0), c(O, null, B(e(l).headerMenu.tabs, k => (a(), c("li", {
          key: "menuItem_" + k.id,
          class: s(e(t).menuItem)
        }, [d(y, {
          to: e(p)(k.url),
          class: s(e(t).link),
          disabled: !1,
          icon: k.tab_type === "more" ? "arrow-down-fill" : "",
          type: "menuItem",
          size: "large",
          active: k.id === e(l).currentTab && e(o),
          "always-interacting": "",
          onMouseenter: f => e(i)(k.id),
          onClick: f => r.$emit("clickMenu", k)
        }, {
          default: h(() => [S(C(k.title), 1)]),
          _: 2
        }, 1032, ["to", "class", "icon", "active", "onMouseenter", "onClick"])], 2))), 128))], 2)], 34)) : g("", !0)
      }
    }
  }),
  Dt = "_HeaderMenu_8njca_15",
  At = "_list_8njca_18",
  Et = "_menuItem_8njca_29",
  qt = "_link_8njca_34",
  Nt = {
    HeaderMenu: Dt,
    list: At,
    menuItem: Et,
    link: qt
  },
  Rt = {
    $style: Nt
  },
  Ut = V(Bt, [
    ["__cssModules", Rt]
  ]),
  Wt = {
    key: 0
  },
  xt = {
    key: 1
  },
  Zt = "Наведите камеру на QR-код, чтобы сделать вызов со смартфона самостоятельно",
  Xt = "Заказать консультацию",
  Gt = "Телефон",
  Yt = "Режим работы",
  Kt = "Телефон скопирован",
  Jt = j({
    __name: "HeaderCall",
    emits: ["click-form"],
    setup(u, {
      emit: t
    }) {
      const l = t,
        {
          contactsInfo: n,
          phoneCallTouch: i
        } = ne(),
        {
          isCopied: o,
          copyTextToClipboard: p
        } = rt(),
        _ = P(() => [n?.work_time_saturday && `сб. ${n.work_time_saturday}`, n?.work_time_sunday && `вс. ${n.work_time_sunday}`].filter(Boolean).join(", ")),
        r = P(() => i ? `tel:${i}` : "");
      return (m, y) => {
        const k = U,
          f = qe;
        return a(), c("div", {
          class: s(m.$style.HeaderCall)
        }, [b("div", {
          class: s(m.$style.top)
        }, [b("div", {
          class: s(m.$style.description),
          innerHTML: Zt
        }, null, 2), e(n)?.phone ? (a(), c("div", {
          key: 0,
          class: s(m.$style.phone)
        }, [d(ct, {
          class: s(m.$style.qrCode),
          link: e(r),
          background: "#FFFFFF",
          foreground: "#3D3D41",
          color: "dark"
        }, null, 8, ["class", "link"]), d(f, {
          active: e(o),
          disabled: "",
          "single-line": ""
        }, {
          activator: h(() => [d(k, {
            color: "tertiary",
            size: "small",
            "postfix-icon": "copy",
            "full-width": "",
            onClick: y[0] || (y[0] = z => e(p)(e(r)))
          }, {
            default: h(() => [S(C(Gt))]),
            _: 1
          })]),
          content: h(() => [b("div", {
            class: s(m.$style.copiedContainer)
          }, [b("span", null, C(Kt))], 2)]),
          _: 1
        }, 8, ["active"])], 2)) : g("", !0)], 2), b("div", {
          class: s(m.$style.bottom)
        }, [e(n) ? (a(), c("div", {
          key: 0,
          class: s(m.$style.workTime)
        }, [b("p", {
          class: s(m.$style.workTimeTitle)
        }, C(Yt), 2), b("div", {
          class: s(m.$style.workTimeDescriptions)
        }, [e(n)?.work_time_weekdays ? (a(), c("p", Wt, " пн. — пт. " + C(e(n)?.work_time_weekdays), 1)) : g("", !0), e(_) ? (a(), c("p",
          xt, C(e(_)), 1)) : g("", !0)], 2)], 2)) : g("", !0), b("div", {
          class: s(m.$style.buttons)
        }, [d(k, {
          "full-width": "",
          onClick: y[1] || (y[1] = z => l("click-form"))
        }, {
          default: h(() => [S(C(Xt))]),
          _: 1
        }), e(n)?.media_networks?.length ? (a(), H(ye, {
          key: 0,
          list: e(n).media_networks
        }, null, 8, ["list"])) : g("", !0)], 2)], 2)], 2)
      }
    }
  }),
  Qt = "_HeaderCall_fis4z_15",
  es = "_top_fis4z_26",
  ts = "_description_fis4z_30",
  ss = "_phone_fis4z_37",
  ns = "_qrCode_fis4z_42",
  os = "_bottom_fis4z_46",
  ls = "_workTime_fis4z_51",
  as = "_workTimeTitle_fis4z_56",
  is = "_workTimeDescriptions_fis4z_63",
  rs = "_buttons_fis4z_75",
  cs = "_copiedContainer_fis4z_80",
  us = {
    HeaderCall: Qt,
    top: es,
    description: ts,
    phone: ss,
    qrCode: ns,
    bottom: os,
    workTime: ls,
    workTimeTitle: as,
    workTimeDescriptions: is,
    buttons: rs,
    copiedContainer: cs
  },
  _s = {
    $style: us
  },
  ps = V(Jt, [
    ["__cssModules", _s]
  ]),
  ds = "tel:",
  Fe = "Железно — на главную",
  ms = j({
    __name: "HeaderToolsLeft",
    emits: ["click-form"],
    setup(u, {
      emit: t
    }) {
      const l = t,
        n = ae(),
        i = N();
      let o = null;
      const p = I(null),
        {
          setPhoneCallTouch: _,
          contactsInfo: r
        } = ne(),
        {
          menuStore: m,
          headerStore: y
        } = Ge(),
        k = ie(),
        f = P(() => `tel:${m.headerMenu?.phone}`),
        z = P(() => m.headerMenu?.phone ? Ye(m.headerMenu.phone, {
          useAreaCode4: !!m.headerMenu?.four_number_in_city_code
        }) : ""),
        w = P(() => n?.path === k.mainPage.value ? {
          tag: "div",
          to: "",
          style: {
            cursor: "default",
            pointerEvents: "none"
          }
        } : {
          tag: "",
          to: k.mainPage.value
        }),
        q = P(() => n?.path === k.mainPage.value ? {
          is: "div",
          style: {
            cursor: "default",
            pointerEvents: "none"
          }
        } : {
          is: x,
          to: k.mainPage.value
        }),
        $ = P(() => [{
          [i._hidden]: !y.isVisible
        }]);
      return X(() => {
        const T = p.value?.$el;
        if (!T) return;
        o = new MutationObserver(() => {
          Ne(() => {
            const v = T?.getAttribute?.("href") ?? T?.href;
            v && _(v.replace(ds, ""))
          })
        });
        const M = {
          attributes: !0,
          attributeFilter: ["href"],
          childList: !0,
          subtree: !0
        };
        o.observe(T, M)
      }), pe(() => {
        o && o.disconnect()
      }), (T, M) => {
        const v = J,
          L = Tt,
          F = U,
          D = wt,
          G = x;
        return a(), c("div", {
          class: s([e(i).HeaderToolsLeft, e($)])
        }, [d(F, {
          class: s(e(i).logoLink),
          style: Pe(e(w).style),
          tag: e(w).tag,
          to: e(w).to,
          "aria-label": e(w).to ? Fe : void 0,
          size: "large",
          color: "tertiary"
        }, {
          default: h(() => [d(v, {
            class: s(e(i).logo),
            size: "custom",
            name: "zhelezno-logo"
          }, null, 8, ["class"]), d(L, {
            param: "width",
            appear: "",
            disappear: ""
          }, {
            default: h(() => [e(y).isVisible ? (a(), H(v, {
              key: 0,
              class: s([e(i).logo, e(i)._text]),
              size: "custom",
              name: "zhelezno-logo-text"
            }, null, 8, ["class"])) : g("", !0)]),
            _: 1
          })]),
          _: 1
        }, 8, ["class", "style", "tag", "to", "aria-label"]), (a(), H(Me(e(q).is), {
          class: s([e(i).logoLink, e(i)._adaptive]),
          style: Pe(e(w).style),
          to: e(q).to,
          "aria-label": e(q).to ? Fe : void 0
        }, {
          default: h(() => [d(v, {
            class: s(e(i).logo),
            size: "custom",
            name: "zhelezno-logo-full"
          }, null, 8, ["class"])]),
          _: 1
        }, 8, ["class", "style", "to", "aria-label"])), e(m).headerMenu?.phone ? (a(), c(O, {
          key: 0
        }, [d(D, {
          class: s([e(i).phone]),
          "is-mouse-enter-stop": !e(r)?.phone,
          position: "center"
        }, {
          trigger: h(() => [d(F, {
            ref_key: "phoneRef",
            ref: p,
            to: e(f),
            color: "tertiary",
            size: "large"
          }, {
            default: h(() => [S(C(e(z)), 1)]),
            _: 1
          }, 8, ["to"])]),
          content: h(() => [d(ps, {
            class: s(e(i).call),
            onClickForm: M[0] || (M[0] = A => l("click-form"))
          }, null, 8, ["class"])]),
          _: 1
        }, 8, ["class", "is-mouse-enter-stop"]), d(G, {
          class: s([e(i).phone, e(i)._adaptive]),
          to: e(f)
        }, {
          default: h(() => [S(C(e(z)), 1)]),
          _: 1
        }, 8, ["class", "to"])], 64)) : g("", !0)], 2)
      }
    }
  }),
  fs = "_HeaderToolsLeft_1b1oq_15",
  bs = "_logoLink_1b1oq_19",
  ys = "__adaptive_1b1oq_19",
  $s = "_phoneTrigger_1b1oq_44",
  vs = "__notActive_1b1oq_44",
  hs = "_logo_1b1oq_19",
  gs = "__text_1b1oq_52",
  ks = "_phone_1b1oq_44",
  Ms = "_call_1b1oq_93",
  Cs = "__hidden_1b1oq_96",
  Ts = {
    HeaderToolsLeft: fs,
    logoLink: bs,
    _adaptive: ys,
    phoneTrigger: $s,
    _notActive: vs,
    logo: hs,
    _text: gs,
    phone: ks,
    call: Ms,
    _hidden: Cs
  },
  ws = {
    $style: Ts
  },
  Hs = V(ms, [
    ["__cssModules", ws]
  ]),
  Ls = "Да",
  Ps = "Нет, выбрать другой",
  Ss = j({
    __name: "HeaderLocationHint",
    emits: ["close", "decline"],
    setup(u, {
      emit: t
    }) {
      const l = t;
      let n = null;
      const {
        location: i
      } = $e(), o = () => {
        n = setTimeout(() => {
          l("close")
        }, 8e3)
      }, p = () => {
        n && (clearTimeout(n), n = null)
      }, _ = () => {
        p()
      }, r = () => {
        o()
      };
      return X(() => {
        o()
      }), pe(() => {
        p()
      }), (m, y) => {
        const k = U;
        return a(), c("div", {
          class: s(m.$style.HeaderLocationHint),
          onMouseenter: _,
          onMouseleave: r
        }, [b("p", {
          class: s(m.$style.title)
        }, "Ваш город ― " + C(e(i)?.name || "") + "?", 3), b("div", {
          class: s(m.$style.buttons)
        }, [d(k, {
          size: "small",
          onClick: y[0] || (y[0] = f => l("close"))
        }, {
          default: h(() => [S(C(Ls))]),
          _: 1
        }), d(k, {
          color: "tertiary",
          size: "small",
          "full-width": "",
          onClick: y[1] || (y[1] = f => l("decline"))
        }, {
          default: h(() => [S(C(Ps))]),
          _: 1
        })], 2)], 34)
      }
    }
  }),
  js = "_HeaderLocationHint_13hr0_15",
  Vs = "_title_13hr0_28",
  zs = "_buttons_13hr0_36",
  Fs = {
    HeaderLocationHint: js,
    title: Vs,
    buttons: zs
  },
  Os = {
    $style: Fs
  },
  Is = V(Ss, [
    ["__cssModules", Os]
  ]),
  Bs = j({
    __name: "HeaderCity",
    props: {
      withTooltip: {
        type: Boolean,
        default: !0
      },
      mobileModal: {
        type: Boolean,
        default: !1
      },
      modalOption: {
        default: () => ({
          title: "Выберите город"
        })
      },
      buttonOption: {
        default: () => ({
          size: "large",
          color: "tertiary",
          fullWidth: !0
        })
      },
      iconRightOption: {
        default: () => ({
          name: "arrow-down-fill",
          size: "sMedium"
        })
      }
    },
    setup(u) {
      const t = u,
        {
          $device: l
        } = Ce(),
        n = ae(),
        i = I(be.Large),
        o = ge("isCityChosen"),
        p = de("citySelect"),
        _ = I(!1),
        r = $e(),
        {
          withCitySlug: m
        } = R(),
        y = ut("siteDomain", "");

      function k(v) {
        return v.replace(/\/$/, "").toLowerCase().split("/").filter(Boolean)
      }

      function f(v) {
        return k(v)[0] === "progress"
      }

      function z(v) {
        const L = k(v),
          F = L.length === 2 && ["projects", "flats", "commercial", "promos", "progress"].includes(L[0]),
          D = L.length === 3 && L[0] === "publications" && ["media", "news"].includes(L[1]);
        return F || D
      }

      function w(v) {
        z(n.path) ? q(v) : r.setLocation(v)
      }

      function q(v) {
        r.setLocation(v, !1);
        const L = r.city.find(D => D.ref_id === v)?.slug ?? "",
          F = f(n.path) ? Se.PROGRESS.url : Se.MAIN_PAGE.url;
        window.location.href = `${y}${m(F,L)}`
      }

      function $() {
        l.isMobileOrTablet || setTimeout(() => {
          _.value = !_.value, o.value = "true"
        }, 400)
      }

      function T() {
        _.value = !1, p.value && p.value.toggleList()
      }
      const M = P(() => {
        const v = r.location?.ref_id?.toString() ?? null,
          L = (r.city ?? []).map(D => ({
            label: D.name,
            value: String(D.ref_id)
          }));
        if (!v) return L;
        const F = L.findIndex(D => D.value === v);
        return F <= 0 ? L : [L[F], ...L.slice(0, F), ...L.slice(F + 1)]
      });
      return X(() => {
        !o.value && t.withTooltip && $()
      }), se(v => {
        i.value = v ? be.Small : be.Large
      }, "isMobile"), (v, L) => {
        const F = Ht,
          D = qe;
        return a(), c("div", {
          class: s(v.$style.HeaderCity)
        }, [d(D, {
          bottom: "",
          "right-to-activator": "",
          disabled: "",
          hoverable: "",
          "hide-on-scroll": "",
          theme: "dark",
          nudge: 20,
          active: e(_)
        }, {
          activator: h(() => [d(F, {
            ref_key: "citySelect",
            ref: p,
            class: s(v.$style.dropdown),
            value: e(r).location?.ref_id?.toString(),
            specs: e(M),
            "button-option": t.buttonOption,
            "icon-right-option": t.iconRightOption,
            "mobile-modal": t.mobileModal,
            "modal-option": t.modalOption,
            position: "right",
            "dropdown-width": "auto",
            label: "",
            size: e(i),
            "no-scroll-height": "",
            "is-close-footer": "",
            "onUpdate:modelValue": L[0] || (L[0] = G => w(G))
          }, null, 8, ["class", "value", "specs", "button-option", "icon-right-option", "mobile-modal", "modal-option", "size"])]),
          content: h(() => [d(Is, {
            onClose: $,
            onDecline: T
          })]),
          _: 1
        }, 8, ["active"])], 2)
      }
    }
  }),
  Ds = "_HeaderCity_wwloq_15",
  As = "_dropdown_wwloq_19",
  Es = {
    HeaderCity: Ds,
    dropdown: As
  },
  qs = {
    $style: Es
  },
  st = V(Bs, [
    ["__cssModules", qs]
  ]),
  Ns = j({
    __name: "HeaderToolsRight",
    setup(u) {
      const {
        menuStore: t
      } = Te(), l = ie(), n = P(() => t.headerMenu?.personal_account_btn_link || ""), i = _t();
      return (o, p) => {
        const _ = U,
          r = J,
          m = pt;
        return a(), c("div", {
          class: s(o.$style.HeaderToolsRight)
        }, [e(n) ? (a(), H(_, {
          key: 0,
          class: s([o.$style.button, "no-integration"]),
          "prefix-icon": "enter",
          size: "large",
          color: "tertiary",
          to: e(n),
          target: "_blank",
          "aria-label": "Личный кабинет",
          equal: ""
        }, null, 8, ["class", "to"])) : g("", !0), b("div", {
          class: s(o.$style.favorite),
          "data-favorite-flight-target": ""
        }, [d(_, {
          class: s(o.$style.button),
          to: e(l).favorites.value,
          size: "large",
          color: "tertiary",
          "aria-label": "Избранное",
          equal: ""
        }, {
          default: h(() => [d(r, {
            class: s(o.$style.icon),
            name: "heart-fill",
            size: "lMedium"
          }, null, 8, ["class"])]),
          _: 1
        }, 8, ["class", "to"]), d(m, null, {
          default: h(() => [e(i).favoritesTotal ? (a(), c("div", {
            key: 0,
            class: s(o.$style.count)
          }, C(e(i).favoritesTotal), 3)) : g("", !0)]),
          _: 1
        })], 2), d(st)], 2)
      }
    }
  }),
  Rs = "_HeaderToolsRight_fx3nz_15",
  Us = "_button_fx3nz_19",
  Ws = "_icon_fx3nz_23",
  xs = "_count_fx3nz_31",
  Zs = "_favorite_fx3nz_53",
  Xs = {
    HeaderToolsRight: Rs,
    button: Us,
    icon: Ws,
    count: xs,
    favorite: Zs
  },
  Gs = {
    $style: Xs
  },
  Ys = V(Ns, [
    ["__cssModules", Gs]
  ]),
  Ks = j({
    __name: "TheHeader",
    setup(u) {
      const t = N(),
        l = I(!1),
        {
          headerStore: n
        } = Ge(),
        i = P(() => [{
          [t._hidden]: !n.isVisible,
          [t._hiddenByPage]: n.isHiddenByPage
        }]);
      return (o, p) => (a(), c("header", {
        "data-scroll-lock-fill-gap": "",
        class: s([e(t).TheHeader, e(i), "js-header"])
      }, [b("div", {
        class: s(["container", e(t).wrapper])
      }, [d(Hs, {
        class: s(e(t).left),
        onClickForm: p[0] || (p[0] = _ => l.value = !0)
      }, null, 8, ["class"]), d(Ut, {
        class: s(e(t).nav)
      }, null, 8, ["class"]), d(Ys, {
        class: s(e(t).right)
      }, null, 8, ["class"])], 2), d(Re, {
        "model-value": e(l),
        animation: "scale",
        align: "center",
        "onUpdate:modelValue": p[2] || (p[2] = _ => l.value = !1)
      }, {
        default: h(() => [d(Xe, {
          type: e(Y).callback,
          onClose: p[1] || (p[1] = _ => l.value = !1)
        }, null, 8, ["type"])]),
        _: 1
      }, 8, ["model-value"])], 2))
    }
  }),
  Js = "_TheHeader_xasmu_15",
  Qs = "_wrapper_xasmu_25",
  en = "_left_xasmu_33",
  tn = "_right_xasmu_36",
  sn = "_nav_xasmu_43",
  nn = "__hiddenByPage_xasmu_56",
  on = {
    TheHeader: Js,
    wrapper: Qs,
    left: en,
    right: tn,
    nav: sn,
    _hiddenByPage: nn
  },
  ln = {
    $style: on
  },
  an = V(Ks, [
    ["__cssModules", ln]
  ]),
  rn = ["/career", "/investors", "/corporate-program"],
  Oe = "/*",
  cn = /\/+$/;

function nt(u) {
  return u.length > 1 ? u.replace(cn, "") : u
}

function un(u, t) {
  const l = t ? `/${t}` : "",
    n = l && (u === l || u.startsWith(`${l}/`)) ? u.slice(l.length) || "/" : u;
  return nt(n).toLowerCase()
}

function _n(u) {
  const t = u.startsWith("/") ? u : `/${u}`;
  return nt(t).toLowerCase()
}

function pn(u, t) {
  if (!t.endsWith(Oe)) return u === t;
  const l = t.slice(0, -Oe.length);
  return u.startsWith(`${l}/`)
}

function dn(u, t) {
  const l = un(u, t);
  return rn.some(n => pn(l, _n(n)))
}
const mn = {
    key: 0
  },
  fn = {
    key: 1
  },
  Ie = "Записаться",
  Be = "На карте",
  bn = "Офис продаж",
  yn = j({
    __name: "FooterContacts",
    setup(u) {
      const {
        contactsInfo: t
      } = ne(), l = ie(), n = P(() => [t?.work_time_saturday && `сб. ${t.work_time_saturday}`, t?.work_time_sunday && `вс. ${t.work_time_sunday}`].filter(
        Boolean).join(", ")), i = P(() => !!(t?.address || t?.work_time_weekdays || n.value));
      return (o, p) => {
        const _ = J,
          r = x,
          m = U;
        return a(), c("div", {
          class: s(o.$style.FooterContacts)
        }, [b("div", {
          class: s(o.$style.top)
        }, [d(_, {
          class: s(o.$style.logo),
          name: "zhelezno-logo",
          size: "custom"
        }, null, 8, ["class"]), e(t)?.phone || e(t)?.email ? (a(), c("div", {
          key: 0,
          class: s(o.$style.contacts)
        }, [e(t).phone ? (a(), H(r, {
          key: 0,
          class: s([o.$style.text, o.$style._phone]),
          to: `tel:${e(t).phone}`
        }, {
          default: h(() => [S(C(e(Ye)(e(t).phone, {
            useAreaCode4: !!e(t)?.four_number_in_city_code
          })), 1)]),
          _: 1
        }, 8, ["class", "to"])) : g("", !0), e(t).email ? (a(), H(r, {
          key: 1,
          class: s([o.$style.text, o.$style._email]),
          to: `mailto:${e(t).email}`
        }, {
          default: h(() => [S(C(e(t).email), 1)]),
          _: 1
        }, 8, ["class", "to"])) : g("", !0)], 2)) : g("", !0)], 2), b("div", {
          class: s(o.$style.bottom)
        }, [b("div", {
          class: s(o.$style.info)
        }, [e(i) ? (a(), c("p", {
          key: 0,
          class: s(o.$style.infoTitle)
        }, C(bn), 2)) : g("", !0), b("div", {
          class: s(o.$style.infoMain)
        }, [e(t)?.address ? (a(), c("p", {
          key: 0,
          class: s(o.$style.address)
        }, C(e(t).address), 3)) : g("", !0), b("div", {
          class: s(o.$style.workTimeDescriptions)
        }, [e(t)?.work_time_weekdays ? (a(), c("p", mn, " пн. — пт. " + C(e(t).work_time_weekdays), 1)) : g("", !0), e(n) ? (a(), c("p",
          fn, C(e(n)), 1)) : g("", !0)], 2)], 2)], 2), b("div", {
          class: s(o.$style.buttons)
        }, [d(te, {
          "form-type": e(Y).signUpOffice,
          "full-width": ""
        }, {
          default: h(() => [S(C(Ie))]),
          _: 1
        }, 8, ["form-type"]), d(m, {
          to: e(l).contacts.value,
          theme: "grey",
          color: "tertiary",
          "full-width": ""
        }, {
          default: h(() => [S(C(Be))]),
          _: 1
        }, 8, ["to"])], 2), b("div", {
          class: s([o.$style.buttons, o.$style._mobile])
        }, [d(te, {
          "form-type": e(Y).signUpOffice,
          size: "small",
          "full-width": ""
        }, {
          default: h(() => [S(C(Ie))]),
          _: 1
        }, 8, ["form-type"]), d(m, {
          to: e(l).contacts.value,
          theme: "grey",
          color: "tertiary",
          size: "small",
          "full-width": ""
        }, {
          default: h(() => [S(C(Be))]),
          _: 1
        }, 8, ["to"])], 2)], 2)], 2)
      }
    }
  }),
  $n = "_FooterContacts_71jir_15",
  vn = "_top_71jir_24",
  hn = "_logo_71jir_29",
  gn = "_contacts_71jir_34",
  kn = "_workTimeDescriptions_71jir_39",
  Mn = "_text_71jir_44",
  Cn = "__phone_71jir_53",
  Tn = "__email_71jir_57",
  wn = "_bottom_71jir_66",
  Hn = "_info_71jir_71",
  Ln = "_infoTitle_71jir_76",
  Pn = "_infoMain_71jir_83",
  Sn = "_buttons_71jir_93",
  jn = "__mobile_71jir_97",
  Vn = {
    FooterContacts: $n,
    top: vn,
    logo: hn,
    contacts: gn,
    workTimeDescriptions: kn,
    text: Mn,
    _phone: Cn,
    _email: Tn,
    bottom: wn,
    info: Hn,
    infoTitle: Ln,
    infoMain: Pn,
    buttons: Sn,
    _mobile: jn
  },
  zn = {
    $style: Vn
  },
  Fn = V(yn, [
    ["__cssModules", zn]
  ]),
  ot = Ue("footer", function() {
    const u = I([]),
      t = I("");
    let l = null;
    async function n() {
      if (l) return l;
      if (u.value?.length) return;
      const {
        $fetchData: i
      } = Ce();
      l = (async () => {
        try {
          const o = await i.footer.getData();
          if (Array.isArray(o)) {
            u.value = o?.[0]?.blocks;
            return
          }
          u.value = o?.blocks || [], t.value = o?.link_home_rf || ""
        } catch (o) {
          console.warn("[useFooterStore/fetchFooterData] GET request failed: ", o)
        }
      })();
      try {
        await l
      } finally {
        l = null
      }
    }
    return {
      blocks: u,
      linkHomeRf: t,
      fetchFooterData: n
    }
  }),
  On = ["innerHTML"],
  In = j({
    __name: "LogoIda",
    props: {
      color: {
        default: "black"
      },
      text: {
        default: "лучшие цифровые <br>продукты для недвижимости"
      },
      to: {
        default: "/"
      },
      external: {
        type: Boolean,
        default: !1
      },
      target: {
        default: "_self"
      }
    },
    setup(u) {
      const t = u,
        l = N(),
        n = P(() => [{
          [l[`_${t.color}`]]: t.color
        }]);
      return (i, o) => (a(), c("div", {
        class: s([e(l).LogoIda, e(n)])
      }, [b("div", {
        class: s(e(l).wrapper)
      }, [b("div", {
        class: s(e(l).inner)
      }, [(a(), c("svg", {
        viewBox: "0 0 70 20",
        fill: "none",
        xmlns: "http://www.w3.org/2000/svg",
        role: "img",
        "aria-label": "idaproject",
        class: s(e(l).logoIcon)
      }, [...o[0] || (o[0] = [dt(
        '<path d="M5.3712 0.203771H7.07282V7.43763H5.3712V2.5908L1.70162 7.43763H0V0.203771H1.70162V5.06516L5.3712 0.203771Z" fill="currentColor"></path><path d="M15.6935 5.83657H16.9512V7.43763H15.3088H9.65646H8.01403V5.83657H8.19159C8.30996 5.83657 8.42834 5.83172 8.54671 5.82202C8.67495 5.80261 8.79332 5.75895 8.90183 5.69102C9.02021 5.6134 9.11885 5.4921 9.19777 5.32715C9.27668 5.15249 9.326 4.91475 9.34573 4.61395C9.3556 4.43929 9.36053 4.1773 9.36053 3.82798C9.37039 3.47866 9.37533 3.09537 9.37533 2.67813C9.38519 2.26088 9.39012 1.83394 9.39012 1.39728C9.39999 0.95093 9.40492 0.553092 9.40492 0.203771H15.6935V5.83657ZM13.9919 5.83657V1.81938H11.0326C11.0227 2.29485 11.0128 2.77516 11.003 3.26033C11.003 3.7358 10.9931 4.13848 10.9734 4.4684C10.9536 4.7498 10.924 5.00694 10.8846 5.23982C10.8451 5.46299 10.7958 5.66191 10.7366 5.83657H13.9919Z" fill="currentColor"></path><path d="M23.4177 0.203771H25.1046V7.43763H23.4177V6.38967H23.3438C23.0971 6.75839 22.7618 7.0592 22.3376 7.29208C21.9233 7.52496 21.4251 7.6414 20.8431 7.6414C20.3302 7.6511 19.8517 7.56377 19.4078 7.37941C18.9639 7.19504 18.5792 6.9379 18.2537 6.60799C17.9282 6.26837 17.6717 5.86083 17.4843 5.38537C17.3067 4.9099 17.2179 4.39077 17.2179 3.82798C17.2179 3.26518 17.3067 2.7509 17.4843 2.28514C17.6618 1.80968 17.9084 1.40214 18.2241 1.06252C18.5496 0.722901 18.9343 0.46091 19.3782 0.276546C19.8221 0.0921822 20.3104 0 20.8431 0C21.4153 0.00970324 21.9134 0.126144 22.3376 0.349321C22.7618 0.572499 23.0971 0.858748 23.3438 1.20807H23.4177V0.203771ZM21.1834 6.04034C21.5188 6.04034 21.8197 5.98212 22.086 5.86568C22.3622 5.74924 22.5941 5.58914 22.7815 5.38537C22.9788 5.1816 23.1317 4.94386 23.2402 4.67217C23.3487 4.40048 23.4029 4.11423 23.4029 3.81342C23.4029 3.50291 23.3487 3.21181 23.2402 2.94012C23.1317 2.66843 22.9788 2.43554 22.7815 2.24148C22.5941 2.03771 22.3622 1.8776 22.086 1.76116C21.8197 1.64472 21.5188 1.5865 21.1834 1.5865C20.848 1.5865 20.5422 1.64472 20.266 1.76116C19.9898 1.8776 19.7531 2.03771 19.5558 2.24148C19.3585 2.43554 19.2056 2.66843 19.0971 2.94012C18.9886 3.21181 18.9343 3.50291 18.9343 3.81342C18.9343 4.12393 18.9886 4.41503 19.0971 4.68672C19.2056 4.95842 19.3585 5.19615 19.5558 5.39992C19.7531 5.59399 19.9898 5.74924 20.266 5.86568C20.5422 5.98212 20.848 6.04034 21.1834 6.04034Z" fill="currentColor"></path><path d="M6.92485 17.0803H5.22323V11.4621H1.70162V17.0803H0V9.84649H6.92485V17.0803Z" fill="currentColor"></path><path d="M12.7817 9.64272C13.3144 9.64272 13.8027 9.7349 14.2466 9.91926C14.6905 10.1036 15.0702 10.3656 15.3859 10.7052C15.7114 11.0449 15.963 11.4524 16.1405 11.9279C16.3181 12.3936 16.4069 12.9079 16.4069 13.4707C16.4069 14.0335 16.3132 14.5526 16.1257 15.0281C15.9482 15.5035 15.6966 15.9111 15.3711 16.2507C15.0456 16.5806 14.6609 16.8378 14.217 17.0221C13.7829 17.2065 13.3045 17.2938 12.7817 17.2841C12.2194 17.2841 11.7213 17.1677 11.2872 16.9348C10.863 16.7019 10.5277 16.4011 10.281 16.0324H10.2071V19.0827H8.52024V9.84649H10.2071V10.8508H10.281C10.5375 10.5015 10.8778 10.2152 11.302 9.99204C11.7262 9.76886 12.2194 9.65242 12.7817 9.64272ZM12.4414 15.6831C12.7768 15.6831 13.0826 15.6248 13.3588 15.5084C13.635 15.392 13.8717 15.2367 14.069 15.0426C14.2663 14.8389 14.4192 14.6011 14.5277 14.3294C14.6362 14.0577 14.6905 13.7666 14.6905 13.4561C14.6905 13.1456 14.6362 12.8545 14.5277 12.5828C14.4192 12.3111 14.2663 12.0783 14.069 11.8842C13.8717 11.6804 13.635 11.5203 13.3588 11.4039C13.0826 11.2874 12.7768 11.2292 12.4414 11.2292C12.106 11.2292 11.8002 11.2874 11.524 11.4039C11.2576 11.5203 11.0258 11.6804 10.8285 11.8842C10.6411 12.0783 10.4931 12.3111 10.3846 12.5828C10.2761 12.8545 10.2219 13.1456 10.2219 13.4561C10.2219 13.7569 10.2761 14.0432 10.3846 14.3149C10.4931 14.5866 10.6411 14.8243 10.8285 15.0281C11.0258 15.2319 11.2576 15.392 11.524 15.5084C11.8002 15.6248 12.106 15.6831 12.4414 15.6831Z" fill="currentColor"></path><path d="M21.0967 17.2841C20.495 17.2841 19.9475 17.1871 19.4543 16.993C18.9709 16.7892 18.5566 16.5176 18.2114 16.1779C17.8661 15.8286 17.5949 15.4211 17.3976 14.9553C17.2101 14.4895 17.1164 13.9898 17.1164 13.4561C17.1164 12.9225 17.2101 12.4227 17.3976 11.957C17.585 11.4912 17.8513 11.0885 18.1966 10.7489C18.5517 10.4093 18.9709 10.1424 19.4543 9.94837C19.9475 9.7446 20.495 9.64272 21.0967 9.64272C21.6886 9.64272 22.2262 9.7446 22.7096 9.94837C23.1929 10.1424 23.6023 10.4093 23.9377 10.7489C24.283 11.0885 24.5493 11.4912 24.7367 11.957C24.9241 12.4227 25.0179 12.9225 25.0179 13.4561C25.0179 13.9898 24.9241 14.4895 24.7367 14.9553C24.5493 15.4211 24.283 15.8286 23.9377 16.1779C23.5924 16.5176 23.1781 16.7892 22.6948 16.993C22.2213 17.1871 21.6886 17.2841 21.0967 17.2841ZM21.0967 15.6831C21.4321 15.6831 21.733 15.6248 21.9993 15.5084C22.2755 15.392 22.5074 15.2319 22.6948 15.0281C22.8921 14.8243 23.045 14.5914 23.1535 14.3294C23.262 14.0577 23.3162 13.7715 23.3162 13.4707C23.3162 13.1602 23.262 12.8739 23.1535 12.6119C23.045 12.3403 22.8921 12.1074 22.6948 11.9133C22.5074 11.7095 22.2755 11.5494 21.9993 11.433C21.733 11.3165 21.4321 11.2583 21.0967 11.2583C20.7515 11.2583 20.4408 11.3165 20.1645 11.433C19.8883 11.5494 19.6516 11.7095 19.4543 11.9133C19.257 12.1074 19.1041 12.3403 18.9956 12.6119C18.8871 12.8739 18.8328 13.1602 18.8328 13.4707C18.8328 13.7715 18.8871 14.0577 18.9956 14.3294C19.1041 14.6011 19.257 14.8389 19.4543 15.0426C19.6516 15.2367 19.8883 15.392 20.1645 15.5084C20.4506 15.6248 20.7613 15.6831 21.0967 15.6831Z" fill="currentColor"></path><path d="M33.0374 15.4793H34.2952V17.0803H32.6527H27.0004H25.358V15.4793H25.5355C25.6539 15.4793 25.7723 15.4744 25.8906 15.4647C26.0189 15.4453 26.1372 15.4017 26.2458 15.3337C26.3641 15.2561 26.4628 15.1348 26.5417 14.9699C26.6206 14.7952 26.6699 14.5575 26.6897 14.2567C26.6995 14.082 26.7045 13.82 26.7045 13.4707C26.7143 13.1214 26.7192 12.7381 26.7192 12.3208C26.7291 11.9036 26.734 11.4767 26.734 11.04C26.7439 10.5936 26.7488 10.1958 26.7488 9.84649H33.0374V15.4793ZM31.3358 15.4793V11.4621H28.3765C28.3666 11.9376 28.3568 12.4179 28.3469 12.903C28.3469 13.3785 28.337 13.7812 28.3173 14.1111C28.2976 14.3925 28.268 14.6497 28.2285 14.8825C28.1891 15.1057 28.1397 15.3046 28.0805 15.4793H31.3358Z" fill="currentColor"></path><path d="M43.7 12.6993C44.1833 12.7381 44.568 12.903 44.8541 13.1941C45.1402 13.4853 45.2832 13.8928 45.2832 14.4168V17.0803H43.5816V14.8098C43.5816 14.6157 43.5224 14.4653 43.404 14.3586C43.2857 14.2421 43.1229 14.1839 42.9157 14.1839H41.0366V17.0803H39.3349V14.1839H37.441C37.0069 14.1839 36.7899 14.3925 36.7899 14.8098V17.0803H35.0883V14.4168C35.0883 13.8928 35.2264 13.4853 35.5026 13.1941C35.7887 12.903 36.1734 12.7381 36.6567 12.6993L34.9551 9.84649H36.7899L38.4619 12.6847H39.3349V9.84649H41.0366V12.6847H41.9096L43.5816 9.84649H45.4016L43.7 12.6993Z" fill="currentColor"></path><path d="M49.963 9.64272C50.5746 9.64272 51.1221 9.75431 51.6054 9.97748C52.0987 10.2007 52.508 10.5112 52.8336 10.909C53.169 11.2971 53.4156 11.7629 53.5734 12.3063C53.7312 12.84 53.7806 13.4173 53.7214 14.0383H47.9063C47.9753 14.5041 48.1923 14.9019 48.5573 15.2319C48.9322 15.5521 49.4106 15.7219 49.9926 15.7413C50.4069 15.751 50.7818 15.6734 51.1172 15.5084C51.4525 15.3337 51.6942 15.1009 51.8422 14.8098H53.603C53.4846 15.1979 53.3071 15.5472 53.0703 15.8577C52.8434 16.1682 52.5722 16.4302 52.2565 16.6437C51.9408 16.8475 51.5857 17.0027 51.1911 17.1095C50.8064 17.2259 50.3971 17.2841 49.963 17.2841C49.3613 17.2841 48.8237 17.1822 48.3502 16.9785C47.8767 16.7747 47.4772 16.4981 47.1516 16.1488C46.8261 15.7995 46.5746 15.3968 46.397 14.9408C46.2293 14.475 46.1455 13.985 46.1455 13.4707C46.1455 12.937 46.2392 12.4373 46.4266 11.9715C46.614 11.5058 46.8754 11.1031 47.2108 10.7635C47.5462 10.4141 47.9457 10.1424 48.4094 9.94837C48.8829 9.7446 49.4007 9.64272 49.963 9.64272ZM49.9334 11.1856C49.4205 11.1856 48.9864 11.3214 48.6313 11.5931C48.2762 11.8648 48.0444 12.2238 47.9359 12.6702H51.9606C51.8521 12.2141 51.6153 11.8551 51.2503 11.5931C50.8952 11.3214 50.4562 11.1856 49.9334 11.1856Z" fill="currentColor"></path><path d="M60.1027 12.6993C60.5762 12.7478 60.951 12.9176 61.2272 13.2087C61.5034 13.4901 61.6415 13.8928 61.6415 14.4168V17.0803H59.9399V14.8098C59.9399 14.6157 59.8807 14.4653 59.7624 14.3586C59.644 14.2421 59.4812 14.1839 59.2741 14.1839H56.5367V17.0803H54.8351V9.84649H56.5367V12.6847H58.2679L59.9103 9.84649H61.7599L60.1027 12.6993Z" fill="currentColor"></path><path d="M69.061 11.4621H66.5604V17.0803H64.8588V11.4621H62.3433V9.84649H69.061V11.4621Z" fill="currentColor"></path>',
        11)])], 2))], 2), u.text ? (a(), c("div", {
        key: 0,
        class: s(["l3", e(l).text]),
        innerHTML: u.text
      }, null, 10, On)) : g("", !0)], 2)], 2))
    }
  }),
  Bn = "_LogoIda_12n2b_15",
  Dn = "__black_12n2b_15",
  An = "_text_12n2b_18",
  En = "__white_12n2b_21",
  qn = "_wrapper_12n2b_25",
  Nn = "_inner_12n2b_31",
  Rn = "_logoIcon_12n2b_38",
  Un = {
    LogoIda: Bn,
    _black: Dn,
    text: An,
    _white: En,
    wrapper: qn,
    inner: Nn,
    logoIcon: Rn
  },
  Wn = {
    $style: Un
  },
  xn = V(In, [
    ["__cssModules", Wn]
  ]),
  Zn = ["innerHTML"],
  Xn = "https://idaproject.com/",
  Gn = j({
    __name: "FooterBottom",
    setup(u) {
      const t = `<p>© ЖЕЛЕЗНО, ${new Date().getFullYear()}. Информация на сайте не является офертой.</p>`,
        l = {
          agreement: {
            text: "Согласие на обработку персональных данных",
            link: "/agreement/"
          },
          privacy: {
            text: "Политика конфиденциальности",
            link: "/privacy/"
          }
        },
        {
          linkHomeRf: n
        } = ot(),
        i = P(() => n ? `<p>Проектная декларация размещена на сайте <a href="${n}" target="_blank">наш.дом.рф.</a></p>` : "");
      return (o, p) => {
        const _ = x;
        return a(), c("div", {
          class: s(o.$style.FooterBottom)
        }, [b("div", {
          class: s(o.$style.content)
        }, [b("div", {
          class: s(o.$style.info)
        }, [b("div", {
          innerHTML: t
        }), e(i) ? (a(), c("div", {
          key: 0,
          class: s(o.$style.declaration),
          innerHTML: e(i)
        }, null, 10, Zn)) : g("", !0)], 2), b("div", {
          class: s(o.$style.info)
        }, [(a(), c(O, null, B(l, r => d(_, {
          key: r.text,
          to: r.link,
          class: s(o.$style.link)
        }, {
          default: h(() => [S(C(r.text), 1)]),
          _: 2
        }, 1032, ["to", "class"])), 64))], 2)], 2), b("div", {
          class: s(o.$style.logo)
        }, [d(xn, {
          to: Xn,
          target: "_blank"
        })], 2)], 2)
      }
    }
  }),
  Yn = "_FooterBottom_ru6y4_15",
  Kn = "_content_ru6y4_20",
  Jn = "_info_ru6y4_27",
  Qn = "_declaration_ru6y4_39",
  eo = "_logo_ru6y4_50",
  to = "_link_ru6y4_86",
  so = {
    FooterBottom: Yn,
    content: Kn,
    info: Jn,
    declaration: Qn,
    logo: eo,
    link: to
  },
  no = {
    $style: so
  },
  oo = V(Gn, [
    ["__cssModules", no]
  ]),
  lo = ["innerHTML"],
  ao = j({
    __name: "FooterCTA",
    props: {
      text: {
        default: ""
      },
      buttonOptions: {
        default: () => ({
          label: "",
          color: "tertiary",
          formType: Y.callback
        })
      }
    },
    setup(u) {
      const t = u;
      return (l, n) => (a(), c("div", {
        class: s(l.$style.FooterCTA)
      }, [t.text ? (a(), c("div", {
        key: 0,
        class: s(l.$style.text),
        innerHTML: t.text
      }, null, 10, lo)) : g("", !0), t.buttonOptions?.label ? (a(), H(te, E({
        key: 1,
        class: l.$style.button
      }, t.buttonOptions), {
        default: h(() => [S(C(t.buttonOptions?.label), 1)]),
        _: 1
      }, 16, ["class"])) : g("", !0), t.buttonOptions?.label ? (a(), H(te, E({
        key: 2,
        class: [l.$style.button, l.$style._mobile],
        size: "small",
        "hit-area": ""
      }, t.buttonOptions), {
        default: h(() => [S(C(t.buttonOptions?.label), 1)]),
        _: 1
      }, 16, ["class"])) : g("", !0)], 2))
    }
  }),
  io = "_FooterCTA_18zjf_15",
  ro = "_text_18zjf_25",
  co = "_button_18zjf_32",
  uo = "__mobile_18zjf_32",
  _o = {
    FooterCTA: io,
    text: ro,
    button: co,
    _mobile: uo
  },
  po = {
    $style: _o
  },
  De = V(ao, [
    ["__cssModules", po]
  ]),
  mo = ["innerHTML"],
  fo = ["innerHTML"],
  bo = j({
    __name: "FooterLinks",
    props: {
      blocks: {}
    },
    setup(u) {
      const t = u,
        {
          withCityLink: l
        } = R();
      return (n, i) => {
        const o = re,
          p = J,
          _ = Pt,
          r = St;
        return a(), c("div", {
          class: s(n.$style.FooterLinks)
        }, [b("div", {
          class: s(n.$style.column)
        }, [(a(!0), c(O, null, B(t.blocks, (m, y) => (a(), c("div", {
          key: `${y}_${m.id}`,
          class: s(n.$style.group)
        }, [m?.title ? (a(), c("div", {
          key: 0,
          class: s(n.$style.title)
        }, C(m.title), 3)) : g("", !0), b("ul", {
          class: s(n.$style.list)
        }, [(a(!0), c(O, null, B(m.items, (k, f) => (a(), c("li", {
          key: `${f}_${k.url}`
        }, [k.title ? (a(), H(o, {
          key: 0,
          class: s(n.$style.link),
          to: e(l)(k.url),
          target: k.icon_content ? "_blank" : "_self"
        }, {
          default: h(() => [b("span", {
            class: s(n.$style.label)
          }, [S(C(k.title) + " ", 1), k.icon_content ? (a(), c("span", {
            key: 0,
            class: s(n.$style.icon),
            innerHTML: k.icon_content
          }, null, 10, mo)) : g("", !0)], 2)]),
          _: 2
        }, 1032, ["class", "to", "target"])) : g("", !0)]))), 128))], 2)], 2))), 128))], 2), b("div", {
          class: s(n.$style.links)
        }, [d(r, {
          class: s(n.$style.accordion)
        }, {
          default: h(() => [(a(!0), c(O, null, B(t.blocks, m => (a(), H(_, {
            key: m.id,
            class: s(n.$style.accordionItem),
            theme: "clear"
          }, {
            "header-content": h(({
              open: y
            }) => [b("span", {
              class: s([n.$style.accordionItemTitle, {
                [n.$style._open]: y
              }])
            }, C(m.title), 3)]),
            "header-icon": h(({
              open: y
            }) => [d(p, {
              class: s([n.$style.icon, {
                [n.$style._open]: y
              }]),
              name: "arrow-down-fill"
            }, null, 8, ["class"])]),
            default: h(() => [b("ul", {
              class: s(n.$style.list)
            }, [b("li", {
              class: s(n.$style.separator)
            }, null, 2), (a(!0), c(O, null, B(m.items, (y, k) => (a(), c("li", {
              key: `${k}_${y.url}`
            }, [y.title ? (a(), H(o, {
              key: 0,
              class: s(n.$style.link),
              to: e(l)(y.url),
              target: y.icon_content ? "_blank" : "_self"
            }, {
              default: h(() => [b("span", {
                class: s(n.$style.label)
              }, [S(C(y.title) + " ", 1), y.icon_content ? (a(), c("span", {
                key: 0,
                class: s(n.$style.icon),
                innerHTML: y.icon_content
              }, null, 10, fo)) : g("", !0)], 2)]),
              _: 2
            }, 1032, ["class", "to", "target"])) : g("", !0)]))), 128)), b("li", {
              class: s(n.$style.separator)
            }, null, 2)], 2)]),
            _: 2
          }, 1032, ["class"]))), 128))]),
          _: 1
        }, 8, ["class"])], 2)], 2)
      }
    }
  }),
  yo = "_FooterLinks_18luj_15",
  $o = "_column_18luj_20",
  vo = "_group_18luj_32",
  ho = "_title_18luj_37",
  go = "_list_18luj_46",
  ko = "_link_18luj_56",
  Mo = "_label_18luj_56",
  Co = "_icon_18luj_61",
  To = "_links_18luj_80",
  wo = "_accordion_18luj_83",
  Ho = "_accordionItemTitle_18luj_88",
  Lo = "__open_18luj_96",
  Po = "_separator_18luj_110",
  So = {
    FooterLinks: yo,
    column: $o,
    group: vo,
    title: ho,
    list: go,
    link: ko,
    label: Mo,
    icon: Co,
    links: To,
    accordion: wo,
    accordionItemTitle: Ho,
    _open: Lo,
    separator: Po
  },
  jo = {
    $style: So
  },
  Vo = V(bo, [
    ["__cssModules", jo]
  ]),
  zo = "Запись на экскурсию",
  Fo = j({
    __name: "FooterMain",
    setup(u) {
      const t = {
          subscribe: {
            text: "Подписывайтесь на нашу<br>новостную рассылку",
            buttonOptions: {
              color: "tertiary",
              label: "Подписаться",
              formType: Y.subscribe
            }
          },
          consultation: {
            text: "Остались вопросы<br>или есть предложения",
            buttonOptions: {
              color: "tertiary",
              label: "Написать нам",
              formType: Y.contactingUs
            }
          },
          raiting: {
            buttonOptions: {
              color: "tertiary",
              label: "Оценить сайт",
              formType: Y.siteRaiting
            }
          }
        },
        {
          blocks: l
        } = ot(),
        {
          contactsInfo: n
        } = ne(),
        i = I(!1);
      return (o, p) => {
        const _ = re;
        return a(), c("div", {
          class: s(o.$style.FooterMain)
        }, [b("div", {
          class: s(o.$style.wrapperCta)
        }, [d(De, {
          text: t.subscribe.text,
          "button-options": t.subscribe.buttonOptions
        }, null, 8, ["text", "button-options"]), d(De, {
          text: t.consultation.text,
          "button-options": t.consultation.buttonOptions
        }, null, 8, ["text", "button-options"])], 2), b("div", {
          class: s(o.$style.navigation)
        }, [e(l).length ? (a(), H(Vo, {
          key: 0,
          blocks: e(l)
        }, null, 8, ["blocks"])) : g("", !0), b("div", {
          class: s(o.$style.navigationBottom)
        }, [e(n)?.social_networks?.length ? (a(), H(ye, {
          key: 0,
          list: e(n).social_networks,
          type: "footer"
        }, null, 8, ["list"])) : g("", !0), d(te, E({
          class: o.$style.button
        }, t.raiting.buttonOptions), null, 16, ["class"]), d(te, E({
          class: [o.$style.button, o.$style._mobile],
          size: "small"
        }, t.raiting.buttonOptions), null, 16, ["class"])], 2), d(_, {
          class: s(o.$style.link),
          tag: "button",
          color: "custom",
          onClick: p[0] || (p[0] = r => i.value = !0)
        }, {
          default: h(() => [S(C(zo))]),
          _: 1
        }, 8, ["class"])], 2), d(Re, {
          "model-value": e(i),
          animation: "slide_bottom",
          align: "center",
          "onUpdate:modelValue": p[2] || (p[2] = r => i.value = !1)
        }, {
          default: h(() => [d(Xe, {
            type: e(Y).tourOfTheProject,
            onClose: p[1] || (p[1] = r => i.value = !1)
          }, null, 8, ["type"])]),
          _: 1
        }, 8, ["model-value"])], 2)
      }
    }
  }),
  Oo = "_FooterMain_15u10_15",
  Io = "_wrapperCta_15u10_21",
  Bo = "_navigation_15u10_26",
  Do = "_navigationBottom_15u10_35",
  Ao = "_button_15u10_40",
  Eo = "__mobile_15u10_40",
  qo = "_link_15u10_43",
  No = {
    FooterMain: Oo,
    wrapperCta: Io,
    navigation: Bo,
    navigationBottom: Do,
    button: Ao,
    _mobile: Eo,
    link: qo
  },
  Ro = {
    $style: No
  },
  Uo = V(Fo, [
    ["__cssModules", Ro]
  ]),
  Wo = j({
    __name: "TheFooter",
    setup(u) {
      const t = ae(),
        l = P(() => {
          const n = typeof t.params.citySlug == "string" ? t.params.citySlug : void 0;
          return !dn(t.path, n)
        });
      return (n, i) => (a(), c("div", {
        class: s(n.$style.TheFooter)
      }, [b("div", {
        class: s([n.$style.wrapper, "container"])
      }, [e(l) ? (a(), H(Lt, {
        key: 0
      })) : g("", !0), b("div", {
        class: s(n.$style.body)
      }, [b("div", {
        class: s(n.$style.content)
      }, [d(Fn, {
        class: s(n.$style.contacts)
      }, null, 8, ["class"]), d(Uo, {
        class: s(n.$style.main)
      }, null, 8, ["class"])], 2), d(oo)], 2)], 2)], 2))
    }
  }),
  xo = "_TheFooter_mnggp_15",
  Zo = "_wrapper_mnggp_20",
  Xo = "_body_mnggp_26",
  Go = "_content_mnggp_31",
  Yo = "_contacts_mnggp_35",
  Ko = "_main_mnggp_57",
  Jo = {
    TheFooter: xo,
    wrapper: Zo,
    body: Xo,
    content: Go,
    contacts: Yo,
    main: Ko
  },
  Qo = {
    $style: Jo
  },
  el = V(Wo, [
    ["__cssModules", Qo]
  ]),
  tl = ["innerHTML"],
  sl =
  'Мы используем Cookie-файлы и сервис аналитики Яндекс.Метрика, чтобы улучшать работу сайта.\u2028Оставаясь на сайте, вы принимаете условия <a href="/privacy/">Пользовательского соглашения.</a>',
  Ae = 1e3,
  nl = j({
    __name: "CookiePanel",
    props: {
      closeTime: {
        default: 15e3
      },
      title: {
        default: ""
      },
      closeText: {
        default: "Закроется через "
      },
      customClass: {
        default: ""
      }
    },
    emits: ["accept"],
    setup(u, {
      emit: t
    }) {
      const l = u,
        n = N(),
        i = t,
        o = I(l.closeTime),
        p = I("medium"),
        _ = P(() => [n.CookiesPanel, l.customClass]);
      X(() => {
        const y = Ct(() => {
          o.value -= Ae, o.value <= 0 && (clearInterval(y), i("accept"))
        }, Ae)
      });
      const r = () => {
          i("accept")
        },
        m = y => {
          const k = Math.floor(y / 1e3);
          return `00:${mt(k)}`
        };
      return se(y => {
        p.value = y ? "medium" : "small"
      }, "isDesktop"), (y, k) => {
        const f = U;
        return a(), c("div", {
          class: s(e(_))
        }, [b("div", {
          class: s(e(n).title),
          innerHTML: l.title || sl
        }, null, 10, tl), b("div", {
          class: s(e(n).wrapper)
        }, [b("div", {
          class: s(e(n).close)
        }, [S(C(u.closeText) + " ", 1), b("span", {
          class: s(e(n).counter)
        }, C(m(e(o))), 3)], 2), d(f, {
          class: s(e(n).button),
          size: e(p),
          "prefix-icon": "close",
          color: "tertiary",
          "aria-label": "Принять и закрыть",
          "hit-area": "",
          equal: "",
          onClick: r
        }, null, 8, ["class", "size"])], 2)], 2)
      }
    }
  }),
  ol = "_CookiesPanel_1l3ch_15",
  ll = "_title_1l3ch_43",
  al = "_wrapper_1l3ch_63",
  il = "_close_1l3ch_77",
  rl = "_counter_1l3ch_84",
  cl = {
    CookiesPanel: ol,
    title: ll,
    wrapper: al,
    close: il,
    counter: rl
  },
  ul = {
    $style: cl
  },
  _l = V(nl, [
    ["__cssModules", ul]
  ]),
  pl = Ue("cookies", function() {
    const u = "cookies_is_accepted",
      t = I(!1);

    function l() {
      const i = ge(u);
      i.value = "true", t.value = !i.value
    }

    function n() {
      const i = ge(u);
      t.value = !i.value
    }
    return {
      isCookiesPanelVisible: t,
      setCookiesIsAccepted: l,
      getCookiesPanelVisibility: n
    }
  });

function dl() {
  const u = W(),
    t = we(),
    l = de("blockRef"),
    {
      $device: n
    } = Ce(),
    i = 120,
    o = I(null),
    p = P(() => u.currentHeaderTab.tab_type === "more" ? "46rem" : "41.6rem"),
    _ = Ve(() => u.setIsHoveringTabs(!0), ze),
    r = Ve(() => u.setIsHoveringTabs(!1), ze);

  function m() {
    o.value && (clearTimeout(o.value), o.value = null)
  }

  function y() {
    !u.isHoveringTabs && !u.isHoveringHeaderLinks || !u.currentTab ? (m(), o.value = setTimeout(() => {
      (!u.isHoveringTabs && !u.isHoveringHeaderLinks || !u.currentTab) && f(), o.value = null
    }, i)) : (m(), k())
  }
  ee([() => u.isHoveringTabs, () => u.isHoveringHeaderLinks, () => u.currentTab], () => {
    y()
  }, {
    immediate: !0
  });

  function k() {
    l.value && je?.to(l.value, {
      duration: .15,
      height: p.value,
      ease: "none"
    }), u.tabIsOpened = !0
  }

  function f() {
    l.value && je?.to(l.value, {
      duration: .15,
      height: 0,
      ease: "none"
    }), u.tabIsOpened = !1
  }

  function z() {
    n.isDesktop && (m(), _())
  }

  function w() {
    n.isDesktop && r()
  }
  return {
    menuStore: u,
    headerStore: t,
    blockRef: l,
    onMouseEnter: z,
    onMouseLeave: w
  }
}
const ml = j({
    __name: "MenuTabTemplate",
    setup(u) {
      const {
        menuStore: t,
        onMouseEnter: l,
        onMouseLeave: n
      } = dl(), i = N(), o = P(() => [
        [i.MenuTabTemplate], {
          [i._hoverable]: t.currentTab
        }, "menu-tab-template"
      ]);
      return (p, _) => (a(), c("div", {
        ref: "blockRef",
        class: s(e(o)),
        onMouseenter: _[0] || (_[0] = (...r) => e(l) && e(l)(...r)),
        onMouseleave: _[1] || (_[1] = (...r) => e(n) && e(n)(...r))
      }, [b("div", {
        class: s(e(i).wrapper)
      }, [We(p.$slots, "default")], 2)], 34))
    }
  }),
  fl = "_MenuTabTemplate_1hmfv_15",
  bl = "__hoverable_1hmfv_32",
  yl = "_wrapper_1hmfv_36",
  $l = {
    MenuTabTemplate: fl,
    _hoverable: bl,
    wrapper: yl
  },
  vl = {
    $style: $l
  },
  hl = V(ml, [
    ["__cssModules", vl]
  ]);
var le = (u => (u.Projects = "projects", u.More = "more", u.Properties = "properties", u.HowToBuy = "how-to-buy", u.Promo = "promo", u.Commercial =
  "commercial", u.Contacts = "contacts", u))(le || {});
const gl = ["innerHTML"],
  kl = ["innerHTML"],
  Ml = j({
    __name: "MenuTabPromoCard",
    props: {
      type: {
        default: ""
      },
      id: {},
      title: {},
      description: {},
      url: {},
      image: {},
      mobile_image: {},
      has_button: {
        type: Boolean
      },
      text_button: {},
      date_end: {},
      white_text: {
        type: Boolean
      },
      is_project_banner: {
        type: Boolean
      },
      is_long_banner: {
        type: Boolean
      }
    },
    setup(u) {
      const t = u,
        l = N(),
        n = I(!1),
        i = I(t.image || t.mobile_image),
        {
          withCityLink: o
        } = R(),
        p = P(() => t.type === "project"),
        _ = P(() => t.url ? x : "article"),
        r = P(() => ({
          color: p.value ? "primary" : t.white_text ? "tertiary" : "secondary",
          theme: t.white_text || p.value ? "accent" : "light"
        })),
        m = P(() => [{
          [l[`_${t.type}`]]: t.type,
          [l._hasWhite]: t.white_text,
          [l._emptyLink]: !t.url
        }]);
      return se(y => {
        i.value = y ? t.image : t.mobile_image || t.image
      }, "isDesktop"), (y, k) => {
        const f = ft,
          z = U;
        return a(), H(Me(e(_)), {
          to: e(o)(t.url),
          target: "_blank",
          class: s([e(l).MenuTabPromoCard, e(m)]),
          onMouseenter: k[0] || (k[0] = w => n.value = !0),
          onMouseleave: k[1] || (k[1] = w => n.value = !1)
        }, {
          default: h(() => [e(i) ? (a(), H(f, {
            key: 0,
            class: s(e(l).image),
            width: 600,
            height: 600,
            image: e(i),
            alt: t.title || "Изображение"
          }, null, 8, ["class", "image", "alt"])) : g("", !0), b("div", {
            class: s(e(l).wrapper)
          }, [t.title || t.description ? (a(), c("div", {
            key: 0,
            class: s(e(l).text)
          }, [t.title ? (a(), c("div", {
            key: 0,
            class: s(e(l).title),
            innerHTML: t.title
          }, null, 10, gl)) : g("", !0), t.description ? (a(), c("div", {
            key: 1,
            class: s(e(l).description),
            innerHTML: t.description
          }, null, 10, kl)) : g("", !0)], 2)) : g("", !0), e(p) && t.url || t.has_button && t.url ? (a(), c(O, {
            key: 1
          }, [t.text_button ? (a(), H(z, E({
            key: 0,
            class: e(l).button,
            hover: e(n)
          }, e(r), {
            tag: t.url ? "span" : "button"
          }), {
            default: h(() => [S(C(t.text_button), 1)]),
            _: 1
          }, 16, ["class", "hover", "tag"])) : (a(), H(z, E({
            key: 1,
            class: e(l).button,
            hover: e(n)
          }, e(r), {
            tag: t.url ? "span" : "button",
            "aria-hidden": t.url ? "true" : void 0,
            "aria-label": t.url ? void 0 : "Подробнее",
            "prefix-icon": "arrow-right-fill",
            equal: ""
          }), null, 16, ["class", "hover", "tag", "aria-hidden", "aria-label"]))], 64)) : g("", !0)], 2)]),
          _: 1
        }, 40, ["to", "class"])
      }
    }
  }),
  Cl = "_MenuTabPromoCard_jqslf_15",
  Tl = "__emptyLink_jqslf_29",
  wl = "_image_jqslf_29",
  Hl = "_wrapper_jqslf_40",
  Ll = "_text_jqslf_51",
  Pl = "_title_jqslf_58",
  Sl = "_description_jqslf_81",
  jl = "_button_jqslf_88",
  Vl = "__hasWhite_jqslf_91",
  zl = "__project_jqslf_95",
  Fl = "__long_jqslf_118",
  Ol = {
    MenuTabPromoCard: Cl,
    _emptyLink: Tl,
    image: wl,
    wrapper: Hl,
    text: Ll,
    title: Pl,
    description: Sl,
    button: jl,
    _hasWhite: Vl,
    _project: zl,
    _long: Fl
  },
  Il = {
    $style: Ol
  },
  K = V(Ml, [
    ["__cssModules", Il]
  ]),
  Bl = j({
    __name: "MenuTabProperties",
    setup(u) {
      const t = W(),
        {
          withCityLink: l
        } = R(),
        n = P(() => {
          const o = t.currentHeaderTab?.items?.find(p => p.info === "flats");
          return o ? o.extra_items : []
        }),
        i = P(() => t.currentHeaderTab.items.filter(o => o?.min_price && Number(o.min_price) > 0));
      return (o, p) => {
        const _ = re;
        return a(), c("div", {
          class: s(o.$style.MenuTabProperties)
        }, [b("div", {
          class: s(o.$style.containerList)
        }, [b("ul", {
          class: s(o.$style.list)
        }, [(a(!0), c(O, null, B(e(i), (r, m) => (a(), c("li", {
          key: `${m}_${r.title}`,
          class: s(o.$style.item)
        }, [d(_, {
          to: e(l)(r.url),
          class: s(o.$style.link),
          type: "menuFlats",
          size: "large"
        }, {
          default: h(() => [b("span", {
            class: s(o.$style.text)
          }, [S(C(r.title) + " ", 1), r.min_price ? (a(), c("span", {
            key: 0,
            class: s(o.$style.minPrice)
          }, " от " + C(e(_e)(Number(r.min_price))) + " млн ₽ ", 3)) : g("", !0)], 2)]),
          _: 2
        }, 1032, ["to", "class"])], 2))), 128))], 2), e(n).length ? (a(), c("ul", {
          key: 0,
          "data-scroll-lock-scrollable": "",
          class: s([o.$style.list, "custom-scrollbar", o.$style.flatsList])
        }, [(a(!0), c(O, null, B(e(n), (r, m) => (a(), c("li", {
          key: `${m}_${r.title}`,
          class: s(o.$style.item)
        }, [d(_, {
          to: e(l)(r.url),
          class: s(o.$style.link),
          type: "menuFlats",
          size: "large"
        }, {
          default: h(() => [b("span", {
            class: s(o.$style.text)
          }, [S(C(r.title) + " ", 1), r.min_price ? (a(), c("span", {
            key: 0,
            class: s(o.$style.minPrice)
          }, " от " + C(e(_e)(Number(r.min_price))) + " млн ₽ ", 3)) : g("", !0)], 2)]),
          _: 2
        }, 1032, ["to", "class"])], 2))), 128))], 2)) : g("", !0)], 2), e(t).currentHeaderTab?.banners?.length ? (a(), c("div", {
          key: 0,
          class: s(o.$style.banners)
        }, [(a(!0), c(O, null, B(e(t).currentHeaderTab.banners, (r, m) => (a(), H(K, E({
          key: `${m}_${r.title}`,
          class: o.$style.banner
        }, {
          ref_for: !0
        }, r), null, 16, ["class"]))), 128))], 2)) : g("", !0)], 2)
      }
    }
  }),
  Dl = "_MenuTabProperties_sjsoe_15",
  Al = "_containerList_sjsoe_21",
  El = "_list_sjsoe_26",
  ql = "_flatsList_sjsoe_32",
  Nl = "_text_sjsoe_35",
  Rl = "_minPrice_sjsoe_40",
  Ul = "_banners_sjsoe_49",
  Wl = "_banner_sjsoe_49",
  xl = {
    MenuTabProperties: Dl,
    containerList: Al,
    list: El,
    flatsList: ql,
    text: Nl,
    minPrice: Rl,
    banners: Ul,
    banner: Wl
  },
  Zl = {
    $style: xl
  },
  Xl = V(Bl, [
    ["__cssModules", Zl]
  ]),
  Gl = j({
    __name: "MenuTabHowToBuy",
    setup(u) {
      const t = W(),
        {
          withCityLink: l
        } = R();
      return (n, i) => {
        const o = Ke,
          p = re;
        return a(), c("div", {
          class: s(n.$style.MenuTabHowToBuy)
        }, [e(t).currentHeaderTab?.items?.length ? (a(), c("div", {
          key: 0,
          class: s(n.$style.containerList)
        }, [b("ul", {
          class: s(n.$style.list)
        }, [(a(!0), c(O, null, B(e(t).currentHeaderTab.items, (_, r) => (a(), c("li", {
          key: `${r}_${_.title}`,
          class: s(n.$style.item)
        }, [d(p, {
          to: e(l)(_.url),
          class: s(n.$style.link),
          type: "menuFlats",
          size: "large"
        }, {
          default: h(() => [b("span", {
            class: s(n.$style.text)
          }, [S(C(_.title) + " ", 1), _.tag ? (a(), H(o, {
            key: 0,
            size: "small"
          }, {
            default: h(() => [S(C(_.tag), 1)]),
            _: 2
          }, 1024)) : g("", !0)], 2)]),
          _: 2
        }, 1032, ["to", "class"])], 2))), 128))], 2)], 2)) : g("", !0), e(t).currentHeaderTab?.banners?.length ? (a(), c("div", {
          key: 1,
          class: s(n.$style.banners)
        }, [(a(!0), c(O, null, B(e(t).currentHeaderTab.banners, (_, r) => (a(), H(K, E({
          key: `${r}_${_.title}`,
          class: n.$style.banner
        }, {
          ref_for: !0
        }, _), null, 16, ["class"]))), 128))], 2)) : g("", !0)], 2)
      }
    }
  }),
  Yl = "_MenuTabHowToBuy_odt3a_15",
  Kl = "_containerList_odt3a_21",
  Jl = "_list_odt3a_25",
  Ql = "_text_odt3a_30",
  ea = "_banners_odt3a_35",
  ta = "_banner_odt3a_35",
  sa = {
    MenuTabHowToBuy: Yl,
    containerList: Kl,
    list: Jl,
    text: Ql,
    banners: ea,
    banner: ta
  },
  na = {
    $style: sa
  },
  oa = V(Gl, [
    ["__cssModules", na]
  ]),
  la = j({
    __name: "MenuTabCommercial",
    setup(u) {
      const t = W();
      return (l, n) => (a(), c("div", {
        class: s(l.$style.MenuTabCommercial)
      }, [e(t).currentHeaderTab?.banners?.length ? (a(), c("div", {
        key: 0,
        class: s(l.$style.banners)
      }, [(a(!0), c(O, null, B(e(t).currentHeaderTab.banners, (i, o) => (a(), H(K, E({
        key: `${o}_${i.title}`,
        class: [l.$style.banner, {
          [l.$style._project]: i?.is_project_banner
        }],
        type: i?.is_project_banner ? "project" : ""
      }, {
        ref_for: !0
      }, i), null, 16, ["class", "type"]))), 128))], 2)) : g("", !0)], 2))
    }
  }),
  aa = "_MenuTabCommercial_9mbol_15",
  ia = "_banners_9mbol_19",
  ra = "_banner_9mbol_19",
  ca = "__project_9mbol_27",
  ua = {
    MenuTabCommercial: aa,
    banners: ia,
    banner: ra,
    _project: ca
  },
  _a = {
    $style: ua
  },
  pa = V(la, [
    ["__cssModules", _a]
  ]),
  da = {
    key: 1
  },
  ma = j({
    __name: "MenuTabDefault",
    setup(u) {
      const t = I(null),
        l = W(),
        n = ne(),
        {
          withCityLink: i
        } = R();
      return (o, p) => {
        const _ = re;
        return a(), c("div", {
          class: s(o.$style.MenuTabDefault)
        }, [e(l).currentHeaderTab.items?.length ? (a(), c("div", {
          key: 0,
          class: s(o.$style.containerList)
        }, [b("ul", {
          class: s(o.$style.list)
        }, [(a(!0), c(O, null, B(e(l).currentHeaderTab.items, (r, m) => (a(), c("li", {
          key: `${m}_${r.title}`,
          class: s(o.$style.item)
        }, [d(_, {
          to: e(i)(r.url),
          class: s(o.$style.link),
          size: "large",
          onMouseenter: y => t.value = r.extra_items?.length ? r : null
        }, {
          default: h(() => [S(C(r.title), 1)]),
          _: 2
        }, 1032, ["to", "class", "onMouseenter"])], 2))), 128))], 2), e(n).contactsInfo?.social_networks?.length ? (a(), H(ye, {
          key: 0,
          list: e(n).contactsInfo.social_networks
        }, null, 8, ["list"])) : g("", !0)], 2)) : g("", !0), e(l).currentHeaderTab?.banners?.length ? (a(), c("div", {
          key: 1,
          class: s(o.$style.banners)
        }, [d(Z, {
          name: "fade",
          mode: "out-in"
        }, {
          default: h(() => [e(t) ? e(t)?.extra_items?.length ? (a(), c("div", da, [d(Z, {
            name: "fade",
            mode: "out-in"
          }, {
            default: h(() => [(a(), c("div", {
              key: e(t).title,
              class: s(o.$style.wrapper)
            }, [b("ul", {
              class: s(o.$style.list)
            }, [(a(!0), c(O, null, B(e(t).extra_items, (r, m) => (a(), c("li", {
              key: `${m}_${r.title}`,
              class: s(o.$style.item)
            }, [d(_, {
              to: e(i)(r.url),
              class: s(o.$style.link),
              size: "large"
            }, {
              default: h(() => [S(C(r.title), 1)]),
              _: 2
            }, 1032, ["to", "class"])], 2))), 128))], 2)], 2))]),
            _: 1
          })])) : g("", !0) : (a(), c("div", {
            key: `0_${e(l).currentHeaderTab?.banners?.[0]?.title}`,
            class: s(o.$style.banner)
          }, [d(K, bt(yt(e(l).currentHeaderTab.banners[0])), null, 16)], 2))]),
          _: 1
        }), (a(!0), c(O, null, B(e(l).currentHeaderTab.banners.slice(1), (r, m) => (a(), H(K, E({
          key: `${m}_${r.title}`,
          class: [o.$style.banner, {
            [o.$style._long]: r.is_long_banner
          }],
          type: r.is_long_banner ? "long" : ""
        }, {
          ref_for: !0
        }, r), null, 16, ["class", "type"]))), 128))], 2)) : g("", !0)], 2)
      }
    }
  }),
  fa = "_MenuTabDefault_vmymk_15",
  ba = "_containerList_vmymk_21",
  ya = "_list_vmymk_28",
  $a = "_wrapper_vmymk_34",
  va = "_banners_vmymk_47",
  ha = "_banner_vmymk_47",
  ga = "__long_vmymk_56",
  ka = {
    MenuTabDefault: fa,
    containerList: ba,
    list: ya,
    wrapper: $a,
    banners: va,
    banner: ha,
    _long: ga
  },
  Ma = {
    $style: ka
  },
  Ca = V(ma, [
    ["__cssModules", Ma]
  ]),
  Ta = ["onMouseenter"],
  wa = "Смотреть на карте",
  Ha = j({
    __name: "MenuTabProjects",
    setup(u) {
      const t = W(),
        l = $e(),
        n = ie(),
        i = I(t.currentHeaderTab?.projects?.length ? _(t.currentHeaderTab?.projects[0]) : null),
        o = P(() => {
          const r = t.currentHeaderTab?.projects?.length;
          if (!r) return [];
          const m = {
              icon: "zhelezno-logo",
              name: "Все проекты",
              description: `${t.currentHeaderTab.projects.length} ${xe(r,Je.projects)}`,
              district: l?.location?.name,
              slug: "",
              slides: []
            },
            y = t.currentHeaderTab.projects.map(_);
          return [m, ...y]
        });

      function p(r) {
        r.slug && (i.value = _(r))
      }

      function _(r) {
        const m = r.properties_data?.flat_price === 0 ? null : `Квартиры от ${_e(r.properties_data?.flat_price)} млн ₽`;
        return {
          ...r,
          description: m
        }
      }
      return (r, m) => {
        const y = x,
          k = U;
        return a(), c("div", {
          class: s(r.$style.MenuTabProjects)
        }, [b("div", {
          class: s(r.$style.content)
        }, [e(o).length ? (a(), c("ul", {
          key: 0,
          "data-scroll-lock-scrollable": "",
          class: s([r.$style.list, "custom-scrollbar"])
        }, [(a(!0), c(O, null, B(e(o), f => (a(), c("li", {
          key: f.name,
          onMouseenter: z => p(f)
        }, [d(y, {
          to: `${e(n).projects.value}${f.slug?f.slug:""}`
        }, {
          default: h(() => [d(Qe, {
            title: f.name,
            description: f.description,
            district: f.district,
            icon: f.icon,
            image: f.slides?.[0]?.image
          }, null, 8, ["title", "description", "district", "icon", "image"])]),
          _: 2
        }, 1032, ["to"])], 40, Ta))), 128))], 2)) : g("", !0), d(k, {
          class: s(r.$style.button),
          to: `${e(n).projects.value}?view=map`,
          "prefix-icon": "map",
          size: "large",
          color: "tertiary"
        }, {
          default: h(() => [S(C(wa))]),
          _: 1
        }, 8, ["class", "to"])], 2), b("div", {
          class: s(r.$style.banner)
        }, [d(Z, {
          name: "fade",
          mode: "out-in"
        }, {
          default: h(() => [(a(), H(K, {
            key: e(i).name,
            url: `${e(n).projects.value}${e(i).slug}`,
            title: e(i).name,
            image: e(i)?.slides?.[0]?.image || "",
            description: e(i).description,
            type: "project",
            white_text: ""
          }, null, 8, ["url", "title", "image", "description"]))]),
          _: 1
        })], 2)], 2)
      }
    }
  }),
  La = "_MenuTabProjects_140ar_15",
  Pa = "_content_140ar_21",
  Sa = "_list_140ar_31",
  ja = "_banner_140ar_37",
  Va = "_button_140ar_41",
  za = {
    MenuTabProjects: La,
    content: Pa,
    list: Sa,
    banner: ja,
    button: Va
  },
  Fa = {
    $style: za
  },
  Oa = V(Ha, [
    ["__cssModules", Fa]
  ]),
  Ia = j({
    __name: "MenuTab",
    setup(u) {
      const t = W(),
        l = P(() => {
          switch (t.currentHeaderTab.tab_type) {
            case le.Properties:
              return Xl;
            case le.HowToBuy:
              return oa;
            case le.Commercial:
              return pa;
            case le.Projects:
              return Oa;
            default:
              return Ca
          }
        });
      return (n, i) => (a(), H(Z, {
        name: "fade-fast",
        mode: "out-in"
      }, {
        default: h(() => [(a(), c("section", {
          key: e(t)?.currentTab,
          class: s(n.$style.MenuTab)
        }, [e(t).hasHeaderSubMenu ? (a(), c("div", E({
          key: 0
        }, n.$attrs, {
          class: n.$style.wrapper
        }), [(a(), H(Me(e(l))))], 16)) : g("", !0)], 2))]),
        _: 1
      }))
    }
  }),
  Ba = "_MenuTab_1xhsf_15",
  Da = "_wrapper_1xhsf_21",
  Aa = {
    MenuTab: Ba,
    wrapper: Da
  },
  Ea = {
    $style: Aa
  },
  qa = V(Ia, [
    ["__cssModules", Ea]
  ]),
  Na = [{
    name: "projects",
    title: "Проекты",
    icon: "building",
    url: "/projects/",
    active: !1
  }, {
    name: "flats",
    title: "Квартиры",
    icon: "border",
    url: "/flats/",
    active: !1
  }, {
    name: "call",
    title: null,
    icon: "phone",
    url: null
  }, {
    name: "favorites",
    title: "Избранное",
    icon: "heart-fill",
    url: "/favorites/",
    active: !1
  }, {
    name: "menu",
    title: "Меню",
    icon: "menu",
    url: null,
    active: !1
  }];

function Ra(u) {
  const t = u.extra_items ?? [];
  return u.info === "flats" && t.length > 0 ? [{
    min_price: u.min_price,
    title: "Все квартиры",
    url: u.url
  }, ...t] : t.length > 0 ? t : []
}

function Ua(u) {
  const t = W(),
    l = we(),
    {
      isMobileMenuVisiblePopup: n,
      isMobileMenuVisibleDetailPopup: i,
      isMobileMenuVisibleDetailExtraPopup: o
    } = $t(t),
    p = vt(),
    _ = I(Na),
    r = I(1),
    m = I(!1),
    y = I(null),
    k = P(() => t?.headerMenu?.tabs?.find(T => T?.id === r.value));
  ee(() => p.fullPath, () => {
    n.value && w()
  });

  function f(T) {
    const M = {
      menu: () => w(),
      detail: () => z(T?.id),
      extra: () => q(T?.item)
    };
    Object.prototype.hasOwnProperty.call(M, T.name) && M[T.name]()
  }

  function z(T) {
    i.value = !i.value, T && (r.value = T)
  }

  function w() {
    n.value = !n.value, i.value && (i.value = !1), o.value && (o.value = !1, y.value = null), n.value ? Ze() : ke(), $(n.value)
  }

  function q(T) {
    if (!T) {
      o.value = !1, y.value = null;
      return
    }
    o.value = !o.value, y.value = {
      id: 0,
      tab_type: T.info || k.value?.tab_type || "",
      title: T?.title || "",
      items: Ra(T)
    }
  }

  function $(T) {
    const M = _.value.find(v => v.name === "menu");
    M && (T ? (M.title = "Закрыть", M.icon = "close", M.active = !0) : (M.title = u, M.icon = "menu", M.active = !1))
  }
  return {
    headerStore: l,
    isMobileMenuVisiblePopup: n,
    isMobileMenuVisibleDetailPopup: i,
    isMobileMenuVisibleDetailExtraPopup: o,
    menuItems: _,
    currentTabId: r,
    isListsVisible: m,
    currentTab: k,
    currentTabExtra: y,
    handleClick: f
  }
}
const Wa = "Войти",
  xa = "Выбрать квартиру",
  Za = "Мы в соц.сетях",
  Xa = j({
    __name: "MobileMenuPopup",
    emits: ["click:link"],
    setup(u, {
      emit: t
    }) {
      const l = t,
        {
          menuStore: n
        } = Te(),
        i = ie(),
        {
          withCityLink: o
        } = R(),
        p = {
          size: "medium",
          color: "tertiary",
          fullWidth: !0
        },
        _ = I("large"),
        {
          headerMenu: r
        } = W(),
        {
          contactsInfo: m
        } = ne(),
        {
          hideWidgets: y
        } = ht(),
        k = P(() => r.tabs.find(w => w.tab_type === le.HowToBuy)?.banners?.[0] || null),
        f = P(() => n.headerMenu?.personal_account_btn_link || "");

      function z(w) {
        if (!w.items?.length) {
          if (w.projects?.length) {
            l("click:link", {
              id: Number(w.id),
              name: "detail"
            });
            return
          }
          return
        }
        l("click:link", {
          id: Number(w.id),
          name: "detail"
        })
      }
      return se(w => {
        _.value = w ? "medium" : "large"
      }, "isMobile"), X(() => {
        y()
      }), (w, q) => {
        const $ = U,
          T = J,
          M = x;
        return a(), c("div", {
          class: s(w.$style.MobileMenuPopup)
        }, [b("div", {
          class: s(w.$style.content)
        }, [b("div", {
          class: s(w.$style.buttons)
        }, [d(st, {
          "button-option": p,
          "with-tooltip": !1,
          "mobile-modal": ""
        }), e(f) ? (a(), H($, E({
          key: 0,
          to: e(f),
          target: "_blank"
        }, p), {
          default: h(() => [S(C(Wa))]),
          _: 1
        }, 16, ["to"])) : g("", !0)], 2), e(k) ? (a(), H(K, E({
          key: 0,
          class: w.$style.banner
        }, e(k), {
          orientation: "horizontal"
        }), null, 16, ["class"])) : g("", !0), b("div", {
          class: s(w.$style.wrapperButton)
        }, [d($, {
          to: e(i).flats.value,
          color: "secondary",
          "full-width": ""
        }, {
          default: h(() => [S(C(xa))]),
          _: 1
        }, 8, ["to"])], 2), b("ul", {
          class: s(w.$style.list)
        }, [(a(!0), c(O, null, B(e(r).tabs, v => (a(), c("li", {
          key: v.title
        }, [d(M, {
          class: s(w.$style.link),
          to: v?.items?.length || v.projects?.length ? null : e(o)(v.url),
          onClick: L => z(v)
        }, {
          default: h(() => [S(C(v.title) + " ", 1), v.items?.length || v.projects?.length ? (a(), H(T, {
            key: 0,
            class: s(w.$style.icon),
            name: "arrow-right-fill"
          }, null, 8, ["class"])) : g("", !0)]),
          _: 2
        }, 1032, ["class", "to", "onClick"])]))), 128))], 2), e(m)?.social_networks?.length ? (a(), c("div", {
          key: 1,
          class: s(w.$style.social)
        }, [b("div", {
          class: s(w.$style.separator)
        }, null, 2), b("div", {
          class: s(w.$style.socialContent)
        }, [b("p", {
          class: s(w.$style.socialText)
        }, C(Za), 2), d(ye, {
          size: e(_),
          list: e(m).social_networks
        }, null, 8, ["size", "list"])], 2)], 2)) : g("", !0)], 2)], 2)
      }
    }
  }),
  Ga = "_MobileMenuPopup_1ueam_15",
  Ya = "_content_1ueam_24",
  Ka = "_buttons_1ueam_29",
  Ja = "_banner_1ueam_34",
  Qa = "_wrapperButton_1ueam_37",
  ei = "_list_1ueam_40",
  ti = "_link_1ueam_46",
  si = "_icon_1ueam_58",
  ni = "_social_1ueam_69",
  oi = "_separator_1ueam_75",
  li = "_socialContent_1ueam_81",
  ai = "_socialText_1ueam_86",
  ii = {
    MobileMenuPopup: Ga,
    content: Ya,
    buttons: Ka,
    banner: Ja,
    wrapperButton: Qa,
    list: ei,
    link: ti,
    icon: si,
    social: ni,
    separator: oi,
    socialContent: li,
    socialText: ai
  },
  ri = {
    $style: ii
  },
  ci = V(Xa, [
    ["__cssModules", ri]
  ]),
  ui = ["aria-expanded", "onClick"],
  _i = j({
    __name: "MobileMenuNavigation",
    props: {
      items: {},
      isVisible: {
        type: Boolean,
        default: !1
      }
    },
    emits: ["click:link"],
    setup(u, {
      emit: t
    }) {
      const l = u,
        n = ae(),
        i = N(),
        {
          withCityLink: o
        } = R(),
        p = t,
        _ = P(() => [{
          [i._showMenu]: l.isVisible
        }]);
      return (r, m) => {
        const y = J,
          k = x;
        return a(), c("div", {
          class: s([e(i).MobileMenuNavigation, e(_)])
        }, [(a(!0), c(O, null, B(l.items, (f, z) => (a(), c("div", {
          key: f.name,
          class: s([e(i).item, {
            [e(i)._call]: f.name === "call"
          }, {
            [e(i)._menu]: f.name === "menu"
          }, {
            [e(i)._active]: f.active || e(n).name === f.name
          }])
        }, [d(Z, {
          name: "fade",
          mode: "out-in"
        }, {
          default: h(() => [f.name === "call" ? (a(), H(te, {
            key: 0,
            color: "secondary",
            size: "large",
            "aria-label": "Заказать звонок",
            equal: ""
          }, {
            default: h(() => [d(y, {
              name: f.icon,
              size: "lMedium"
            }, null, 8, ["name"])]),
            _: 2
          }, 1024)) : f.url ? (a(), H(k, {
            key: 1,
            class: s(e(i).cont),
            to: e(o)(f.url)
          }, {
            default: h(() => [d(y, {
              class: s(e(i).icon),
              name: f.icon,
              size: "custom"
            }, null, 8, ["class", "name"]), b("div", {
              class: s(e(i).title)
            }, C(f.title), 3)]),
            _: 2
          }, 1032, ["class", "to"])) : (a(), c("button", {
            key: `${z}_${f.title}`,
            type: "button",
            class: s([e(i).cont, e(i)._button]),
            "aria-expanded": f.name === "menu" ? l.isVisible : void 0,
            onClick: w => p("click:link", f)
          }, [d(y, {
            class: s(e(i).icon),
            name: f.icon,
            size: "custom"
          }, null, 8, ["class", "name"]), b("div", {
            class: s(e(i).title)
          }, C(f.title), 3)], 10, ui))]),
          _: 2
        }, 1024)], 2))), 128))], 2)
      }
    }
  }),
  pi = "_MobileMenuNavigation_19qr7_15",
  di = "__showMenu_19qr7_28",
  mi = "_item_19qr7_31",
  fi = "_icon_19qr7_45",
  bi = "__call_19qr7_52",
  yi = "__active_19qr7_60",
  $i = "_cont_19qr7_77",
  vi = "__button_19qr7_97",
  hi = "_title_19qr7_105",
  gi = {
    MobileMenuNavigation: pi,
    _showMenu: di,
    item: mi,
    icon: fi,
    _call: bi,
    _active: yi,
    cont: $i,
    _button: vi,
    title: hi
  },
  ki = {
    $style: gi
  },
  Mi = V(_i, [
    ["__cssModules", ki]
  ]),
  Ci = j({
    __name: "Overlay",
    props: {
      isActive: {
        type: Boolean,
        default: !1
      },
      withFinger: {
        type: Boolean,
        default: !1
      },
      isAbsolute: {
        type: Boolean,
        default: !1
      },
      transition: {
        default: "fade-fast"
      }
    },
    setup(u) {
      const t = N(),
        l = P(() => [{
          [t._absolute]: u.isAbsolute,
          [t._active]: u.isActive
        }]);
      return (n, i) => {
        const o = J;
        return a(), c("div", {
          class: s([e(t).Overlay, e(l)])
        }, [d(Z, {
          name: u.transition
        }, {
          default: h(() => [u.isActive ? (a(), c("div", {
            key: 0,
            class: s(e(t).blind)
          }, [u.withFinger ? (a(), c("div", {
            key: 0,
            class: s(e(t).prompt)
          }, [d(o, {
            class: s(e(t).finger),
            adaptive: "",
            name: "mock-finger",
            size: "large"
          }, null, 8, ["class"]), i[0] || (i[0] = b("div", {
            class: "t3"
          }, [S(" Двигайте "), b("br"), S(" движением пальцев ")], -1))], 2)) : g("", !0)], 2)) : g("", !0)]),
          _: 1
        }, 8, ["name"])], 2)
      }
    }
  }),
  Ti = "_Overlay_3ihkg_15",
  wi = "__absolute_3ihkg_18",
  Hi = "_blind_3ihkg_18",
  Li = "__active_3ihkg_21",
  Pi = "_prompt_3ihkg_36",
  Si = "_finger_3ihkg_42",
  ji = {
    Overlay: Ti,
    _absolute: wi,
    blind: Hi,
    _active: Li,
    prompt: Pi,
    finger: Si
  },
  Vi = {
    $style: ji
  },
  lt = V(Ci, [
    ["__cssModules", Vi]
  ]),
  zi = j({
    __name: "MobileMenuDetail",
    props: {
      currentTab: {}
    },
    emits: ["close", "click:item"],
    setup(u, {
      emit: t
    }) {
      const l = t,
        n = u,
        i = $e(),
        o = ie(),
        {
          withCityLink: p
        } = R(),
        _ = P(() => {
          const f = n.currentTab?.projects?.length;
          return f ? [{
            icon: "zhelezno-logo",
            name: "Все проекты",
            description: `${n.currentTab.projects.length} ${xe(f,Je.projects)}`,
            district: i?.location?.name,
            slug: "",
            slides: []
          }, ...n.currentTab.projects.map(m)] : []
        });

      function r(f) {
        f.extra_items?.length && l("click:item", {
          item: f,
          name: "extra"
        })
      }

      function m(f) {
        const z = f.properties_data?.flat_price === 0 ? null : `от ${_e(f.properties_data?.flat_price)} млн ₽`;
        return {
          ...f,
          description: z
        }
      }
      const y = P(() => n.currentTab.tab_type !== "properties" ? n.currentTab : {
          ...n.currentTab,
          items: n.currentTab.items.filter(f => f?.min_price && Number(f?.min_price) > 0)
        }),
        k = P(() => n.currentTab?.banners?.length ? n.currentTab.tab_type === "properties" ? n.currentTab.banners : [n.currentTab.banners[0]] : []);
      return (f, z) => {
        const w = J,
          q = U,
          $ = Ke,
          T = x;
        return a(), c("div", {
          class: s(f.$style.MobileMenuDetail)
        }, [b("div", {
          class: s(f.$style.container)
        }, [n.currentTab?.title ? (a(), c("div", {
          key: 0,
          class: s(f.$style.top)
        }, [d(q, {
          rounded: "",
          class: s(f.$style.button),
          color: e(gt).Tertiary,
          size: e(be).Medium,
          equal: "",
          "aria-label": "Назад",
          onClick: z[0] || (z[0] = M => l("close", {
            name: "detail"
          }))
        }, {
          default: h(() => [d(w, {
            class: s(f.$style.icon),
            name: "arrow-left-fill"
          }, null, 8, ["class"])]),
          _: 1
        }, 8, ["class", "color", "size"]), S(" " + C(n.currentTab.title), 1)], 2)) : g("", !0), n.currentTab?.items?.length || e(_)?.length ? (
        a(), c("ul", {
            key: 1,
            class: s(f.$style.list)
          }, [n.currentTab.tab_type !== "projects" ? (a(!0), c(O, {
            key: 0
          }, B(e(y)?.items, M => (a(), c("li", {
            key: M.title
          }, [d(T, {
            class: s(f.$style.link),
            to: M?.extra_items?.length ? null : e(p)(M.url),
            onClick: v => r(M)
          }, {
            default: h(() => [b("div", {
              class: s(f.$style.wrapperLabel)
            }, [b("p", {
              class: s(f.$style.label)
            }, [S(C(M.title) + " ", 1), M.tag ? (a(), H($, {
              key: 0,
              class: s(f.$style.tag),
              size: "small"
            }, {
              default: h(() => [S(C(M.tag), 1)]),
              _: 2
            }, 1032, ["class"])) : g("", !0)], 2), M.min_price && n.currentTab?.tab_type === "flats" ? (a(), c("p", {
              key: 0,
              class: s(f.$style.price)
            }, " от " + C(e(_e)(Number(M.min_price))) + " млн ₽ ", 3)) : g("", !0)], 2), M.extra_items?.length ? (a(), H(
              w, {
                key: 0,
                class: s(f.$style.icon),
                name: "arrow-right-fill"
              }, null, 8, ["class"])) : g("", !0)]),
            _: 2
          }, 1032, ["class", "to", "onClick"])]))), 128)) : (a(!0), c(O, {
            key: 1
          }, B(e(_), M => (a(), c("li", {
            key: M.name
          }, [d(T, {
            to: `${e(o).projects.value}${M.slug?M.slug:""}`
          }, {
            default: h(() => [d(Qe, {
              image: M.slides?.[0]?.image || "",
              title: M.name,
              description: M.description,
              district: M.district,
              icon: M.icon
            }, null, 8, ["image", "title", "description", "district", "icon"])]),
            _: 2
          }, 1032, ["to"])]))), 128))], 2)) : g("", !0), e(k)?.length ? (a(), c("div", {
          key: 2,
          class: s(f.$style.banners)
        }, [(a(!0), c(O, null, B(e(k), M => (a(), H(K, E({
          key: M.title,
          class: f.$style.banner,
          title: M?.title
        }, {
          ref_for: !0
        }, M), null, 16, ["class", "title"]))), 128))], 2)) : g("", !0)], 2)], 2)
      }
    }
  }),
  Fi = "_MobileMenuDetail_tcdw9_15",
  Oi = "_container_tcdw9_22",
  Ii = "_top_tcdw9_30",
  Bi = "_button_tcdw9_51",
  Di = "_icon_tcdw9_51",
  Ai = "_list_tcdw9_54",
  Ei = "_link_tcdw9_66",
  qi = "_banners_tcdw9_89",
  Ni = "_banner_tcdw9_89",
  Ri = "_label_tcdw9_107",
  Ui = "_wrapperLabel_tcdw9_112",
  Wi = "_price_tcdw9_117",
  xi = {
    MobileMenuDetail: Fi,
    container: Oi,
    top: Ii,
    button: Bi,
    icon: Di,
    list: Ai,
    link: Ei,
    banners: qi,
    banner: Ni,
    label: Ri,
    wrapperLabel: Ui,
    price: Wi
  },
  Zi = {
    $style: xi
  },
  Xi = V(zi, [
    ["__cssModules", Zi]
  ]),
  Gi = j({
    __name: "MobileMenuTemplate",
    props: {
      isVisible: {
        type: Boolean,
        default: !1
      },
      currentTab: {
        default: null
      },
      staticClosePayload: {
        default: null
      },
      forwardClickItem: {
        type: Boolean,
        default: !1
      }
    },
    emits: ["close", "click:item"],
    setup(u, {
      emit: t
    }) {
      const l = u,
        n = t;

      function i(p) {
        l.staticClosePayload !== null ? n("close", l.staticClosePayload) : n("close", p)
      }

      function o(p) {
        l.forwardClickItem && n("click:item", p)
      }
      return (p, _) => (a(), c("div", {
        class: s(p.$style.MobileMenuTemplate)
      }, [d(Z, {
        name: "fade-left"
      }, {
        default: h(() => [l.isVisible ? (a(), H(Xi, {
          key: 0,
          "data-scroll-lock-scrollable": "",
          class: s([p.$style.wrapper, "custom-scrollbar"]),
          "current-tab": u.currentTab,
          onClose: i,
          "onClick:item": o
        }, null, 8, ["class", "current-tab"])) : g("", !0)]),
        _: 1
      }), d(lt, {
        class: s(p.$style.overlay),
        "is-active": l.isVisible,
        "is-absolute": "",
        transition: "common-overlay"
      }, null, 8, ["class", "is-active"])], 2))
    }
  }),
  Yi = "_MobileMenuTemplate_y69mb_15",
  Ki = "_wrapper_y69mb_19",
  Ji = "_overlay_y69mb_28",
  Qi = {
    MobileMenuTemplate: Yi,
    wrapper: Ki,
    overlay: Ji
  },
  er = {
    $style: Qi
  },
  Ee = V(Gi, [
    ["__cssModules", er]
  ]),
  tr = "Меню",
  sr = j({
    __name: "MobileMenu",
    setup(u) {
      const {
        currentTab: t,
        currentTabExtra: l,
        isMobileMenuVisiblePopup: n,
        isMobileMenuVisibleDetailPopup: i,
        isMobileMenuVisibleDetailExtraPopup: o,
        menuItems: p,
        handleClick: _
      } = Ua(tr);
      return (r, m) => (a(), c("section", {
        class: s(r.$style.MobileMenu)
      }, [d(Z, {
        name: "fade-down"
      }, {
        default: h(() => [e(n) ? (a(), H(ci, {
          key: 0,
          "data-scroll-lock-scrollable": "",
          class: s([r.$style.wrapper, "custom-scrollbar"]),
          "onClick:link": e(_)
        }, null, 8, ["class", "onClick:link"])) : g("", !0)]),
        _: 1
      }), d(Ee, {
        "is-visible": e(i),
        "current-tab": e(t),
        "forward-click-item": "",
        onClose: e(_),
        "onClick:item": e(_)
      }, null, 8, ["is-visible", "current-tab", "onClose", "onClick:item"]), d(Ee, {
        "is-visible": e(o),
        "current-tab": e(l),
        "static-close-payload": {
          name: "extra",
          item: null
        },
        onClose: e(_)
      }, null, 8, ["is-visible", "current-tab", "onClose"]), d(Mi, {
        items: e(p),
        "is-visible": e(n),
        "onClick:link": e(_)
      }, null, 8, ["items", "is-visible", "onClick:link"])], 2))
    }
  }),
  nr = "_MobileMenu_1kzqr_15",
  or = "_wrapper_1kzqr_15",
  lr = {
    MobileMenu: nr,
    wrapper: or
  },
  ar = {
    $style: lr
  },
  ir = V(sr, [
    ["__cssModules", ar]
  ]),
  rr = j({
    __name: "TheMenu",
    setup(u) {
      const t = N(),
        {
          menuStore: l,
          overlayIsActive: n
        } = tt(),
        i = P(() => [{
          [t._openMenu]: l.mainMenuIsOpened
        }]),
        o = P(() => (l.isHoveringTabs || l.isHoveringHeaderLinks || l.mainMenuIsOpened || l.isMobileMenuVisiblePopup) && (l.hasHeaderSubMenu || l
          .isMobileMenuVisiblePopup));
      return X(() => {
        ee(o, p => p ? Ze() : ke(), {
          immediate: !0
        })
      }), pe(() => {
        ke()
      }), (p, _) => (a(), c("div", {
        class: s([e(t).TheMenu, e(i)])
      }, [e(l).mainMenuIsOpened ? g("", !0) : (a(), H(hl, {
        key: 0,
        class: s(e(t).template)
      }, {
        default: h(() => [d(qa)]),
        _: 1
      }, 8, ["class"])), d(lt, {
        class: s(e(t).overlay),
        "is-active": e(n) && (e(l)?.hasHeaderSubMenu || e(l).isMobileMenuVisiblePopup),
        "is-absolute": "",
        transition: "common-overlay",
        onClick: _[0] || (_[0] = r => e(l).toggleMainMenu(!1))
      }, null, 8, ["class", "is-active"]), d(ir, {
        class: s(e(t).mobile)
      }, null, 8, ["class"])], 2))
    }
  }),
  cr = "_TheMenu_18tns_15",
  ur = "_overlay_18tns_16",
  _r = "__hidden_18tns_39",
  pr = "_mainMenu_18tns_42",
  dr = "_tabs_18tns_43",
  mr = "_template_18tns_44",
  fr = "_mobile_18tns_45",
  br = "_contacts_18tns_58",
  yr = {
    TheMenu: cr,
    overlay: ur,
    _hidden: _r,
    mainMenu: pr,
    tabs: dr,
    template: mr,
    mobile: fr,
    contacts: br
  },
  $r = {
    $style: yr
  },
  vr = V(rr, [
    ["__cssModules", $r]
  ]),
  hr = j({
    __name: "FavoriteFlightOverlay",
    setup(u) {
      const t = de("canvas"),
        {
          flights: l,
          sparks: n
        } = Ft();
      let i = !1,
        o = null,
        p = null,
        _ = 1;

      function r() {
        t.value && (_ = Math.min(window.devicePixelRatio || 1, 2), t.value.width = Math.floor(window.innerWidth * _), t.value.height = Math.floor(window
          .innerHeight * _), t.value.style.width = `${window.innerWidth}px`, t.value.style.height = `${window.innerHeight}px`, o = t.value.getContext(
          "2d"), o?.setTransform(_, 0, 0, _, 0, 0))
      }

      function m($) {
        return $ < .5 ? 2 * $ * $ : 1 - Math.pow(-2 * $ + 2, 2) / 2
      }

      function y($, T, M, v, L) {
        const F = 1 - $;
        return F * F * F * T + 3 * F * F * $ * M + 3 * F * $ * $ * v + $ * $ * $ * L
      }

      function k($, T, M, v, L) {
        $.save(), $.translate(T, M), $.scale(v / 16, v / 16), $.translate(-8, -8), $.beginPath(), $.moveTo(8, 14), $.bezierCurveTo(8, 14, .5, 9, .5, 5), $
          .bezierCurveTo(.5, 2.5, 2.5, 1, 4.5, 1), $.bezierCurveTo(6.5, 1, 8, 3, 8, 3), $.bezierCurveTo(8, 3, 9.5, 1, 11.5, 1), $.bezierCurveTo(13.5, 1, 15.5,
            2.5, 15.5, 5), $.bezierCurveTo(15.5, 9, 8, 14, 8, 14), $.closePath(), $.globalAlpha = L, $.fillStyle = "#E8521A", $.shadowColor =
          "rgba(255,160,20,0.85)", $.shadowBlur = 14, $.fill(), $.restore()
      }

      function f($, T, M) {
        if (T.length < 2) return;
        const v = 500,
          L = T.filter(A => M - A.t < v);
        if (L.length < 2) return;
        const F = [22, 10, 3],
          D = [.22, .5, .9],
          G = [18, 8, 3];
        for (let A = 0; A < 3; A++) {
          $.save(), $.lineCap = "round", $.lineJoin = "round", $.shadowBlur = G[A], $.shadowColor = A < 2 ? "rgba(255,110,0,0.7)" : "rgba(255,230,120,1)";
          const ve = L.length;
          for (let oe = 1; oe < ve; oe++) {
            const ce = L[oe - 1],
              ue = L[oe],
              He = (oe - 1) / (ve - 1),
              Le = oe / (ve - 1),
              at = Math.max(0, 1 - (M - ce.t) / v),
              it = Math.max(0, 1 - (M - ue.t) / v),
              me = at * He * D[A],
              fe = it * Le * D[A],
              Q = $.createLinearGradient(ce.x, ce.y, ue.x, ue.y);
            A === 0 ? (Q.addColorStop(0, `rgba(220,80,0,${me})`), Q.addColorStop(1, `rgba(220,80,0,${fe})`)) : A === 1 ? (Q.addColorStop(0,
                `rgba(255,160,20,${me})`), Q.addColorStop(1, `rgba(255,160,20,${fe})`)) : (Q.addColorStop(0, `rgba(255,245,180,${me})`), Q.addColorStop(1,
                `rgba(255,245,180,${fe})`)), $.beginPath(), $.moveTo(ce.x, ce.y), $.lineTo(ue.x, ue.y), $.strokeStyle = Q, $.lineWidth = F[A] * (He + Le) / 2,
              $.globalAlpha = (me + fe) / 2, $.stroke()
          }
          $.restore()
        }
        T.length = 0, T.push(...L)
      }

      function z($, T, M) {
        const v = l.value[T],
          L = (M - v.startedAt) / v.duration;
        if (L >= 1) {
          v.burst || (v.burst = !0, Ot(n.value, v.tx, v.ty, 55, {
            angleStart: 0,
            angleSpread: Math.PI * 2,
            speedMin: 2.5,
            speedMax: 9,
            brightChance: .55,
            lengthScale: 1.5,
            widthScale: 1.4,
            decayMin: .012,
            decayMax: .024
          })), l.value.splice(T, 1);
          return
        }
        const F = m(L),
          D = y(F, v.sx, v.c1x, v.c2x, v.tx),
          G = y(F, v.sy, v.c1y, v.c2y, v.ty);
        v.trail.push({
          x: D,
          y: G,
          t: M
        }), v.trail.length > 40 && v.trail.shift(), f($, v.trail, M);
        const A = L < .85 ? 1 : 1 - (L - .85) / .15;
        k($, D, G, 22 - L * 6, A)
      }

      function w() {
        if (!o || !t.value) {
          p = null;
          return
        }
        const $ = t.value.width / _,
          T = t.value.height / _;
        o.clearRect(0, 0, $, T);
        const M = performance.now();
        for (let v = l.value.length - 1; v >= 0; v--) z(o, v, M);
        n.value.length > 0 && et(o, n.value, T), l.value.length > 0 || n.value.length > 0 ? p = requestAnimationFrame(w) : p = null
      }

      function q() {
        p === null && (p = requestAnimationFrame(w))
      }
      return se($ => {
        if (i = !!$, !i) {
          p !== null && cancelAnimationFrame(p), p = null, l.value = [], n.value = [];
          return
        }
        t.value && r()
      }, "isDesktop"), ee(() => l.value.length, $ => {
        $ > 0 && i && q()
      }), X(() => {
        window.addEventListener("resize", r)
      }), pe(() => {
        p !== null && cancelAnimationFrame(p), window.removeEventListener("resize", r)
      }), ($, T) => (a(), c("canvas", {
        ref_key: "canvas",
        ref: t,
        class: s($.$style.FavoriteFlightOverlay),
        "aria-hidden": "true"
      }, null, 2))
    }
  }),
  gr = "_FavoriteFlightOverlay_15l6l_15",
  kr = {
    FavoriteFlightOverlay: gr
  },
  Mr = {
    $style: kr
  },
  Cr = V(hr, [
    ["__cssModules", Mr]
  ]),
  Tr = j({
    __name: "SliderSparksOverlay",
    setup(u) {
      const t = de("canvas"),
        {
          sparks: l
        } = It();
      let n = null,
        i = null,
        o = 1,
        p = !1;

      function _() {
        t.value && (o = Math.min(window.devicePixelRatio || 1, 2), t.value.width = Math.floor(window.innerWidth * o), t.value.height = Math.floor(window
          .innerHeight * o), n = t.value.getContext("2d"), n?.setTransform(o, 0, 0, o, 0, 0))
      }

      function r() {
        if (!n || !t.value) {
          i = null;
          return
        }
        const m = t.value.width / o,
          y = t.value.height / o;
        n.clearRect(0, 0, m, y), et(n, l.value, y) ? i = requestAnimationFrame(r) : i = null
      }
      return se(m => {
        if (p = !!m, !p) {
          i !== null && cancelAnimationFrame(i), i = null, l.value = [];
          return
        }
        t.value && _()
      }, "isDesktop"), ee(() => l.value.length, m => {
        m > 0 && p && i === null && (i = requestAnimationFrame(r))
      }), X(() => {
        window.addEventListener("resize", _)
      }), pe(() => {
        i !== null && cancelAnimationFrame(i), window.removeEventListener("resize", _)
      }), (m, y) => (a(), c("canvas", {
        ref_key: "canvas",
        ref: t,
        class: s(m.$style.SliderSparksOverlay),
        "aria-hidden": "true"
      }, null, 2))
    }
  }),
  wr = "_SliderSparksOverlay_1sic1_15",
  Hr = {
    SliderSparksOverlay: wr
  },
  Lr = {
    $style: Hr
  },
  Pr = V(Tr, [
    ["__cssModules", Lr]
  ]),
  Sr = j({
    __name: "default",
    setup(u) {
      const t = de("footer"),
        l = kt(),
        n = pl(),
        i = ne(),
        o = ae(),
        {
          siteDomain: p,
          canonicalUrl: _
        } = jt();
      Mt({
        link: [{
          rel: "canonical",
          href: _.value
        }],
        meta: [{
          property: "og:type",
          content: "website"
        }, {
          property: "og:url",
          content: `${_.value}${o.fullPath.slice(o.path.length)}`
        }]
      }), Vt("ld-organization", () => zt(p.value, i.contactsInfo)), he("footerRef", t), he("siteDomain", p.value), he("fullUrl", _.value), X(async () => {
        await Ne(), l.setIsTouch("ontouchstart" in window || navigator?.maxTouchPoints > 0), n.getCookiesPanelVisibility(), i.specsRequest || i
          .fetchRequestSpecs()
      });
      const r = () => {
        n.setCookiesIsAccepted()
      };
      return (m, y) => (a(), c("div", {
        id: "app",
        class: s(m.$style.DefaultLayout)
      }, [d(an, {
        theme: "light"
      }), d(vr), b("main", {
        class: s(m.$style.main)
      }, [We(m.$slots, "default")], 2), d(el, {
        ref: "footer"
      }, null, 512), d(Z, {
        name: "fade-up"
      }, {
        default: h(() => [e(n).isCookiesPanelVisible ? (a(), H(_l, {
          key: 0,
          onAccept: r
        })) : g("", !0)]),
        _: 1
      }), y[0] || (y[0] = b("div", {
        id: "yandex-captcha-container"
      }, null, -1)), d(Cr), d(Pr)], 2))
    }
  }),
  jr = "_DefaultLayout_1ub18_15",
  Vr = "_main_1ub18_19",
  zr = {
    DefaultLayout: jr,
    main: Vr
  },
  Fr = {
    $style: zr
  },
  Fc = V(Sr, [
    ["__cssModules", Fr]
  ]);
export {
  Fc as
  default
};