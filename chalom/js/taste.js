"use strict";
/* ידעני והחלום הגדול, אתר הטעימה (chalom/): מה שקורה סביב הפרק הראשון.
   הנגן, השאלות של סבא והפרקים הנעולים מצוירים ע"י ../dream/js/app.js (אותו קוד של האתר המלא). כאן:
   - ההזמנה לסדרה המלאה, שעולה כשהפרק הראשון מסתיים (אחרי השאלות של סבא, אם הן עלו);
   - הפס התחתון, שמופיע מרגע שהפרק נשמע עד סופו, גם בביקור הבא;
   - שורת המחיר (מ-js/offer.config.js), הקישורים לדף המכירה לפי הקהל, והמעקב. */
(function () {
  const C = window.YdCommon;
  const OFFER = window.DREAM_OFFER || {};
  const DATA = window.DREAM || {};
  const HEARD_KEY = "yd-taste-heard";
  const school = C.AUDIENCE === "school";
  const plan = (id) => (OFFER.plans || []).find((p) => p.id === id) || {};
  const total = DATA.total || 15;

  function heard() {
    try { return localStorage.getItem(HEARD_KEY) === "1"; } catch (e) { return false; }
  }
  function setHeard() {
    try { localStorage.setItem(HEARD_KEY, "1"); } catch (e) { /* private mode: the bar shows for this visit only */ }
  }

  function priceLine() {
    return school
      ? `${plan("class").price} ₪ לכיתה, ${plan("school").price} ₪ למוסד שלם. תשלום אחד.`
      : `${plan("family").price} ₪ לכל המשפחה, תשלום אחד. ${plan("family").perk || ""}.`;
  }

  /* ---------- links to the sales page ---------- */
  function setupBuyLinks() {
    document.querySelectorAll("[data-buy]").forEach((a) => {
      a.href = C.buyUrl(a.getAttribute("href"), { via: a.dataset.buy });
      a.addEventListener("click", () => C.track(a.dataset.buy + "-tap"));
    });
    // the locked chapters are drawn by app.js before this file runs
    document.querySelectorAll("[data-locked]").forEach((a) => {
      a.href = C.buyUrl(a.getAttribute("href"));
      a.addEventListener("click", () => C.track("locked-tap", a.dataset.locked));
    });
    document.querySelectorAll("[data-price-line]").forEach((el) => { el.textContent = priceLine(); });
  }

  /* ---------- the bar at the bottom ---------- */
  function showSticky() {
    const bar = document.getElementById("sticky-buy");
    if (!bar || !bar.hidden) return;
    bar.hidden = false;
    document.body.classList.add("has-sticky");
  }

  /* ---------- the invitation ---------- */
  let sheet = null;
  let lastFocus = null;
  function closeInvite(how) {
    if (!sheet || sheet.hidden) return;
    sheet.hidden = true;
    document.body.style.overflow = "";
    if (how) C.track("invite-" + how);
    if (lastFocus && typeof lastFocus.focus === "function") lastFocus.focus();
  }
  function openInvite() {
    if (!sheet) {
      sheet = document.createElement("div");
      sheet.className = "lightbox invite";
      sheet.hidden = true;
      sheet.innerHTML = `
        <div class="invite__card" role="dialog" aria-modal="true" aria-labelledby="invite-title">
          <button class="invite__close" type="button" aria-label="סגירה" data-invite-close>✕</button>
          <img class="invite__img" src="../assets/images/dream-ch02.jpeg" alt="" width="132" height="132">
          <span class="invite__eyebrow">הפרק הראשון הסתיים</span>
          <h2 class="invite__title" id="invite-title">ומה כתוב בהזמנה של סבא?</h2>
          <p class="invite__text">${school
            ? "הפנקס נפתח בפרק השני, ושם סבא מגלה לידעני את הסוד הראשון. התלמידים יכולים להמשיך איתו עד הסיום."
            : "הפנקס נפתח בפרק השני, ושם סבא מגלה לידעני את הסוד הראשון. הילדים יכולים להמשיך איתו עד הסיום."}</p>
          <ul class="invite__list">
            <li>כל ${total} הפרקים, יותר משעתיים של האזנה</li>
            <li>שלוש שאלות של סבא בסוף כל פרק</li>
            <li>הפנקס של ידעני להדפסה</li>
          </ul>
          <div class="invite__actions">
            <a class="btn btn--primary" href="${C.buyUrl(OFFER.buyHref || "buy/", { via: "invite" })}" data-invite-go>${school ? "לסדרה המלאה לכיתה ולמוסד" : "ממשיכים לפרק 2 ולכל הסדרה"}</a>
            <p class="invite__price">${priceLine()}</p>
            <button class="invite__later" type="button" data-invite-close>לא עכשיו</button>
          </div>
        </div>`;
      document.body.appendChild(sheet);
      sheet.addEventListener("click", (e) => {
        if (e.target === sheet || e.target.closest("[data-invite-close]")) closeInvite("close");
        if (e.target.closest("[data-invite-go]")) C.track("invite-tap");
      });
      document.addEventListener("keydown", (e) => {
        if (!sheet || sheet.hidden) return;
        if (e.key === "Escape") closeInvite("close");
        if (e.key === "Tab") {
          // the focus stays inside the open invitation
          const items = Array.from(sheet.querySelectorAll("a[href], button"));
          const first = items[0];
          const last = items[items.length - 1];
          if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
          else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
        }
      });
    }
    lastFocus = document.activeElement;
    sheet.hidden = false;
    document.body.style.overflow = "hidden";
    sheet.querySelector("[data-invite-go]").focus();
    C.track("invite-view");
  }

  function setupChapterEnd() {
    let played = false;
    document.addEventListener("dream-chapter-playing", () => {
      if (played) return;
      played = true;
      C.track("play");
    });
    document.addEventListener("dream-chapter-ended", (e) => {
      setHeard();
      C.track("heard");
      showSticky();
      if (e.detail && e.detail.quiz) {
        // Sava's questions are up now: the invitation waits until they are closed
        document.addEventListener("zkb-quiz-close", function once() {
          document.removeEventListener("zkb-quiz-close", once);
          C.track("quiz-close");
          setTimeout(openInvite, 350);
        });
      } else {
        openInvite();
      }
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    C.applyAudience();
    setupBuyLinks();
    setupChapterEnd();
    if (heard()) showSticky();
    C.track("page-open");
    // ?invite=1 opens the invitation without listening to the whole chapter (for checking the page)
    if (C.params.get("invite") === "1") openInvite();
  });
})();
