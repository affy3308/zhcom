import {
  x as p,
  bL as l,
  H as f,
  h as c,
  bq as g,
  Z as h
} from "./DYg5hYBM.js";
import {
  c as s
} from "./BGn2ZPQ_.js";
import {
  g as O
} from "./DrhyrGKP.js";
import {
  s as y
} from "./DY51sjqO.js";

function A(t) {
  return Number(t.area) > 0
}
const a = "https://schema.org",
  d = "Железно",
  b = "/favicons/web-app-manifest-512x512.png",
  E = "RUB",
  $ = {
    [s.FREE]: `${a}/InStock`,
    [s.SALE]: `${a}/InStock`,
    [s.FREE_BOOKED]: `${a}/Reserved`,
    [s.PAID_BOOKED]: `${a}/Reserved`
  };

function u(t) {
  return `${t}/#organization`
}

function R(t, e) {
  const n = e?.social_networks?.map(i => i.link).filter(Boolean) ?? [];
  return {
    "@context": a,
    "@type": "Organization",
    "@id": u(t),
    name: d,
    url: `${t}/`,
    logo: `${t}${b}`,
    ...e?.phone ? {
      contactPoint: {
        "@type": "ContactPoint",
        telephone: e.phone,
        ...e.email ? {
          email: e.email
        } : {},
        contactType: "sales"
      }
    } : {},
    ...n.length ? {
      sameAs: n
    } : {}
  }
}

function m(t) {
  return {
    "@id": u(t)
  }
}

function _(t, e, n, i) {
  const {
    price: o
  } = O(t), r = $[t.status];
  return !r || o <= 0 || !A(t) ? null : {
    "@context": a,
    "@type": "Product",
    "@id": `${n}#product`,
    name: e,
    url: n,
    sku: String(t.id),
    ...t.plan_png ? {
      image: t.plan_png
    } : {},
    offers: {
      "@type": "Offer",
      price: o,
      priceCurrency: E,
      availability: r,
      url: n,
      seller: m(i)
    }
  }
}

function C(t, e, n) {
  return {
    "@context": a,
    "@type": "NewsArticle",
    "@id": `${e}#article`,
    headline: t.title,
    url: e,
    mainEntityOfPage: e,
    ...t.image ? {
      image: [t.image]
    } : {},
    ...t.date ? {
      datePublished: t.date
    } : {},
    ...t.updated_at ? {
      dateModified: t.updated_at
    } : {},
    author: {
      "@type": "Organization",
      "@id": u(n),
      name: d
    },
    publisher: m(n)
  }
}

function P(t, e) {
  const n = p(t.address || ""),
    [i, o] = y(t.coords) ?? [],
    r = Number.isFinite(o) && Number.isFinite(i);
  return {
    "@context": a,
    "@type": "ApartmentComplex",
    "@id": `${e}#complex`,
    name: p(t.name),
    url: e,
    ...n ? {
      address: n
    } : {},
    ...r ? {
      geo: {
        "@type": "GeoCoordinates",
        latitude: o,
        longitude: i
      }
    } : {}
  }
}

function x(t) {
  return t.some(e => !e.name) ? null : {
    "@context": a,
    "@type": "BreadcrumbList",
    itemListElement: t.map((e, n) => ({
      "@type": "ListItem",
      position: n + 1,
      name: e.name,
      item: e.url
    }))
  }
}

function T() {
  const t = l(),
    e = f(),
    n = c(() => `https://${t.domainUrl}`),
    i = c(() => e.path.endsWith("/") ? e.path : `${e.path}/`),
    o = c(() => `${n.value}${i.value}`);
  return {
    siteDomain: n,
    canonicalUrl: o
  }
}

function v(t, e) {
  g({
    script: c(() => {
      const n = h(e);
      return n ? [{
        key: t,
        type: "application/ld+json",
        innerHTML: JSON.stringify(n).replace(/</g, "\\u003c")
      }] : []
    })
  })
}
export {
  v as a, _ as b, x as c, P as d, C as e, R as f, A as h, T as u
};