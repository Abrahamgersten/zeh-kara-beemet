// The limited public version of the site, for search engines (Avraham, 2026-12-31): sipurim/ and one page per section.
// Two episodes open in every section; in the parasha sections the two weeks BEFORE the coming Shabbat; everything else
// is listed locked with an invitation to subscribe. Static HTML, so Google reads it without running scripts.
//   node tools/build_open_site.mjs      (from the site folder; rerun weekly - .github/workflows/open-site.yml does)
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const REPO = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SITE = "https://abrahamgersten.github.io/zeh-kara-beemet/";
const OUT = "sipurim";
const OFFER = "offer.html?c=seo#plans";

const read = (f) => fs.readFileSync(path.join(REPO, f), "utf8");
const appSrc = read("js/app.js");
const start = appSrc.indexOf("const CATEGORIES = [");
const end = appSrc.indexOf("\n];", start);
const CATEGORIES = vm.runInNewContext(`(${appSrc.slice(start + "const CATEGORIES = ".length, end + 2)})`, {});

// the site's own Shabbat calendar
const cal = {};
vm.runInNewContext(read("js/parasha-order.js") + "\nout.cur = currentParashaIndex; out.of = episodeParashaIndex;", { out: cal, Date });
// Israel's date, also when built on a UTC server
const il = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Jerusalem" }).format(new Date()).split("-").map(Number);
const today = new Date(il[0], il[1] - 1, il[2]);
const coming = cal.cur(today);

// what each section is searched for
const SEO = {
  tzadikim: ["סיפורי צדיקים לילדים להאזנה", "סיפורי צדיקים אמיתיים מוקלטים לילדים, להאזנה לפני השינה."],
  serials: ["סיפורים בהמשכים לילדים להאזנה", "סיפור ארוך לילדים, פרק אחרי פרק, בהקלטה."],
  "what-to-do": ["הלכה לילדים: שאלות ותשובות להאזנה", "מה עושים כש... שאלות בהלכה בשפה של ילדים."],
  wonders: ["נפלאות הבריאה לילדים", "פרקי האזנה לילדים על נפלאות הבריאה."],
  "parasha-what": ["פרשת השבוע לילדים להאזנה", "סיפור פרשת השבוע לילדים בשפה פשוטה, בהקלטה."],
  "parasha-idea": ["רעיון לפרשת השבוע לילדים ודבר תורה", "רעיון קצר מפרשת השבוע לילדים, עם דבר תורה להדפסה."],
  enlightenment: ["ידע כללי לילדים להאזנה", "פרקי ידע לילדים בהקלטה."],
  "spot-diff": ["מצא את ההבדלים לפרשת השבוע", "משחק מצא את ההבדלים לילדים לפי פרשת השבוע, להדפסה ולצפייה."],
  "healthy-to-know": ["בריאות וזהירות לילדים", "פרקים קצרים לילדים על שמירה על הבריאות."],
  jokes: ["בדיחות לילדים להאזנה", "בדיחות נקיות לילדים בהקלטה."],
};

const esc = (s) => String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const released = (ep) => !ep.hidden && !ep.sample && !(ep.releaseAt && new Date(ep.releaseAt) > new Date());

function split(cat) {
  let eps = cat.episodes.filter(released);
  if (["parasha-what", "parasha-idea", "spot-diff"].includes(cat.id)) {
    // distance back from the coming Shabbat: last week = 1, the week before = 2
    const back = (ep) => { const p = cal.of(ep); return p < 0 ? 999 : (coming - p + 54) % 54 || 54; };
    const sorted = [...eps].sort((a, b) => back(a) - back(b));
    return { open: sorted.slice(0, 2), locked: sorted.slice(2) };
  }
  if (cat.serial) eps = [...eps.filter((e) => e.niche !== "dream"), ...eps.filter((e) => e.niche === "dream")];
  return { open: eps.slice(0, 2), locked: eps.slice(2) };
}

const name = (cat, ep) => {
  const story = cat.serial && (cat.niches || []).find((n) => n.id === ep.niche);
  return story && !String(ep.eyebrow || "").includes(story.name) ? `${story.name}: ${ep.title}` : ep.title;
};
const images = (ep) => ep.imageA ? [ep.imageA, ep.imageB] : (ep.images || (ep.image ? [ep.image] : [])).slice(0, 1);

const slugOf = (ep) => path.basename(ep.audio || images(ep)[0] || "").replace(/\.[a-z0-9]+$/i, "").replace(/-sfx\d*$/i, "");

function openCard(cat, ep, up) {
  const pics = images(ep).map((src, i) => `<img src="${up}${esc(src)}" alt="${esc(name(cat, ep))}${i ? " - תמונה ב" : ""}" loading="lazy">`).join("");
  const audio = ep.audio ? `<audio controls preload="none" src="${up}${esc(ep.audio)}">הדפדפן לא תומך בהשמעה.</audio>` : "";
  return `<article class="card">${pics}<h3><a href="${up}${OUT}/${cat.id}/${slugOf(ep)}/">${esc(name(cat, ep))}</a></h3><p>${esc(ep.description)}</p>${audio}</article>`;
}
const lockedList = (cat, eps, up) => !eps.length ? "" : `
<h3 class="more">🔒 עוד ${eps.length} פרקים פתוחים למנויים</h3>
<ul class="locked">${eps.map((ep) => `<li><a href="${up}${OFFER}"><strong>${esc(name(cat, ep))}</strong><span>${esc(ep.description)}</span></a></li>`).join("")}</ul>`;

const join = (up) => `<aside class="join"><h2>רוצים את כל הסיפורים?</h2>
<p>מנוי אחד לכל המשפחה: 34 ₪ לחודש, והשבועיים הראשונים ב-1 ₪.</p>
<a class="btn" href="${up}${OFFER}">להצטרפות כמנויים</a></aside>`;

const page = ({ url, title, desc, image, up, body, ld }) => `<!DOCTYPE html>
<html lang="he" dir="rtl">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${url}">
<meta property="og:type" content="website">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${url}">${image ? `\n<meta property="og:image" content="${SITE}${esc(image)}">` : ""}
<link rel="icon" href="${up}icons/favicon-32.png" sizes="32x32">
<link rel="stylesheet" href="${up}${OUT}/open.css">
<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, "\\u003c")}</script>
</head>
<body>
${body}
<footer><a href="${up}${OUT}/">זה קרה באמת</a> · <a href="${up}about.html">אודות</a> · <a href="${up}${OFFER}">מנוי</a></footer>
<script src="${up}js/marketing.js" defer></script>
<script>document.addEventListener("play",function(e){document.querySelectorAll("audio").forEach(function(a){if(a!==e.target)a.pause()})},true)</script>
</body>
</html>
`;

const sections = CATEGORIES.map((cat) => ({ cat, ...split(cat), seo: SEO[cat.id] || [cat.name, cat.tagline] })).filter((s) => s.open.length);

const write = (rel, text) => {
  fs.mkdirSync(path.dirname(path.join(REPO, rel)), { recursive: true });
  fs.writeFileSync(path.join(REPO, rel), text);
};

const urls = [`${SITE}${OUT}/`];
// what one episode is searched for (Google autocomplete), after its own name
const EPISODE = {
  tzadikim: "סיפור צדיקים לילדים להאזנה", serials: "סיפור בהמשכים לילדים", "what-to-do": "הלכה לילדים",
  wonders: "נפלאות הבריאה לילדים", "parasha-what": "פרשת השבוע לילדים", "parasha-idea": "דבר תורה לילדים",
  enlightenment: "ידע כללי לילדים", "spot-diff": "מצא את ההבדלים להדפסה", "healthy-to-know": "בריאות לילדים",
  jokes: "בדיחות לילדים",
};
// rebuilt from scratch: an episode that is no longer open must not keep a public page
fs.rmSync(path.join(REPO, OUT), { recursive: true, force: true });
for (const { cat, open, locked, seo } of sections) {
  const url = `${SITE}${OUT}/${cat.id}/`;
  urls.push(url);
  write(`${OUT}/${cat.id}/index.html`, page({
    url, up: "../../", title: `${seo[0]} | זה קרה באמת`, desc: seo[1], image: images(open[0])[0],
    ld: { "@context": "https://schema.org", "@type": "CollectionPage", name: seo[0], description: seo[1], url, inLanguage: "he" },
    body: `<header><a href="../">→ לכל המדורים</a><h1>${esc(seo[0])}</h1><p>${esc(cat.tagline)}</p></header>
<main><h2>פתוח להאזנה בחינם</h2><div class="cards">${open.map((e) => openCard(cat, e, "../../")).join("")}</div>
${join("../../")}${lockedList(cat, locked, "../../")}</main>`,
  }));
}

const home = `${SITE}${OUT}/`;
const homeTitle = "סיפורי צדיקים לילדים להאזנה לפני השינה | זה קרה באמת";
const homeDesc = "סיפורים מוקלטים לילדים להאזנה בחינם: סיפורי צדיקים לפני השינה, פרשת השבוע, בדיחות ומצא את ההבדלים.";
write(`${OUT}/index.html`, page({
  url: home, up: "../", title: homeTitle, desc: homeDesc, image: images(sections[0].open[0])[0],
  ld: { "@context": "https://schema.org", "@type": "WebSite", name: "זה קרה באמת", description: homeDesc, url: home, inLanguage: "he" },
  body: `<header><h1>זה קרה באמת</h1><p>${esc(homeDesc)}</p></header>
<nav>${sections.map((s) => `<a href="#${s.cat.id}">${s.cat.icon} ${esc(s.cat.name)}</a>`).join("")}</nav>
<main>${sections.map(({ cat, open, locked }) => `<section id="${cat.id}"><h2>${cat.icon} ${esc(cat.name)}</h2><p>${esc(cat.tagline)}</p>
<div class="cards">${open.map((e) => openCard(cat, e, "../")).join("")}</div>
${locked.length ? `<p><a class="all" href="${cat.id}/">🔒 עוד ${locked.length} פרקים ב${esc(cat.name)}</a></p>` : ""}</section>`).join("\n")}
${join("../")}</main>`,
}));

write(`${OUT}/open.css`, `*{box-sizing:border-box}
body{margin:0;font-family:Heebo,Arial,sans-serif;background:#fdf8ee;color:#1f2a37;line-height:1.6}
header{background:#0f8793;color:#fff;text-align:center;padding:28px 16px}header a{color:#fff}
h1{margin:.2em 0;font-size:clamp(1.6rem,5vw,2.4rem)}
nav{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;padding:14px}
nav a,.all{background:#fff;border:2px solid #0f8793;border-radius:999px;padding:8px 14px;color:#0b6670;text-decoration:none;font-weight:700;display:inline-block}
main{max-width:860px;margin:auto;padding:0 14px 30px}section{margin-top:34px}
.cards{display:grid;gap:16px;grid-template-columns:repeat(auto-fit,minmax(260px,1fr))}
.card{background:#fff;border-radius:16px;padding:14px;box-shadow:0 2px 10px #0001}
.card img{width:100%;height:auto;border-radius:12px;display:block;margin-bottom:8px}.card h3{margin:.3em 0}
audio{width:100%}
.join{background:#1f2a37;color:#fff;border-radius:18px;text-align:center;padding:22px 16px;margin:30px 0}
.btn{display:inline-block;background:#ffc94a;color:#1f2a37;font-weight:800;border-radius:999px;padding:12px 26px;text-decoration:none}
.locked{list-style:none;padding:0}.locked a{display:block;background:#fff;border-radius:12px;padding:10px 14px;margin:8px 0;color:inherit;text-decoration:none;border-inline-start:5px solid #c9b98f}
.locked span{display:block;font-size:.9rem;color:#566}
footer{text-align:center;padding:24px}footer a{color:#0b6670}
a:focus-visible,audio:focus-visible{outline:3px solid #e8780c;outline-offset:2px}
`);

for (const { cat, open } of sections) {
  for (const ep of open) {
    const slug = slugOf(ep);
    if (!/^[a-z0-9-]+$/i.test(slug)) continue;
    const url = `${SITE}${OUT}/${cat.id}/${slug}/`;
    urls.push(url);
    const title = `${name(cat, ep)} - ${EPISODE[cat.id] || cat.name}`;
    const desc = ep.description || title;
    write(`${OUT}/${cat.id}/${slug}/index.html`, page({
      url, up: "../../../", title: `${title} | זה קרה באמת`, desc, image: images(ep)[0],
      ld: { "@context": "https://schema.org", "@type": ep.audio ? "AudioObject" : "CreativeWork", name: title, description: desc, url,
        inLanguage: "he", ...(ep.audio ? { contentUrl: SITE + ep.audio } : {}) },
      body: `<header><a href="../">→ ${esc(cat.name)}</a><h1>${esc(name(cat, ep))}</h1><p>${esc(EPISODE[cat.id] || cat.tagline)}</p></header>
<main><div class="cards">${openCard(cat, ep, "../../../")}</div>
${join("../../../")}</main>`,
    }));
  }
}
// the sitemap holds exactly the sipurim/ pages of this build
const map = read("sitemap.xml").replace(/[ \t]*<url><loc>[^<]*\/sipurim\/[^<]*<\/loc><\/url>\r?\n/g, "");
write("sitemap.xml", map.replace("</urlset>", urls.map((u) => `  <url><loc>${u}</loc></url>\n`).join("") + "</urlset>"));

for (const s of sections) console.log(s.cat.id, "open:", s.open.map((e) => e.title).join(" | "), "locked:", s.locked.length);
