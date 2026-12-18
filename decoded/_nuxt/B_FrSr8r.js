function n(t) {
  return `Выпуск №${t}`
}

function a(t) {
  return {
    id: t.id,
    title: t.title,
    date: t.date,
    description: t.description,
    image: t.cover,
    category_name: n(t.number)
  }
}

function o(t) {
  return {
    ...a(t),
    blocks: t.blocks
  }
}
export {
  a,
  n as g,
  o as t
};