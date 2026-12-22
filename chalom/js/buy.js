"use strict";
/* ידעני והחלום הגדול, דף המכירה (chalom/buy/). המסלולים, המחירים, השאלות והתגובות באים מ-../js/offer.config.js.
   כפתור של מסלול: אם יש למסלול קישור תשלום (checkout) הוא מוביל אליו; אחרת נפתח טופס הזמנה, ההזמנה נשמרת
   (dream_order, supabase/migrations/0036) ואברהם חוזר ללקוח בוואטסאפ. */
(function () {
  const C = window.YdCommon;
  const OFFER = window.DREAM_OFFER || {};
  const DATA = window.DREAM || {};
  const plans = OFFER.plans || [];
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const fromChapter = Number(C.params.get("from")) || null;
  let audience = C.AUDIENCE;

  /* ---------- the plans ---------- */
  function planHTML(p) {
    return `
    <article class="plan" data-plan="${p.id}" data-aud="${p.audience}">
      ${p.badge ? `<span class="plan__badge">${esc(p.badge)}</span>` : ""}
      <h3 class="plan__name">${esc(p.name)}</h3>
      <p class="plan__price"><b>${p.price}</b><span>₪</span></p>
      <p class="plan__unit">${esc(p.unit)}</p>
      ${p.perk ? `<p class="plan__perk">${esc(p.perk)}</p>` : ""}
      <ul class="plan__points">${(p.points || []).map((t) => `<li>${esc(t)}</li>`).join("")}</ul>
      <button class="btn btn--primary" type="button" data-order="${p.id}">${esc(p.cta)}</button>
    </article>`;
  }
  function showAudience(aud, byUser) {
    audience = aud;
    document.querySelectorAll(".plans__tab").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.aud === aud)));
    const shown = [];
    document.querySelectorAll(".plan").forEach((el) => {
      el.hidden = el.dataset.aud !== aud;
      el.classList.remove("plan--lead");
      if (!el.hidden) shown.push(el);
    });
    // one plan stands out: the family plan at home, the whole-school plan (the discounted one) for institutions
    const lead = shown.find((el) => el.dataset.plan === (aud === "school" ? "school" : "family")) || shown[0];
    if (lead) lead.classList.add("plan--lead");
    if (byUser) C.track("tab-" + aud);
  }
  function setupPlans() {
    document.getElementById("plans-grid").innerHTML = plans.map(planHTML).join("");
    document.querySelectorAll(".plans__tab").forEach((b) => b.addEventListener("click", () => showAudience(b.dataset.aud, true)));
    showAudience(audience);
    const launch = document.querySelector("[data-launch]");
    if (launch) launch.textContent = OFFER.launchNote || "";
    const family = plans.find((p) => p.id === "family") || {};
    const klass = plans.find((p) => p.id === "class") || {};
    const school = plans.find((p) => p.id === "school") || {};
    const hero = document.querySelector("[data-hero-price]");
    if (hero) {
      hero.textContent = C.AUDIENCE === "school"
        ? `${klass.price} ₪ לכיתה, ${school.price} ₪ למוסד שלם. תשלום אחד, בלי מנוי.`
        : `${family.price} ₪ לכל המשפחה. תשלום אחד, בלי מנוי.`;
      if (OFFER.ages) hero.textContent += " " + OFFER.ages;
    }
    const promise = document.querySelector("[data-guarantee]");
    if (promise && OFFER.guarantee) { promise.textContent = OFFER.guarantee; promise.hidden = false; }
  }

  /* ---------- pictures, questions, real words ---------- */
  function setupContent() {
    const strip = document.getElementById("strip");
    strip.innerHTML = (DATA.chapters || []).map((c) =>
      `<img src="../${esc(c.image.src)}" alt="${esc(c.image.alt)}" width="168" height="126" loading="lazy">`).join("");
    strip.tabIndex = 0;
    document.getElementById("faq-list").innerHTML = (OFFER.faq || [])
      .filter((f) => !f.audience || f.audience === C.AUDIENCE)
      .map((f) => `<details><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`).join("");
    document.getElementById("faq-list").addEventListener("toggle", (e) => {
      if (e.target.open) C.track("faq-open");
    }, true);
    const voices = OFFER.testimonials || [];
    if (voices.length) {
      document.getElementById("voices-list").innerHTML = voices.map((v) =>
        `<blockquote class="voices__item"><p>${esc(v.text)}</p><footer>${esc(v.who || "")}</footer></blockquote>`).join("");
      document.getElementById("voices").hidden = false;
    }
    // back to the first chapter: the audience goes along
    document.querySelectorAll("[data-back]").forEach((a) => { a.href = C.buyUrl(a.getAttribute("href")); });
    document.querySelectorAll("[data-go]").forEach((a) => a.addEventListener("click", () => C.track("go-" + a.dataset.go)));
    // a visitor who came from a locked chapter is told which one he asked for
    const ch = fromChapter && (DATA.chapters || []).find((c) => c.id === fromChapter);
    if (ch) document.getElementById("buy-title").textContent = `פרק ${ch.id}, "${ch.title}", נפתח עם הסדרה המלאה.`;
  }

  /* ---------- the order ---------- */
  const sheet = document.getElementById("order");
  const body = document.getElementById("order-body");
  const form = document.getElementById("order-form");
  const note = document.getElementById("order-note");
  let chosen = null;
  let lastFocus = null;

  function closeOrder() {
    if (sheet.hidden) return;
    sheet.hidden = true;
    document.body.style.overflow = "";
    if (lastFocus && typeof lastFocus.focus === "function") lastFocus.focus();
  }
  function openOrder(p, opener) {
    const pay = (OFFER.checkout || {})[p.id];
    if (pay) {
      C.track("pay-tap", p.id);
      location.href = pay;
      return;
    }
    chosen = p;
    lastFocus = opener;
    document.getElementById("order-plan").textContent = `מסלול ${p.name}: ${p.price} ₪, ${p.unit}`;
    if (PAY && PAY.payOn("dream")) cardText();
    document.getElementById("order-inst-wrap").hidden = p.audience !== "school";
    note.textContent = "";
    sheet.hidden = false;
    document.body.style.overflow = "hidden";
    const first = document.getElementById("order-name");
    if (first) first.focus();
    C.track("order-open", p.id);
  }
  // תשלום בכרטיס (../../js/pay.js, 22.12): כשהוא פתוח, ההזמנה עוברת לדף התשלום ולא לוואטסאפ.
  let PAY = null;
  import("../../js/pay.js").then((m) => {
    PAY = m;
    if (PAY.payOn("dream")) cardPage();
  }, () => {});
  // the page tells the card story too: "how it works" and the answer about getting the chapters (23.12)
  function cardPage() {
    const T = PAY.DREAM_CARD_TEXT;
    const list = document.getElementById("steps-list");
    if (list && T.steps) list.innerHTML = T.steps.map(([t, l]) => `<li><strong>${esc(t)}</strong><span>${esc(l)}</span></li>`).join("");
    if (T.faq) {
      const f = (OFFER.faq || []).find((x) => x.q === T.faq.q);
      if (f) f.a = T.faq.a; // before the questions are drawn
      document.querySelectorAll("#faq-list details").forEach((d) => { // after
        if (d.querySelector("summary").textContent === T.faq.q) d.querySelector("p").textContent = T.faq.a;
      });
    }
  }
  function cardText() {
    const T = PAY.DREAM_CARD_TEXT;
    form.querySelector("[type='submit']").textContent = T.cta;
    document.getElementById("order-lead").textContent = T.lead;
    document.getElementById("order-fine").textContent = T.fine;
    document.getElementById("order-email-wrap").hidden = false;
    form.elements.email.required = true;
    let n = document.getElementById("order-card-note");
    if (!n) {
      n = document.createElement("p");
      n.id = "order-card-note";
      n.className = "invite__text";
      document.getElementById("order-lead").after(n); // under the title and its line (23.12)
    }
    n.textContent = PAY.DREAM_CARD_TEXT.note;
  }
  function payByCard(name, digits, inst, submit) {
    note.textContent = "פותחים את דף התשלום…";
    PAY.startPayment("dream", {
      plan: chosen.id,
      name: name.value.trim(),
      phone: digits,
      email: form.elements.email.value.trim(),
      institution: chosen.audience === "school" ? inst.value.trim() : null,
      c: C.SOURCE || "",
      from: fromChapter || null,
      visitor: C.visitor() || "",
    })
      .then((r) => {
        if (r && r.ok && r.url) {
          C.track("order-sent", chosen.id);
          location.href = r.url;
          return;
        }
        if (r && r.reason === "closed") throw new Error("closed");
        submit.disabled = false;
        note.textContent = r && r.reason === "phone" ? "מספר הטלפון לא התקבל. בדקו אותו ונסו שוב."
          : "דף התשלום לא נפתח. בדקו את החיבור לאינטרנט ונסו שוב, או התקשרו אלינו: 055-918-6168.";
      })
      .catch(() => {
        submit.disabled = false;
        note.textContent = "דף התשלום לא נפתח. בדקו את החיבור לאינטרנט ונסו שוב, או התקשרו אלינו: 055-918-6168.";
        C.track("order-fail", chosen.id);
      });
  }
  function fail(input, text) {
    note.textContent = text;
    input.setAttribute("aria-invalid", "true");
    input.focus();
  }
  function done() {
    body.innerHTML = `
      <div class="order__done">
        <h2 class="invite__title" id="order-title" tabindex="-1">קיבלנו את ההזמנה, תודה!</h2>
        <p class="invite__text">נחזור אליכם בוואטסאפ עם פרטי התשלום למסלול ${esc(chosen.name)}. מיד אחרי התשלום תקבלו את הקישור לכל 15 הפרקים.</p>
        <p class="invite__text">בשבת ובחג לא נשלחות הודעות, ונחזור אליכם מיד אחריהם.</p>
        <button class="btn btn--primary" type="button" data-order-close>סגירה</button>
      </div>`;
    body.querySelector("h2").focus();
  }
  function setupOrder() {
    document.getElementById("plans-grid").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-order]");
      if (!btn) return;
      const p = plans.find((x) => x.id === btn.dataset.order);
      if (p) openOrder(p, btn);
    });
    sheet.addEventListener("click", (e) => {
      if (e.target === sheet || e.target.closest("[data-order-close]")) closeOrder();
    });
    document.addEventListener("keydown", (e) => {
      if (sheet.hidden) return;
      if (e.key === "Escape") closeOrder();
      if (e.key === "Tab") {
        const items = Array.from(sheet.querySelectorAll("input, button, a[href]")).filter((el) => el.offsetParent !== null);
        const first = items[0];
        const last = items[items.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = form.elements.name;
      const phone = form.elements.phone;
      const inst = form.elements.institution;
      const email = form.elements.email;
      [name, phone, inst, email].forEach((el) => el.removeAttribute("aria-invalid"));
      if (name.value.trim().length < 2) return fail(name, "כתבו את השם שלכם, כדי שנדע למי לפנות.");
      const digits = phone.value.replace(/[^0-9+]/g, "");
      if (!/^\+?[0-9]{9,15}$/.test(digits)) return fail(phone, "נראה שחסרות ספרות במספר הטלפון. בדקו ונסו שוב.");
      const card = !!(PAY && PAY.payOn("dream"));
      if (card && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.value.trim())) return fail(email, PAY.DREAM_CARD_TEXT.emailError);
      if (chosen.audience === "school" && inst.value.trim().length < 2) return fail(inst, "כתבו את שם בית הספר או המוסד.");
      const submit = form.querySelector("[type='submit']");
      submit.disabled = true;
      note.textContent = "שולחים…";
      if (card) { payByCard(name, digits, inst, submit); return; }
      if (C.TEST || !C.LIVE) { done(); return; } // a check of the page: nothing is saved
      C.rpc("dream_order", {
        p_plan: chosen.id,
        p_name: name.value.trim(),
        p_phone: digits,
        p_institution: chosen.audience === "school" ? inst.value.trim() : null,
        p_source: C.SOURCE,
        p_from: fromChapter,
        p_visitor: C.visitor(),
      })
        .then((r) => {
          if (!r || !r.ok) throw new Error((r && r.error) || "order");
          C.track("order-sent", chosen.id);
          done();
        })
        .catch(() => {
          submit.disabled = false;
          note.textContent = "ההזמנה לא נשלחה. בדקו את החיבור לאינטרנט ונסו שוב, או התקשרו אלינו: 055-918-6168.";
          C.track("order-fail", chosen.id);
        });
    });
  }

  function setupSparkles() {
    const wrap = document.querySelector(".hero__sparkles");
    if (!wrap) return;
    for (let i = 0; i < 12; i++) {
      const s = document.createElement("span");
      s.className = "sparkle";
      s.textContent = i % 2 ? "✦" : "✧";
      s.style.left = `${Math.random() * 100}%`;
      s.style.top = `${Math.random() * 100}%`;
      s.style.fontSize = `${8 + Math.random() * 14}px`;
      s.style.animationDelay = `${Math.random() * 3.6}s`;
      wrap.appendChild(s);
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    C.applyAudience();
    setupPlans();
    setupContent();
    setupOrder();
    setupSparkles();
    C.track("buy-open", fromChapter || C.params.get("via") || null);
  });
})();
