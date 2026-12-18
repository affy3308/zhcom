import {
  v as g,
  Z as e,
  O as K,
  h as b
} from "./DYg5hYBM.js";

function U(a, v, D, L, w, s, x, f, M, P, z, t, R, B, S, Z, y, $, j) {
  const A = g(!1),
    r = g(!1),
    c = g(-1),
    O = g(null),
    n = g(e(t) ? [] : null),
    E = b(() => e(D) || e(L)?.length === 0),
    o = b(() => {
      let u = [];
      return e(L)?.forEach(l => {
        if (l[e(s)] === e(f) && e(M)) return;
        const i = e(w) && !e(w)?.includes(l[e(s)]) && l[e(s)] !== null;
        l && (!i || !e(R)) && u.push({
          ...l,
          disabled: i
        })
      }), !e(P) && e(z) && u?.unshift({
        [e(x)]: e(z),
        [e(s)]: null
      }), e(t) && (u = u?.map((l, i) => {
        if (!l?.value) return l;
        const d = e(f),
          H = typeof d == "number" || typeof d == "boolean",
          J = u[i + 1]?.value;
        return {
          ...l,
          nextSelected: !H && Array.isArray(d) && d?.includes(J)
        }
      })), u
    }),
    h = b(() => o.value.filter(u => e(t) ? n.value.includes(u[e(s)]) : n.value === u[e(s)])),
    p = b(() => h.value.length ? h.value.length === 1 ? h.value[0]?.[e(x)] : h.value.reduce((u, l) => `${u+l[e(x)]}, `, "").slice(0, -2) : e(B) ? e(B) : "");
  K(() => e(f)?.valueOf(), () => {
    e(t) && !e(f) ? n.value = [] : n.value = e(f)
  });

  function q() {
    e(t) ? Array.isArray(e(f)) ? n.value = e(f) : e(f) || e(f) === 0 ? n.value = [e(f)] : n.value = [] : n.value = e(f)
  }

  function F(u, l) {
    if (!u[e(s)] && u[e(s)] !== 0) {
      const i = e(t) ? [] : null;
      n.value = i
    } else e(t) ? n.value.includes(u[e(s)]) ? n.value.splice(n.value.indexOf(u[e(s)]), 1) : n.value.push(u[e(s)]) : n.value = u[e(s)];
    if ((!e(t) && !(e(S) && u.inner_specs && u.inner_specs.length > 1) || n.value === null) && V(), e(S)) {
      I();
      const i = e(j) ? [] : null,
        d = l || e(Z);
      a("update:modelValue", {
        [e(v)]: n.value,
        [e(y)]: e(t) && u[e(s)] ? d : i
      })
    } else a("update:modelValue", e(v) ? {
      [e(v)]: n.value
    } : n.value);
    T()
  }

  function C(u, l) {
    I(), e($) ? a("update:modelValue", {
      [e(v)]: e(t) ? [u[e(s)]] : u[e(s)],
      [e(y)]: l
    }) : a("update:modelValue", {
      [e(v)]: e(f),
      [e(y)]: l
    })
  }

  function T() {
    A.value = !0, O.value?.focus(), a("focus")
  }

  function V() {
    r.value && (r.value = !1), A.value = !1, O.value?.blur(), a("blur")
  }

  function G() {
    if (!r.value) _();
    else {
      const u = o.value[c.value];
      u && F(u)
    }
  }

  function _() {
    E.value || (r.value = !r.value, r.value && O.value?.focus())
  }

  function k(u) {
    if (!r.value) {
      r.value = !0;
      return
    }
    u === "down" ? (c.value++, c.value === o.value.length && (c.value = 0)) : u === "up" && (c.value--, c.value < 0 && (c.value = o.value.length - 1)), o.value[
      c.value]?.disabled && k(u)
  }

  function I() {
    e(S) && (!e(v) || !e(y)) && console.error("VSelect: При наличии внутренних опций (hasInner) требуется указать пропсы name и innerName")
  }
  return {
    optionList: o,
    isDisabled: E,
    selectedOptions: h,
    selectedLabel: p,
    isFocused: A,
    isOpened: r,
    highlightIndex: c,
    inputRef: O,
    lazyValue: n,
    initLazyValue: q,
    onOptionSelect: F,
    onSetInner: C,
    onEnterPress: G,
    onBlur: V,
    onFocus: T,
    handleNavigateOptions: k,
    checkInner: I,
    handleToggleMenu: _
  }
}
export {
  U as u
};