"use strict";

/* ---------------------------------------------------------------
   דף סיפור בהמשכים שלם (s/<niche>/) - נוצר ע"י tools/build_serial_page.mjs.
   אברהם, 2026-11-19: "קישור אחד שיכיל את כל הסיפור בהמשכים" (המתנה של שאלון ההורים).
   נגן לכל פרק, רק פרק אחד מתנגן בכל רגע, ובסוף פרק הפרק הבא מתחיל לבד (אלמנט Audio אחד,
   כדי שגם במסך נעול הטלפון יעבור לפרק הבא). "המשך מאיפה שעצרתם" ונקודות הנטישה כמו באתר
   (js/progress.js). המונה: open לסיפור כולו, play/finish לכל פרק (log_story_event, כמו js/story.js).
--------------------------------------------------------------- */
(function () {
  // the lighter copies of the recordings (js/tier.js), as on the site (Avraham, 19.12: "it takes too long to load, and
  // the customers who listen today to chapter 5 of the map are disappointed")
  const HERE = document.currentScript && document.currentScript.src;
  const tierSrc = (src) => (window.ZkbTier && window.ZkbTier.pick(src)) || src;
  let DATA = {};
  try {
    DATA = JSON.parse(document.getElementById("serial-data").textContent) || {};
  } catch (e) {
    DATA = {};
  }
  const LANG = DATA.lang || "he";

  const COUNTER_URL = "https://nuadpewhrhpdgznbbqbs.supabase.co/rest/v1/rpc/log_story_event";
  const COUNTER_KEY = "sb_publishable_AcpmlZnxKM4yJxr1OsoSjw_CG6Kt2pz";
  const params = new URLSearchParams(location.search);
  const TEST = params.get("t") === "1";
  const CAMPAIGN = (() => {
    const c = (params.get("c") || "").toLowerCase();
    return /^[a-z0-9-]{2,40}$/.test(c) ? c : null;
  })();
  const counted = new Set();

  function visitorId() {
    try {
      let v = localStorage.getItem("zkb_story_visitor");
      if (!v) {
        v = typeof crypto.randomUUID === "function"
          ? crypto.randomUUID()
          : Array.from(crypto.getRandomValues(new Uint8Array(16)), (b) => b.toString(16).padStart(2, "0")).join("");
        localStorage.setItem("zkb_story_visitor", v);
      }
      return v;
    } catch (e) {
      return null;
    }
  }

  function track(slug, event) {
    const key = slug + ":" + event;
    if (TEST || !slug || counted.has(key) || location.hostname !== "abrahamgersten.github.io") return;
    counted.add(key);
    try {
      fetch(COUNTER_URL, {
        method: "POST",
        keepalive: true,
        headers: { apikey: COUNTER_KEY, Authorization: "Bearer " + COUNTER_KEY, "Content-Type": "application/json" },
        body: JSON.stringify({ p_slug: slug, p_lang: LANG, p_event: event, p_visitor: visitorId(), p_campaign: CAMPAIGN }),
      }).catch(() => {});
    } catch (e) {
      // never affects the page
    }
  }

  function formatTime(sec) {
    if (!isFinite(sec) || sec < 0) return "0:00";
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60).toString().padStart(2, "0");
    return `${m}:${s}`;
  }

  const players = Array.from(document.querySelectorAll(".player[data-src]")).map((el) => ({
    el,
    slug: el.dataset.slug,
    title: el.dataset.title,
    src: el.dataset.src,
    btn: el.querySelector(".player__btn"),
    seek: el.querySelector(".player__seek"),
    current: el.querySelector(".player__current"),
    duration: el.querySelector(".player__duration"),
    error: el.parentElement.querySelector(".story-player-error"),
    card: el.closest(".serial-chapter"),
    known: Number(el.dataset.seconds) || null, // the chapter's length: written into the page (19.12), or read later
    order: Number(el.dataset.order) || 0,
  }));
  if (!players.length) return;
  // the playing order is the page order, unless the page shows the chapters in another order (data-order, s/wondrous-map/)
  if (players.every((p) => p.order > 0)) players.sort((a, b) => a.order - b.order);

  const audio = new Audio();
  audio.preload = "none";
  let active = null;
  let session = null;
  let seeking = false;
  let lastSave = 0;

  // "check yourself" (js/quiz.js) from a chapter's button; the chapter that plays stops while the question is read.
  // At a chapter's end the next chapter starts, so the questions wait on the button (as "play in a row" on the site).
  window.zkbPauseMain = () => {
    if (!audio.paused) audio.pause();
  };
  document.querySelectorAll("[data-quiz-chapter]").forEach((btn) => btn.addEventListener("click", () => {
    const quiz = (DATA.quizzes || {})[btn.dataset.quizChapter];
    const card = btn.closest(".serial-chapter");
    const title = card && card.querySelector(".content-card__title");
    if (quiz && window.ZkbQuiz) window.ZkbQuiz.open({ title: title ? title.textContent : "", quiz, autoplay: true, onShare: null });
  }));

  track(DATA.serial, "open");
  document.querySelectorAll("[data-join]").forEach((a) => a.addEventListener("click", () => track(DATA.serial, "join")));
  document.querySelectorAll("[data-share]").forEach((a) => a.addEventListener("click", () => track(DATA.serial, "share")));

  // The length of every chapter, one chapter at a time, and never while the chapter someone pressed is still loading.
  // 19.12: all the chapters were asked for at once when the page opened, each a whole recording, so on a phone with
  // ordinary reception the pressed chapter got a fifth of the line, and chapter 5 of the map gave no sound for a minute.
  // Each probe stops downloading as soon as the length is known.
  let probing = null;
  let probingFor = null; // the chapter whose length is being read
  const busy = () => active && !(audio.readyState >= 4 || (audio.paused && audio.readyState >= 1));
  function stopProbe() {
    if (!probing) return;
    probing.removeAttribute("src");
    probing.load();
    probing = null;
    probingFor = null;
  }
  // lengths that the page already gives: shown at once, with the place where the listener stopped
  players.filter((p) => p.known).forEach((p) => {
    p.duration.textContent = formatTime(p.known);
    const saved = window.ZkbResume ? window.ZkbResume.get(LANG, p.slug) : null;
    if (saved) {
      p.current.textContent = formatTime(saved.t);
      p.seek.value = (saved.t / p.known) * 100;
    }
  });
  const queue = players.filter((p) => !p.known);
  function probeNext() {
    if (probing) return;
    if (busy()) {
      setTimeout(probeNext, 1000);
      return;
    }
    const p = queue.shift();
    if (!p) return;
    const probe = new Audio();
    probing = probe;
    probingFor = p;
    probe.preload = "metadata";
    const done = () => {
      if (probing !== probe) return;
      stopProbe();
      setTimeout(probeNext, 200);
    };
    probe.addEventListener("loadedmetadata", () => {
      p.known = probe.duration;
      if (p !== active) p.duration.textContent = formatTime(probe.duration);
      const saved = window.ZkbResume ? window.ZkbResume.get(LANG, p.slug) : null;
      if (saved && p !== active) {
        p.current.textContent = formatTime(saved.t);
        p.seek.value = (saved.t / probe.duration) * 100;
      }
      done();
    }, { once: true });
    probe.addEventListener("error", done, { once: true });
    probe.src = tierSrc(p.src);
  }
  setTimeout(probeNext, 1500);

  function paint() {
    players.forEach((p) => {
      const on = p === active && !audio.paused;
      p.btn.textContent = on ? "❚❚" : "▶";
      p.btn.classList.toggle("is-playing", on);
      p.btn.setAttribute("aria-label", (LANG === "en" ? (on ? "Pause " : "Play ") : LANG === "fr" ? (on ? "Mettre en pause " : "Écouter ") : (on ? "השהיית " : "הפעלת ")) + p.title);
      if (p.card) p.card.classList.toggle("is-current", p === active);
    });
  }

  function savePlace() {
    if (!active || !window.ZkbResume || !(audio.duration > 0)) return;
    window.ZkbResume.set(LANG, active.slug, audio.currentTime, audio.duration);
  }

  function select(p, fromStart) {
    if (active === p) return;
    if (active) {
      savePlace();
      if (session) session.flush();
    }
    session = null;
    active = p;
    p.error.hidden = true;
    if (probingFor && !probingFor.known) queue.unshift(probingFor); // read its length later
    stopProbe(); // the whole line to the chapter that was pressed
    setTimeout(probeNext, 1000); // the other lengths once it plays
    audio.src = tierSrc(p.src);
    const saved = !fromStart && window.ZkbResume ? window.ZkbResume.get(LANG, p.slug) : null;
    if (saved) {
      audio.addEventListener("loadedmetadata", () => {
        audio.currentTime = saved.t;
      }, { once: true });
    }
    if ("mediaSession" in navigator) {
      try {
        navigator.mediaSession.metadata = new MediaMetadata({ title: p.title, artist: LANG === "en" ? "It Really Happened!" : LANG === "fr" ? "C'est vraiment arrivé !" : "זה קרה באמת" });
      } catch (e) {
        // older browsers
      }
    }
  }

  function play(p, fromStart) {
    select(p, fromStart);
    audio.play().catch(() => {
      // autoplay of the next chapter can be blocked when the page is in the background: just show it as paused
      paint();
    });
  }

  players.forEach((p) => {
    p.btn.addEventListener("click", () => {
      if (p === active && !audio.paused) {
        audio.pause();
        return;
      }
      play(p, false);
    });
    p.seek.addEventListener("input", () => {
      seeking = true;
      if (p !== active) select(p, false);
      const d = audio.duration || p.known;
      if (d > 0) {
        p.current.textContent = formatTime((p.seek.value / 100) * d);
      }
    });
    p.seek.addEventListener("change", () => {
      const d = audio.duration || p.known;
      if (d > 0) {
        const t = (p.seek.value / 100) * d;
        if (audio.readyState >= 1) audio.currentTime = t;
        else audio.addEventListener("loadedmetadata", () => { audio.currentTime = t; }, { once: true });
      }
      seeking = false;
    });
  });

  audio.addEventListener("play", () => {
    paint();
    track(active.slug, "play");
    if (window.ZkbNew) window.ZkbNew.seen(LANG, active.slug);
  });
  audio.addEventListener("pause", () => {
    paint();
    savePlace();
    if (session) session.flush();
  });
  audio.addEventListener("loadedmetadata", () => {
    if (active) active.duration.textContent = formatTime(audio.duration);
  });
  audio.addEventListener("timeupdate", () => {
    if (!active) return;
    const d = audio.duration;
    if (!seeking && d > 0) {
      active.seek.value = (audio.currentTime / d) * 100;
      active.current.textContent = formatTime(audio.currentTime);
    }
    if (!session && window.ZkbListen) session = window.ZkbListen.session(active.slug, LANG, "link");
    if (session && !audio.paused) session.time(audio.currentTime, d);
    const now = Date.now();
    if (now - lastSave > 5000) {
      lastSave = now;
      savePlace();
    }
  });
  audio.addEventListener("ended", () => {
    const done = active;
    track(done.slug, "finish");
    if (session) session.end();
    session = null;
    if (window.ZkbResume) window.ZkbResume.clear(LANG, done.slug);
    done.seek.value = 100;
    const next = players[players.indexOf(done) + 1];
    if (next) {
      play(next, true);
      if (next.card && document.visibilityState === "visible") {
        next.card.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
      }
    } else {
      paint();
    }
  });
  // a lighter copy that is not there (a recording newer than the last sync): the recording itself, from the same second
  function reload(fromCopy) {
    if (!active) return;
    const t = audio.currentTime;
    const playing = !audio.paused || fromCopy;
    audio.src = fromCopy ? active.src : tierSrc(active.src);
    if (t > 0) audio.addEventListener("loadedmetadata", () => { audio.currentTime = t; }, { once: true });
    if (playing) audio.play().catch(() => paint());
  }
  audio.addEventListener("error", () => {
    if (active && audio.error && audio.error.code >= 3 && window.ZkbTier && window.ZkbTier.failed(audio.currentSrc)) {
      reload(true);
      return;
    }
    if (active && audio.src) active.error.hidden = false;
    paint();
  });
  if (!window.ZkbTier && HERE) {
    const s = document.createElement("script");
    s.src = new URL("tier.js", HERE).href;
    s.onload = () => window.ZkbTier && window.ZkbTier.watch(audio, () => reload(false));
    document.head.appendChild(s);
  } else if (window.ZkbTier) {
    window.ZkbTier.watch(audio, () => reload(false));
  }
  window.addEventListener("pagehide", () => {
    savePlace();
    if (session) session.flush();
  });

  if ("mediaSession" in navigator) {
    try {
      navigator.mediaSession.setActionHandler("nexttrack", () => {
        const next = active && players[players.indexOf(active) + 1];
        if (next) play(next, true);
      });
      navigator.mediaSession.setActionHandler("previoustrack", () => {
        const prev = active && players[players.indexOf(active) - 1];
        if (prev) play(prev, true);
      });
    } catch (e) {
      // not supported
    }
  }

  paint();

  // "play in a row" from the first chapter (the button of s/wondrous-map/)
  window.ZkbSerial = {
    playAll() {
      const first = players[0];
      if (active === first) audio.currentTime = 0;
      play(first, true);
      if (first.card) first.card.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
    },
  };
})();
