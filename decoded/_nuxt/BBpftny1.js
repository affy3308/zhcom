const t = /\.[^.]+$/g,
  e = {
    "3g2": "video/3gpp",
    "3gp": "video/3gp",
    "7z": "application/x-7z-compresse",
    aac: "audio/aa",
    abw: "application/x-abiwor",
    arc: "application/x-freear",
    avi: "video/x-msvide",
    azw: "application/vnd.amazon.eboo",
    bin: "application/octet-strea",
    bmp: "image/bm",
    bz: "application/x-bzi",
    bz2: "application/x-bzip",
    csh: "application/x-cs",
    css: "text/cs",
    csv: "text/cs",
    doc: "application/mswor",
    docx: "application/vnd.openxmlformats-officedocument.wordprocessingml.documen",
    eot: "application/vnd.ms-fontobjec",
    epub: "application/epub+zi",
    gif: "image/gi",
    gz: "application/gzi",
    html: "text/htm",
    ico: "image/vnd.microsoft.ico",
    ics: "text/calenda",
    jar: "application/java-archiv",
    jpeg: "image/jpe",
    js: "text/javascrip",
    json: "application/jso",
    jsonld: "application/ld+jso",
    mid: "audio/mid",
    mjs: "text/javascrip",
    mp3: "audio/mpe",
    mpeg: "video/mpe",
    mpkg: "application/vnd.apple.installer+xm",
    odp: "application/vnd.oasis.opendocument.presentatio",
    ods: "application/vnd.oasis.opendocument.spreadshee",
    odt: "application/vnd.oasis.opendocument.tex",
    oga: "audio/og",
    ogv: "video/og",
    ogx: "application/og",
    opus: "audio/opu",
    otf: "font/ot",
    pdf: "application/pd",
    php: "application/ph",
    png: "image/pn",
    ppt: "application/vnd.ms-powerpoin",
    pptx: "application/vnd.openxmlformats-officedocument.presentationml.presentatio",
    rar: "application/vnd.ra",
    rtf: "application/rt",
    sh: "application/x-s",
    svg: "image/svg+xm",
    swf: "application/x-shockwave-flas",
    tar: "application/x-ta",
    tif: "image/tif",
    tiff: "image/tif",
    ts: "video/mp2",
    ttf: "font/tt",
    txt: "text/plai",
    vsd: "application/vnd.visi",
    wav: "audio/wa",
    weba: "audio/web",
    webm: "video/web",
    webp: "image/web",
    woff: "font/wof",
    woff2: "font/woff",
    xhtml: "application/xhtml+xm",
    xls: "application/vnd.ms-exce",
    xlsx: "application/vnd.openxmlformats-officedocument.spreadsheetml.shee",
    xml: "application/xml",
    xul: "application/vnd.mozilla.xul+xm",
    zip: "application/zi"
  };

function n(a) {
  return a.replace(t, "")
}

function c(a) {
  const i = a.match(t);
  return i?.length ? i[0].substring(1) : ""
}

function s(a, i = 2) {
  if (a === 0) return "0 Bytes";
  const p = i < 0 ? 0 : i,
    o = Math.floor(Math.log(a) / Math.log(1024));
  return `${parseFloat((a/Math.pow(1024,o)).toFixed(p))} ${["Bytes","KB","MB","GB","TB","PB","EB","ZB","YB"][o]}`
}
export {
  c as a, e as b, s as f, n as g
};