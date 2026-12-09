"use strict";

/* ---------------------------------------------------------------
   תוכנית "פרק חדש כל יום" (אברהם, 2026-12-09): מנוי בתוכנית הזו מקבל פרק חדש בכל יום בקבוצת הוואטסאפ של
   המנויים, ובאתר פתוחים לו הפרקים שיצאו בשבועיים האחרונים. שאר הפרקים והסיפורים בהמשכים מוצגים
   עם מנעול, ולחיצה עליהם מזמינה למנוי המלא. הבדיחות פתוחות כולן, והפרקים הפתוחים עולים לראש המדור שלהם
   (אברהם, 10.12). מנוי מלא לא מרגיש בקובץ הזה בכלל.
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
    "The episodes that are open for you now": "Les épisodes ouverts pour vous en ce moment",
    "These are the episodes of the last two weeks, and all the jokes are open as well. Tap a name to go to the episode.": "Voici les épisodes des deux dernières semaines, et toutes les blagues sont ouvertes aussi. Touchez un nom pour aller à l'épisode.",
    "Your first episode is on its way, and from then on it will be open here as well.": "Votre premier épisode arrive bientôt, et il sera alors ouvert ici aussi.",
    "Would you like everything to be open, including the serial stories?": "Vous voulez que tout soit ouvert, y compris les histoires à suivre ?",
  };
  const L = (he, en) => (LANG === "en" ? en : LANG === "fr" ? FR[en] || en : he);
  const P = window.ZKB_PLANS || { daily: { price: 22, days: 14 }, full: { price: 26 }, offerUrl: "offer.html" };
  let rows = null; // null: the full plan, nothing here runs
  let open = null;
  const FREE = "#cat-jokes"; // the whole jokes section is open in the daily plan (Avraham, 10.12)

  function slugOf(src) {
    const name = String(src || "").split("/").pop();
    return name.includes("-sfx") ? name.slice(0, name.lastIndexOf("-sfx")) : name.replace(/\.[^.]+$/, "");
  }

  function locked(el) {
    if (!open || !el) return false;
    if (el.closest && el.closest(FREE)) return false;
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

  // brings a card that is under "show more" or inside a closed folder onto the screen
  function goTo(card) {
    if (card.hidden) {
      card.hidden = false;
      card.removeAttribute("data-overflow-card");
    }
    const body = card.closest('[id^="niche-body-"]');
    if (body && typeof openNiche === "function") openNiche(body);
    card.scrollIntoView({ behavior: "smooth", block: "center" });
    const btn = card.querySelector(".player__btn");
    if (btn) btn.focus({ preventScroll: true });
  }

  function mark() {
    const host = document.getElementById("category-sections");
    if (!open || !host || host.dataset.planMarked || !host.querySelector(".content-card")) return;
    host.dataset.planMarked = "1";
    document.body.classList.add("plan-daily");
    const cardOf = new Map();
    host.querySelectorAll(".content-card").forEach((card) => {
      const player = card.querySelector(".player[data-src]");
      const slug = player ? slugOf(player.dataset.src) : "";
      if (slug && open.has(slug)) {
        if (!cardOf.has(slug)) cardOf.set(slug, card);
        return;
      }
      if (card.closest(FREE)) return;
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

    const list = rows.filter((r) => cardOf.has(r.slug));
    const seen = new Set();
    const items = list
      .filter((r) => (seen.has(r.slug) ? false : seen.add(r.slug)))
      .map((r) => {
        const t = cardOf.get(r.slug).querySelector(".content-card__title");
        return `<li><button class="plan-bar__ep" type="button" data-plan-slug="${r.slug}">${t ? t.textContent : r.slug}</button></li>`;
      })
      .join("");
    const bar = document.createElement("section");
    bar.className = "plan-bar";
    bar.setAttribute("aria-labelledby", "plan-bar-title");
    bar.innerHTML = `
      <div class="plan-bar__inner">
        <h2 id="plan-bar-title" class="plan-bar__title">${L("הפרקים שפתוחים לכם עכשיו", "The episodes that are open for you now")}</h2>
        <p class="plan-bar__text">${
          items
            ? L("אלה הפרקים שיצאו בקבוצת המנויים בשבועיים האחרונים, וגם כל הבדיחות פתוחות לכם. לחצו על שם של פרק כדי להגיע אליו.", "These are the episodes of the last two weeks, and all the jokes are open as well. Tap a name to go to the episode.")
            : L("הפרק הראשון שלכם יגיע בקרוב לקבוצת המנויים, ומאותו רגע הוא יהיה פתוח גם כאן.", "Your first episode is on its way, and from then on it will be open here as well.")
        }</p>
        ${items ? `<ol class="plan-bar__list">${items}</ol>` : ""}
        <p class="plan-bar__more">${L("רוצים שכל התכנים יהיו פתוחים, כולל הסיפורים בהמשכים?", "Would you like everything to be open, including the serial stories?")}
          <a href="${P.offerUrl}?upgrade=1">${L("לפרטים על המנוי המלא", "About the full plan")}</a></p>
      </div>`;
    host.parentNode.insertBefore(bar, host);
    bar.addEventListener("click", (e) => {
      const b = e.target.closest("[data-plan-slug]");
      if (b && cardOf.has(b.dataset.planSlug)) goTo(cardOf.get(b.dataset.planSlug));
    });
  }

  function set(list) {
    rows = Array.isArray(list) ? list : [];
    open = new Set(rows.map((r) => r.slug));
    mark();
  }

  window.ZkbPlan = { set, locked, invite, limited: () => !!open };
  if (window.zkbDailyPlan) set(window.zkbDailyPlan); // js/auth.js got here first
  // the cards are built by js/app.js on DOMContentLoaded, in a listener that is registered after this one
  document.addEventListener("DOMContentLoaded", () => setTimeout(mark, 0));
  window.addEventListener("load", mark);
})();
