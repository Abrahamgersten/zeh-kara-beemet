"use strict";
/* The English sales page for schools (en/mosad/). The twin of mosad/js/mosad.js (Hebrew): a fix in one belongs in the
   other. Content and prices in js/mosad.config.js, the look in ../../mosad/css/mosad.css + css/mosad.en.css, the map in
   mosad/PROJECT_MAP.md.
   What is different from the Hebrew page:
   - English recordings only (zeh-kara-beemet-audio-en), and the counts come from en/s/index.json.
   - Every signup and every step of the funnel is marked as English through the channel argument that already exists:
     "en", or "en-<c>" for a page opened with ?c=<c>. No new column: Tools/school_stories/poll.py in Roni reads it, gives
     Avraham the English principal page (en/menahel/?k=) and an English WhatsApp draft.
   - Phone numbers from outside Israel. Until migration 0052 is applied, the database opens a page only for an Israeli
     number; a valid number from another country gets a ready WhatsApp message to us instead (see showIntl). Once 0052
     is applied the same code opens the page right away, with nothing to change here. */
(() => {
  const C = window.ZKB_MOSAD_EN || {};
  const DB = "https://nuadpewhrhpdgznbbqbs.supabase.co/rest/v1/rpc/";
  const KEY = "sb_publishable_AcpmlZnxKM4yJxr1OsoSjw_CG6Kt2pz";
  const q = new URLSearchParams(location.search);
  const preview = q.get("preview") === "1";
  const src = /^[a-z0-9_-]{1,37}$/.test(q.get("c") || "") ? q.get("c") : null;
  const channel = src ? "en-" + src : "en"; // the English mark (see above); the database allows 40 characters
  const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const WA = C.phoneWa || "972559186168";
  const PHONE = C.phone || "+972-55-918-6168";
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[ch]);
  const root = (p) => (/^https?:\/\//.test(p) ? p : "../../" + p); // a path from the site root, or a full address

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
  const waTo = (text) => `https://wa.me/${WA}?text=` + encodeURIComponent(text);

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

  // ---- real numbers: the English recordings and their sections (the same list the principal's page shows) ----
  fetch("../s/index.json").then((r) => (r.ok ? r.json() : null)).then((j) => {
    const list = (j && j.stories) || [];
    if (!list.length) return;
    $("f-stories").textContent = list.length.toLocaleString("en-US");
    $("f-sections").textContent = String(new Set(list.map((s) => s.category)).size);
  }).catch(() => {});

  // ---- one player for the whole page: only one sound at a time ----
  const audio = new Audio();
  audio.preload = "none";
  let cur = null; // { owner, x, onTime, onEnd, fading }
  let film = null; // the video, when there is one: it and the tastes never play together
  if (window.ZkbTier) window.ZkbTier.watch(audio, () => { if (cur) { const t = audio.currentTime; load(cur.x); audio.currentTime = t; audio.play().catch(() => {}); } });
  function srcOf(x) { return (window.ZkbTier && window.ZkbTier.pick(x.audio)) || x.audio; }
  function load(x) { audio.src = srcOf(x); }
  function stop(finished) {
    if (!cur) return;
    const c = cur;
    cur = null;
    audio.pause();
    audio.volume = 1;
    if (c.onEnd) c.onEnd(!!finished);
  }
  const NO_SOUND = "We couldn't play this. Check your internet connection and try again.";
  function play(owner, x, onTime, onEnd) {
    stop(false);
    if (film && !film.paused) film.pause();
    cur = { owner, x, onTime, onEnd, fading: false };
    load(x);
    audio.volume = 1;
    track("taste");
    return audio.play().then(() => true, () => { const c = cur; cur = null; if (c && c.onEnd) c.onEnd(false); flash(NO_SOUND); return false; });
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
    flash(NO_SOUND);
  });
  const RING = 2 * Math.PI * 26;
  function ring(btn, k) { const r = btn.querySelector(".ms-disc__ring"); if (r) r.style.strokeDashoffset = String(RING * (1 - k)); }
  function playing(btn, on) {
    btn.classList.toggle("is-playing", on);
    btn.setAttribute("aria-pressed", on ? "true" : "false");
  }

  // the lesson: one taste of a real story
  const lessonBtn = document.querySelector("#lesson .ms-player__btn");
  const LESSON_HINT = $("lesson-hint").textContent;
  if (lessonBtn && C.lesson) {
    lessonBtn.addEventListener("click", () => {
      if (cur && cur.owner === "lesson") { stop(false); return; }
      if (mealOn) mealReset(MEAL_GO);
      playing(lessonBtn, true);
      $("lesson-hint").textContent = "Playing now. Tap again to stop.";
      play("lesson", C.lesson, (k) => ring(lessonBtn, k), (done) => {
        playing(lessonBtn, false);
        ring(lessonBtn, 0);
        $("lesson-hint").textContent = done ? "That was a taste. Your page has the full story, and everything else." : LESSON_HINT;
      });
    });
  }

  // lunch: three tastes in a row, as the classroom mode plays them
  const mealList = $("meal-list");
  const mealGo = $("meal-go");
  const MEAL = C.meal || [];
  const MEAL_GO = mealGo.textContent;
  mealList.innerHTML = MEAL.map((x, i) => `
    <li class="ms-queue__item" data-i="${i}">
      <img src="${esc(root(x.image))}" alt="" width="640" height="640" loading="lazy" decoding="async">
      <span><b>${esc(x.title)}</b><small>${esc(x.section)}</small> <span class="ms-queue__now">Playing now</span></span>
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
    if (i >= MEAL.length) { mealReset("Hear it again"); flash("That's how it sounds at lunch. On your page it keeps going until the time is up."); return; }
    const li = mealItem(i);
    li.classList.add("is-on");
    const bar = li.querySelector(".ms-queue__bar");
    play("meal", MEAL[i], (k) => { bar.style.transform = "scaleX(" + k + ")"; }, (done) => {
      li.classList.remove("is-on");
      if (!done) { if (mealOn) mealReset(MEAL_GO); return; }
      li.classList.add("is-past");
      mealT = setTimeout(() => mealPlay(i + 1), document.hidden ? 0 : 1200);
    });
  }
  mealGo.addEventListener("click", () => {
    if (mealOn) { stop(false); mealReset(MEAL_GO); return; }
    mealReset("Stop");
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

  // ---- the video (Bezalel's English video), only once there is one ----
  const V = C.video || {};
  if (V.src) {
    const box = $("video");
    $("video-title").textContent = V.title || "See how it works";
    film = document.createElement("video");
    film.controls = true;
    film.preload = "none";
    film.playsInline = true;
    film.src = V.src;
    if (V.poster) film.poster = root(V.poster);
    if (V.captions) {
      const tr = document.createElement("track");
      tr.kind = "captions";
      tr.srclang = "en";
      tr.label = "English";
      tr.src = root(V.captions);
      film.appendChild(tr);
    }
    film.addEventListener("play", () => { if (cur) stop(false); if (mealOn) mealReset(MEAL_GO); });
    $("video-frame").appendChild(film);
    box.hidden = false;
  }

  // ---- a taste of every section (the English list in js/mosad.config.js) ----
  const SAMPLES = C.samples || [];
  const rail = $("rail");
  rail.innerHTML = SAMPLES.map((x, i) => `
    <article class="ms-sample" role="listitem" data-i="${i}" style="--c:${esc(x.color)}">
      <button class="ms-player__btn" type="button" aria-pressed="false">
        <img src="${esc(root(x.image))}" alt="" width="640" height="640" loading="lazy" decoding="async">
        <span class="ms-disc" aria-hidden="true"><svg viewBox="0 0 60 60"><circle class="ms-disc__track" cx="30" cy="30" r="26"/><circle class="ms-disc__ring" cx="30" cy="30" r="26"/></svg><span class="ms-disc__icon"></span></span>
        <span class="ms-sr">Listen to a sample from ${esc(x.section)}: ${esc(x.title)}</span>
      </button>
      <div class="ms-sample__body">
        <p class="ms-sample__section">${esc(x.section)}</p>
        <h3 class="ms-sample__title">${esc(x.title)}</h3>
        <p class="ms-sample__about">${esc(x.about)}</p>
        <p class="ms-sample__done" hidden>That was a taste. Your page has the full recording.</p>
      </div>
    </article>`).join("");
  rail.addEventListener("click", (e) => {
    const btn = e.target.closest(".ms-player__btn");
    if (!btn) return;
    const card = btn.closest(".ms-sample");
    const i = Number(card.dataset.i);
    if (cur && cur.owner === "sample:" + i) { stop(false); return; }
    if (mealOn) mealReset(MEAL_GO);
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
      (!P.approved ? '<p class="ms-preview-note" dir="rtl" lang="he">תצוגה בשבילך: עוד אין מחירים בדולרים לדף האנגלית. בתי ספר רואים "One month free" בלי מספרים.</p>' : "") +
      `<p class="ms-trial">${esc(P.trial)}</p>` +
      '<div class="ms-plan-grid">' + (P.plans || []).map((p) => `
        <article class="ms-plan${p.main ? " ms-plan--main" : ""}">
          ${p.flag ? `<p class="ms-plan__flag">${esc(p.flag)}</p>` : ""}
          <h3>${esc(p.name)}</h3>
          <p class="ms-plan__price">${esc(p.price || "Price to be set")}${p.unit ? ` <small>${esc(p.unit)}</small>` : ""}</p>
          ${p.per ? `<p class="ms-plan__per">${esc(p.per)}</p>` : ""}
          <p class="ms-plan__note">${esc(p.note)}</p>
          <a class="btn btn--primary ms-btn" href="#join" data-go="${esc(p.id)}">${esc(p.cta)}</a>
        </article>`).join("") + "</div>";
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
  const goFor = (s) => "Open the page for " + (s.length > 28 ? s.slice(0, 27) + "…" : s);
  form.addEventListener("focusin", () => track("form"), { once: true });
  fSchool.addEventListener("input", () => { // what the visitor gave comes back to the button (rule 41)
    const s = fSchool.value.trim();
    go.textContent = s.length >= 2 ? goFor(s) : GO_TEXT;
  });
  function bad(input, errId, on) {
    input.setAttribute("aria-invalid", on ? "true" : "false");
    $(errId).hidden = !on;
    if (on) input.setAttribute("aria-describedby", (input.id === "f-phone" ? "h-phone " : "") + errId);
    else if (input.id === "f-phone") input.setAttribute("aria-describedby", "h-phone");
    else input.removeAttribute("aria-describedby");
  }
  /* The number as the database gets it. Israel as on the Hebrew page (050-1234567, 972..., +972 ...); the US and Canada
     with or without the 1 (718-555-0123, 1 718 555 0123); any other country with + or 00 in front.
     Returns null for a number that does not look real, otherwise { send, intl }. */
  function phoneOf(v) {
    const raw = String(v || "").trim();
    let d = raw.replace(/\D/g, "");
    const plus = /^(\+|00)/.test(raw);
    if (/^00/.test(raw)) d = d.slice(2);
    if (!plus && /^0\d{8,9}$/.test(d)) return { send: raw, intl: false };
    if (/^972\d{8,9}$/.test(d)) return { send: "+" + d, intl: false };
    if (/^972/.test(d)) return null; // an Israeli number with digits missing or extra
    if (!plus && /^[2-9]\d{2}[2-9]\d{6}$/.test(d)) return { send: "+1" + d, intl: true };
    if (/^1[2-9]\d{2}[2-9]\d{6}$/.test(d)) return { send: "+" + d, intl: true };
    if (plus && /^[1-9]\d{7,14}$/.test(d)) return { send: "+" + d, intl: true };
    return null;
  }
  [[fName, "e-name"], [fSchool, "e-school"], [fPhone, "e-phone"]].forEach(([input, id]) => input.addEventListener("input", () => { if (input.getAttribute("aria-invalid") === "true") bad(input, id, false); }));

  /* The last free day. trial_ends is the start of the day after it in Israel (migrations 0048, 0051). In Israel that is
     "free through Wednesday, January 28". Where the day ends earlier than in Israel (the US), the page closes in the
     afternoon of that day, and the sentence says so instead of promising the whole day. */
  const DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  function hebDate(d) {
    try {
      const h = {};
      new Intl.DateTimeFormat("en-u-ca-hebrew", { day: "numeric", month: "long" }).formatToParts(d).forEach((x) => { h[x.type] = x.value; });
      return +h.day && h.month ? ` (${h.day} ${h.month})` : "";
    } catch (e) {
      return ""; // an old browser: the date alone
    }
  }
  function freeUntil(iso) {
    const end = new Date(iso);
    const d = new Date(end.getTime() - 1000);
    const day = `${DAYS[d.getDay()]}, ${MONTHS[d.getMonth()]} ${d.getDate()}${hebDate(d)}`;
    if (end.getHours() === 0 && end.getMinutes() === 0) return "through " + day;
    const time = end.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" });
    return `until ${time} (your time) on ${day}`;
  }

  function showDone(r) {
    const school = r.school, key = r.stats_key, existing = r.existing;
    const link = new URL("../menahel/?k=" + encodeURIComponent(key), location.href).href;
    $("join-title").textContent = r.ended ? `A page for ${school} was opened before` : existing ? `The page for ${school} is already waiting for you` : `The page for ${school} is ready`;
    $("done-trial").textContent = r.ended
      ? "The trial for this page has already ended. To open it again, message us on WhatsApp and we'll set up payment."
      : r.trial_ends
        ? `Your page is free ${freeUntil(r.trial_ends)}. Want to keep going after that? Message us on WhatsApp and we'll set up payment.`
        : $("done-trial").textContent;
    $("done-trial").hidden = !!(existing && !r.trial_ends && !r.ended); // a school that already pays
    $("done-title").hidden = true;
    $("done-link").textContent = link;
    $("done-link").href = link;
    $("done-open").href = link;
    $("done-wa").href = "https://wa.me/?text=" + encodeURIComponent(`The page for ${school} on "It Really Happened" (to keep, not to forward to parents):\n${link}`);
    $("done-help").href = waTo(`Hi, I opened a page for ${school} on "It Really Happened", and I have a question:`);
    $("done-copy").onclick = () => copy(link, "The link was copied. Keep it somewhere easy to find.");
    form.hidden = true;
    document.querySelector(".ms-join .ms-sub").hidden = true;
    $("done").hidden = false;
    $("done").focus({ preventScroll: true });
    $("join").scrollIntoView({ behavior: calm ? "auto" : "smooth", block: "start" });
  }

  // A valid number from outside Israel, while the database still takes only Israeli numbers (until migration 0052):
  // nothing is lost. A message with what they wrote goes to us on WhatsApp, and Avraham opens the page for them.
  // The words do not match any word of the bots on that number (only a whole message "Story" or "Status" starts one).
  function showIntl(name, school, phone) {
    const err = $("e-form");
    err.innerHTML =
      "<p>For now, your page opens here by itself only with an Israeli number. With a number from another country, send us this message on WhatsApp, and we'll open your page for you.</p>" +
      `<a class="btn btn--primary ms-btn" target="_blank" rel="noopener" href="${esc(waTo(`Hi, I'd like to open a free page for ${school} on "It Really Happened". My name is ${name}, and my WhatsApp number is ${phone}.`))}">Send us the message on WhatsApp</a>`;
    err.hidden = false;
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    $("e-form").hidden = true;
    if ($("f-site").value) return; // a robot filled the hidden field
    const name = fName.value.trim(), school = fSchool.value.trim(), phoneRaw = fPhone.value.trim();
    const ph = phoneOf(phoneRaw);
    bad(fName, "e-name", name.length < 2);
    bad(fSchool, "e-school", school.length < 2);
    bad(fPhone, "e-phone", !ph);
    const first = form.querySelector('[aria-invalid="true"]');
    if (first) { first.focus(); return; }
    const plan = (form.querySelector('input[name="plan"]:checked') || {}).value || "school";
    go.disabled = true;
    go.textContent = "Opening your page...";
    rpc("submit_school_lead", { p_name: name, p_school: school, p_phone: ph.send, p_plan: plan, p_channel: channel, p_visitor: visitor })
      .then((r) => {
        if (!r || !r.stats_key) throw { message: "net" };
        track("sent", plan);
        try { localStorage.setItem("zkb_ms_page_en", JSON.stringify({ school: r.school, key: r.stats_key })); } catch (x) { /* private mode */ }
        showDone(r);
      })
      .catch((err) => {
        const m = String((err && err.message) || "");
        go.disabled = false;
        go.textContent = school.length >= 2 ? goFor(school) : GO_TEXT;
        if (m === "name") { bad(fName, "e-name", true); fName.focus(); return; }
        if (m === "school") { bad(fSchool, "e-school", true); fSchool.focus(); return; }
        if (m === "phone" && ph.intl) { showIntl(name, school, ph.send); return; }
        if (m === "phone") { bad(fPhone, "e-phone", true); fPhone.focus(); return; }
        $("e-form").textContent = m === "busy"
          ? `Several pages were already opened from this phone today. Message us on WhatsApp at ${PHONE}, and we'll open one for you.`
          : "We couldn't open the page. Check your internet connection and try again.";
        $("e-form").hidden = false;
      });
  });

  // someone who already opened a page on this phone gets back to it
  try {
    const saved = JSON.parse(localStorage.getItem("zkb_ms_page_en") || "null");
    if (saved && saved.key && saved.school) {
      const p = document.createElement("p");
      p.className = "ms-cta__calm";
      p.innerHTML = `Already opened a page for ${esc(saved.school)}? <a href="${esc(new URL("../menahel/?k=" + encodeURIComponent(saved.key), location.href).href)}">Open your page</a>`;
      form.prepend(p);
    }
  } catch (e) {
    // nothing saved
  }

  track("view");
})();
