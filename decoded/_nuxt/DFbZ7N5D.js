function a(e) {
  if (!Array.isArray(e)) return console.warn("[prepareSpecs] Specs response is not an Array! Got " + e), {};
  const n = {};
  return e.forEach(r => {
    n[r.name] = r.choices || r.ranges || r.range || {
      min: 0,
      max: 0
    }
  }), n
}
export {
  a as p
};