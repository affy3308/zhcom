import {
  aN as o,
  aK as c,
  aj as i,
  I as s
} from "./DYg5hYBM.js";
const u = o("content", function() {
  const e = i({
    telegramRedirect: "",
    presentationBlock: null
  });
  let t = null;
  async function a() {
    if (t) return t;
    if (e.presentationBlock || e.telegramRedirect) return;
    const {
      $fetchData: r
    } = s();
    t = (async () => {
      try {
        const n = await r.content.getResults();
        n && (e.presentationBlock = n.presentation_block || null, e.telegramRedirect = n.telegram_redirect || "")
      } catch (n) {
        console.warn("[useContentStore/fetchContentMedia] GET request failed: ", n)
      }
    })();
    try {
      await t
    } finally {
      t = null
    }
  }
  return {
    ...c(e),
    fetchContentMedia: a
  }
});
export {
  u
};