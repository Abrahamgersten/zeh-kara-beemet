"use strict";

/* ---------------------------------------------------------------
   "ידעני והחלום הגדול" נמכר בנפרד (אברהם, 22.12.2026): "שהסיפור בהמשכים של ללמוד לחלום ללמוד להגשים יהיה נעול בפני
   המנויים הקבועים ויהיה פתוח לפני מי שמשלם באופן עצמאי לזה. צריך שיהיה את הטריילר ... (לא למורים אלא להורים)
   וגישה לפרק הראשון ושהוא יופיע בסוף הרשימה של הסיפורים בהמשכים".
     * פתוחים לכולם: הטריילר להורים (niche.trailer ב-js/app.js) ופרק 1.
     * פרקים 2 עד 15 נעולים לכל מי שנכנס לאתר, גם במנוי המלא וגם בקישור המתנה, עד שהדפדפן נכנס עם הטלפון שאיתו קנו.
     * הכניסה היא אותה כניסה של כתובת הרוכשים yedani/ (dream/js/gate.js, dream_enter במיגרציה 0039). זה אותו אתר
       ואותו דפדפן: מי שכבר נכנס שם פתוח לו גם כאן, ומי שנכנס כאן לא תופס מכשיר נוסף.
     * בחשבון של אברהם ומנהלי האתר (zkb_admin, ש-js/staff.js מסמן אחרי is_admin) כל 15 הפרקים פתוחים, ולכן גם
       כפתורי השיתוף שלהם (אברהם, 29.12.2026).
     * אחרי פרק 1 יש כרטיס שמזמין לרכוש, וכל פרק נעול פותח את אותו כרטיס בחלון. הקישור: דף המכירה chalom/buy/ עם
       ?c=main-site, כדי שיהיה אפשר לספור קונים שבאו מהאתר.
     * הנוסחים ב-TEXT. המחיר נלקח מ-chalom/js/offer.config.js, כדי שיהיה כתוב במקום אחד.
   window.ZkbDream.locked(el)   נקרא מהנגן (js/app.js) לפני שפרק מתחיל, וב"נגן ברצף"
   window.ZkbDream.invite()     החלון שמזמין לרכוש (ובו גם כניסה עם הטלפון)
--------------------------------------------------------------- */
(function () {
  const TEXT = {
    chip: "🔒 נפתח ברכישת הסיפור",
    coverLabel: "פרק נעול, נפתח ברכישת הסיפור: ",
    eyebrowCard: "הסיפור הזה נמכר בנפרד מהמנוי",
    eyebrowDialog: "🔒 הפרק הזה נפתח ברכישת הסיפור",
    title: "ומה כתוב בהזמנה של סבא?",
    text: "בפרק הבא סבא מגלה לידעני את הסוד הראשון. אחריו מחכים עוד שנים עשר סודות, ב-14 פרקים שהילדים ירצו לשמוע עד הסוף.",
    points: ["כל 15 הפרקים, יותר משעתיים של האזנה", "שלוש שאלות של סבא בסוף כל פרק", "הפנקס של ידעני להדפסה"],
    go: "ממשיכים לפרק 2 ולכל הסדרה",
    later: "לא עכשיו",
    have: "כבר רכשתם? כניסה עם הטלפון",
    label: "מספר הטלפון שאיתו הזמנתם",
    button: "פתיחת הסיפור",
    wait: "רק רגע, אנחנו בודקים את המספר.",
    bad: "המספר הזה נראה לא שלם. בדקו אותו והקלידו אותו שוב.",
    unknown: "לא מצאנו רכישה על המספר הזה. אם שילמתם ממש עכשיו, הכניסה נפתחת אחרי שאנחנו מאשרים את התשלום.",
    devices: "המספר הזה כבר מחובר במספר המכשירים שהמסלול שלכם מאפשר. כתבו לנו בוואטסאפ ונשחרר לכם מקום.",
    offline: "לא הצלחנו להתחבר לבדיקה. בדקו שיש אינטרנט ונסו שוב.",
    opened: "✨ הסיפור נפתח לכם. כל 15 הפרקים פתוחים בדפדפן הזה.",
  };
  const BUY = "chalom/buy/?c=main-site";
  const OFFER_JS = "chalom/js/offer.config.js";
  const IMAGE = "assets/images/dream-ch02.jpeg"; // the picture of chapter 2, as in the taste site's invitation
  const BODY = "niche-body-serials-dream"; // the folder js/app.js draws for the niche "dream" of the serials
  const FREE = new Set(["dream-ch01"]);
  const API = "https://nuadpewhrhpdgznbbqbs.supabase.co/rest/v1/rpc/dream_enter";
  const KEY = "sb_publishable_AcpmlZnxKM4yJxr1OsoSjw_CG6Kt2pz"; // the publishable key, as in dream/js/gate.js

  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  function get(k) {
    try { return localStorage.getItem(k); } catch (e) { return null; }
  }
  function set(k, v) {
    try { v == null ? localStorage.removeItem(k) : localStorage.setItem(k, v); } catch (e) { /* private browsing */ }
  }
  // the same device id and phone as yedani/ (dream/js/gate.js)
  function device() {
    let d = get("yd-device");
    if (!d) {
      d = Array.from(crypto.getRandomValues(new Uint8Array(16)), (b) => b.toString(16).padStart(2, "0")).join("");
      set("yd-device", d);
    }
    return d;
  }
  function ask(phone) {
    return fetch(API, {
      method: "POST",
      headers: { apikey: KEY, Authorization: "Bearer " + KEY, "Content-Type": "application/json" },
      body: JSON.stringify({ p_phone: phone, p_device: device() }),
    }).then((r) => {
      if (!r.ok) throw new Error("http " + r.status);
      return r.json();
    });
  }

  function slugOf(src) {
    const name = String(src || "").split("/").pop();
    return name.includes("-sfx") ? name.slice(0, name.lastIndexOf("-sfx")) : name.replace(/\.[^.]+$/, "");
  }
  const slugOfCard = (card) => {
    const p = card.querySelector(".player[data-src]");
    return p ? slugOf(p.dataset.src) : "";
  };

  // his own account (and the site's admins): everything open, with no purchase (Avraham, 29.12)
  const owner = () => get("zkb_admin") === "1";
  let unlocked = owner() || !!get("yd-phone");
  let justOpened = false;

  function locked(el) {
    if (unlocked || !el) return false;
    const player = el.matches && el.matches(".player") ? el : el.querySelector && el.querySelector(".player[data-src]");
    const slug = player ? slugOf(player.dataset.src) : "";
    return /^dream-ch\d+$/.test(slug) && !FREE.has(slug);
  }

  /* ---------- the price, from the dream sales page's own settings ---------- */
  let offerLoading = false;
  function fillPrice() {
    const o = window.DREAM_OFFER;
    const fam = o && o.plans && o.plans.find((p) => p.id === "family");
    if (!fam) return;
    const line = `${o.launchNote ? o.launchNote + ": " : ""}${fam.price} ₪, ${fam.unit}`;
    document.querySelectorAll("[data-dream-price]").forEach((p) => (p.textContent = line));
  }
  function loadOffer() {
    if (window.DREAM_OFFER) return fillPrice();
    if (offerLoading) return;
    offerLoading = true;
    const s = document.createElement("script");
    s.src = OFFER_JS;
    s.onload = fillPrice;
    document.head.appendChild(s);
  }

  /* ---------- the invitation: one card, after chapter 1 and in the window ---------- */
  let uid = 0;
  function saleHTML(inDialog) {
    uid += 1;
    const id = "dream-phone-" + uid;
    return `
      <img class="dream-sale__img" src="${IMAGE}" alt="" width="112" height="112" loading="lazy">
      <span class="dream-sale__eyebrow">${inDialog ? TEXT.eyebrowDialog : TEXT.eyebrowCard}</span>
      <${inDialog ? "h2" : "h4"} class="dream-sale__title"${inDialog ? ' id="dream-invite-title"' : ""}>${TEXT.title}</${inDialog ? "h2" : "h4"}>
      <p class="dream-sale__text">${TEXT.text}</p>
      <ul class="dream-sale__list">${TEXT.points.map((p) => `<li>${p}</li>`).join("")}</ul>
      <a class="btn btn--primary dream-sale__go" href="${BUY}">${TEXT.go}</a>
      <p class="dream-sale__price" data-dream-price></p>
      <button class="dream-sale__have" type="button" aria-expanded="false" aria-controls="${id}-form">${TEXT.have}</button>
      <form class="dream-sale__form" id="${id}-form" novalidate hidden>
        <label class="dream-sale__label" for="${id}">${TEXT.label}</label>
        <input class="dream-sale__input" id="${id}" type="tel" inputmode="tel" autocomplete="tel" dir="ltr" placeholder="050-0000000" aria-describedby="${id}-msg">
        <button class="btn dream-sale__enter" type="submit">${TEXT.button}</button>
        <p class="dream-sale__msg" id="${id}-msg" role="status" aria-live="polite"></p>
      </form>
      ${inDialog ? `<button class="dream-sale__later" type="button" data-dream-close>${TEXT.later}</button>` : ""}`;
  }

  function wire(root) {
    root.addEventListener("click", (e) => {
      const have = e.target.closest(".dream-sale__have");
      if (!have) return;
      const form = root.querySelector(".dream-sale__form");
      const open = form.hidden;
      form.hidden = !open;
      have.setAttribute("aria-expanded", String(open));
      if (open) form.querySelector("input").focus();
    });
    root.addEventListener("submit", (e) => {
      const form = e.target.closest(".dream-sale__form");
      if (!form) return;
      e.preventDefault();
      const input = form.querySelector("input");
      const msg = form.querySelector(".dream-sale__msg");
      const btn = form.querySelector("button[type=submit]");
      const phone = input.value.replace(/\D/g, "");
      if (phone.length < 9) {
        msg.textContent = TEXT.bad;
        input.setAttribute("aria-invalid", "true");
        input.focus();
        return;
      }
      input.removeAttribute("aria-invalid");
      btn.disabled = true;
      msg.textContent = TEXT.wait;
      ask(phone)
        .then((res) => {
          btn.disabled = false;
          if (res && res.ok) {
            set("yd-phone", phone);
            unlocked = true;
            justOpened = true;
            closeInvite();
            apply();
            return;
          }
          msg.textContent = TEXT[(res && res.reason) || "unknown"] || TEXT.unknown;
          input.focus();
        })
        .catch(() => {
          btn.disabled = false;
          msg.textContent = TEXT.offline;
        });
    });
  }

  let dialog = null;
  let lastFocus = null;
  function closeInvite() {
    if (!dialog || dialog.hidden) return;
    dialog.classList.remove("plan-invite--open");
    dialog.hidden = true;
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  function invite() {
    if (unlocked) return;
    if (!dialog) {
      dialog = document.createElement("div");
      dialog.className = "plan-invite dream-invite";
      dialog.hidden = true;
      dialog.innerHTML = `<div class="plan-invite__box dream-invite__box dream-sale" role="dialog" aria-modal="true" aria-labelledby="dream-invite-title">${saleHTML(true)}</div>`;
      document.body.appendChild(dialog);
      wire(dialog);
      dialog.addEventListener("click", (e) => {
        if (e.target === dialog || e.target.closest("[data-dream-close]")) closeInvite();
      });
      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && dialog && !dialog.hidden) closeInvite();
      });
    }
    loadOffer();
    lastFocus = document.activeElement;
    dialog.hidden = false;
    requestAnimationFrame(() => dialog.classList.add("plan-invite--open"));
    dialog.querySelector(".dream-sale__go").focus();
  }

  /* ---------- the folder: locks on chapters 2-15, the card after chapter 1 ---------- */
  function lockCard(card) {
    if (card.querySelector(".dream-lock")) return;
    card.classList.add("content-card--locked");
    const title = card.querySelector(".content-card__title");
    const cover = document.createElement("button");
    cover.type = "button";
    cover.className = "dream-lock";
    cover.setAttribute("aria-label", TEXT.coverLabel + (title ? title.textContent : ""));
    cover.innerHTML = `<span class="plan-lock__chip dream-lock__chip">${TEXT.chip}</span>`;
    card.appendChild(cover);
    // what is under the cover is out of the keyboard's way as well (and comes back when the story is opened)
    card.querySelectorAll("button, a, input, select, [tabindex]").forEach((x) => {
      if (x === cover || x.hasAttribute("data-dream-tab")) return;
      x.setAttribute("data-dream-tab", x.getAttribute("tabindex") ?? "");
      x.setAttribute("tabindex", "-1");
    });
  }
  function unlockCard(card) {
    card.classList.remove("content-card--locked");
    card.querySelectorAll(".dream-lock").forEach((c) => c.remove());
    card.querySelectorAll("[data-dream-tab]").forEach((x) => {
      const t = x.getAttribute("data-dream-tab");
      if (t) x.setAttribute("tabindex", t);
      else x.removeAttribute("tabindex");
      x.removeAttribute("data-dream-tab");
    });
  }

  let watched = false;
  function apply() {
    const body = document.getElementById(BODY);
    if (!body || !body.querySelector(".content-card")) return;
    const cards = [...body.querySelectorAll(".content-card")];
    const free = cards.find((c) => FREE.has(slugOfCard(c)));
    let card = body.querySelector(".dream-sale--card");
    if (unlocked) {
      cards.forEach(unlockCard);
      if (card) card.remove();
      if (justOpened && !body.querySelector(".dream-sale--open")) {
        const ok = document.createElement("p");
        ok.className = "dream-sale--open";
        ok.setAttribute("role", "status");
        ok.textContent = TEXT.opened;
        (free || cards[0]).after(ok);
      }
      return;
    }
    cards.forEach((c) => {
      if (!FREE.has(slugOfCard(c))) lockCard(c);
    });
    if (!card) {
      card = document.createElement("aside");
      card.className = "dream-sale dream-sale--card";
      card.setAttribute("aria-label", TEXT.eyebrowCard);
      card.innerHTML = saleHTML(false);
      (free || cards[0]).after(card);
      wire(card);
      // the price is loaded only when the card is about to be seen
      if ("IntersectionObserver" in window) {
        const io = new IntersectionObserver((en) => {
          if (en.some((x) => x.isIntersecting)) {
            io.disconnect();
            loadOffer();
          }
        }, { rootMargin: "300px" });
        io.observe(card);
      } else loadOffer();
    }
    if (window.DREAM_OFFER) fillPrice();
    if (!watched) {
      watched = true;
      body.addEventListener("click", (e) => {
        if (e.target.closest(".dream-lock")) invite();
      });
    }
  }

  // already in on this browser: the story opens at once, and the server is asked again in the background
  // (a refund or a phone taken off the list closes it again), as on yedani/
  const saved = get("yd-phone");
  if (saved) {
    ask(saved)
      .then((res) => {
        if (res && res.ok === false) {
          set("yd-phone", null);
          unlocked = owner();
          apply();
        }
      })
      .catch(() => {});
  }

  // js/staff.js has asked is_admin: the first visit of an admin on a device opens at once, and another account that
  // signs in on his device is locked again
  window.addEventListener("zkb:admin", (e) => {
    const next = !!e.detail || !!get("yd-phone");
    if (next === unlocked) return;
    unlocked = next;
    if (next) closeInvite();
    apply();
  });

  window.ZkbDream = { locked, invite, open: () => unlocked };
  // the cards are built by js/app.js on DOMContentLoaded, in a listener that is registered after this one
  document.addEventListener("DOMContentLoaded", () => setTimeout(apply, 0));
  window.addEventListener("load", apply);
})();
