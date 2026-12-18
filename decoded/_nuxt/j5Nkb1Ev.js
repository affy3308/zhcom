import {
  aP as o,
  aC as u
} from "./DYg5hYBM.js";
const s = (e, r, t) => {
    const n = ["Январь", "Февраль", "Март", "Апрель", "Май", "Июнь", "Июль", "Август", "Сентябрь", "Октябрь", "Ноябрь", "Декабрь"],
      g = ["Января", "Февраля", "Марта", "Апреля", "Мая", "Июня", "Июля", "Августа", "Сентября", "Октября", "Ноября", "Декабря"],
      a = ["Янв", "Фев", "Мар", "Апр", "Май", "Июн", "Июл", "Авг", "Сен", "Окт", "Ноя", "Дек"];
    return r ? a[e] ?? "" : (t ? g[e] : n[e]) ?? ""
  },
  $ = e => !isNaN(Date.parse(e)),
  h = (e, r) => {
    if (!e) return "";
    let t;
    typeof e == "string" ? t = $(e) ? new Date(e) : new Date : t = e;
    const n = {
        $d: o(t.getDate()),
        $j: t.getDate().toString(),
        $D: new Intl.DateTimeFormat("ru-RU", {
          weekday: "short"
        }).format(t),
        $l: new Intl.DateTimeFormat("ru-RU", {
          weekday: "long"
        }).format(t),
        $m: o(t.getMonth() + 1),
        $n: (t.getMonth() + 1).toString(),
        $M: s(t.getMonth(), !0),
        $b: s(t.getMonth(), !0).toLowerCase(),
        $F: s(t.getMonth(), !1),
        $E: s(t.getMonth(), !1, !0),
        $e: s(t.getMonth(), !1, !0).toLowerCase(),
        $y: t.getFullYear().toString(),
        $Y: o(t.getFullYear() % 100),
        $g: Math.floor(t.getHours() / 2).toString(),
        $G: t.getHours().toString(),
        $h: o(Math.floor(t.getHours() / 2)),
        $H: o(t.getHours()),
        $i: t.getMinutes().toString(),
        $I: o(t.getMinutes()),
        $s: t.getSeconds().toString(),
        $S: o(t.getSeconds())?.toString(),
        $q: l(t),
        $Q: l(t, !0)
      },
      g = r.match(/[$][a-zA-Z]/g) || [];
    let a = r;
    return g.forEach(i => {
      a = a.replace(i, n[i] || "")
    }), a
  };

function l(e, r = !1) {
  const t = e.getMonth(),
    n = Math.floor(t / 3) + 1;
  return r ? u(n) : n?.toString()
}
export {
  h as f, s as m
};