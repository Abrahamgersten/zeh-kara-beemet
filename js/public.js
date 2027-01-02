"use strict";

/* ---------------------------------------------------------------
   האתר המוגבל לחיפוש בגוגל, sipurim/ (אברהם, 31.12.2026, ו-2.1.2027: "אני רוצה שהאתר יראה ממש כמו האתר הרגיל רק עם
   השינויים שביקשתי ממך של מה לא זמין וסימון שזה זמין למנויים").
   זה האתר עצמו (index.html, css/style.css, js/app.js), בלי התחברות:
     * הדפים נבנים ב-tools/build_open_site.mjs מתוך index.html. הוא כותב בכל דף את window.ZKB_PUBLIC:
         open     הפרקים הפתוחים (שניים מכל מדור), לפי שם הקובץ
         only     דף של מדור אחד: המזהה שלו.   episode   דף של פרק אחד: שם הקובץ שלו
     * js/plan.js (pub) מכסה כל פרק אחר ב"פתוח למנויים", ולחיצה עליו פותחת את ההזמנה למנוי.
     * "ידעני והחלום הגדול" נשאר אצל js/dream-lock.js, כמו באתר הרגיל.
     * הנוסחים: js/plans.config.js (publicSite).
   הקובץ נטען אחרי js/app.js ורץ לפני שהדף נבנה, ולכן הוא יכול לצמצם את CATEGORIES לדף של מדור או של פרק.
   בדפים יש <base>, כדי שכל הנתיבים של האתר יעבדו מתוך התיקייה; לכן קישור של עוגן (#about) מטופל כאן.
--------------------------------------------------------------- */
(function () {
  const cfg = window.ZKB_PUBLIC;
  if (!cfg || typeof CATEGORIES === "undefined") return;
  const P = window.ZKB_PLANS || {};
  const T = P.publicSite || {};
  const fill = (t) => String(t || "").replace("{price}", (P.full || {}).price).replace("{first}", P.firstMonth);
  const slugOf = (src) => {
    const name = String(src || "").split("/").pop();
    return name.includes("-sfx") ? name.slice(0, name.lastIndexOf("-sfx")) : name.replace(/\.[^.]+$/, "");
  };
  const epSlug = (ep) => slugOf(ep.audio || ep.imageA || (ep.images || [])[0] || ep.image);

  // the page of one section, or of one episode
  if (cfg.only) {
    const cat = CATEGORIES.find((c) => c.id === cfg.only);
    if (cat) {
      CATEGORIES.splice(0, CATEGORIES.length, cat);
      if (cfg.episode) {
        cat.episodes = cat.episodes.filter((ep) => epSlug(ep) === cfg.episode);
        cat.niches = null; // one card, not a folder with one card in it
      }
    }
  }

  // the app invites to install itself; installed, it opens at the subscribers' door
  try { sessionStorage.setItem("zkb-install-dismissed", "1"); } catch (e) {}

  if (window.ZkbPlan) window.ZkbPlan.pub(cfg.open);

  function ribbon() {
    const at = document.getElementById("categories") || document.getElementById("category-sections");
    if (!at || document.getElementById("public-ribbon")) return;
    const box = document.createElement("section");
    box.id = "public-ribbon";
    box.className = "trial-ribbon";
    box.setAttribute("aria-label", "האזנה בחינם ומנוי");
    box.innerHTML = `
      <div class="trial-ribbon__inner">
        <span class="trial-ribbon__moon" aria-hidden="true">🌙</span>
        <div class="trial-ribbon__text">
          <strong>${T.ribbonTitle || ""}</strong>
          <span>${fill(T.ribbonText)}</span>
        </div>
        <a class="btn btn--primary btn--sm trial-ribbon__go" href="${T.offer || "offer.html"}">${T.button || ""}</a>
        <a class="trial-ribbon__login" href="login.html">${T.login || ""}</a>
      </div>`;
    at.parentNode.insertBefore(box, at);
  }

  document.addEventListener("DOMContentLoaded", ribbon);

  // <base> sends "#about" to the site's front door; keep it on this page
  document.addEventListener("click", (e) => {
    const a = e.target.closest && e.target.closest('a[href^="#"]');
    if (!a || e.defaultPrevented) return;
    const hash = a.getAttribute("href");
    e.preventDefault();
    if (hash.length < 2) return;
    if (location.hash === hash) {
      const el = document.getElementById(hash.slice(1));
      if (el) el.scrollIntoView();
    } else {
      location.hash = hash;
    }
  });
})();
