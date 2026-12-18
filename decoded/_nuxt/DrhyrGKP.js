function o(r) {
  const i = Number(r?.promotions?.[0]?.promo_price) || 0,
    e = Number(r?.original_price) || 0;
  return i ? {
    price: i,
    oldPrice: e
  } : {
    price: e,
    oldPrice: null
  }
}
export {
  o as g
};