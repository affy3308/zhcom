const a = "70061107";
var p = (r => (r.FormSubmitConsultation = "form_submit_consultation", r.FormSubmitExcursion = "form_submit_excursion", r.FormSubmitOfficeVisit =
  "form_submit_office_visit", r.FormSubmitContact = "form_submit_contact", r.FormSubmitSubscribe = "form_submit_subscribe", r.ViewLotPlan = "view_lot_plan",
  r.SaveToFavorites = "save_to_favorites", r.CalcMortgage = "calc_mortgage", r.ApplyCatalogFilter = "apply_catalog_filter", r))(p || {});

function b(r, i) {
  const n = window.ym;
  if (n) {
    if (i && Object.keys(i).length > 0) {
      n(a, "reachGoal", r, i);
      return
    }
    n(a, "reachGoal", r)
  }
}

function c(r) {
  const i = {};
  for (const [n, t] of Object.entries(r)) t == null || t === "" || Array.isArray(t) && t.length === 0 || (i[n] = t);
  return i
}

function g(r, i) {
  if (i) return r ? `${r} кв. ${i}` : String(i)
}

function o(r) {
  if (r != null) return Array.isArray(r) ? r.length === 0 ? void 0 : r.join(",") : typeof r == "string" || typeof r == "number" ? r : String(r)
}

function u(r) {
  return r != null && r !== ""
}

function e(r, i, n) {
  const t = u(r),
    f = u(i);
  if (!t && !f) return;
  const s = t ? r : n?.min,
    _ = f ? i : n?.max;
  return `${s??""}-${_??""}`
}

function m(r, i) {
  const n = r?.[i];
  if (typeof n != "object" || n === null) return {};
  const t = n;
  return {
    min: t.min,
    max: t.max
  }
}

function d(r, i, n) {
  return c({
    region: i,
    project: r.project?.name,
    room_type: r.type,
    price: r.price ? Number(r.price) : void 0,
    rooms: r.rooms ?? void 0,
    area: r.area ? Number(r.area) : void 0,
    floor: r.floor?.number,
    deadline: g(r.building?.completion_quarter, r.building?.completion_year),
    finishing: n
  })
}

function y(r, i, n) {
  const t = o(r.project);
  return c({
    region: i,
    project: t !== void 0 ? String(t) : void 0,
    room_type: o(r.property_type) ?? o(r.type),
    price: e(r.price_min, r.price_max, m(n, "effective_price")),
    rooms: o(r.custom_rooms) ?? o(r.rooms),
    area: e(r.area_min, r.area_max, m(n, "area")),
    floor: e(r.floor_min, r.floor_max, m(n, "floor")),
    deadline: o(r.completion_year),
    finishing: o(r.finishing)
  })
}

function S(r) {
  const i = typeof r.initial_payment == "number" ? r.initial_payment : Number(r.initial_payment) || void 0;
  return c({
    initial_payment_percent: i,
    term: typeof r.term == "number" ? r.term : Number(r.term) || void 0
  })
}
export {
  p as E, d as a, S as b, y as g, b as s
};