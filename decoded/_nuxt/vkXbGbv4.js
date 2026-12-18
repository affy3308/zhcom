import {
  A as l
} from "./COLPv8E4.js";
import {
  P as h,
  F as d
} from "./6sh_ssmL.js";
import {
  P as s
} from "./B1DUrTo9.js";
import i from "./DD99Eqqq.js";
import {
  C as u
} from "./BGASuuYU.js";
import e from "./mQ6H4b5o.js";
import z from "./CEhZRjgH.js";
import {
  d as M,
  v as S,
  E as c,
  k as j,
  o as x,
  c as A,
  w as C,
  l as E,
  g as t,
  m as P,
  r as R,
  h as W,
  i as D
} from "./DYg5hYBM.js";
import {
  a as K
} from "./CDL1m2HR.js";
const V = [{
    name: "project",
    component: h,
    props: {
      label: "Проект и дом",
      dropdownWidth: "24.4rem",
      infoTooltip: {
        text: "Чтобы смотреть шахматку <br> по другому проекту, вернитесь <br>на предыдущий шаг",
        buttonText: "К выбору проектов"
      }
    }
  }, {
    name: "price",
    component: s,
    props: {
      label: "Стоимость, млн ₽",
      priceKey: "effective_price"
    }
  }, {
    name: "custom_rooms",
    component: i
  }, {
    name: "area",
    component: l,
    props: {
      label: "Площадь, м²"
    }
  }, {
    name: "floor",
    component: d,
    props: {
      label: "Этаж"
    }
  }],
  I = [{
    name: "project",
    component: h,
    props: {
      label: "Проект и дом"
    }
  }, {
    name: "completion_year",
    component: u,
    props: {
      label: "Срок сдачи"
    }
  }, {
    name: "district_format",
    component: e,
    props: {
      label: "Формат дома",
      name: "district_format",
      hasLabel: !0
    }
  }, {
    name: "dopolnitelnoepreimushchestvo",
    component: e,
    props: {
      label: "",
      name: "tags",
      nameTags: "dopolnitelnoepreimushchestvo",
      hasLabel: !0
    }
  }],
  O = [{
    name: "faster_advantages",
    component: e,
    props: {
      label: "",
      name: "tags",
      nameTags: "faster_advantages"
    }
  }, {
    name: "price",
    component: s,
    props: {
      label: "Стоимость, млн ₽",
      isModal: !0,
      priceKey: "effective_price"
    }
  }, {
    name: "custom_rooms",
    component: i,
    props: {
      isModal: !0
    }
  }, {
    name: "area",
    component: l,
    props: {
      label: "Площадь, м²"
    }
  }, {
    name: "floor",
    component: d,
    props: {
      label: "Этаж",
      isExtended: !0
    }
  }, {
    name: "project",
    component: h,
    props: {
      label: "Проект и дом",
      isModal: !0
    }
  }, {
    name: "completion_year",
    component: u,
    props: {
      label: "Срок сдачи",
      isModal: !0,
      arrowRight: !0
    }
  }, {
    name: "district_format",
    component: e,
    props: {
      label: "Формат дома",
      name: "district_format",
      hasLabel: !0
    }
  }, {
    name: "dopolnitelnoepreimushchestvo",
    component: e,
    props: {
      label: "Преимущества дома",
      name: "tags",
      nameTags: "dopolnitelnoepreimushchestvo",
      hasLabel: !0
    }
  }, {
    name: "finishing",
    component: e,
    props: {
      label: "Отделка",
      name: "finishing",
      nameTags: "finishing",
      hasLabel: !0,
      isRawTags: !0
    }
  }, {
    name: "ceiling_height",
    component: e,
    props: {
      label: "Высота потолков, м",
      name: "ceiling_height",
      hasLabel: !0
    }
  }, {
    name: "promo",
    component: e,
    props: {
      label: "Акции",
      name: "promo",
      hasLabel: !0,
      additional: [{
        label: "",
        name: "has_superdiscount",
        prefixIcon: "lightning",
        special: !0
      }]
    }
  }, {
    name: "funktsionalnaiazona",
    component: e,
    props: {
      label: "Планировка",
      name: "tags",
      nameTags: "funktsionalnaiazona",
      hasLabel: !0
    }
  }, {
    name: "preimushchestvakvartiry",
    component: e,
    props: {
      label: "Преимущества",
      name: "tags",
      nameTags: "preimushchestvakvartiry",
      hasLabel: !0
    }
  }, {
    name: "vidizokna",
    component: e,
    props: {
      label: "",
      name: "tags",
      nameTags: "vidizokna",
      hasLabel: !0
    }
  }],
  $ = M({
    __name: "BuildingFilter",
    props: {
      disabled: {
        type: Boolean,
        default: !1
      },
      specs: {},
      facets: {},
      values: {},
      name: {},
      count: {},
      fullWidth: {
        type: Boolean,
        default: !1
      },
      isDropdown: {
        type: Boolean
      },
      isModal: {
        type: Boolean
      },
      isAdaptive: {
        type: Boolean
      },
      isExtended: {
        type: Boolean
      },
      hasLabel: {
        type: Boolean,
        default: !1
      },
      label: {
        default: "Дом"
      },
      infoTooltip: {},
      value: {},
      placeholder: {
        default: "Любой"
      },
      resetLabel: {},
      dropdownWidth: {},
      dropdownHeight: {},
      size: {},
      loading: {
        type: Boolean
      },
      multiple: {
        type: Boolean
      },
      theme: {},
      bgColor: {},
      fullWidthWrapper: {
        type: Boolean
      },
      arrowRight: {
        type: Boolean
      },
      isOnlyApply: {
        type: Boolean
      },
      closeOnSelect: {
        type: Boolean
      },
      isButtonApplySelect: {
        type: Boolean
      }
    },
    emits: ["change", "close"],
    setup(L, {
      emit: k
    }) {
      const a = L,
        b = k,
        {
          getComponent: T,
          getAttrs: B,
          classList: w
        } = K(a, ""),
        g = S(c.Medium),
        F = W(() => {
          const n = Array.isArray(a.values?.project) ? a.values.project : [],
            o = Array.isArray(a.specs?.project) ? a.specs.project : [];
          if (!n.length || !o.length) return [];
          const p = new Map;
          return n.forEach(r => {
            (o.find(m => m?.value === r)?.buildings ?? []).forEach(m => p.set(String(m.value), m))
          }), Array.from(p.values())
        });
      return j(n => {
        g.value = n === "mobile" ? c.Xs : c.Medium
      }, "device"), (n, o) => {
        const p = z;
        return x(), A(R(t(T)), P(t(B), {
          class: [n.$style.CompletionYearFilter, t(w)]
        }), {
          default: C(() => [E(p, {
            name: "building",
            placeholder: a.placeholder,
            "reset-label": "Любой",
            label: a.label,
            disabled: a.loading || a.disabled,
            "mobile-modal": a.isModal || a.isAdaptive,
            "model-value": a.values?.building,
            specs: t(F),
            multiple: "",
            facets: a.facets?.building,
            "dropdown-width": a.dropdownWidth,
            "modal-params": {
              title: a.label,
              isBack: !0,
              isFooter: !0,
              isRightTitle: !0,
              sizeOption: t(g)
            },
            "padding-size": t(c).Xs,
            "arrow-right": a.isModal || a.isAdaptive,
            "onUpdate:modelValue": o[0] || (o[0] = r => b("change", r)),
            onClose: o[1] || (o[1] = r => b("close", !1))
          }, null, 8, ["placeholder", "label", "disabled", "mobile-modal", "model-value", "specs", "facets", "dropdown-width", "modal-params",
            "padding-size", "arrow-right"
          ])]),
          _: 1
        }, 16, ["class"])
      }
    }
  }),
  q = "_BuildingFilter_1qpud_15",
  H = {
    BuildingFilter: q
  },
  N = {
    $style: H
  },
  f = D($, [
    ["__cssModules", N]
  ]),
  X = [{
    name: "price",
    component: s,
    props: {
      label: "Стоимость, млн ₽",
      isModal: !0,
      priceKey: "effective_price"
    }
  }, {
    name: "rooms",
    component: i,
    props: {
      isModal: !0
    }
  }, {
    name: "area",
    component: l,
    props: {
      label: "Площадь, м²"
    }
  }, {
    name: "floor",
    component: d,
    props: {
      label: "Этаж",
      isExtended: !0
    }
  }, {
    name: "building",
    component: f,
    props: {
      label: "Дом",
      isModal: !0
    }
  }, {
    name: "completion_year",
    component: u,
    props: {
      label: "Срок сдачи",
      isModal: !0,
      isAdaptive: !0
    }
  }, {
    name: "district_format",
    component: e,
    props: {
      label: "Формат дома",
      name: "district_format",
      hasLabel: !0
    }
  }, {
    name: "dopolnitelnoepreimushchestvo",
    component: e,
    props: {
      label: "Преимущества дома",
      name: "tags",
      nameTags: "dopolnitelnoepreimushchestvo",
      hasLabel: !0
    }
  }, {
    name: "finishing",
    component: e,
    props: {
      label: "Отделка",
      name: "finishing",
      nameTags: "finishing",
      hasLabel: !0,
      isRawTags: !0
    }
  }, {
    name: "ceiling_height",
    component: e,
    props: {
      label: "Высота потолков, м",
      name: "ceiling_height",
      hasLabel: !0
    }
  }, {
    name: "promo",
    component: e,
    props: {
      label: "Акции",
      name: "promo",
      hasLabel: !0,
      additional: [{
        label: "",
        name: "has_superdiscount",
        prefixIcon: "lightning",
        special: !0
      }]
    }
  }, {
    name: "funktsionalnaiazona",
    component: e,
    props: {
      label: "Планировка",
      name: "tags",
      nameTags: "funktsionalnaiazona",
      hasLabel: !0
    }
  }, {
    name: "preimushchestvakvartiry",
    component: e,
    props: {
      label: "Преимущества",
      name: "tags",
      nameTags: "preimushchestvakvartiry",
      hasLabel: !0
    }
  }, {
    name: "vidizokna",
    component: e,
    props: {
      label: "",
      name: "tags",
      nameTags: "vidizokna",
      hasLabel: !0
    }
  }],
  Y = [{
    name: "building",
    component: f,
    props: {
      label: "Дом"
    }
  }, {
    name: "completion_year",
    component: u,
    props: {
      label: "Срок сдачи"
    }
  }, {
    name: "district_format",
    component: e,
    props: {
      label: "Формат дома",
      name: "district_format",
      hasLabel: !0
    }
  }, {
    name: "dopolnitelnoepreimushchestvo",
    component: e,
    props: {
      label: "",
      name: "tags",
      nameTags: "dopolnitelnoepreimushchestvo",
      hasLabel: !0
    }
  }],
  v = [{
    name: "custom_rooms",
    component: i
  }, {
    name: "area",
    component: l,
    props: {
      label: "Площадь, м²"
    }
  }, {
    name: "price",
    component: s,
    props: {
      label: "Стоимость, млн ₽",
      priceKey: "effective_price"
    }
  }, {
    name: "floor",
    component: d,
    props: {
      label: "Этаж",
      isExtended: !0
    }
  }, {
    name: "ceiling_height",
    component: e,
    props: {
      label: "Высота потолков, м",
      name: "ceiling_height",
      hasLabel: !0
    }
  }, {
    name: "finishing",
    component: e,
    props: {
      label: "Отделка",
      name: "finishing",
      nameTags: "finishing",
      hasLabel: !0,
      isRawTags: !0
    }
  }],
  _ = [{
    name: "promo",
    component: e,
    props: {
      label: "Акции",
      name: "promo",
      hasLabel: !0,
      additional: [{
        label: "",
        name: "has_superdiscount",
        prefixIcon: "lightning",
        special: !0
      }]
    }
  }, {
    name: "funktsionalnaiazona",
    component: e,
    props: {
      label: "",
      name: "tags",
      nameTags: "funktsionalnaiazona",
      hasLabel: !0
    }
  }, {
    name: "preimushchestvakvartiry",
    component: e,
    props: {
      label: "",
      name: "tags",
      nameTags: "preimushchestvakvartiry",
      hasLabel: !0
    }
  }, {
    name: "vidizokna",
    component: e,
    props: {
      label: "",
      name: "tags",
      nameTags: "vidizokna",
      hasLabel: !0
    }
  }],
  y = [{
    name: "tags",
    component: e,
    props: {
      label: "",
      name: "tags",
      nameTags: "faster_advantages",
      additional: [{
        label: "",
        name: "has_superdiscount",
        prefixIcon: "lightning",
        special: !0
      }, {
        label: "Сданные дома",
        name: "completion_year",
        activeValue: "already",
        inactiveValue: null,
        resetNames: ["completion_quarter"]
      }]
    }
  }],
  U = [{
    name: "price",
    component: s,
    props: {
      label: "Стоимость, млн ₽",
      priceKey: "effective_price"
    }
  }, {
    name: "custom_rooms",
    props: {
      label: "Комнатность",
      dropdownHeight: "24rem"
    },
    component: i
  }, {
    name: "area",
    component: l,
    props: {
      label: "Площадь, м²"
    }
  }],
  se = {
    desktop: V,
    mobile: O,
    modal: [{
      id: 1,
      label: "Проект",
      scheme: I
    }, {
      id: 2,
      label: "Квартира",
      scheme: v
    }, {
      id: 3,
      label: "Особенности",
      scheme: _
    }],
    additional: y
  },
  ie = {
    desktop: U,
    mobile: X,
    modal: [{
      id: 1,
      label: "Проект",
      scheme: Y
    }, {
      id: 2,
      label: "Квартира",
      scheme: v
    }, {
      id: 3,
      label: "Особенности",
      scheme: _
    }],
    additional: y
  };
export {
  ie as a, se as f, U as p
};