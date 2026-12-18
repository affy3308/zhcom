import {
  f as $
} from "./BBpftny1.js";
import {
  v as k,
  h as u,
  Z as l,
  S as R
} from "./DYg5hYBM.js";

function Z(c, y, b, A, o, f, r, v, z, D, T) {
  const e = k([]),
    a = k(""),
    h = u(() => e.value?.[0] ? $(e.value[0].size) : 0),
    s = u(() => e.value?.[0] ? e.value[0].name.substr(0, e.value[0].name.lastIndexOf(".")) : ""),
    g = u(() => e.value?.[0] ? e.value[0].type.split("/")[1]?.toUpperCase() ?? "" : ""),
    I = u(() => l(f)?.length ? l(f).join(",") : void 0),
    S = u(() => `Не более ${l(r)} ${R(l(r),["файла","файлов","файлов"])}`),
    j = u(() => e.value.length ? s.value : l(y)),
    B = u(() => e.value.length ? s.value : l(b)),
    E = u(() => {
      let t = "";
      return e.value.length ? t = `${g.value}, ${h.value}` : t = l(A), (a.value || l(o)) && (t = a.value || l(o)), t || ""
    });

  function L(t, n) {
    const i = n ? t?.dataTransfer?.files : t?.target?.files;
    if (i && d(i)) {
      const m = Array.from(i);
      l(r) > 1 ? e.value.push(...m) : e.value = m, a.value = "", c("change", e.value)
    }
  }

  function p(t, n = 0) {
    e.value[n] && (t && t.preventDefault(), e.value.splice(n, 1), a.value = "", c("change", e.value))
  }

  function d(t) {
    if (!t?.length) return !1;
    if (l(r) > 0 && t.length + e.value.length > l(r)) return a.value = S.value, !1;
    for (const n of Array.from(t)) {
      if (l(f)?.length && !l(f).includes(n.type)) return a.value = l(D), !1;
      if (n.size > l(v)) return a.value = `${l(z)} ${$(l(v))}`, !1
    }
    return !0
  }

  function N() {}

  function O() {
    e.value.length && p()
  }
  return {
    currentFiles: e,
    fileSize: h,
    fileName: s,
    fileExt: g,
    title: j,
    mobileTitle: B,
    currentSubText: E,
    acceptedTypes: I,
    error: a,
    handleFileChange: L,
    handleDelete: p,
    checkFiles: d,
    fakeClick: N,
    handleLoadClick: O
  }
}
export {
  Z as u
};