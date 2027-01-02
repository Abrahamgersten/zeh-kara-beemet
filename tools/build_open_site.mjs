// The limited public version of the site, for search engines (Avraham, 2026-12-31): sipurim/ and one page per section.
// Two episodes open in every section: the two newest; in the parasha sections the two weeks BEFORE the coming Shabbat;
// in the serials the first two chapters; everything else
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
  if (cat.serial) {
    // a serial story opens from its beginning
    eps = [...eps.filter((e) => e.niche !== "dream"), ...eps.filter((e) => e.niche === "dream")];
    return { open: eps.slice(0, 2), locked: eps.slice(2) };
  }
  // every other section: the two newest episodes, so the open ones keep changing (Avraham, 2.1.2027: "חוץ מהסיפורים
  // בהמשכים ומה שקשור לפרשה ש2 הסיפורים הזמינים תמיד יהיהו מהאחרונים"). The newest is the last one in js/app.js.
  // the jokes are written in js/app.js from the newest file (joke-37) down
  const newest = cat.id === "jokes" ? [...eps] : [...eps].reverse();
  return { open: newest.slice(0, 2), locked: newest.slice(2) };
}

const name = (cat, ep) => {
  const story = cat.serial && (cat.niches || []).find((n) => n.id === ep.niche);
  return story && !String(ep.eyebrow || "").includes(story.name) ? `${story.name}: ${ep.title}` : ep.title;
};
const images = (ep) => ep.imageA ? [ep.imageA, ep.imageB] : (ep.images || (ep.image ? [ep.image] : [])).slice(0, 1);

const slugOf = (ep) => path.basename(ep.audio || images(ep)[0] || "").replace(/\.[a-z0-9]+$/i, "").replace(/-sfx\d*$/i, "");

// ---- the pages are the site itself (index.html + js/app.js) in its public mode (js/public.js) ----
// Avraham, 2.1.2027: "אני רוצה שהאתר יראה ממש כמו האתר הרגיל רק עם ... מה לא זמין וסימון שזה זמין למנויים".
// What is written into the page here is only what a search engine reads before the scripts run: js/app.js draws the
// real cards over it. Every change below must find its place in index.html, or the build stops.
const TEMPLATE = read("index.html").replace(/\r\n/g, "\n");
function swap(html, from, to, what) {
  const out = html.replace(from, to);
  if (out === html) throw new Error(`build_open_site: index.html changed, cannot find: ${what}`);
  return out;
}
const link = (cat, ep) => `${OUT}/${cat.id}/${slugOf(ep)}/`;
const hasPage = (ep) => /^[a-z0-9-]+$/i.test(slugOf(ep));

// one section as plain HTML, in the site's own frame
function plainSection(cat, open, locked, withText) {
  const item = (ep, isOpen) => {
    const title = isOpen && hasPage(ep) ? `<a href="${link(cat, ep)}">${esc(name(cat, ep))}</a>` : esc(name(cat, ep));
    const desc = withText && ep.description ? ` <span>${esc(ep.description)}</span>` : "";
    return `<li><strong>${isOpen ? "" : "🔒 "}${title}</strong>${desc}${isOpen ? "" : " <em>פתוח למנויים</em>"}</li>`;
  };
  return `<section class="category-section" id="cat-${cat.id}"><div class="category-section__inner">
<div class="category-section__head"><span class="category-section__icon" aria-hidden="true" style="background:${cat.color}">${cat.icon}</span><h2 class="category-section__title">${esc(cat.name)}</h2></div>
<p class="category-section__tagline">${esc(cat.tagline)}</p>
<ul class="public-list">${open.map((e) => item(e, true)).join("")}${locked.map((e) => item(e, false)).join("")}</ul>
</div></section>`;
}

function page({ url, title, desc, image, up, ld, cfg, hero, plain, links }) {
  const sub = !!cfg.only;
  let h = TEMPLATE;
  h = swap(h, '<meta charset="UTF-8">', `<meta charset="UTF-8">\n<base href="${up}">`, "charset");
  h = swap(h, /<title>[^<]*<\/title>/, `<title>${esc(title)}</title>`, "title");
  h = swap(h, /<meta name="description" content="[^"]*">/, `<meta name="description" content="${esc(desc)}">`, "description");
  h = swap(h, /(?:<link rel="alternate" hreflang="[^"]*" href="[^"]*">\s*)+/, "", "hreflang");
  h = swap(h, "</head>", `<link rel="canonical" href="${url}">
<meta property="og:type" content="website">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${url}">${image ? `\n<meta property="og:image" content="${SITE}${esc(image)}">` : ""}
<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, "\\u003c")}</script>
</head>`, "head end");
  h = swap(h, '<body class="auth-pending">', '<body class="public-site">', "body");
  h = swap(h, /<script type="module">[\s\S]*?<\/script>\s*/, "", "the login script");
  h = swap(h, /<a href="en\/index\.html" class="lang-switch">English<\/a>\s*<a href="fr\/index\.html" class="lang-switch">Français<\/a>/,
    `<a href="${OFFER}">מנוי</a>\n      <a href="login.html">כניסה למנויים</a>`, "language links");
  h = swap(h, /<div id="points-widget"[^>]*><\/div>\s*<div id="push-optin"[^>]*><\/div>\s*/, "", "points and push");
  h = swap(h, /<script src="js\/push\.js" defer><\/script>\s*<script src="js\/gift\.js" defer><\/script>\s*<script src="js\/guest\.js" defer><\/script>\s*/, "", "push, gift, guest");
  h = swap(h, '<script src="js/app.js" defer></script>', `<script>window.ZKB_PUBLIC = ${JSON.stringify(cfg).replace(/</g, "\\u003c")};</script>
<script src="js/app.js" defer></script>
<script src="js/public.js" defer></script>
<script src="js/marketing.js" defer></script>`, "app.js");
  h = swap(h, "<!-- injected by js/app.js --></div>\n    </div>\n  </section>", `${sub ? "" : sections.map((s) => `<a class="cat-pill" href="#cat-${s.cat.id}"><span class="cat-pill__icon" aria-hidden="true" style="background:${s.cat.color}">${s.cat.icon}</span><span><span class="cat-pill__title">${esc(s.cat.name)}</span></span></a>`).join("")}</div>\n    </div>\n  </section>`, "category grid");
  h = swap(h, '<div id="category-sections"><!-- injected by js/app.js --></div>', `<div id="category-sections">${plain}</div>`, "sections");
  h = swap(h, "</nav>\n  </div>\n</footer>", `</nav>
    <nav class="site-footer__links site-footer__links--public" aria-label="${sub ? "עוד באתר" : "כל המדורים"}">
      ${links.map(([href, text]) => `<a href="${href}">${esc(text)}</a>`).join("\n      ")}
    </nav>
  </div>
</footer>`, "footer");
  if (sub) {
    h = swap(h, '<a href="#top" class="brand">', `<a href="${OUT}/" class="brand">`, "brand");
    h = swap(h, /<a href="#about">[^<]*<\/a>\s*<a href="#categories">[^<]*<\/a>/, `<a href="${OUT}/">לכל המדורים</a>`, "nav");
    h = swap(h, /<p class="hero__eyebrow">[^<]*<\/p>/, `<p class="hero__eyebrow">${esc(hero.eyebrow)}</p>`, "hero eyebrow");
    h = swap(h, /<h1 class="hero__title">[^<]*<\/h1>/, `<h1 class="hero__title hero__title--page">${esc(hero.title)}</h1>`, "hero title");
    h = swap(h, /<p class="hero__subtitle">[^<]*<\/p>/, `<p class="hero__subtitle">${esc(hero.sub)}</p>`, "hero subtitle");
    h = swap(h, /<div class="hero__cta-row">[\s\S]*?<\/div>/, `<div class="hero__cta-row">
        <a href="#cat-${cfg.only}" class="btn btn--primary">להאזנה 🎧</a>
        <a href="${OUT}/" class="btn btn--ghost">לכל המדורים</a>
      </div>`, "hero buttons");
    h = swap(h, /<section class="about" id="about">[\s\S]*?<\/section>\s*/, "", "about");
    h = swap(h, '<section class="cat-nav" id="categories">', '<section class="cat-nav" id="categories" hidden>', "categories");
  }
  return h;
}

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
const openSlugs = sections.flatMap((s) => s.open.map(slugOf));
const allSections = sections.map((s) => [`${OUT}/${s.cat.id}/`, s.seo[0]]);

for (const { cat, open, locked, seo } of sections) {
  const url = `${SITE}${OUT}/${cat.id}/`;
  urls.push(url);
  write(`${OUT}/${cat.id}/index.html`, page({
    url, up: "../../", title: `${seo[0]} | זה קרה באמת`, desc: seo[1], image: images(open[0])[0],
    ld: { "@context": "https://schema.org", "@type": "CollectionPage", name: seo[0], description: seo[1], url, inLanguage: "he" },
    cfg: { open: openSlugs, only: cat.id },
    hero: { eyebrow: "זה קרה באמת", title: seo[0], sub: seo[1] },
    plain: plainSection(cat, open, locked, true),
    links: [...open.filter(hasPage).map((e) => [link(cat, e), name(cat, e)]), ...allSections.filter(([href]) => href !== `${OUT}/${cat.id}/`)],
  }));
}

const home = `${SITE}${OUT}/`;
const homeTitle = "סיפורי צדיקים לילדים להאזנה לפני השינה | זה קרה באמת";
const homeDesc = "סיפורים מוקלטים לילדים להאזנה בחינם: סיפורי צדיקים לפני השינה, פרשת השבוע, בדיחות ומצא את ההבדלים.";
write(`${OUT}/index.html`, page({
  url: home, up: "../", title: homeTitle, desc: homeDesc, image: images(sections[0].open[0])[0],
  ld: { "@context": "https://schema.org", "@type": "WebSite", name: "זה קרה באמת", description: homeDesc, url: home, inLanguage: "he" },
  cfg: { open: openSlugs },
  plain: sections.map(({ cat, open, locked }) => plainSection(cat, open, locked, false)).join("\n"),
  links: allSections,
}));

for (const { cat, open } of sections) {
  for (const ep of open) {
    const slug = slugOf(ep);
    if (!hasPage(ep)) continue;
    const url = `${SITE}${OUT}/${cat.id}/${slug}/`;
    urls.push(url);
    const title = `${name(cat, ep)} - ${EPISODE[cat.id] || cat.name}`;
    const desc = ep.description || title;
    write(`${OUT}/${cat.id}/${slug}/index.html`, page({
      url, up: "../../../", title: `${title} | זה קרה באמת`, desc, image: images(ep)[0],
      ld: { "@context": "https://schema.org", "@type": ep.audio ? "AudioObject" : "CreativeWork", name: title, description: desc, url,
        inLanguage: "he", ...(ep.audio ? { contentUrl: SITE + ep.audio } : {}) },
      cfg: { open: openSlugs, only: cat.id, episode: slug },
      hero: { eyebrow: EPISODE[cat.id] || cat.name, title: name(cat, ep), sub: desc },
      plain: plainSection(cat, [ep], [], true),
      links: [[`${OUT}/${cat.id}/`, `עוד ב${cat.name}`], ...allSections.filter(([href]) => href !== `${OUT}/${cat.id}/`)],
    }));
  }
}
// the sitemap holds exactly the sipurim/ pages of this build
const map = read("sitemap.xml").replace(/[ \t]*<url><loc>[^<]*\/sipurim\/[^<]*<\/loc><\/url>\r?\n/g, "");
write("sitemap.xml", map.replace("</urlset>", urls.map((u) => `  <url><loc>${u}</loc></url>\n`).join("") + "</urlset>"));

for (const s of sections) console.log(s.cat.id, "open:", s.open.map((e) => e.title).join(" | "), "locked:", s.locked.length);
