"use strict";

/* ---------------------------------------------------------------
   תוכנית "פרק חדש כל יום" (אברהם, 2026-12-09): מנוי בתוכנית הזו מקבל פרק חדש בכל יום בקבוצת הוואטסאפ של
   המנויים, ובאתר פתוחים לו הפרקים שיצאו בשבועיים האחרונים. שאר הפרקים והסיפורים בהמשכים מוצגים
   עם מנעול, ולחיצה עליהם מזמינה למנוי המלא. הבדיחות פתוחות כולן, והפרקים הפתוחים עולים לראש המדור שלהם
   (אברהם, 10.12). אין בראש האתר רשימה של הפרקים הפתוחים: שיגלו את זה לבד (אברהם, 10.12).
   מנוי מלא לא מרגיש בקובץ הזה בכלל.
     * איזה פרקים פתוחים: הטבלה daily_plan_episodes (supabase/migrations/0037), שממלא
       רוני המתכנת/Tools/daily_plan/schedule.py. js/auth.js טוען אותה לפני שהדף נחשף וקורא ל-set().
     * מחירים: js/plans.config.js.
     * לבדיקה: מנוי מלא שמוסיף ?plan=daily לכתובת רואה את האתר כמו מנוי "פרק כל יום".
   window.ZkbPlan.set(rows)     rows: [{ day, slug }], החדש ראשון
   window.ZkbPlan.locked(el)    נקרא מהנגן (js/app.js) לפני שפרק מתחיל, ובזמן "נגן ברצף"
   window.ZkbPlan.invite()      החלון שמזמין למנוי המלא
--------------------------------------------------------------- */
(function () {
  // the English and the French sites load this same file
  const LANG = document.documentElement.lang;
  const FR = {
    "This episode is open in the full plan": "Cet épisode est ouvert dans l'abonnement complet",
    "Your plan opens the episodes of the last two weeks. The full plan opens everything: every story in every section and the serial stories.":
      "Votre abonnement ouvre les épisodes des deux dernières semaines. L'abonnement complet ouvre tout : toutes les histoires de toutes les rubriques et les histoires à suivre.",
    "About the full plan": "En savoir plus sur l'abonnement complet",
    "Not now": "Pas maintenant",
    "Locked, open in the full plan: ": "Verrouillé, ouvert dans l'abonnement complet : ",
    "Open in the full plan": "Ouvert dans l'abonnement complet",
  };
  const L = (he, en) => (LANG === "en" ? en : LANG === "fr" ? FR[en] || en : he);
  const P = window.ZKB_PLANS || { daily: { price: 26, days: 14 }, full: { price: 29 }, offerUrl: "offer.html" };
  let rows = null; // null: the full plan, nothing here runs
  let open = null;
  // Two weeks' trial of the subscription plan (Avraham, 28.12: "שהסיפורים יהיו מוגבלים ויהיה כתוב שהם זמינים למנויים -
  // וכל שאר התכנים שיהיו פתוחים"). js/trial.js calls trial() once the server says the cohort's link is valid. Only these
  // sections are locked; "ידעני והחלום הגדול" (OWN) stays with js/dream-lock.js, as for everyone.
  // 29.12, Avraham: "רק הסיפורים בהמשכים סגורים הסיפורי צדיקים צריכים להיות פתוחים" - "זה קרה באמת" is open in the trial.
  let trialMode = false;
  const TRIAL_LOCKED = ["#cat-serials"];
  const T = (window.ZKB_PLANS && window.ZKB_PLANS.trial) || {
    chip: "פתוח למנויים",
    note: "הסיפורים בהמשכים פתוחים למנויים.",
    title: "הסיפורים בהמשכים פתוחים למנויים",
    text: "בשבועיים ההתנסות פתוחים לכם באתר כל התכנים, חוץ מהסיפורים בהמשכים. במנוי, ב-{price} ₪ לחודש לכל המשפחה, נפתחים לכם גם כל הסיפורים בהמשכים.",
    button: "לפרטים על המנוי",
    link: "לפרטים על המנוי",
    offer: "offer.html?c=trial#plans",
  };
  // The limited public site, sipurim/ (js/public.js, Avraham 31.12 + 2.1.2027: "שהאתר יראה ממש כמו האתר הרגיל רק עם
  // השינויים ... של מה לא זמין וסימון שזה זמין למנויים"): the episodes in the list are open, every other one is covered
  // with "פתוח למנויים". The wording: js/plans.config.js (publicSite).
  let pubMode = false;
  const PUB = Object.assign({
    chip: "פתוח למנויים",
    title: "הפרק הזה פתוח למנויים",
    text: "במנוי פתוחים לכם כל הפרקים באתר, מכל המדורים: {price} ₪ לחודש לכל המשפחה, והשבועיים הראשונים ב-{first} ₪.",
    button: "לפרטים על המנוי",
    offer: "offer.html?c=seo#plans",
  }, (window.ZKB_PLANS && window.ZKB_PLANS.publicSite) || {});
  const fill = (t) => String(t).replace("{price}", P.full.price).replace("{first}", P.firstMonth == null ? 1 : P.firstMonth);
  // a recording is known by its file, a spot-the-difference card by its first picture
  function cardSlug(card) {
    const player = card.querySelector(".player[data-src]");
    if (player) return slugOf(player.dataset.src);
    const img = card.querySelector(".spot-card__frame img");
    return img ? slugOf(img.getAttribute("src")) : "";
  }
  const inTrialLock = (el) => !!(el.closest && !el.closest(OWN) && TRIAL_LOCKED.some((s) => el.closest(s)));
  const FREE = "#cat-jokes"; // the whole jokes section is open in the daily plan (Avraham, 10.12)
  // "ידעני והחלום הגדול" is sold on its own, in every plan (Avraham, 22.12): js/dream-lock.js decides there, so chapter 1
  // stays open here too and the other chapters do not say "open in the full plan"
  const OWN = "#niche-body-serials-dream";

  function slugOf(src) {
    const name = String(src || "").split("/").pop();
    return name.includes("-sfx") ? name.slice(0, name.lastIndexOf("-sfx")) : name.replace(/\.[^.]+$/, "");
  }

  function locked(el) {
    if (trialMode && el) return inTrialLock(el);
    if (!open || !el) return false;
    if (el.closest && ((!pubMode && el.closest(FREE)) || el.closest(OWN))) return false;
    const player = el.matches && el.matches(".player") ? el : el.querySelector && el.querySelector(".player[data-src]");
    return !player || !open.has(slugOf(player.dataset.src));
  }

  let dialog = null;
  let lastFocus = null;
  function closeInvite() {
    if (!dialog) return;
    dialog.classList.remove("plan-invite--open");
    dialog.hidden = true;
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  function invite() {
    if ((trialMode || pubMode) && !dialog) {
      const X = pubMode ? PUB : T;
      // the trial's own window: the same look, its own words (no "your plan opens the last two weeks")
      dialog = document.createElement("div");
      dialog.className = "plan-invite";
      dialog.hidden = true;
      dialog.innerHTML = `
        <div class="plan-invite__box" role="dialog" aria-modal="true" aria-labelledby="plan-invite-title">
          <span class="plan-invite__lock" aria-hidden="true">🔒</span>
          <h2 id="plan-invite-title" class="plan-invite__title">${X.title}</h2>
          <p class="plan-invite__text">${fill(X.text)}</p>
          <a class="btn btn--primary plan-invite__go" href="${X.offer}">${X.button}</a>
          <button class="btn btn--outline plan-invite__close" type="button">לא עכשיו</button>
        </div>`;
      document.body.appendChild(dialog);
      dialog.addEventListener("click", (e) => {
        if (e.target === dialog || e.target.closest(".plan-invite__close")) closeInvite();
        if (e.target.closest(".plan-invite__go") && window.ZkbTrial) window.ZkbTrial.event("offer");
      });
      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && dialog && !dialog.hidden) closeInvite();
      });
    }
    if (trialMode && window.ZkbTrial) window.ZkbTrial.event("lock");
    if (!dialog) {
      dialog = document.createElement("div");
      dialog.className = "plan-invite";
      dialog.hidden = true;
      dialog.innerHTML = `
        <div class="plan-invite__box" role="dialog" aria-modal="true" aria-labelledby="plan-invite-title">
          <span class="plan-invite__lock" aria-hidden="true">🔒</span>
          <h2 id="plan-invite-title" class="plan-invite__title">${L("הפרק הזה פתוח במנוי המלא", "This episode is open in the full plan")}</h2>
          <p class="plan-invite__text">${L(
            `במנוי שלכם פתוחים באתר הפרקים של השבועיים האחרונים. במנוי המלא, ב-${P.full.price} ₪ לחודש, פתוחים לכם כל התכנים: כל הסיפורים מכל המדורים והסיפורים בהמשכים.`,
            "Your plan opens the episodes of the last two weeks. The full plan opens everything: every story in every section and the serial stories."
          )}</p>
          <a class="btn btn--primary plan-invite__go" href="${P.offerUrl}?upgrade=1">${L("לפרטים על המנוי המלא", "About the full plan")}</a>
          <button class="btn btn--outline plan-invite__close" type="button">${L("לא עכשיו", "Not now")}</button>
        </div>`;
      document.body.appendChild(dialog);
      dialog.addEventListener("click", (e) => {
        if (e.target === dialog || e.target.closest(".plan-invite__close")) closeInvite();
      });
      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && dialog && !dialog.hidden) closeInvite();
      });
    }
    lastFocus = document.activeElement;
    dialog.hidden = false;
    requestAnimationFrame(() => dialog.classList.add("plan-invite--open"));
    dialog.querySelector(".plan-invite__go").focus();
  }

  function coverCard(card, chip) {
    card.classList.add("content-card--locked");
    const title = card.querySelector(".content-card__title");
    const c = document.createElement("button");
    c.type = "button";
    c.className = "plan-lock";
    c.setAttribute("aria-label", (pubMode ? PUB.chip + ": " : trialMode ? T.chip + ": " : L("פרק נעול, פתוח במנוי המלא: ", "Locked, open in the full plan: ")) + (title ? title.textContent : ""));
    c.innerHTML = `<span class="plan-lock__chip">🔒 ${chip}</span>`;
    card.appendChild(c);
    // what is under the cover is out of the keyboard's way as well
    card.querySelectorAll("button, a, input, select, [tabindex]").forEach((x) => {
      if (x !== c) x.setAttribute("tabindex", "-1");
    });
  }

  function markTrial(host) {
    host.dataset.planMarked = "1";
    document.body.classList.add("plan-trial");
    TRIAL_LOCKED.forEach((sel) => {
      const section = host.querySelector(sel);
      if (!section) return;
      section.querySelectorAll(".content-card").forEach((card) => {
        if (!card.closest(OWN)) coverCard(card, T.chip);
      });
      // a line under the section's heading says it in words, not only on the cards
      const head = section.querySelector(".category-section__tagline") || section.querySelector(".category-section__head");
      if (head && !section.querySelector(".plan-note")) {
        const note = document.createElement("p");
        note.className = "plan-note";
        note.innerHTML = `<span aria-hidden="true">🔒</span> ${T.note} <a href="${T.offer}">${T.link}</a>`;
        note.querySelector("a").addEventListener("click", () => window.ZkbTrial && window.ZkbTrial.event("offer"));
        head.insertAdjacentElement("afterend", note);
      }
    });
    host.addEventListener("click", (e) => {
      if (e.target.closest(".plan-lock")) invite();
    });
  }

  function mark() {
    const host = document.getElementById("category-sections");
    if (trialMode && host && !host.dataset.planMarked && host.querySelector(".content-card")) return markTrial(host);
    if (!open || !host || host.dataset.planMarked || !host.querySelector(".content-card")) return;
    host.dataset.planMarked = "1";
    document.body.classList.add(pubMode ? "plan-public" : "plan-daily");
    const cardOf = new Map();
    host.querySelectorAll(".content-card").forEach((card) => {
      const slug = pubMode ? cardSlug(card) : (card.querySelector(".player[data-src]") ? slugOf(card.querySelector(".player[data-src]").dataset.src) : "");
      if (slug && open.has(slug)) {
        if (!cardOf.has(slug)) cardOf.set(slug, card);
        return;
      }
      if ((!pubMode && card.closest(FREE)) || card.closest(OWN)) return;
      if (pubMode) return coverCard(card, PUB.chip);
      card.classList.add("content-card--locked");
      const title = card.querySelector(".content-card__title");
      const cover = document.createElement("button");
      cover.type = "button";
      cover.className = "plan-lock";
      cover.setAttribute("aria-label", L("פרק נעול, פתוח במנוי המלא: ", "Locked, open in the full plan: ") + (title ? title.textContent : ""));
      cover.innerHTML = `<span class="plan-lock__chip">🔒 ${L("פתוח במנוי המלא", "Open in the full plan")}</span>`;
      card.appendChild(cover);
      // what is under the cover is out of the keyboard's way as well
      card.querySelectorAll("button, a, input, select, [tabindex]").forEach((x) => {
        if (x !== cover) x.setAttribute("tabindex", "-1");
      });
    });
    host.addEventListener("click", (e) => {
      if (e.target.closest(".plan-lock")) invite();
    });

    // the open episodes go to the top of their section, the newest first
    const parents = new Set();
    rows
      .filter((r) => cardOf.has(r.slug))
      .reverse()
      .forEach((r) => {
        const card = cardOf.get(r.slug);
        const first = card.parentNode.querySelector(":scope > .content-card");
        if (first && first !== card) card.parentNode.insertBefore(card, first);
        if (card.hidden) {
          card.hidden = false;
          card.removeAttribute("data-overflow-card");
        }
        parents.add(card.parentNode);
      });
    // picture and text keep alternating sides after the move
    parents.forEach((p) => {
      const cards = [...p.querySelectorAll(":scope > .content-card:not(.content-card--full)")];
      if (!cards.some((c) => c.classList.contains("content-card--reverse"))) return;
      cards.forEach((c, i) => c.classList.toggle("content-card--reverse", i % 2 === 1));
    });
  }

  function set(list) {
    rows = Array.isArray(list) ? list : [];
    open = new Set(rows.map((r) => r.slug));
    mark();
  }

  // js/trial.js: the cohort's link is valid, so the stories are locked and the rest of the site is open
  function trial() {
    trialMode = true;
    mark();
  }

  // js/public.js: the limited public site. slugs: the open episodes, in the order they should stand at the top.
  function pub(slugs) {
    pubMode = true;
    set((slugs || []).map((slug) => ({ slug })));
  }

  window.ZkbPlan = { set, locked, invite, trial, pub, limited: () => !!open || trialMode };
  if (window.zkbDailyPlan) set(window.zkbDailyPlan); // js/auth.js got here first
  // the cards are built by js/app.js on DOMContentLoaded, in a listener that is registered after this one
  document.addEventListener("DOMContentLoaded", () => setTimeout(mark, 0));
  window.addEventListener("load", mark);
})();
