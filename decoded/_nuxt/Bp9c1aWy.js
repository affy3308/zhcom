import {
  d as w,
  k as E,
  o as m,
  b as F,
  n as t,
  e as d,
  c as L,
  p as te,
  g as e,
  l as p,
  q as H,
  a as X,
  w as M,
  s as A,
  t as D,
  v as k,
  h as u,
  E as y,
  i as z,
  a3 as P,
  R as se,
  a0 as oe,
  aw as ae,
  z as ce,
  an as pe,
  m as J,
  f as O,
  ax as ue,
  a2 as me,
  ab as de,
  I as _e,
  H as ye,
  $ as ve,
  O as fe,
  J as $e,
  K as ge,
  L as Te,
  F as be,
  a1 as Fe,
  a4 as he,
  T as Me
} from "./DYg5hYBM.js";
import {
  u as ke
} from "./CjYzIRGL.js";
import Ce from "./DqLUb6vT.js";
import Be from "./CEhZRjgH.js";
import {
  D as we,
  C as ze
} from "./DNWIJ6Eg.js";
import {
  S as Le
} from "./CMKdtzIs.js";
import {
  L as Ee
} from "./DG7ezSbQ.js";
import {
  e as Se,
  C as Ve
} from "./C_kF9PTb.js";
import {
  u as Oe,
  a as De
} from "./DKZjhNTj.js";
import "./05mxoqqU.js";
import "./C2cQi9n_.js";
import "./CMrNC6Cf.js";
import "./BgjGhg8G.js";
import "./BNnbVc4E.js";
import "./BDPKx9dD.js";
import "./CoCZ-Ffj.js";
import "./CdAr2hZX.js";
import "./CpkD8FxF.js";
import "./BGn2ZPQ_.js";
import "./Sa9WaGrU.js";
import "./9svy7Ab5.js";
import "./CbqNsXiQ.js";
import "./FFb1ww2e.js";
import "./xajqwHTC.js";
import "./BCMz2uo3.js";
import "./CkhpGIdL.js";
import "./DrYileOp.js";
import "./RoJee7PC.js";
import "./CGr6UNLw.js";
import "./B6WKjoCW.js";
import "./CcBGes6l.js";
import "./DrhyrGKP.js";
import "./CCijRdYA.js";
import "./Buiez19i.js";
import "./BCBCw00c.js";
import "./ByLlojrO.js";
import "./ohxVmN6G.js"; /* empty css        */
import "./S6Jkq2uJ.js";
import "./Dac8SJv4.js";
import "./BSx5z1MT.js";
import "./1vIekQ_K.js";
import "./_k3euvtB.js";
import "./BP6h3vKQ.js";
import "./DUAkSe4l.js";
import "./CetFCjsH.js";
import "./B499eCia.js";
import "./B2Gox_-q.js";
import "./BMM3Vo6i.js";
import "./nuNBjvV0.js";
import "./CcqFabbn.js";
import "./CmqKJOCk.js";
import "./ypSbLUkJ.js";
import "./CPvxFMkp.js";
import "./BUFZ9Mmh.js";
import "./DFbZ7N5D.js";
import "./BkaYJT2R.js";
import "./BSLaN7Kk.js";
import "./C4ukvIDm.js";
import "./Li5BTTQl.js";
import "./D-WPymRQ.js";
import "./BBpftny1.js";
import "./CBzAmvCj.js";
import "./BYvkOuQo.js";
const Q = "Войдите или зарегистрируйтесь, чтобы",
  Ae = "Войдите<br> или зарегистрируйтесь,<br> чтобы",
  Z = "не потерять избранное",
  Ie = "Войти в личный кабинет",
  Pe = w({
    __name: "FavoritesCabinetBanner",
    setup(f) {
      const i = k(!1),
        o = k("desktop"),
        n = u(() => i.value ? y.Medium : y.Large),
        l = u(() => `/images/favorites/favorites_banner_${o.value}.png`);
      return E(a => {
        i.value = !a
      }, "isDesktop"), E(a => {
        o.value = a
      }, "device"), (a, _) => {
        const c = te,
          $ = H;
        return m(), F("div", {
          class: t(a.$style.FavoritesCabinetBanner)
        }, [d("div", {
          class: t(a.$style.background)
        }, [(m(), L(c, {
          key: e(o),
          class: t(a.$style.image),
          sizes: "mobile:100vw tablet:100vw laptop:1360px desktop:1360px",
          image: e(l),
          alt: Q + Z,
          "no-preview": ""
        }, null, 8, ["class", "image", "alt"]))], 2), d("div", {
          class: t(a.$style.titleBlock)
        }, [d("span", {
          class: t([a.$style.title, a.$style._first, a.$style._desktop]),
          innerHTML: Q
        }, null, 2), d("span", {
          class: t([a.$style.title, a.$style._first, a.$style._mobile]),
          innerHTML: Ae
        }, null, 2), d("span", {
          class: t([a.$style.title, a.$style._second]),
          innerHTML: Z
        }, null, 2)], 2), p($, {
          class: t(a.$style.button),
          color: e(X).Tertiary,
          size: e(n)
        }, {
          default: M(() => [A(D(Ie))]),
          _: 1
        }, 8, ["class", "color", "size"])], 2)
      }
    }
  }),
  He = "_FavoritesCabinetBanner_1y9am_15",
  Re = "_background_1y9am_35",
  je = "_image_1y9am_41",
  Ne = "_titleBlock_1y9am_50",
  We = "_title_1y9am_50",
  Ue = "__first_1y9am_68",
  Xe = "__second_1y9am_71",
  qe = "__mobile_1y9am_75",
  Ke = "__desktop_1y9am_87",
  Ye = "_button_1y9am_95",
  Ge = {
    FavoritesCabinetBanner: He,
    background: Re,
    image: je,
    titleBlock: Ne,
    title: We,
    _first: Ue,
    _second: Xe,
    _mobile: qe,
    _desktop: Ke,
    button: Ye
  },
  Je = {
    $style: Ge
  },
  Qe = z(Pe, [
    ["__cssModules", Je]
  ]),
  Ze = "Скопировать ссылку",
  xe = "Ссылка скопирована",
  et = "Скачать PDF",
  tt = w({
    __name: "FavoritesHeaderBtn",
    props: {
      clearText: {
        default: ""
      },
      size: {
        default: y.Large
      },
      color: {
        default: X.Tertiary
      },
      theme: {
        default: se.Light
      },
      type: {
        default: P.Flat
      }
    },
    emits: ["openModal"],
    setup(f, {
      emit: i
    }) {
      const o = f,
        n = i,
        l = oe(),
        a = ae(),
        _ = ce("siteDomain") || "",
        c = u(() => {
          const $ = l.location?.slug,
            v = $ ? `/${$}` : "";
          return `${_}/pdf${v}/favorites/print/?format=a4&landscape=0&ids=${a.favoritesIdsCsv}&type=${o.type}&city=${l.cityId}&waitUntil=5`
        });
      return ($, v) => {
        const h = H;
        return m(), F("div", {
          class: t($.$style.FavoritesHeaderBtn)
        }, [p(we, {
          size: o.size,
          color: o.color,
          theme: o.theme,
          "size-icon": e(y).Medium,
          type: "button",
          text: et,
          link: e(c)
        }, null, 8, ["size", "color", "theme", "size-icon", "link"]), p(ze, {
          size: o.size,
          color: o.color,
          theme: o.theme,
          "size-icon": e(y).Medium,
          type: "button",
          text: Ze,
          "text-copied": xe,
          link: e(c)
        }, null, 8, ["size", "color", "theme", "size-icon", "link"]), p(h, {
          class: t($.$style.clear),
          color: o.color,
          size: o.size,
          theme: o.theme,
          onClick: v[0] || (v[0] = S => n("openModal", !0))
        }, {
          default: M(() => [A(D(o.clearText), 1)]),
          _: 1
        }, 8, ["class", "color", "size", "theme"])], 2)
      }
    }
  }),
  st = "_FavoritesHeaderBtn_3pwvx_15",
  ot = "_clear_3pwvx_27",
  at = {
    FavoritesHeaderBtn: st,
    clear: ot
  },
  lt = {
    $style: at
  },
  q = z(tt, [
    ["__cssModules", lt]
  ]),
  nt = w({
    __name: "FavoritesFilter",
    props: {
      clearText: {
        default: ""
      },
      state: {}
    },
    emits: ["change", "openModal"],
    setup(f, {
      emit: i
    }) {
      const o = f,
        n = i,
        l = k(!1);

      function a(s) {
        n("change", s)
      }

      function _(s) {
        const T = o.state.values.type,
          C = s?.value ?? s?.id ?? s,
          V = T?.value ?? T?.id ?? T;
        C !== V && n("change", {
          type: s,
          project: []
        })
      }
      E(s => {
        l.value = s === "desktop"
      }, "device");
      const c = u(() => l.value ? y.Large : y.Medium),
        $ = u(() => l.value ? y.Large : y.Small),
        v = u(() => o.state.specs?.type?.length > 1),
        h = u(() => ({
          modelValue: o.state.values.type,
          specs: o.state.specs?.type,
          facets: o.state.facets.type,
          theme: "light",
          color: "primary"
        })),
        S = u(() => ({
          ...h.value,
          size: "medium",
          type: "segment",
          border: !0
        })),
        g = u(() => ({
          ...h.value,
          size: c.value,
          mobileModal: !0,
          resetLabel: "",
          label: "Тип недвижимости",
          modalParams: {
            title: "Выберите тип недвижимости",
            swipeClose: !0,
            isClose: !1,
            sizeOption: $.value,
            animation: "slide_bottom",
            isCloseFooter: !0,
            align: "bottom"
          }
        }));
      return (s, T) => {
        const C = Ce,
          V = Be,
          R = pe;
        return m(), F("div", {
          class: t(s.$style.FavoritesFilter)
        }, [d("div", {
          class: t(s.$style.wrapperFilter)
        }, [d("div", {
          class: t(s.$style.right)
        }, [p(R, null, {
          default: M(() => [e(v) ? (m(), L(C, J({
            key: 0,
            class: s.$style.tabs
          }, e(S), {
            "onUpdate:modelValue": _
          }), null, 16, ["class"])) : O("", !0), e(v) ? (m(), L(V, J({
            key: 1,
            class: s.$style.selectType
          }, e(g), {
            "onUpdate:modelValue": _
          }), null, 16, ["class"])) : O("", !0)]),
          _: 1
        }), p(V, {
          name: "project",
          label: "Проект",
          class: t(s.$style.selectProject),
          multiple: "",
          placeholder: "Все проекты",
          "dropdown-width": "24.4rem",
          "mobile-modal": "",
          "reset-label": "Все проекты",
          facets: f.state.facets?.project,
          specs: f.state.specs?.project,
          "model-value": f.state.values?.project,
          "modal-params": {
            title: "Выберите проект",
            swipeClose: !0,
            isClose: !1,
            sizeOption: e($),
            animation: "slide_bottom",
            isCloseFooter: !0,
            align: "bottom"
          },
          "hide-filtered": "",
          "onUpdate:modelValue": T[0] || (T[0] = I => a(I))
        }, null, 8, ["class", "facets", "specs", "model-value", "modal-params"])], 2), d("div", {
          class: t(s.$style.adaptiveBtnWrapper)
        }, [p(q, {
          "clear-text": o.clearText,
          size: e(y).Large,
          class: t(s.$style.adaptiveBtn),
          onOpenModal: T[1] || (T[1] = I => n("openModal", !0))
        }, null, 8, ["clear-text", "size", "class"])], 2)], 2)], 2)
      }
    }
  }),
  rt = "_FavoritesFilter_1gmac_15",
  it = "_wrapperFilter_1gmac_26",
  ct = "_tabs_1gmac_34",
  pt = "_selectType_1gmac_39",
  ut = "_selectAdaptiveType_1gmac_54",
  mt = "_adaptiveBtnWrapper_1gmac_64",
  dt = "_adaptiveBtn_1gmac_64",
  _t = "_selectProject_1gmac_88",
  yt = "_right_1gmac_98",
  vt = {
    FavoritesFilter: rt,
    wrapperFilter: it,
    tabs: ct,
    selectType: pt,
    selectAdaptiveType: ut,
    adaptiveBtnWrapper: mt,
    adaptiveBtn: dt,
    selectProject: _t,
    right: yt
  },
  ft = {
    $style: vt
  },
  $t = z(nt, [
    ["__cssModules", ft]
  ]),
  gt = "Избранное в",
  Tt = "Избранное",
  bt = "в",
  Ft = w({
    __name: "FavoritesHeader",
    props: {
      clearText: {},
      isCompare: {
        type: Boolean
      },
      state: {}
    },
    emits: ["update:isCompare", "clear", "clear-open", "change"],
    setup(f, {
      emit: i
    }) {
      const o = f,
        n = i;
      return (l, a) => (m(), F("div", {
        class: t([l.$style.FavoritesHeader, "container"])
      }, [d("div", {
        class: t(l.$style.wrapper)
      }, [p(Le, {
        class: t(l.$style.title),
        title: gt,
        "title-mobile": Tt,
        "title-mobile-two": bt,
        size: e(y).Medium,
        "has-padding": !1
      }, null, 8, ["class", "size"]), f.state.results?.length ? (m(), F("div", {
        key: 0,
        class: t(l.$style.filter)
      }, [p($t, {
        state: o.state,
        "clear-text": o.clearText,
        onOpenModal: a[0] || (a[0] = _ => n("clear-open", _)),
        onChange: a[1] || (a[1] = _ => n("change", _))
      }, null, 8, ["state", "clear-text"]), p(q, {
        "clear-text": o.clearText,
        class: t(l.$style.headerBtn),
        size: e(y).Large,
        type: o.state.values.type,
        onOpenModal: a[2] || (a[2] = _ => n("clear-open", _))
      }, null, 8, ["clear-text", "class", "size", "type"])], 2)) : O("", !0)], 2)], 2))
    }
  }),
  ht = "_FavoritesHeader_7k7lw_16",
  Mt = "_headerBtn_7k7lw_16",
  kt = "_wrapper_7k7lw_22",
  Ct = "_title_7k7lw_28",
  Bt = "_filter_7k7lw_37",
  wt = {
    FavoritesHeader: ht,
    headerBtn: Mt,
    wrapper: kt,
    title: Ct,
    filter: Bt
  },
  zt = {
    $style: wt
  },
  Lt = z(Ft, [
    ["__cssModules", zt]
  ]),
  Et = ["innerHTML"],
  St = ["innerHTML"],
  Vt = ["innerHTML"],
  Ot = w({
    __name: "FavoritesEmpty",
    props: {
      title: {
        default: "В избранном пока пусто"
      },
      description: {
        default: "Сохраняйте понравившиеся лоты, чтобы сравнить<br> их между собой и выбрать идеальный вариант"
      },
      descriptionMobile: {
        default: "Сохраняйте понравившиеся лоты,<br> чтобы сравнить их между собой и выбрать<br> идеальный вариант"
      },
      buttonText: {
        default: "Выбрать квартиру"
      }
    },
    setup(f) {
      const i = f,
        o = ue(),
        n = k(!1),
        l = k(!1),
        a = u(() => !!n.value),
        _ = u(() => l.value ? y.Medium : y.Large);
      return E(c => {
        n.value = !!c
      }, "isMobile"), E(c => {
        l.value = !c
      }, "isDesktop"), (c, $) => {
        const v = te,
          h = H;
        return m(), F("div", {
          class: t(c.$style.FavoritesEmpty)
        }, [p(v, {
          class: t(c.$style.image),
          image: "/images/favorites/favorites_empty.png",
          width: 160,
          height: 160,
          alt: i.title,
          "no-lazy": "",
          "no-preview": ""
        }, null, 8, ["class", "alt"]), d("div", {
          class: t(c.$style.content)
        }, [d("div", {
          class: t(c.$style.title),
          innerHTML: i.title
        }, null, 10, Et), d("div", {
          class: t([c.$style.description, c.$style._desktop]),
          innerHTML: i.description
        }, null, 10, St), d("div", {
          class: t([c.$style.description, c.$style._mobile]),
          innerHTML: i.descriptionMobile
        }, null, 10, Vt)], 2), p(h, {
          class: t(c.$style.button),
          to: e(o).flats.value,
          size: e(_),
          "full-width": e(a)
        }, {
          default: M(() => [A(D(i.buttonText), 1)]),
          _: 1
        }, 8, ["class", "to", "size", "full-width"])], 2)
      }
    }
  }),
  Dt = "_FavoritesEmpty_2lk7a_15",
  At = "_image_2lk7a_29",
  It = "_content_2lk7a_40",
  Pt = "_title_2lk7a_45",
  Ht = "_description_2lk7a_69",
  Rt = "__mobile_2lk7a_77",
  jt = "__desktop_2lk7a_90",
  Nt = "_button_2lk7a_98",
  Wt = {
    FavoritesEmpty: Dt,
    image: At,
    content: It,
    title: Pt,
    description: Ht,
    _mobile: Rt,
    _desktop: jt,
    button: Nt
  },
  Ut = {
    $style: Wt
  },
  Xt = z(Ot, [
    ["__cssModules", Ut]
  ]),
  qt = "Отменить",
  Kt = "Да, очистить",
  Yt = w({
    __name: "ClearModal",
    props: {
      modelValue: {
        type: Boolean,
        default: !1
      },
      headerText: {
        default: "Вы действительно хотите  очистить избранное?"
      },
      footerText: {
        default: "Все избранные лоты будут безвозвратно удалены"
      }
    },
    emits: ["update:modelValue", "confirm"],
    setup(f, {
      emit: i
    }) {
      const o = f,
        n = i,
        l = k(!1),
        a = k(y.Large),
        _ = u(() => l.value ? "bottom" : "center"),
        c = u(() => l.value ? "slide_bottom" : "scale"),
        $ = u(() => l.value),
        v = u(() => !l.value);

      function h() {
        n("update:modelValue", !1)
      }

      function S() {
        n("confirm"), n("update:modelValue", !1)
      }
      return E(g => {
        l.value = g !== "desktop", a.value = g === "mobile" ? y.Medium : y.Large
      }, "device"), (g, s) => {
        const T = H;
        return m(), F("div", {
          class: t(g.$style.ClearModal)
        }, [p(me, {
          "model-value": o.modelValue,
          align: e(_),
          animation: e(c),
          "onUpdate:modelValue": s[1] || (s[1] = C => n("update:modelValue", C))
        }, {
          default: M(() => [p(de, {
            "swipe-close": e($),
            "is-close": !1,
            "is-dialog": !e(l),
            onClose: s[0] || (s[0] = C => n("update:modelValue", !1))
          }, {
            floating: M(() => [p(Ve, {
              class: t(g.$style.closeBtn),
              onClick: h
            }, null, 8, ["class"])]),
            default: M(() => [d("div", {
              class: t(g.$style.clearModalWrapper)
            }, [p(Se, {
              title: o.headerText,
              description: o.footerText,
              "is-close": e(v),
              class: t(g.$style.header),
              "title-width": !1
            }, null, 8, ["title", "description", "is-close", "class"]), d("div", {
              class: t(g.$style.clearModalFooter)
            }, [p(T, {
              size: e(a),
              class: t(g.$style.footerBtn),
              "full-width": e(l),
              onClick: h
            }, {
              default: M(() => [A(D(qt))]),
              _: 1
            }, 8, ["size", "class", "full-width"]), p(T, {
              size: e(a),
              color: "tertiary",
              class: t(g.$style.footerBtn),
              "full-width": e(l),
              onClick: S
            }, {
              default: M(() => [A(D(Kt))]),
              _: 1
            }, 8, ["size", "class", "full-width"])], 2)], 2)]),
            _: 1
          }, 8, ["swipe-close", "is-dialog"])]),
          _: 1
        }, 8, ["model-value", "align", "animation"])], 2)
      }
    }
  }),
  Gt = "_clearModalWrapper_1jodc_15",
  Jt = "_closeBtn_1jodc_26",
  Qt = "_clearModalFooter_1jodc_37",
  Zt = "_footerBtn_1jodc_56",
  xt = {
    clearModalWrapper: Gt,
    closeBtn: Jt,
    clearModalFooter: Qt,
    footerBtn: Zt
  },
  es = {
    $style: xt
  },
  ts = z(Yt, [
    ["__cssModules", es]
  ]),
  ss = {
    class: "container"
  },
  x = "Очистить всё",
  ee = 12,
  os = !1,
  as = !1,
  ls = w({
    __name: "Favorites",
    async setup(f) {
      let i, o;
      const {
        $fetchData: n
      } = _e(), l = ye(), a = ve(), _ = k(l.fullPath.includes("compare")), {
        menuStore: c
      } = ke(), $ = ae(), v = k(!1), h = k(!1), S = oe(), g = {
        limit: ee,
        project: [],
        type: P.Flat
      }, {
        state: s,
        onValuesChanged: T,
        onReset: C,
        onAppendResults: V
      } = Oe(g, n.favorites, os, as, ee, !1, ["city"]), {
        fetchDataFromServer: R,
        prepareStates: I
      } = De(g, n.favorites), K = u(() => {
        const r = s.facets?.type;
        return Array.isArray(r) ? r : r?.choices && Array.isArray(r.choices) ? r.choices : []
      });
      fe(() => [S.cityId, K.value], ([r, b]) => {
        if (!r || !b.length) return;
        const U = s.values.type;
        if (!b.includes(U)) {
          const B = b[0];
          T({
            ...s.values,
            project: [],
            type: B
          }, 0), a.replace({
            query: {
              ...l.query,
              type: B
            }
          })
        }
      }, {
        immediate: !0
      });
      const le = u(() => `getFavorites:${l.fullPath}`),
        {
          data: j,
          error: Y
        } = ([i, o] = $e(async () => ge(le, async () => {
          const [r] = await Promise.all([R()]);
          return {
            favoritesData: r
          }
        }, "$Sa3n8MFURi")), i = await i, o(), i);
      Y.value ? Te(Y.value, "[fetchFavoritesData/SSR] SSR request error") : j.value?.favoritesData?.facetsRes && j.value?.favoritesData?.specsRes && I(s, j
        .value.favoritesData);
      const ne = u(() => c.headerMenu?.personal_account_btn_link || ""),
        re = u(() => s.values.type === P.Parking || s.values.type === P.Storage ? "LIST" : "CARDS"),
        N = u(() => s.flags.isReloading),
        W = u(() => {
          const r = K.value;
          if (!r.length) return !1;
          const b = s.values.type;
          return !r.includes(b)
        });

      function G() {
        $.clearFavorites(), setTimeout(C, 100)
      }
      async function ie(r) {
        T(r);
        const b = s.values.type;
        a.replace({
          query: {
            ...l.query,
            type: b
          }
        })
      }
      return E(r => {
        h.value = !!r
      }, "isDesktop"), (r, b) => {
        const U = he;
        return m(), F("div", {
          class: t(r.$style.Favorites)
        }, [p(Lt, {
          "is-compare": e(_),
          state: e(s),
          "clear-text": x,
          onClear: G,
          onClearOpen: b[0] || (b[0] = B => v.value = B),
          onChange: ie
        }, null, 8, ["is-compare", "state"]), d("div", {
          class: t(r.$style.content)
        }, [d("div", ss, [e(s).results.length > 0 || e(N) || e(W) ? (m(), F(be, {
          key: 0
        }, [e(_) ? O("", !0) : (m(), F("div", {
          key: 0,
          class: t(r.$style.favorites)
        }, [e(N) || e(W) ? O("", !0) : (m(), L(q, {
          key: 0,
          class: t(r.$style.buttons),
          "clear-text": x,
          type: e(s).values.type,
          color: e(X).Tertiary,
          size: e(y).Medium,
          theme: e(se).Grey,
          onOpenModal: b[1] || (b[1] = B => v.value = B)
        }, null, 8, ["class", "type", "color", "size", "theme"])), e(ne) ? (m(), L(Qe, {
          key: 1,
          class: t(r.$style.banner)
        }, null, 8, ["class"])) : O("", !0), p(Fe, {
          name: "fade",
          mode: "out-in"
        }, {
          default: M(() => [e(N) || e(W) ? (m(), F("div", {
            key: 0,
            class: t([r.$style.main, r.$style.loader])
          }, [p(U)], 2)) : (m(), L(Ee, {
            key: 1,
            items: e(s).results,
            loading: e(s).flags.isReloading,
            "has-next": e(s).pageInfo.hasNext,
            "current-view": e(re),
            "page-type": e(s).values.type,
            type: e(s).values.type,
            "is-favorites": "",
            onAppend: e(V)
          }, null, 8, ["items", "loading", "has-next", "current-view", "page-type", "type", "onAppend"]))]),
          _: 1
        })], 2))], 64)) : (m(), L(Xt, {
          key: 1,
          class: t(r.$style.empty)
        }, null, 8, ["class"]))])], 2), p(ts, {
          modelValue: e(v),
          "onUpdate:modelValue": b[2] || (b[2] = B => Me(v) ? v.value = B : null),
          onConfirm: G
        }, null, 8, ["modelValue"])], 2)
      }
    }
  }),
  ns = "_favorites_131af_15",
  rs = "_empty_131af_16",
  is = "_banner_131af_30",
  cs = "_buttons_131af_39",
  ps = "_content_131af_50",
  us = "_compare_131af_60",
  ms = "_loader_131af_73",
  ds = {
    favorites: ns,
    empty: rs,
    banner: is,
    buttons: cs,
    content: ps,
    compare: us,
    loader: ms
  },
  _s = {
    $style: ds
  },
  ys = z(ls, [
    ["__cssModules", _s]
  ]),
  vs = "Избранное",
  fs = w({
    __name: "index",
    setup(f) {
      return (i, o) => {
        const n = ys;
        return m(), F("div", {
          class: t([i.$style.FavoritesPage, "page"])
        }, [d("h1", {
          class: "visually-hidden"
        }, D(vs)), d("div", {
          class: t(i.$style.wrapper)
        }, [p(n)], 2)], 2)
      }
    }
  }),
  $s = "_wrapper_1n8k2_15",
  gs = {
    wrapper: $s
  },
  Ts = {
    $style: gs
  },
  So = z(fs, [
    ["__cssModules", Ts]
  ]);
export {
  So as
  default
};