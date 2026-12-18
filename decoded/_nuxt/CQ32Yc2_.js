import {
  d as W,
  u as X,
  k as q,
  o as r,
  b as C,
  n as e,
  g as t,
  e as d,
  t as $,
  f as g,
  ap as mt,
  s as E,
  l,
  F as Q,
  G as ct,
  v as m,
  h as S,
  i as U,
  p as et,
  E as N,
  a as F,
  w as f,
  q as K,
  R as H,
  an as _t,
  c as I,
  aq as pt,
  W as it,
  y as ot,
  O as rt,
  ag as ft,
  a1 as Y,
  a2 as Z,
  ab as dt,
  C as J,
  I as vt,
  J as Ct,
  K as yt,
  L as $t,
  aj as ht
} from "./DYg5hYBM.js";
import {
  r as Mt,
  s as gt
} from "./C2cQi9n_.js";
import {
  C as bt
} from "./DeEpnCcj.js";
import {
  _ as P
} from "./BMM3Vo6i.js";
import {
  E as A,
  u as kt
} from "./C_kF9PTb.js";
import {
  p as Tt
} from "./Ddx0zIlr.js";
import {
  u as Bt
} from "./CK-uzDQ6.js";
import {
  S as wt
} from "./CMKdtzIs.js";
import {
  s as st
} from "./DY51sjqO.js";
import {
  T as St
} from "./Dz2fExCP.js";
import "./05mxoqqU.js";
import "./9svy7Ab5.js";
import "./DFbZ7N5D.js";
import "./BkaYJT2R.js";
import "./CoCZ-Ffj.js";
import "./CkhpGIdL.js";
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
import "./hOlY-xTI.js";
import "./CMrNC6Cf.js";
import "./FFb1ww2e.js";
import "./xajqwHTC.js";
import "./BCMz2uo3.js";
import "./BSx5z1MT.js";
import "./ChTxpRiN.js";
import "./CCijRdYA.js";
import "./DjZMmgTU.js";
const Ot = ["href"],
  Lt = "Режим работы",
  Et = W({
    __name: "ContactsCardContent",
    props: {
      contact: {},
      mode: {
        default: "default"
      }
    },
    setup(s) {
      const y = s,
        i = X(),
        a = m(!1),
        c = S(() => [{
          [i[`_${y.mode}`]]: y.mode
        }]);
      return q(_ => {
        a.value = !_
      }, "isDesktop"), (_, u) => (r(), C("div", {
        class: e([t(i).ContactsCardContent, t(c)])
      }, [d("div", {
        class: e(t(i).titleBlock)
      }, [s.contact.name ? (r(), C("div", {
        key: 0,
        class: e(t(i).title)
      }, $(s.contact.name), 3)) : g("", !0), s.contact.phone ? (r(), C("div", {
        key: 1,
        class: e([t(i).text, t(i).phone])
      }, [d("a", {
        href: `tel:${s.contact.phone}`
      }, $(t(mt)(s.contact?.phone)), 9, Ot)], 2)) : g("", !0), s.contact.address ? (r(), C("div", {
        key: 2,
        class: e([t(i).text, t(i).address])
      }, [E($(s.contact.address) + " ", 1), l(bt, {
        "btn-text-done": "Адрес скопирован",
        "hover-text": "Скопировать адрес",
        "text-copy": s.contact.address,
        "is-modal": t(a)
      }, null, 8, ["text-copy", "is-modal"])], 2)) : g("", !0)], 2), d("div", {
        class: e(t(i).contentBlock)
      }, [s.contact.working_modes?.length ? (r(), C("div", {
        key: 0,
        class: e(t(i).workHours)
      }, [d("p", {
        class: e([t(i).text, t(i).workHoursTitle])
      }, $(Lt), 2), d("ul", {
        class: e(t(i).list)
      }, [(r(!0), C(Q, null, ct(s.contact.working_modes, (p, h) => (r(), C("li", {
        key: `day_${h}_${p.id}`,
        class: e([t(i).item, t(i).textTime])
      }, [d("p", null, $(p.days), 1), d("p", null, $(p.work_time), 1)], 2))), 128))], 2)], 2)) : g("", !0)], 2)], 2))
    }
  }),
  Dt = "_ContactsCardContent_1gdv1_15",
  Ft = "__default_1gdv1_18",
  xt = "_title_1gdv1_21",
  It = "_text_1gdv1_24",
  zt = "_textTime_1gdv1_32",
  Vt = "_phone_1gdv1_40",
  Wt = "_workHoursTitle_1gdv1_43",
  Ut = "_list_1gdv1_46",
  Ht = "_titleBlock_1gdv1_49",
  Rt = "__map_1gdv1_53",
  Nt = "_item_1gdv1_142",
  Pt = "_address_1gdv1_194",
  At = {
    ContactsCardContent: Dt,
    _default: Ft,
    title: xt,
    text: It,
    textTime: zt,
    phone: Vt,
    workHoursTitle: Wt,
    list: Ut,
    titleBlock: Ht,
    _map: Rt,
    item: Nt,
    address: Pt
  },
  qt = {
    $style: At
  },
  ut = U(Et, [
    ["__cssModules", qt]
  ]),
  at = "Записаться в офис",
  jt = "Записаться",
  Gt = W({
    __name: "ContactsCard",
    props: {
      contact: {},
      mode: {
        default: "default"
      }
    },
    emits: ["hover"],
    setup(s, {
      emit: y
    }) {
      const i = s,
        a = y,
        c = X(),
        _ = m(!1),
        u = m(at),
        p = S(() => i.contact.image || "/images/promo/promo-content.png");

      function h() {
        _.value || a("hover", i.contact)
      }
      return q(n => {
        u.value = n ? at : jt, _.value = !n
      }, "isDesktop"), (n, b) => {
        const O = et;
        return r(), C("article", {
          class: e(t(c).ContactsCard),
          onMouseenter: h
        }, [l(O, {
          class: e(t(c).image),
          image: t(p),
          alt: s.contact?.name || "Изображение офиса",
          sizes: "mobile:100vw tablet:50vw laptop:35vw desktop:35vw"
        }, null, 8, ["class", "image", "alt"]), d("div", {
          class: e(t(c).rightBlock)
        }, [l(ut, {
          contact: s.contact,
          mode: s.mode
        }, null, 8, ["contact", "mode"]), l(P, {
          color: t(F).Tertiary,
          size: t(N).Medium,
          class: e(t(c).button),
          "form-type": t(A).signUpOffice,
          "office-id": s.contact?.ref_id || "",
          "init-office-id": ""
        }, {
          default: f(() => [E($(t(u)), 1)]),
          _: 1
        }, 8, ["color", "size", "class", "form-type", "office-id"])], 2)], 34)
      }
    }
  }),
  Xt = "_ContactsCard_1h0sc_15",
  Kt = "_rightBlock_1h0sc_22",
  Jt = "_image_1h0sc_29",
  Qt = "_button_1h0sc_37",
  Yt = {
    ContactsCard: Xt,
    rightBlock: Kt,
    image: Jt,
    button: Qt
  },
  Zt = {
    $style: Yt
  },
  te = U(Gt, [
    ["__cssModules", Zt]
  ]),
  ee = W({
    __name: "ContactsCardMobile",
    props: {
      contact: {}
    },
    emits: ["updateSelectedContact"],
    setup(s, {
      emit: y
    }) {
      const i = s,
        a = y,
        c = X(),
        _ = S(() => i.contact.image || "/images/promo/promo-content.png");
      return (u, p) => {
        const h = et,
          n = K;
        return r(), C("article", {
          class: e(t(c).ContactsCardMobile),
          onClick: p[0] || (p[0] = b => a("updateSelectedContact", s.contact))
        }, [l(h, {
          class: e(t(c).image),
          image: t(_),
          sizes: "mobile:100vw tablet:50vw laptop:26vw desktop:26vw",
          alt: s.contact?.name || "Изображение офиса"
        }, null, 8, ["class", "image", "alt"]), d("div", {
          class: e(t(c).content)
        }, [d("div", {
          class: e(t(c).top)
        }, [s.contact.name ? (r(), C("div", {
          key: 0,
          class: e(t(c).title)
        }, $(s.contact.name), 3)) : g("", !0), s.contact.address ? (r(), C("div", {
          key: 1,
          class: e(t(c).address)
        }, $(s.contact.address), 3)) : g("", !0)], 2), l(n, {
          color: t(F).Tertiary,
          equal: "",
          rounded: "",
          class: e(t(c).btnBack),
          "prefix-icon": "arrow-right-fill"
        }, null, 8, ["color", "class"])], 2)], 2)
      }
    }
  }),
  oe = "_ContactsCardMobile_mhl8v_15",
  se = "_image_mhl8v_20",
  ae = "_top_mhl8v_26",
  ne = "_content_mhl8v_32",
  le = "_title_mhl8v_45",
  ce = "_address_mhl8v_52",
  ie = {
    ContactsCardMobile: oe,
    image: se,
    top: ae,
    content: ne,
    title: le,
    address: ce
  },
  re = {
    $style: ie
  },
  de = U(ee, [
    ["__cssModules", re]
  ]),
  ue = "Офисы продаж в",
  me = "Офисы продаж",
  _e = "На карте",
  pe = "Заказать консультацию",
  fe = "Консультация",
  ve = "в",
  Ce = W({
    __name: "ContactsMainHeader",
    emits: ["open-map-modal"],
    setup(s, {
      emit: y
    }) {
      const i = y,
        a = m(N.Medium),
        c = m(N.Xs),
        _ = m(!0),
        u = m(fe),
        p = m(F.Tertiary),
        h = m(!1),
        n = m(H.Clear),
        b = m(!0),
        O = m(H.Grey),
        {
          menuStore: L
        } = Bt(),
        {
          contactsInfo: B
        } = kt(),
        x = S(() => `tel:${L.headerMenu?.phone}`),
        z = S(() => L.headerMenu?.phone ? Tt(L.headerMenu.phone, {
          useAreaCode4: !!L.headerMenu?.four_number_in_city_code
        }) : ""),
        o = S(() => L.headerMenu?.phone),
        v = S(() => B?.email),
        R = S(() => B?.social_networks?.filter(T => T.icon !== null || T.icon_content !== "") ?? []),
        D = S(() => R.value?.length),
        V = S(() => !!(o.value || v.value || D.value));
      return q(T => {
        typeof T == "boolean" && T && (a.value = N.Large, c.value = N.Large, _.value = !1, u.value = pe, h.value = !0, n.value = H.Light, b.value = !1, O
          .value = H.Light)
      }, "isDesktop"), (T, j) => {
        const w = K,
          M = _t;
        return r(), C("div", {
          class: e(T.$style.ContactsMainHeader)
        }, [l(wt, {
          title: ue,
          "title-mobile": me,
          "title-mobile-two": ve,
          class: e("containerMobile")
        }), d("div", {
          class: e(T.$style.contacts)
        }, [d("div", {
          class: e(T.$style.buttons)
        }, [l(M, null, {
          default: f(() => [t(V) ? (r(), C("div", {
            key: 0,
            class: e(T.$style.buttonsLeft)
          }, [d("div", {
            class: e(T.$style.social)
          }, [t(o) ? (r(), I(w, {
            key: 0,
            to: t(x),
            color: t(p),
            theme: t(n),
            size: t(c),
            "full-width": t(_),
            border: t(h),
            "justify-between": t(b)
          }, {
            default: f(() => [E($(t(z)), 1)]),
            _: 1
          }, 8, ["to", "color", "theme", "size", "full-width", "border", "justify-between"])) : g("", !0), t(v) ? (r(), I(
          w, {
            key: 1,
            "full-width": t(_),
            to: `mailto:${t(B).email}`,
            color: t(p),
            size: t(c),
            theme: t(n),
            "justify-between": t(b),
            border: t(h)
          }, {
            default: f(() => [E($(t(B).email), 1)]),
            _: 1
          }, 8, ["full-width", "to", "color", "size", "theme", "justify-between", "border"])) : g("", !0)], 2), t(D) ? (r(), I(
            pt, {
              key: 0,
              list: t(R),
              size: t(a),
              color: t(F).Tertiary,
              theme: t(O)
            }, null, 8, ["list", "size", "color", "theme"])) : g("", !0)], 2)) : g("", !0)]),
          _: 1
        }), d("div", {
          class: e([T.$style.actionsRight, "containerMobile"])
        }, [l(P, {
          size: t(a),
          "full-width": t(_),
          "form-type": t(A).callback
        }, {
          default: f(() => [E($(t(u)), 1)]),
          _: 1
        }, 8, ["size", "full-width", "form-type"]), l(w, {
          color: t(F).Tertiary,
          size: t(a),
          "full-width": t(_),
          class: e(T.$style.mapButton),
          onClick: j[0] || (j[0] = k => i("open-map-modal"))
        }, {
          default: f(() => [E($(_e))]),
          _: 1
        }, 8, ["color", "size", "full-width", "class"])], 2)], 2)], 2)], 2)
      }
    }
  }),
  ye = "_ContactsMainHeader_irrx0_15",
  $e = "_buttons_irrx0_31",
  he = "_social_irrx0_46",
  Me = "_buttonsLeft_irrx0_60",
  ge = "_actionsRight_irrx0_74",
  be = "_mapButton_irrx0_81",
  ke = "_contacts_irrx0_91",
  Te = {
    ContactsMainHeader: ye,
    buttons: $e,
    social: he,
    buttonsLeft: Me,
    actionsRight: ge,
    mapButton: be,
    contacts: ke
  },
  Be = {
    $style: Te
  },
  we = U(Ce, [
    ["__cssModules", Be]
  ]),
  nt = "Записаться в офис",
  Se = "Записаться",
  Oe = "Закрыть",
  Le = W({
    __name: "ContactsMapDetail",
    props: {
      contact: {}
    },
    emits: ["close-map-detail"],
    setup(s, {
      emit: y
    }) {
      const i = s,
        a = y,
        c = m(nt),
        _ = S(() => i.contact.image || "/images/promo/promo-content.png");
      return q(u => {
        c.value = u ? nt : Se
      }, "isDesktop"), (u, p) => {
        const h = it,
          n = K,
          b = et;
        return r(), C("article", {
          class: e(u.$style.ContactsMapDetail)
        }, [l(n, {
          class: e(u.$style.close),
          size: t(N).Medium,
          theme: t(H).Grey,
          color: t(F).Tertiary,
          "aria-label": "Закрыть карточку офиса",
          equal: "",
          onClick: p[0] || (p[0] = O => a("close-map-detail"))
        }, {
          default: f(() => [l(h, {
            name: "close",
            class: e(u.$style.closeIcon),
            size: "custom"
          }, null, 8, ["class"])]),
          _: 1
        }, 8, ["class", "size", "theme", "color"]), d("div", {
          class: e(u.$style.contentWrapper)
        }, [d("div", {
          class: e(u.$style.imageContainer)
        }, [l(b, {
          alt: "Промо картинка",
          class: e(u.$style.image),
          image: t(_),
          sizes: "mobile:100vw tablet:50vw laptop:35vw desktop:35vw"
        }, null, 8, ["class", "image"])], 2), d("div", {
          class: e(u.$style.rightColumn)
        }, [d("div", {
          "data-scroll-lock-scrollable": "",
          class: e([u.$style.scrollbox, "custom-scrollbar"])
        }, [d("div", {
          class: e(u.$style.content)
        }, [l(ut, {
          contact: s.contact,
          mode: "map"
        }, null, 8, ["contact"])], 2)], 2), d("div", {
          class: e(u.$style.buttonsMobile)
        }, [l(P, {
          "full-width": "",
          "form-type": t(A).signUpOffice,
          "office-id": s.contact?.ref_id || "",
          "init-office-id": ""
        }, {
          default: f(() => [E($(t(c)), 1)]),
          _: 1
        }, 8, ["form-type", "office-id"]), l(n, {
          "full-width": "",
          color: t(F).Tertiary,
          onClick: p[1] || (p[1] = O => a("close-map-detail"))
        }, {
          default: f(() => [E($(Oe))]),
          _: 1
        }, 8, ["color"])], 2)], 2), d("div", {
          class: e(u.$style.buttons)
        }, [l(P, {
          "full-width": "",
          "form-type": t(A).signUpOffice,
          "office-id": s.contact?.ref_id || "",
          "init-office-id": ""
        }, {
          default: f(() => [E($(t(c)), 1)]),
          _: 1
        }, 8, ["form-type", "office-id"])], 2)], 2)], 2)
      }
    }
  }),
  Ee = "_ContactsMapDetail_f56of_15",
  De = "_imageContainer_f56of_34",
  Fe = "_image_f56of_34",
  xe = "_contentWrapper_f56of_63",
  Ie = "_rightColumn_f56of_82",
  ze = "_content_f56of_63",
  Ve = "_scrollbox_f56of_108",
  We = "_buttons_f56of_122",
  Ue = "_buttonsMobile_f56of_132",
  He = "_closeIcon_f56of_155",
  Re = "_close_f56of_155",
  Ne = {
    ContactsMapDetail: Ee,
    imageContainer: De,
    image: Fe,
    contentWrapper: xe,
    rightColumn: Ie,
    content: ze,
    scrollbox: Ve,
    buttons: We,
    buttonsMobile: Ue,
    closeIcon: He,
    close: Re
  },
  Pe = {
    $style: Ne
  },
  tt = U(Le, [
    ["__cssModules", Pe]
  ]),
  Ae = "Записаться в офис продаж",
  qe = W({
    __name: "ContactsMap",
    props: {
      contacts: {},
      isMapFullScreen: {
        type: Boolean,
        default: !1
      },
      isModal: {
        type: Boolean,
        default: !1
      },
      activeContact: {
        default: null
      }
    },
    emits: ["handleFullScreen", "close", "close-map-detail", "updateSelectedContact"],
    setup(s, {
      expose: y,
      emit: i
    }) {
      const a = s,
        c = i,
        _ = ot("map"),
        u = ot("mapDetail"),
        p = m(null),
        h = m(0),
        n = m(!1);

      function b(o) {
        const v = st(o);
        v && _.value?.handleFlyTo && J(() => {
          _.value?.handleFlyTo([v], [0, 0, 0, h.value])()
        })
      }

      function O(o) {
        p.value = o?.id ?? null;
        const v = !a.isModal;
        if (c("updateSelectedContact", o, v), !a.isMapFullScreen && !a.isModal) {
          o?.coords && b(o.coords), p.value = null;
          return
        }
        J(() => {
          h.value = u.value?.$el.clientWidth || 0
        }), o?.coords && b(o.coords), a.isModal && (n.value = !0)
      }

      function L(o) {
        if (!o?.coords || !_.value) return;
        const v = st(o.coords);
        v && _.value.handleFlyTo && _.value.handleFlyTo([v])()
      }
      const B = S(() => p.value === null ? null : a.contacts?.find(o => o.id === p.value) ?? null),
        x = S(() => ({
          icon: a.isMapFullScreen ? "full" : "fullscreen",
          text: a.isMapFullScreen ? "Свернуть карту" : "Раскрыть карту"
        }));

      function z() {
        p.value = null, n.value = !1, c("close-map-detail")
      }
      return rt(() => a.activeContact, async o => {
        o?.coords && (await J(), L(o))
      }), y({
        focusOnContact: L
      }), (o, v) => {
        const R = it,
          D = K;
        return r(), C("div", {
          class: e([o.$style.ContactsMap, a.isModal ? o.$style._isModal : ""])
        }, [l(St, {
          ref: "map",
          list: a.contacts,
          "disabled-tooltip-zoom": "",
          "default-zoom": 10,
          margin: [30, 30, 30, t(h)],
          class: e(o.$style.map),
          "is-contact-map": "",
          "is-animate-name": a.isMapFullScreen,
          onMarkerClick: O
        }, ft({
          _: 2
        }, [!a.isModal && a.isMapFullScreen ? {
          name: "aside",
          fn: f(() => [l(Y, {
            name: "fade",
            mode: "out-in"
          }, {
            default: f(() => [t(B) ? (r(), I(tt, {
              key: 0,
              ref: "mapDetail",
              contact: t(B),
              class: e(o.$style.contactDetail),
              onCloseMapDetail: z
            }, null, 8, ["contact", "class"])) : g("", !0)]),
            _: 1
          })]),
          key: "0"
        } : void 0]), 1032, ["list", "margin", "class", "is-animate-name"]), l(D, {
          equal: "",
          theme: t(H).Grey,
          color: t(F).Tertiary,
          class: e(o.$style.close),
          onClick: v[0] || (v[0] = V => c("close"))
        }, {
          default: f(() => [l(R, {
            name: "close",
            size: "medium"
          })]),
          _: 1
        }, 8, ["theme", "color", "class"]), d("div", {
          class: e(o.$style.office)
        }, [l(P, {
          color: t(F).Primary,
          "form-type": t(A).signUpOffice,
          "full-width": ""
        }, {
          default: f(() => [E($(Ae))]),
          _: 1
        }, 8, ["color", "form-type"])], 2), l(Y, {
          name: "fade",
          mode: "out-in"
        }, {
          default: f(() => [t(B) ? g("", !0) : (r(), I(D, {
            key: 0,
            "prefix-icon": t(x).icon,
            class: e([o.$style.button, o.$style._full]),
            color: t(F).Tertiary,
            theme: t(H).Grey,
            onClick: v[1] || (v[1] = V => c("handleFullScreen", !a.isMapFullScreen))
          }, {
            default: f(() => [E($(t(x).text), 1)]),
            _: 1
          }, 8, ["prefix-icon", "class", "color", "theme"]))]),
          _: 1
        }), l(Z, {
          "model-value": t(n),
          animation: "slide_bottom",
          align: "bottom",
          "onUpdate:modelValue": v[3] || (v[3] = V => n.value = !1)
        }, {
          default: f(() => [l(dt, {
            "swipe-close": "",
            "is-close": !1,
            onClose: v[2] || (v[2] = V => n.value = !1)
          }, {
            default: f(() => [d("div", {
              id: "my-modal-content",
              class: e(o.$style.modalContent)
            }, [t(B) ? (r(), I(tt, {
              key: 0,
              contact: t(B),
              onCloseMapDetail: z
            }, null, 8, ["contact"])) : g("", !0)], 2)]),
            _: 1
          })]),
          _: 1
        }, 8, ["model-value"])], 2)
      }
    }
  }),
  je = "_ContactsMap_1i1br_15",
  Ge = "_modal_1i1br_21",
  Xe = "__isModal_1i1br_24",
  Ke = "_close_1i1br_24",
  Je = "_button_1i1br_31",
  Qe = "_office_1i1br_34",
  Ye = "__full_1i1br_48",
  Ze = "_contactDetail_1i1br_53",
  to = "_map_1i1br_65",
  eo = "_modalContent_1i1br_70",
  oo = {
    ContactsMap: je,
    modal: Ge,
    _isModal: Xe,
    close: Ke,
    button: Je,
    office: Qe,
    _full: Ye,
    contactDetail: Ze,
    map: to,
    modalContent: eo
  },
  so = {
    $style: oo
  },
  lt = U(qe, [
    ["__cssModules", so]
  ]),
  ao = W({
    __name: "ContactsSelector",
    props: {
      ymaps3: {
        type: Boolean
      }
    },
    async setup(s) {
      let y, i;
      const a = m(null),
        c = m(null),
        _ = m(null),
        {
          $fetchData: u
        } = vt(),
        {
          data: p,
          error: h
        } = ([y, i] = Ct(() => yt("getOffices", async () => u.offices.getData())), y = await y, i(), y);
      h.value ? $t(h.value, "[getContacts/SSR]: SSR request error") : a.value = p.value;
      const n = X(),
        b = m(!1),
        O = m("listAndMap"),
        L = m(!0),
        B = m(!1),
        x = m(!1),
        z = m(null),
        o = ht({
          isVisible: ["map", "listAndMap"].includes(O.value),
          isFullscreen: O.value === "map",
          isLoadedOnce: !1
        }),
        v = S(() => ({
          [n._mapfull]: o.isFullscreen
        }));
      rt(() => o.isVisible, () => {
        o.isVisible && !o.isLoadedOnce && (o.isLoadedOnce = !0)
      }, {
        immediate: !0
      });

      function R(w) {
        o.isFullscreen = w;
        const M = "contactsWrapper",
          k = document.getElementById(M);
        if (k) {
          const G = Mt("30.8");
          k?.getBoundingClientRect().top < G + 10 && gt(M, G, !0)
        }
      }

      function D(w, M = !0) {
        z.value = w, !L.value && M && (b.value = !0)
      }

      function V() {
        b.value = !1, z.value = null
      }

      function T() {
        x.value = !0
      }

      function j(w) {
        _.value = w, w?.coords && o.isVisible && c.value && c.value.focusOnContact(w)
      }
      return q(w => {
        const M = w === "desktop";
        L.value = M, M && (B.value = O.value === "map" || O.value === "listAndMap"), B.value = !1
      }, "device"), (w, M) => (r(), C("div", {
        class: e(t(n).ContactsSelector)
      }, [d("div", {
        class: e([t(n).header, "container"])
      }, [l(we, {
        onOpenMapModal: T
      })], 2), d("div", {
        class: e(["container", [{
          "_no-padding": t(B) && !t(L)
        }]])
      }, [t(a)?.length ? (r(), C("div", {
        key: 0,
        id: "contactsWrapper",
        class: e(t(n).wrapper)
      }, [d("div", {
        ref: "listRef",
        class: e([t(n).list, t(v)])
      }, [(r(!0), C(Q, null, ct(t(a), (k, G) => (r(), C(Q, {
        key: `contact_${G}_${k.id}`
      }, [k ? (r(), I(te, {
        key: 0,
        id: `office_${k.id}`,
        class: e([t(n).card, t(n)._desktop]),
        contact: k,
        onUpdateSelectedContact: D,
        onHover: Oo => j(k)
      }, null, 8, ["id", "class", "contact", "onHover"])) : g("", !0), k ? (r(), I(de, {
        key: 1,
        id: `office_mobile_${k.id}`,
        class: e([t(n).card, t(n)._mobile]),
        contact: k,
        onUpdateSelectedContact: D
      }, null, 8, ["id", "class", "contact"])) : g("", !0)], 64))), 128))], 2), d("div", {
        class: e([t(n).aside, {
          [t(n)._visible]: t(o).isVisible
        }, {
          [t(n)._mapfull]: t(o).isFullscreen
        }])
      }, [l(Y, {
        name: "fade"
      }, {
        default: f(() => [t(o).isLoadedOnce ? (r(), I(lt, {
          key: 0,
          ref_key: "contactsMapRef",
          ref: c,
          class: e(t(n).map),
          "active-contact": t(_),
          contacts: t(a),
          "is-map-full-screen": t(o).isFullscreen,
          onHandleFullScreen: R,
          onUpdateSelectedContact: D,
          onCloseMapDetail: V
        }, null, 8, ["class", "active-contact", "contacts", "is-map-full-screen"])) : g("", !0)]),
        _: 1
      })], 2)], 2)) : g("", !0)], 2), l(Z, {
        "model-value": t(b),
        animation: "slide_bottom",
        align: "bottom",
        "onUpdate:modelValue": M[1] || (M[1] = k => b.value = !1)
      }, {
        default: f(() => [l(dt, {
          "swipe-close": "",
          "is-close": !1,
          "content-full-height": "",
          onClose: M[0] || (M[0] = k => b.value = !1)
        }, {
          default: f(() => [d("div", {
            id: "my-modal-content",
            class: e(t(n).modalContent)
          }, [l(tt, {
            contact: t(z),
            onCloseMapDetail: V
          }, null, 8, ["contact"])], 2)]),
          _: 1
        })]),
        _: 1
      }, 8, ["model-value"]), l(Z, {
        "model-value": t(x),
        "onUpdate:modelValue": M[3] || (M[3] = k => x.value = !1)
      }, {
        default: f(() => [l(lt, {
          class: e(t(n).map),
          "is-modal": !0,
          contacts: t(a),
          onUpdateSelectedContact: D,
          onClose: M[2] || (M[2] = k => x.value = !1)
        }, null, 8, ["class", "contacts"])]),
        _: 1
      }, 8, ["model-value"])], 2))
    }
  }),
  no = "_ContactsSelector_hrm4k_15",
  lo = "_title_hrm4k_19",
  co = "_wrapper_hrm4k_42",
  io = "__reload_hrm4k_59",
  ro = "_card_hrm4k_63",
  uo = "__desktop_hrm4k_63",
  mo = "__mobile_hrm4k_71",
  _o = "_listWrapper_hrm4k_80",
  po = "_contactsWrapper_hrm4k_89",
  fo = "_list_hrm4k_80",
  vo = "__mapfull_hrm4k_125",
  Co = "_aside_hrm4k_132",
  yo = "__visible_hrm4k_139",
  $o = "_map_hrm4k_157",
  ho = "_modalContent_hrm4k_173",
  Mo = {
    ContactsSelector: no,
    title: lo,
    wrapper: co,
    _reload: io,
    card: ro,
    _desktop: uo,
    _mobile: mo,
    listWrapper: _o,
    contactsWrapper: po,
    list: fo,
    _mapfull: vo,
    aside: Co,
    _visible: yo,
    map: $o,
    modalContent: ho
  },
  go = {
    $style: Mo
  },
  bo = U(ao, [
    ["__cssModules", go]
  ]),
  ko = "Контакты",
  To = W({
    __name: "index",
    setup(s) {
      return (y, i) => (r(), C("div", {
        class: e([y.$style.ContactsPage, "page"])
      }, [d("h1", {
        class: "visually-hidden"
      }, $(ko)), l(bo, {
        ymaps3: ""
      })], 2))
    }
  }),
  Bo = "_ContactsPage_1qov0_15",
  wo = {
    ContactsPage: Bo
  },
  So = {
    $style: wo
  },
  Cs = U(To, [
    ["__cssModules", So]
  ]);
export {
  Cs as
  default
};