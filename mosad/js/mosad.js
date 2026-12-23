"use strict";
/* דף המכירה לבתי ספר (mosad/). התוכן והמחירים ב-js/mosad.config.js, העיצוב ב-css/mosad.css, המפה ב-PROJECT_MAP.md.
   מה יש כאן: השמיים שמתחלפים לפי החלק שקוראים, נגן אחד לכל הדף (טעימה בשיעור, שלוש טעימות ברצף בארוחה,
   טעימה מכל מדור), ההודעה בקבוצת ההורים, המחירים (רק כשאושרו, או עם ?preview=1), והטופס שפותח מיד דף למנהל
   (submit_school_lead, מיגרציה 0047). כל שלב במשפך נספר ב-school_story_event, עם ?c= לכל מקור. */
(() => {
  const C = window.ZKB_MOSAD || {};
  const DB = "https://nuadpewhrhpdgznbbqbs.supabase.co/rest/v1/rpc/";
  const KEY = "sb_publishable_AcpmlZnxKM4yJxr1OsoSjw_CG6Kt2pz";
  const MAP_STATE = "https://abrahamgersten.github.io/zeh-kara-beemet-audio/map/state.json";
  const q = new URLSearchParams(location.search);
  const preview = q.get("preview") === "1";
  const channel = /^[a-z0-9_-]{1,40}$/.test(q.get("c") || "") ? q.get("c") : null;
  const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[ch]);

  let visitor = null;
  try {
    visitor = localStorage.getItem("zkb_ms_vis");
    if (!visitor) {
      visitor = Array.from(crypto.getRandomValues(new Uint8Array(8)), (b) => b.toString(16).padStart(2, "0")).join("");
      localStorage.setItem("zkb_ms_vis", visitor);
    }
  } catch (e) {
    visitor = null; // private mode: counted without a visitor
  }

  function rpc(name, body) {
    return fetch(DB + name, {
      method: "POST",
      headers: { apikey: KEY, Authorization: "Bearer " + KEY, "Content-Type": "application/json" },
      body: JSON.stringify(body),
      cache: "no-store"
    }).then((r) => r.json().catch(() => null).then((j) => (r.ok ? j : Promise.reject(j || { message: "net" }))));
  }
  const counted = new Set();
  function track(event, plan) {
    const id = event + ":" + (plan || "");
    if (counted.has(id) || preview) return; // Avraham looking at the prices is not a visitor
    counted.add(id);
    rpc("school_story_event", { p_event: event, p_plan: plan || null, p_channel: channel, p_visitor: visitor }).catch(() => {});
  }

  const toast = $("toast");
  let toastT = 0;
  function flash(text) {
    toast.textContent = text;
    toast.classList.add("is-on");
    clearTimeout(toastT);
    toastT = setTimeout(() => toast.classList.remove("is-on"), 3200);
  }
  function copy(text, done) {
    const old = () => {
      const t = document.createElement("textarea");
      t.value = text;
      t.setAttribute("readonly", "");
      t.style.position = "fixed";
      t.style.opacity = "0";
      document.body.appendChild(t);
      t.select();
      try { document.execCommand("copy"); } catch (e) { /* nothing more to try */ }
      t.remove();
    };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).catch(old);
    else old();
    flash(done);
  }

  // ---- the sky follows the part of the day being read ----
  const html = document.documentElement;
  const timed = document.querySelectorAll("[data-time]:not(html)");
  if ("IntersectionObserver" in window) {
    const sky = new IntersectionObserver((list) => {
      list.forEach((en) => { if (en.isIntersecting) html.dataset.time = en.target.dataset.time; });
    }, { rootMargin: "-50% 0px -50% 0px" });
    timed.forEach((el) => sky.observe(el));
  }

  // ---- everything enters once, when it is reached ----
  const once = (el, fn, threshold) => {
    if (!("IntersectionObserver" in window)) { fn(el); return; }
    const io = new IntersectionObserver((list) => {
      list.forEach((en) => { if (en.isIntersecting) { io.unobserve(en.target); fn(en.target); } });
    }, { threshold: threshold || 0.14 });
    io.observe(el);
  };
  document.querySelectorAll("[data-reveal]").forEach((el) => once(el, (x) => x.classList.add("is-in")));
  setTimeout(() => document.querySelectorAll(".ms-hero .kin").forEach((k) => k.classList.add("kin--done")), calm ? 0 : 1950);
  function countUp(el, to) {
    const fmt = (n) => n.toLocaleString("en-US");
    if (calm) { el.textContent = fmt(to); return; }
    const t0 = performance.now();
    const step = (t) => {
      const k = Math.min(1, (t - t0) / 900);
      el.textContent = fmt(Math.round(to * (1 - Math.pow(1 - k, 3))));
      if (k < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }
  document.querySelectorAll(".ms-board [data-count]").forEach((b) => {
    b.textContent = "0";
    once(b, () => countUp(b, Number(b.dataset.count)), 0.6);
  });

  // ---- real numbers: recordings and sections on the site, members of the story groups ----
  fetch("../s/index.json").then((r) => (r.ok ? r.json() : null)).then((j) => {
    const list = (j && j.stories) || [];
    if (!list.length) return;
    $("f-stories").textContent = list.length.toLocaleString("en-US");
    $("f-sections").textContent = String(new Set(list.map((s) => s.category)).size);
  }).catch(() => {});
  fetch(MAP_STATE, { cache: "no-store" }).then((r) => (r.ok ? r.json() : null)).then((j) => {
    const n = j && Number(j.count);
    if (n >= 1000) $("f-members").textContent = (Math.floor(n / 100) * 100).toLocaleString("en-US");
  }).catch(() => {});

  // ---- one player for the whole page: only one sound at a time ----
  const audio = new Audio();
  audio.preload = "none";
  let cur = null; // { owner, x, onTime, onEnd, fading }
  if (window.ZkbTier) window.ZkbTier.watch(audio, () => { if (cur) { const t = audio.currentTime; load(cur.x); audio.currentTime = t; audio.play().catch(() => {}); } });
  function srcOf(x) { const s = "../" + x.audio; return (window.ZkbTier && window.ZkbTier.pick(s)) || s; }
  function load(x) { audio.src = srcOf(x); }
  function stop(finished) {
    if (!cur) return;
    const c = cur;
    cur = null;
    audio.pause();
    audio.volume = 1;
    if (c.onEnd) c.onEnd(!!finished);
  }
  function play(owner, x, onTime, onEnd) {
    stop(false);
    cur = { owner, x, onTime, onEnd, fading: false };
    load(x);
    audio.volume = 1;
    track("taste");
    return audio.play().then(() => true, () => { const c = cur; cur = null; if (c && c.onEnd) c.onEnd(false); flash("לא הצלחנו להשמיע. בדקו את החיבור לאינטרנט ונסו שוב."); return false; });
  }
  audio.addEventListener("timeupdate", () => {
    if (!cur) return;
    const total = cur.x.seconds || audio.duration || 0;
    if (!total) return;
    if (cur.onTime) cur.onTime(Math.min(1, audio.currentTime / total));
    if (cur.x.seconds) {
      const left = cur.x.seconds - audio.currentTime;
      if (left <= 2.5 && left > 0) audio.volume = Math.max(0, Math.min(1, left / 2.5)); // the taste fades out
      if (left <= 0 && !cur.fading) { cur.fading = true; stop(true); }
    }
  });
  audio.addEventListener("ended", () => stop(true));
  audio.addEventListener("error", () => {
    if (!cur) return;
    if (audio.error && audio.error.code >= 3 && window.ZkbTier && window.ZkbTier.failed(audio.currentSrc)) { // no lighter copy: one step up
      load(cur.x);
      audio.play().catch(() => {});
      return;
    }
    stop(false);
    flash("לא הצלחנו להשמיע. בדקו את החיבור לאינטרנט ונסו שוב.");
  });
  const RING = 2 * Math.PI * 26;
  function ring(btn, k) { const r = btn.querySelector(".ms-disc__ring"); if (r) r.style.strokeDashoffset = String(RING * (1 - k)); }
  function playing(btn, on) {
    btn.classList.toggle("is-playing", on);
    btn.setAttribute("aria-pressed", on ? "true" : "false");
  }

  // the lesson: one taste of a real story
  const lessonBtn = document.querySelector("#lesson .ms-player__btn");
  if (lessonBtn && C.lesson) {
    lessonBtn.addEventListener("click", () => {
      if (cur && cur.owner === "lesson") { stop(false); return; }
      playing(lessonBtn, true);
      $("lesson-hint").textContent = "מתנגן עכשיו. לחיצה נוספת עוצרת.";
      play("lesson", C.lesson, (k) => ring(lessonBtn, k), (done) => {
        playing(lessonBtn, false);
        ring(lessonBtn, 0);
        $("lesson-hint").textContent = done ? "זו הייתה טעימה. בדף שלכם הסיפור המלא, וכל השאר." : "טעימה של דקה ורבע מתוך הסיפור";
      });
    });
  }

  // the meal: three tastes in a row, as the classroom mode plays them
  const mealList = $("meal-list");
  const mealGo = $("meal-go");
  const MEAL = C.meal || [];
  mealList.innerHTML = MEAL.map((x, i) => `
    <li class="ms-queue__item" data-i="${i}">
      <img src="../${esc(x.image)}" alt="" width="640" height="640" loading="lazy" decoding="async">
      <span><b>${esc(x.title)}</b><small>${esc(x.section)}</small> <span class="ms-queue__now">מתנגן עכשיו</span></span>
      <span class="ms-queue__bar" aria-hidden="true"></span>
    </li>`).join("");
  let mealOn = false;
  let mealT = 0;
  const mealItem = (i) => mealList.querySelector(`[data-i="${i}"]`);
  function mealReset(label) {
    mealOn = false;
    clearTimeout(mealT);
    mealList.querySelectorAll(".ms-queue__item").forEach((li) => { li.classList.remove("is-on", "is-past"); li.querySelector(".ms-queue__bar").style.transform = ""; });
    mealGo.textContent = label;
  }
  function mealPlay(i) {
    if (!mealOn) return;
    if (i >= MEAL.length) { mealReset("לשמוע שוב"); flash("ככה זה נשמע בארוחה. בדף שלכם זה ממשיך עד שהזמן נגמר."); return; }
    const li = mealItem(i);
    li.classList.add("is-on");
    const bar = li.querySelector(".ms-queue__bar");
    play("meal", MEAL[i], (k) => { bar.style.transform = "scaleX(" + k + ")"; }, (done) => {
      li.classList.remove("is-on");
      if (!done) { if (mealOn) mealReset("לשמוע שלוש טעימות ברצף"); return; }
      li.classList.add("is-past");
      mealT = setTimeout(() => mealPlay(i + 1), document.hidden ? 0 : 1200);
    });
  }
  mealGo.addEventListener("click", () => {
    if (mealOn) { stop(false); mealReset("לשמוע שלוש טעימות ברצף"); return; }
    mealReset("עצירה");
    mealOn = true;
    track("class");
    mealPlay(0);
  });

  // the parents' group: someone is typing, then the message lands
  const chat = $("chat");
  once(chat, () => {
    if (calm) { chat.classList.add("is-sent"); return; }
    chat.classList.add("is-typing");
    setTimeout(() => { chat.classList.remove("is-typing"); chat.classList.add("is-sent"); }, 1500);
  }, 0.3);

  // ---- a taste of every section (js/offer.samples.js, the same list as the subscription page) ----
  const skip = new Set(C.sampleSkip || []);
  const SAMPLES = (window.ZKB_OFFER_SAMPLES || []).filter((x) => !skip.has(x.slug));
  const rail = $("rail");
  rail.innerHTML = SAMPLES.map((x, i) => `
    <article class="ms-sample" role="listitem" data-i="${i}" style="--c:${esc(x.color)}">
      <button class="ms-player__btn" type="button" aria-pressed="false">
        <img src="../${esc(x.image)}" alt="" width="640" height="640" loading="lazy" decoding="async">
        <span class="ms-disc" aria-hidden="true"><svg viewBox="0 0 60 60"><circle class="ms-disc__track" cx="30" cy="30" r="26"/><circle class="ms-disc__ring" cx="30" cy="30" r="26"/></svg><span class="ms-disc__icon"></span></span>
        <span class="ms-sr">האזנה לדוגמה מהמדור ${esc(x.section)}: ${esc(x.title)}</span>
      </button>
      <div class="ms-sample__body">
        <p class="ms-sample__section">${esc(x.section)}</p>
        <h3 class="ms-sample__title">${esc(x.title)}</h3>
        <p class="ms-sample__about">${esc(x.about)}</p>
        <p class="ms-sample__done" hidden>זו הייתה טעימה. בדף שלכם ההקלטה המלאה.</p>
      </div>
    </article>`).join("");
  rail.addEventListener("click", (e) => {
    const btn = e.target.closest(".ms-player__btn");
    if (!btn) return;
    const card = btn.closest(".ms-sample");
    const i = Number(card.dataset.i);
    if (cur && cur.owner === "sample:" + i) { stop(false); return; }
    if (mealOn) mealReset("לשמוע שלוש טעימות ברצף");
    card.querySelector(".ms-sample__done").hidden = true;
    playing(btn, true);
    play("sample:" + i, SAMPLES[i], (k) => ring(btn, k), (done) => {
      playing(btn, false);
      ring(btn, 0);
      if (done) card.querySelector(".ms-sample__done").hidden = false;
    });
  });

  // ---- prices: only when he approved them, or for him with ?preview=1 ----
  const P = C.pricing || {};
  const body = $("plans-body");
  if (P.approved || preview) {
    body.innerHTML =
      (!P.approved ? '<p class="ms-preview-note">תצוגה בשבילך: אלה המחירים שהמלצתי. בתי ספר עוד לא רואים אותם.</p>' : "") +
      `<p class="ms-trial">${esc(P.trial)}</p>` +
      '<div class="ms-plan-grid">' + (P.plans || []).map((p) => `
        <article class="ms-plan${p.main ? " ms-plan--main" : ""}">
          ${p.flag ? `<p class="ms-plan__flag">${esc(p.flag)}</p>` : ""}
          <h3>${esc(p.name)}</h3>
          <p class="ms-plan__price">${esc(p.price)}${p.unit ? ` <small>${esc(p.unit)}</small>` : ""}</p>
          ${p.per ? `<p class="ms-plan__per">${esc(p.per)}</p>` : ""}
          <p class="ms-plan__note">${esc(p.note)}</p>
          <a class="btn btn--primary ms-btn" href="#join" data-go="${esc(p.id)}">${esc(p.cta)}</a>
        </article>`).join("") + "</div>" +
      (P.leaflet ? `<p class="ms-leaflet">${esc(P.leaflet)}</p>` : "");
  } else if (P.pending) {
    body.querySelector("h3").textContent = P.pending.title;
    body.querySelector("p").textContent = P.pending.text;
  }

  // every button leads to the one form, and says which plan it came from
  document.addEventListener("click", (e) => {
    const a = e.target.closest("[data-go]");
    if (!a) return;
    const plan = a.dataset.go;
    const r = document.querySelector(`input[name="plan"][value="${plan}"]`);
    if (r) r.checked = true;
    if (a.closest(".ms-plan")) track("plan", plan);
  });

  // ---- questions ----
  $("faq").innerHTML = (C.faq || []).map((f) => `<details><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`).join("");

  // ---- the form: the principal's page opens right here ----
  const form = $("form");
  const go = $("go");
  const fName = $("f-name"), fSchool = $("f-school"), fPhone = $("f-phone");
  const GO_TEXT = go.textContent;
  form.addEventListener("focusin", () => track("form"), { once: true });
  fSchool.addEventListener("input", () => { // what the visitor gave comes back to the button (rule 41)
    const s = fSchool.value.trim();
    go.textContent = s.length >= 2 ? "פתחו את הדף של " + (s.length > 28 ? s.slice(0, 27) + "…" : s) : GO_TEXT;
  });
  function bad(input, errId, on) {
    input.setAttribute("aria-invalid", on ? "true" : "false");
    $(errId).hidden = !on;
    if (on) input.setAttribute("aria-describedby", (input.id === "f-phone" ? "h-phone " : "") + errId);
    else if (input.id === "f-phone") input.setAttribute("aria-describedby", "h-phone");
    else input.removeAttribute("aria-describedby");
  }
  const phoneOk = (v) => /^(0\d{8,9}|972\d{8,9})$/.test(v.replace(/\D/g, ""));
  [[fName, "e-name"], [fSchool, "e-school"], [fPhone, "e-phone"]].forEach(([input, id]) => input.addEventListener("input", () => { if (input.getAttribute("aria-invalid") === "true") bad(input, id, false); }));

  // the last free day in Israel (trial_ends is the start of the day after it, migration 0048): "יום רביעי, כ"ז בטבת (6.1)"
  function hebDay(n) {
    if (n === 15 || n === 16) return 'ט"' + (n === 15 ? "ו" : "ז");
    const t = ["", "י", "כ", "ל"][Math.floor(n / 10)] + ["", "א", "ב", "ג", "ד", "ה", "ו", "ז", "ח", "ט"][n % 10];
    return t.length === 1 ? t + "'" : t.slice(0, -1) + '"' + t.slice(-1);
  }
  function lastDay(iso) {
    const d = new Date(new Date(iso).getTime() - 1), p = {}, h = {};
    new Intl.DateTimeFormat("en-US", { timeZone: "Asia/Jerusalem", month: "numeric", day: "numeric", weekday: "short" })
      .formatToParts(d).forEach((x) => { p[x.type] = x.value; });
    const wd = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(p.weekday);
    let heb = "";
    try {
      new Intl.DateTimeFormat("he-u-ca-hebrew", { timeZone: "Asia/Jerusalem", day: "numeric", month: "long" })
        .formatToParts(d).forEach((x) => { h[x.type] = x.value; });
      if (+h.day && h.month) heb = `${hebDay(+h.day)} ב${h.month} `;
    } catch (e) { /* an old browser: the date alone */ }
    return (wd === 6 ? "שבת" : "יום " + ["ראשון", "שני", "שלישי", "רביעי", "חמישי", "שישי"][wd]) + ", " +
      (heb ? `${heb}(${p.day}.${p.month})` : `${p.day}.${p.month}`);
  }

  function showDone(r) {
    const school = r.school, key = r.stats_key, existing = r.existing;
    const link = new URL("../menahel/?k=" + encodeURIComponent(key), location.href).href;
    $("join-title").textContent = r.ended ? `הדף של ${school} כבר נפתח בעבר` : existing ? `הדף של ${school} כבר מחכה לכם` : `הדף של ${school} מוכן`;
    $("done-trial").textContent = r.ended
      ? "תקופת הניסיון של הדף הזה כבר הסתיימה. כדי לפתוח אותו שוב, כתבו לנו בוואטסאפ ונסדר את התשלום."
      : r.trial_ends
        ? `הדף פתוח לכם בחינם עד ${lastDay(r.trial_ends)}, כולל. רוצים להמשיך אחרי זה? כותבים לנו בוואטסאפ ומסדרים את התשלום.`
        : $("done-trial").textContent;
    $("done-trial").hidden = !!(existing && !r.trial_ends && !r.ended); // a school that already pays
    $("done-title").hidden = true;
    $("done-link").textContent = link;
    $("done-link").href = link;
    $("done-open").href = link;
    $("done-wa").href = "https://wa.me/?text=" + encodeURIComponent(`הדף של ${school} ב"זה קרה באמת" (רק לשמור, לא להעביר להורים):\n${link}`);
    $("done-help").href = `https://wa.me/${C.phoneWa || "972559186168"}?text=` + encodeURIComponent(`שלום, פתחתי דף ל${school} באתר "זה קרה באמת", ויש לי שאלה:`);
    $("done-copy").onclick = () => copy(link, "הקישור הועתק. שמרו אותו במקום שקל למצוא.");
    form.hidden = true;
    document.querySelector(".ms-join .ms-sub").hidden = true;
    $("done").hidden = false;
    $("done").focus({ preventScroll: true });
    $("join").scrollIntoView({ behavior: calm ? "auto" : "smooth", block: "start" });
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    $("e-form").hidden = true;
    if ($("f-site").value) return; // a robot filled the hidden field
    const name = fName.value.trim(), school = fSchool.value.trim(), phone = fPhone.value.trim();
    bad(fName, "e-name", name.length < 2);
    bad(fSchool, "e-school", school.length < 2);
    bad(fPhone, "e-phone", !phoneOk(phone));
    const first = form.querySelector('[aria-invalid="true"]');
    if (first) { first.focus(); return; }
    const plan = (form.querySelector('input[name="plan"]:checked') || {}).value || "school";
    go.disabled = true;
    go.textContent = "פותחים את הדף...";
    rpc("submit_school_lead", { p_name: name, p_school: school, p_phone: phone, p_plan: plan, p_channel: channel, p_visitor: visitor })
      .then((r) => {
        if (!r || !r.stats_key) throw { message: "net" };
        track("sent", plan);
        try { localStorage.setItem("zkb_ms_page", JSON.stringify({ school: r.school, key: r.stats_key })); } catch (x) { /* private mode */ }
        showDone(r);
      })
      .catch((err) => {
        const m = String((err && err.message) || "");
        go.disabled = false;
        go.textContent = school.length >= 2 ? "פתחו את הדף של " + school.slice(0, 28) : GO_TEXT;
        if (m === "name") { bad(fName, "e-name", true); fName.focus(); return; }
        if (m === "school") { bad(fSchool, "e-school", true); fSchool.focus(); return; }
        if (m === "phone") { bad(fPhone, "e-phone", true); fPhone.focus(); return; }
        $("e-form").textContent = m === "busy"
          ? `היום כבר נפתחו כמה דפים מהטלפון הזה. כתבו לנו בוואטסאפ, ${C.phone || "055-918-6168"}, ונפתח לכם.`
          : "לא הצלחנו לפתוח את הדף. בדקו את החיבור לאינטרנט ונסו שוב.";
        $("e-form").hidden = false;
      });
  });

  // someone who already opened a page on this phone gets back to it
  try {
    const saved = JSON.parse(localStorage.getItem("zkb_ms_page") || "null");
    if (saved && saved.key && saved.school) {
      const p = document.createElement("p");
      p.className = "ms-cta__calm";
      p.innerHTML = `כבר פתחתם דף ל${esc(saved.school)}? <a href="${esc(new URL("../menahel/?k=" + encodeURIComponent(saved.key), location.href).href)}">לפתיחת הדף שלכם</a>`;
      form.prepend(p);
    }
  } catch (e) {
    // nothing saved
  }

  track("view");
})();
