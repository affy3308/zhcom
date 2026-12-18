import {
  d as i
} from "./C2cQi9n_.js";
import {
  u as m
} from "./CMrNC6Cf.js";
import {
  D as c
} from "./BgjGhg8G.js";
import {
  O as T,
  v
} from "./DYg5hYBM.js";

function g() {
  const e = m(),
    b = 300,
    t = v(null),
    r = i(() => e.setIsHoveringHeaderLinks(!0), c),
    a = i(() => e.setIsHoveringHeaderLinks(!1), c);

  function s() {
    t.value && (clearTimeout(t.value), t.value = null)
  }
  const l = n => {
    const u = e.headerMenu?.tabs?.find(o => o.id === n);
    return !![u?.items, u?.banners, u?.projects].some(o => o?.length)
  };
  T(() => e.isHoveringTabs, n => {
    n && s()
  });

  function d() {
    s(), a()
  }

  function f(n) {
    if (!e.mainMenuIsOpened) {
      const u = e.hasHeaderSubMenu,
        o = l(n);
      if (u && !o && e.tabIsOpened) {
        s(), t.value = setTimeout(() => {
          e.setCurrentTab(n), r(), t.value = null
        }, b);
        return
      }
      s(), e.setCurrentTab(n), r()
    }
  }
  return {
    menuStore: e,
    debounceSetHoveringEnter: r,
    debounceSetHoveringLeave: a,
    onMouseLeave: d,
    onMouseEnterTab: f
  }
}
export {
  g as u
};