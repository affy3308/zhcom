const i = {
    X: {
      pattern: /\d/
    },
    "#": {
      pattern: /\d/
    },
    S: {
      pattern: /[a-zA-Z]/
    },
    A: {
      pattern: /[0-9a-zA-Z]/
    },
    U: {
      pattern: /[a-zA-Z]/,
      transform: t => t.toLocaleUpperCase()
    },
    L: {
      pattern: /[a-zA-Z]/,
      transform: t => t.toLocaleLowerCase()
    }
  },
  m = ["phone", "date", "time", "number", "snils", "inn", "passport", "payment", "code", "percent", "year", "month"],
  l = {
    phone: "+7 (XXX) XXX-XX-XX",
    date: "##.##.####",
    dateTime: "##.##.####, ##:##",
    time: "##:##",
    number: "##########",
    snils: "###-###-### ##",
    inn: "############",
    innCommercial: "##########",
    passport: "#### ######",
    payment: "#### #### #### ####",
    percent: "####",
    year: "####",
    pin: "####",
    months: "####",
    code: "######",
    departmentCode: "###-###"
  };

function u(t, e, p = !0) {
  let n = 0,
    s = 0,
    c = "";
  for (; n < e.length && s < t.length;) {
    let a = e.charAt(n);
    const r = i[a],
      o = t.charAt(s);
    r ? (r.pattern.test(o) && (c += r.transform ? r.transform(o) : o, n++), s++) : (r && (n++, a = e.charAt(n)), p && (c += a), o === a && s++, n++)
  }
  for (; n < e.length;) {
    const a = e.charAt(n);
    if (i[a]) break;
    n++
  }
  return c
}

function f(t, e) {
  t && t === document.activeElement && (t.setSelectionRange(e, e), setTimeout(() => {
    t.setSelectionRange(e, e)
  }, 0))
}
export {
  u as a, l as m, m as n, f as s
};