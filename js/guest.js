"use strict";

/* ---------------------------------------------------------------
   האתר פתוח לכולם (אברהם, 2026-11-12): מי שנכנס בלי מנוי רואה את כל האתר. כשהוא לוחץ על פרק, הפרק מתחיל
   להתנגן, ואחרי טעימה (45 שניות) נעצר ומבקש להעלות את הסיפור לסטטוס בוואטסאפ. רק אחרי שלחצו על כפתור
   השיתוף ובחרו לאן לשתף מופיע הכפתור "העליתי, ממשיכים". זה על אמון: אין דרך לראות סטטוס מדף אינטרנט.
     * פרק אחד ביום (שעון ישראל). אותו פרק אפשר לשמוע שוב באותו יום. לא יותר משניים בשבעה ימים.
     * פרק נוסף: הזמנה להצטרף למנוי, עם כפתור לדף המכירה (מ-22.12; לפני כן שדה טלפון, guest_lead).
     * "נגן ברצף" לא מוצג. מנוי מחובר רואה את האתר כרגיל (index.html לא מפעיל את המצב הזה).
   הספירה נשמרת במכשיר (localStorage), לא בשרת. קישור המתנה האישי (?g=, js/gift.js) נשאר כמו שהיה, ושם
   הכללים בשרת. הקובץ הזה מציג את עצמו לנגן (js/app.js) באותו ממשק: window.ZkbGift.active() / play().

   window.ZkbGuest.enable()   נקרא מ-index.html כשאין מנוי מחובר
--------------------------------------------------------------- */
(function () {
  // Avraham, 2026-11-12 (night): the regular link is the login door again, and all of this (the taste, the status
  // request, the fades) works on the gift link only. There js/gift.js keeps the rules (one episode a day, two a week,
  // on the server) and calls taste() here; whether today's status was posted is kept in this browser (on trust).
  // Later that night: the link he sends in the group is one shared gift link (gift_tokens.shared). js/gift.js sees it
  // and calls enable(true): from then on this file runs everything, with the count kept on each device.
  let GIFT = /[?&]g=[a-f0-9]{20}(?:&|$)/.test(location.search);
  const GIFT_SHARED = "zkb_gift_shared";
  // Avraham, 2026-11-12 (late): a second link, for people who already posted the status (they wrote that they did, and got
  // this link). Same site, one episode a day (two a week) per device, but the whole episode plays at once: no taste and
  // no request to post the status again. The gift link above stays as it was. index.html opens the door for this code.
  const STATUS = /[?&]s=a6a38437ec003e0652ee(?:&|$)/.test(location.search);

  const API = "https://nuadpewhrhpdgznbbqbs.supabase.co/rest/v1/rpc/";
  const KEY = "sb_publishable_AcpmlZnxKM4yJxr1OsoSjw_CG6Kt2pz"; // the public key of js/supabase-config.js
  const EN = document.documentElement.lang === "en"; // the English site (en/index.html) loads this same file
  const L = (he, en) => (EN ? en : he);
  const STORE = "zkb_guest_plays";
  const TEASER = 45; // seconds of an episode before the request
  // Avraham, 2026-11-18: for his own testing, "&reset=1" on the link forgets what this device listened to, so the
  // "you already got today's episode" message never blocks him. Local to the device only.
  if (/[?&]reset=1(?:&|$)/.test(location.search)) {
    try {
      localStorage.removeItem(STORE);
      localStorage.removeItem(GIFT_SHARED);
    } catch (e) {
      // nothing kept
    }
  }
  const LIVE = location.hostname === "abrahamgersten.github.io" && new URLSearchParams(location.search).get("t") !== "1";

  // Remarketing (Avraham, 2026-11-12: "to colour whoever comes into my site"): a Meta Pixel id goes here once he has
  // one. Empty = nothing is loaded and nothing is sent.
  const PIXEL_ID = "";

  const isApple = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  const isPhone = isApple || /Android/i.test(navigator.userAgent);
  const canShareFiles = isPhone && typeof navigator.share === "function" && typeof navigator.canShare === "function" && typeof File === "function";

  let on = false;
  let bar = null;
  let root = null;
  let card = null;
  let lastFocus = null;
  let statuses = null; // slug -> { image, text } (s/index.json)
  let fallbackStatus = null;
  let teaser = null; // the episode being tasted: { o, src }
  let asking = false;
  let memory = []; // when the browser keeps nothing (private browsing)

  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  /* ---------- what this device already listened to ---------- */
  const dayOf = (d) => new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Jerusalem" }).format(d);
  const today = () => dayOf(new Date());
  function plays() {
    let list = memory;
    try {
      list = JSON.parse(localStorage.getItem(STORE) || "[]");
    } catch (e) {
      // private browsing: the count lives until the page is closed
    }
    // Avraham, 2026-11-16: "the week" is the calendar week (Sunday to Saturday, Israel), not the last 7 days, so a new
    // week starts clean. Earlier picks from this week still count.
    const wd = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(
      new Intl.DateTimeFormat("en-US", { timeZone: "Asia/Jerusalem", weekday: "short" }).format(new Date())
    );
    const from = dayOf(new Date(Date.now() - Math.max(0, wd) * 864e5));
    return (Array.isArray(list) ? list : []).filter((p) => p && typeof p.slug === "string" && typeof p.day === "string" && p.day >= from);
  }
  // Avraham, 2026-11-25 ("it blocks them before they get the benefit twice a week"): only an episode that was really
  // received (its status posted) counts. Before this, choosing an episode and pressing "skip" used up one of the
  // week's two, and the whole day, without the episode ever being heard (55 such days in the counter).
  //   today + shared  : today's episode was received. Another episode today: the subscription window ("day").
  //   today, !shared  : chosen and tasted only ("open"). It does not count for the week, and another episode can
  //                     still be received today by posting the status for it (play()); only a second taste is refused.
  //   "week"          : two episodes were received on earlier days of this week.
  function state() {
    const list = plays();
    const t = list.find((p) => p.day === today());
    const shared = !!(t && t.shared !== false);
    const got = list.filter((p) => p.shared !== false && p.day !== today()).length;
    const reason = shared ? "day" : got >= 2 ? "week" : null;
    return { today: t ? t.slug : null, shared, open: !!t && !shared, can_pick: !t && !reason, reason };
  }
  function save(list) {
    memory = list;
    try {
      localStorage.setItem(STORE, JSON.stringify(list));
    } catch (e) {
      // kept in memory
    }
  }
  // Avraham, 2026-11-12 (evening): the episode of the day is fixed when it is chosen, before any listening, so nobody
  // tastes one episode after another; "shared" opens the rest of it. One a day, two in seven days.
  function remember(slug) {
    const list = plays();
    if (!list.some((p) => p.day === today())) save(list.concat([{ slug, day: today(), shared: false }]));
  }
  function markShared() {
    save(plays().map((p) => (p.day === today() ? { ...p, shared: true } : p)));
  }
  let giftSharedNow = null; // when the browser keeps nothing
  function giftShared(slug) {
    const key = today() + ":" + slug;
    if (giftSharedNow === key) return true;
    try {
      return localStorage.getItem(GIFT_SHARED) === key;
    } catch (e) {
      return false;
    }
  }
  function setGiftShared(slug) {
    giftSharedNow = today() + ":" + slug;
    try {
      localStorage.setItem(GIFT_SHARED, giftSharedNow);
    } catch (e) {
      // kept in memory
    }
  }

  function visitor() {
    try {
      let v = localStorage.getItem("zkb_story_visitor"); // the same browser number as the story pages
      if (!v) {
        v = typeof crypto.randomUUID === "function" ? crypto.randomUUID()
          : Array.from(crypto.getRandomValues(new Uint8Array(16)), (b) => b.toString(16).padStart(2, "0")).join("");
        localStorage.setItem("zkb_story_visitor", v);
      }
      return v;
    } catch (e) {
      return null;
    }
  }
  function rpc(name, body) {
    return fetch(API + name, {
      method: "POST",
      keepalive: true,
      headers: { apikey: KEY, Authorization: "Bearer " + KEY, "Content-Type": "application/json" },
      body: JSON.stringify(body),
    }).then((r) => {
      if (!r.ok) throw new Error("guest " + r.status);
      return r.status === 204 ? null : r.json();
    });
  }
  const sent = {};
  function track(event, slug) {
    if (!LIVE || sent[event + ":" + (slug || "")]) return; // once per page for each step of each episode
    sent[event + ":" + (slug || "")] = true;
    rpc("guest_event", { p_visitor: visitor(), p_event: event, p_slug: slug || null }).catch(() => {});
    if (PIXEL_ID && typeof window.fbq === "function" && event !== "enter") window.fbq("trackCustom", "zkb_" + event, { slug: slug || "" });
  }

  /* A/B on the invitation to the subscription (Avraham, 2026-11-17). On the gift link half of the browsers hear his
     recorded invitation BEFORE the gift episode (a) and half AFTER it (b); js/app.js plays the recording on its player
     and asks here which one (clip). What is measured: who taps the join button ("click"; until 22.12 a phone, "lead"). Hebrew only: the recordings
     are his. ?ab=a / ?ab=b shows one of them, for looking at it. The same counter holds the other test, of the story
     pages (js/story.js): whoever arrives here with that test's letter is its "enter" step. */
  // 22.12: the old recordings (sub-before-1, sub-after-1) asked to leave details "for when it opens", and the window now
  // sells the subscription, so they are off. His new recording (text: רוני המתכנת/Output/הקלטה - הזמנה למנוי בסוף פרק
  // באתר המתנה - 2026-12-22.md) goes in as outro, after the episode for everyone: in the test "after" brought 24 phones
  // out of ~90 listeners and "before" 18. Hebrew only (EN never gets a clip). Recorded 22.12 at night ("לחצו על הכפתור
  // שמופיע עכשיו על המסך"), so the join window opens while it plays: Tools/invites-2026-11-17, build_invites.py sub-join.
  const CLIPS = { intro: null, outro: "assets/audio/invites/sub-join-1.mp3" };
  const storedArm = (key) => {
    try {
      const v = localStorage.getItem(key);
      return v === "a" || v === "b" ? v : null;
    } catch (e) {
      return null;
    }
  };
  let giftArm = null;
  function chooseArm() {
    if (EN || giftArm) return;
    const forced = new URLSearchParams(location.search).get("ab");
    giftArm = forced === "a" || forced === "b" ? forced : storedArm("zkb_ab_gift");
    if (giftArm) return;
    giftArm = Math.random() < 0.5 ? "a" : "b";
    try {
      localStorage.setItem("zkb_ab_gift", giftArm);
    } catch (e) {
      // private browsing: a letter for this visit
    }
  }
  const abSent = {};
  function ab(test, variant, event, slug) {
    const k = test + ":" + event + ":" + (slug || "");
    if (!LIVE || !variant || abSent[k]) return;
    abSent[k] = true;
    rpc("ab_event", { p_test: test, p_variant: variant, p_event: event, p_slug: slug || null, p_visitor: visitor() }).catch(() => {});
  }
  const LEAD_LEFT = "zkb_lead_left"; // English site only (leadOffer)
  function leadLeft() {
    try {
      return !!localStorage.getItem(LEAD_LEFT);
    } catch (e) {
      return false;
    }
  }
  // the episode starts (js/app.js plays the invitation first when this browser is "a")
  function go(o) {
    ab("gift", giftArm, "start", o.slug);
    o.start();
  }

  function loadPixel() {
    if (!PIXEL_ID || !LIVE || window.fbq) return;
    const n = (window.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); });
    window._fbq = n; n.push = n; n.loaded = true; n.version = "2.0"; n.queue = [];
    const s = document.createElement("script");
    s.async = true;
    s.src = "https://connect.facebook.net/en_US/fbevents.js";
    document.head.appendChild(s);
    window.fbq("init", PIXEL_ID);
    window.fbq("track", "PageView");
  }

  /* ---------- the bar at the bottom ---------- */
  function cardOf(slug) {
    const btn = slug && document.querySelector(`[data-share-slug="${slug}"]`);
    return btn ? btn.closest(".content-card") : null;
  }
  function titleOf(slug) {
    const c = cardOf(slug);
    const t = c && c.querySelector(".content-card__title");
    return t ? t.textContent : "";
  }
  function goToEpisode(slug) {
    if (!slug) return;
    const hash = "#ep-" + slug;
    if (location.hash === hash) window.dispatchEvent(new HashChangeEvent("hashchange"));
    else location.hash = hash;
  }

  function showBar() {
    if (!on || !document.body) return;
    if (!bar) {
      bar = document.createElement("div");
      bar.className = "gift-bar";
      bar.setAttribute("role", "status");
      document.body.appendChild(bar);
      bar.addEventListener("click", (e) => {
        if (e.target.closest("[data-gift-go]")) goToEpisode(state().today);
      });
    }
    document.querySelectorAll(".content-card--gift").forEach((c) => c.classList.remove("content-card--gift"));
    const s = state();
    const login = ""; // "כניסת מנויים" sits at the bottom of the page (footerLogin), not in the bar (Avraham, 2026-11-12)
    if (s.today && s.shared) {
      const c = cardOf(s.today);
      if (c) c.classList.add("content-card--gift");
      const t = titleOf(s.today);
      bar.innerHTML = `<span class="gift-bar__text">${L(`🎧 הפרק שלכם היום`, `🎧 Your episode for today`)}${t ? `: <strong>${esc(t)}</strong>` : ""}</span><button class="gift-bar__btn" type="button" ${L(`data-gift-go>לפרק<`, `data-gift-go>Go to episode<`)}/button>`;
    } else if (s.reason === "week") {
      bar.innerHTML = `<span class="gift-bar__text">${L(`🎧 השבוע כבר האזנתם לשני פרקים. נתראה בשבוע הבא!`, `🎧 You've already heard two episodes this week. See you next week!`)}</span>${login}`;
    } else {
      bar.innerHTML = STATUS
        ? `<span class="gift-bar__text">${L(`🎧 <strong>תודה שהעליתם את הסטטוס!</strong> בחרו פרק אחד להאזנה ולחצו ▶`, `🎧 <strong>Thanks for posting the status!</strong> Pick one episode to listen to and press ▶`)}</span>${login}`
        : `<span class="gift-bar__text">${L(`🎧 <strong>ברוכים הבאים!</strong> בחרו פרק ולחצו ▶`, `🎧 <strong>Welcome!</strong> Pick an episode and press ▶`)}</span>${login}`;
    }
  }

  /* ---------- the dialogs (the look of js/share-sheet.js) ---------- */
  function ensure() {
    if (root) return;
    root = document.createElement("div");
    root.className = "lightbox share-sheet gift-sheet";
    root.hidden = true;
    root.innerHTML = `<div class="share-sheet__card" role="dialog" aria-modal="true" aria-labelledby="gift-title"></div>`;
    card = root.firstElementChild;
    document.body.appendChild(root);
    root.addEventListener("click", (e) => {
      if (e.target === root) close();
    });
    document.addEventListener("keydown", (e) => {
      if (root.hidden) return;
      if (e.key === "Escape") close();
      if (e.key === "Tab") {
        const items = card.querySelectorAll("button:not([disabled]):not([hidden]), a[href], input");
        if (!items.length) return;
        const first = items[0];
        const last = items[items.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    });
  }
  function show(html) {
    ensure();
    pendingGroup = false;
    if (root.hidden) lastFocus = document.activeElement;
    card.innerHTML = `<button class="share-sheet__close" type="button" data-gift-close ${L(`aria-label="סגירה"`, `aria-label="Close"`)}>✕</button>${html}`;
    card.querySelectorAll("[data-gift-close]").forEach((b) => b.addEventListener("click", close));
    root.hidden = false;
    document.body.style.overflow = "hidden";
    const first = card.querySelector("[data-gift-first]") || card.querySelector("button");
    if (first) first.focus();
  }
  function close() {
    if (!root || root.hidden) return;
    const group = pendingGroup;
    pendingGroup = false;
    root.hidden = true;
    asking = false;
    document.body.style.overflow = "";
    if (lastFocus && typeof lastFocus.focus === "function") lastFocus.focus();
    if (group) groupInvite();
  }

  /* ---------- the WhatsApp group, only AFTER the subscription window (Avraham, 2026-11-18) ----------
     The site leads to the subscription plan, so the group never stands beside it. It is offered in two places only:
     to whoever closed the subscription window without leaving a phone (once a day per browser), and inside the
     "thank you" of whoever left one. The link is the join page with its own campaign code, so campaigns.html counts who
     came from here (migration 0033). 14.12 (Avraham: everything in English and French too): the English and French
     sites offer the group of their own language (en/join/, fr/join/, Tools/multilang/build_pages.py). */
  const GROUP_URL = EN
    ? "https://abrahamgersten.github.io/zeh-kara-beemet/" + document.documentElement.lang + "/join/"
    : "https://abrahamgersten.github.io/zeh-kara-beemet/whatsapp/?c=gift-site";
  const GROUP_SEEN = "zkb_guest_group_day";
  let pendingGroup = false;
  let groupShown = false;
  const groupLink = (first) => `<a class="btn btn--primary share-sheet__primary" href="${GROUP_URL}" target="_blank" rel="noopener" data-gift-group${first ? " data-gift-first" : ""}>${L(`להצטרפות לקבוצה`, `Join the group`)}</a>`;
  function wireGroup() {
    card.querySelectorAll("[data-gift-group]").forEach((a) => a.addEventListener("click", () => setTimeout(close, 0)));
  }
  function groupSeen() {
    groupShown = true;
    try {
      localStorage.setItem(GROUP_SEEN, dayOf(new Date()));
    } catch (e) {
      // private browsing: once for this visit
    }
  }
  function groupInvite() {
    if (!on || groupShown) return;
    try {
      if (localStorage.getItem(GROUP_SEEN) === dayOf(new Date())) return;
    } catch (e) {
      // private browsing
    }
    groupSeen();
    show(`
      <h2 class="share-sheet__title" id="gift-title">${L(`רוצים לקבל סיפור כזה פעמיים בשבוע, בחינם?`, `Want a story like this every week, for free?`)}</h2>
      <p class="gift-sheet__text">${L(`בקבוצת הוואטסאפ שלנו מחכים לכם סיפורים מרתקים לילדים:<br>🎧 <strong>בכל יום שני</strong> - סיפור צדיקים.<br>📖 <strong>בכל יום חמישי</strong> - מה בפרשה.`, `Captivating stories for children are waiting for you in our quiet WhatsApp group:<br>🎧 <strong>Every week</strong> - a new story of tzaddikim.`)}</p>
      <div class="share-sheet__actions">
        ${groupLink(true)}
        <button class="share-sheet__link" type="button" data-gift-close>${L(`לא עכשיו`, `Not now`)}</button>
      </div>`);
    wireGroup();
  }

  /* ---------- the request after the taste: put the story on your status ---------- */
  fetch("s/index.json")
    .then((r) => (r.ok ? r.json() : null))
    .then((j) => {
      const stories = ((j && j.stories) || []).filter((s) => s.status);
      statuses = Object.fromEntries(stories.map((s) => [s.slug, s.status]));
      fallbackStatus = stories.length ? { slug: stories[0].slug, ...stories[0].status } : null;
    })
    .catch(() => {});
  // the status picture of the episode itself; an episode without one (a joke, a serial chapter) shares a story's picture
  function statusOf(slug) {
    if (weekly) return weekly;
    const s = statuses && statuses[slug] ? { slug, ...statuses[slug] } : fallbackStatus;
    return s ? { ...s, text: s.text.replace(/([?&]c=)site-status/g, "$1app-status") } : null;
  }
  // Avraham, 2026-11-12: the status asked for is the one of the "סטטוס" bot, whatever episode was tasted. Thursday and
  // Friday: the "מה בפרשה" banner video with the caption of its bot; the other days: Bezalel's trailer of the week's
  // story (or the story's banner video) with the caption of the listening bot. guest_status() picks (migration 0028);
  // the material is written every hour by Tools/wa_cloud_bot/sync_recording.py. Hebrew only: the bots speak Hebrew.
  // Nothing came back: the status picture of the episode, as before.
  let weekly = null;
  // Avraham, 2026-11-18: "it takes too long to load the status at the button, I am losing conversions". The weekly video
  // was 15 MB, and since 16.11 the request comes at the moment of choosing, with no taste to hide the download. Now
  // (1) the site's copy is light (3.5 MB, Tools/wa_cloud_bot/sync_recording.py light_copy), (2) on a phone that will be
  // asked it starts downloading as soon as it is known (warmWeekly), (3) the waiting button shows how far it got, and
  // (4) a slow connection waits no more than PICTURE_AFTER: the status picture of the same story opens the button, and the
  // video takes its place if it arrives before the tap.
  const PICTURE_AFTER = 6000; // counted from the start of the download, which often began before the tap
  const media = {}; // address -> { file: Promise<File|null>, ready, loaded, total }, fetched once
  function download(url, rec) {
    return fetch(url).then((r) => {
      if (!r.ok) return null;
      rec.total = Number(r.headers.get("content-length")) || 0;
      if (!rec.total || !r.body || typeof r.body.getReader !== "function") return r.blob();
      const reader = r.body.getReader();
      const parts = [];
      const pump = () => reader.read().then(({ done, value }) => {
        if (done) return new Blob(parts, { type: r.headers.get("content-type") || "" });
        parts.push(value);
        rec.loaded += value.length;
        return pump();
      });
      return pump();
    });
  }
  function mediaOf(url, name, video) {
    if (!canShareFiles || !url) return null;
    if (!media[url]) {
      const rec = { ready: null, loaded: 0, total: 0, started: Date.now() };
      rec.file = download(url, rec)
        .then((blob) => {
          if (!blob) return null;
          const f = new File([blob], name, { type: video ? "video/mp4" : blob.type || "image/jpeg" });
          return navigator.canShare({ files: [f] }) ? f : null;
        })
        .catch(() => null);
      rec.file.then((f) => {
        rec.ready = f;
        if (!f && media[url] === rec) delete media[url]; // a failed download is tried again next time
      });
      media[url] = rec;
    }
    return media[url];
  }
  const videoOf = (st) => (st.video ? mediaOf(st.video, `${st.slug}-status.mp4`, true) : null);
  const pictureOf = (st) => (st.image ? mediaOf(st.image, `${st.slug}-status.jpg`, false) : null);
  function mediaFile(st) {
    const m = videoOf(st) || pictureOf(st);
    return m ? m.file : Promise.resolve(null);
  }
  // the gift link on a phone that can still be asked today: the status starts downloading right away (picture first, it is small)
  function warmWeekly() {
    if (!weekly || !canShareFiles || STATUS || !(on || GIFT)) return;
    const s = state();
    if (!(s.can_pick || (s.today && !s.shared))) return;
    pictureOf(weekly);
    videoOf(weekly);
  }
  function loadWeekly() {
    if (EN) return;
    rpc("guest_status", {})
      .then((m) => {
        if (!m || !m.text || !m.slug) return;
        const arm = /[89ab]/i.test((visitor() || "0").slice(-1)) ? "b" : "a"; // his two banner designs, a steady one per device
        const video = m.video || (m.videos || {})[arm] || null;
        const image = (m.images || {})[arm] || m.image || null;
        if (!video && !image) return;
        weekly = { slug: m.slug, video, image, text: m.text };
        warmWeekly();
      })
      .catch(() => {});
  }

  function copyText(text) {
    try {
      if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") return navigator.clipboard.writeText(text).then(() => true, () => false);
    } catch (e) {
      // no clipboard here
    }
    return Promise.resolve(false);
  }

  // early = the request comes at the moment of choosing (Avraham, 2026-11-16): one message with the status button and a
  // small "skip"; the episode starts only after "I posted the status", and "skip" goes on to the taste as before
  function startFull(o) {
    // the status was posted for this episode: it is today's episode, also when another one was only tasted before
    save(plays().filter((p) => p.day !== today()).concat([{ slug: o.slug, day: today(), shared: true }]));
    track("unlock", o.slug);
    teaser = null;
    close();
    showBar();
    go(o); // from the tap itself
  }
  function ask(o, early) {
    if (asking) return;
    const st = statusOf(o.slug);
    if (!st) {
      // the pictures did not load (no network?): nothing to share, so nothing is asked
      if (early) startFull(o);
      else unlock(o);
      return;
    }
    asking = true;
    track("ask", o.slug);
    const name = `${st.slug}-status.${st.video ? "mp4" : "jpg"}`;
    const src = st.video || st.image;
    const what = st.video ? L("הסרטון", "the video") : L("התמונה", "the picture");
    let ready = null;
    const vid = videoOf(st);
    const pic = pictureOf(st);
    const main = vid || pic;
    const file = main ? main.file : Promise.resolve(null);
    const steps = EN
      ? (canShareFiles
        ? ["Tap \"Share to status\" and choose WhatsApp.", "Choose \"My status\" at the top of the list.",
          isApple ? "Paste the text with the link into the caption. It's already copied." : "The text with the link is attached for you."]
        : [`Tap "Share to status": ${what} is saved to this computer and the text is copied.`, "Post it to your WhatsApp status (from your phone, or from WhatsApp on the computer).", "Paste the text with the link into the caption."])
      : canShareFiles
      ? ["לוחצים \"שיתוף הסטטוס\" ובוחרים וואטסאפ.", "בוחרים \"הסטטוס שלי\" בראש הרשימה.",
        isApple ? "מדביקים בכיתוב את המלל עם הקישור. הוא כבר הועתק." : "המלל עם הקישור מצורף לבד."]
      : [`לוחצים "שיתוף הסטטוס": ${what} נשמר במחשב והמלל מועתק.`, "מעלים לסטטוס בוואטסאפ (מהטלפון, או מוואטסאפ במחשב).", "מדביקים בכיתוב את המלל עם הקישור."];
    const download = `<a class="btn btn--primary share-sheet__primary" href="${esc(src)}" download="${esc(name)}" data-guest-download data-gift-first>${L(`שיתוף הסטטוס`, `Share to status`)}</a>`;
    const statusBlock = `<div class="share-sheet__status${weekly ? " guest-sheet__status--banner" : ""}">
        ${st.video && !st.image
          ? `<video class="share-sheet__preview" src="${esc(st.video)}"${st.poster ? ` poster="${esc(st.poster)}"` : ""} muted autoplay loop playsinline preload="metadata" ${L(`aria-label="סרטון הסטטוס"`, `aria-label="The status video"`)} width="1080" height="1920"></video>`
          : `<img class="share-sheet__preview" src="${esc(st.image)}" ${L(`alt="תמונת הסטטוס"`, `alt="The status picture"`)} width="1080" height="1920">`}
        <ol class="share-sheet__steps">${steps.map((s) => `<li>${esc(s)}</li>`).join("")}</ol>
      </div>`;
    show(`
      ${early ? `<h2 class="share-sheet__title" id="gift-title">${L(`להאזנה לפרק "${esc(o.title || titleOf(o.slug))}" במתנה 🎁`, `Listen to "${esc(o.title || titleOf(o.slug))}" as a gift 🎁`)}</h2>
      <p class="gift-sheet__text">${L(`הפרק הזה יהיה פרק המתנה שלכם להיום. אחרי שתבחרו אותו לא אפשר לבחור פרק נוסף היום. כדי שנוכל להמשיך לתת פרקים במתנה, נשמח שתעלו את הסטטוס שלנו של הסיפור השבועי. זה לוקח רגע ועוזר לנו מאוד 🙏`, `This will be your gift episode for today. Once you choose it you can't pick another episode today. So that we can keep giving episodes as gifts, we'd love you to post our status of the weekly story. It takes a moment and helps us a lot 🙏`)}</p>` : `<h2 class="share-sheet__title" id="gift-title">${L(`איזה כיף שאתם מקשיבים! 💛`, `So glad you're listening! 💛`)}</h2>
      <!-- the wording is Avraham's own, 2026-11-12 --><p class="gift-sheet__text">${L(`אנחנו לא מפרסמים. הסיפורים עוברים מבית לבית, מהורה להורה. <strong>העלו אותו לסטטוס שלכם</strong>, ועוד ילד ילך לישון הלילה עם סיפור טוב. מיד אחר כך ממשיכים בדיוק מאיפה שעצרנו.`, `We don't advertise. The stories pass from home to home, from parent to parent. <strong>Post it to your WhatsApp status</strong>, and one more child will go to sleep tonight with a good story. Right after that we pick up exactly where we stopped.`)}</p>`}
      ${early ? "" : statusBlock}
      <div class="share-sheet__actions" data-guest-share>
        ${canShareFiles ? `<button class="btn btn--primary share-sheet__primary" type="button" data-guest-go data-gift-first disabled>${L(`רגע, מכינים את ${what}…`, `One moment, getting ${what} ready…`)}</button>` : download}
      </div>
      <div class="share-sheet__actions guest-sheet__after" data-guest-after hidden>
        <button class="btn btn--primary share-sheet__primary" type="button" data-guest-continue>${early ? L(`✅ העליתי את הסטטוס`, `✅ I posted the status`) : L(`העליתי, ממשיכים לסיפור`, `I posted it, on with the story`)}</button>
      </div>
      ${early && !state().open ? `<div class="share-sheet__actions"><button class="share-sheet__link" type="button" data-guest-skip>${L(`דלג`, `Skip`)}</button></div>` : ""}
      <p class="share-sheet__note" role="status" aria-live="polite"></p>
      ${early ? statusBlock : ""}
      ${early ? "" : `<p class="gift-sheet__hint">${L(`הפרק הזה יהיה הפרק שלכם להיום, ואפשר לשמוע אותו שוב כמה שרוצים.`, `This will be your episode for today, and you can listen to it again as many times as you like.`)}</p>`}`);
    const note = card.querySelector(".share-sheet__note");
    const after = card.querySelector("[data-guest-after]");
    const shareBox = card.querySelector("[data-guest-share]");
    let tries = 0;
    // "only after they tap the button and WhatsApp" (Avraham): the way on appears once the share went out
    const shared = () => {
      track("share", o.slug);
      // Avraham, 2026-11-25: the share is kept on the device the moment it goes out. Before this it lived only in this
      // window: whoever came back from WhatsApp to a page that the phone had reloaded was asked for the status again
      // (12 of 71 people who shared never got their episode). Now the episode is theirs, and a tap on it plays it.
      if (GIFT) setGiftShared(o.slug);
      else save(plays().filter((p) => p.day !== today()).concat([{ slug: o.slug, day: today(), shared: true }]));
      if (!GIFT) showBar();
      after.hidden = false;
      const sk = card.querySelector("[data-guest-skip]");
      if (sk) sk.parentElement.style.display = "none"; // shared: the way on is "I posted the status"
      note.textContent = L("תודה ששיתפתם! ❤️", "Thank you for sharing! ❤️");
      after.querySelector("button").focus();
    };
    const toDownload = () => {
      shareBox.innerHTML = download;
      wireDownload();
    };
    function wireDownload() {
      const a = shareBox.querySelector("[data-guest-download]");
      if (a) a.addEventListener("click", (e) => {
        e.preventDefault();
        copyText(st.text);
        note.textContent = L("רגע…", "One moment…");
        fetch(src)
          .then((r) => (r.ok ? r.blob() : Promise.reject(new Error("file"))))
          .then((blob) => {
            const u = URL.createObjectURL(blob);
            const t = document.createElement("a");
            t.href = u;
            t.download = name;
            document.body.appendChild(t);
            t.click();
            t.remove();
            setTimeout(() => URL.revokeObjectURL(u), 60000);
            shared();
            note.textContent = L(`${what} נשמר והמלל הועתק. העלו לסטטוס בוואטסאפ והדביקו את המלל. תודה! ❤️`, `Saved, and the text is copied. Post it to your WhatsApp status and paste the text. Thank you! ❤️`);
          })
          .catch(() => {
            note.textContent = L("לא הצלחנו להכין את הקובץ. בדקו את החיבור לאינטרנט ונסו שוב.", "We couldn't get the file ready. Please check your internet connection and try again.");
          });
      });
    }
    wireDownload();
    const go = card.querySelector("[data-guest-go]");
    if (go) {
      const wait = go.textContent;
      const enable = (f) => {
        if (!go.isConnected) return;
        ready = f; // the video replaces the picture if it arrives before the tap
        if (!go.disabled) return;
        go.disabled = false;
        go.textContent = L("שיתוף הסטטוס", "Share to status");
      };
      if (main && main.ready) enable(main.ready); // already downloaded (warmWeekly): open at once
      // how far the download got, so nobody thinks it is stuck
      const tick = setInterval(() => {
        if (!go.isConnected || !go.disabled) return clearInterval(tick);
        const p = main && main.total ? Math.min(99, Math.floor((main.loaded * 100) / main.total)) : 0;
        if (p > 0) go.textContent = `${wait} ${p}%`;
      }, 250);
      file.then((f) => {
        if (!go.isConnected) return;
        if (f) enable(f);
        else if (pic && main !== pic) pic.file.then((pf) => (pf ? enable(pf) : !ready && go.isConnected && toDownload()));
        else if (!ready) toDownload(); // the picture did not come, or this phone does not share files
      });
      // a slow connection: the picture of the same status after PICTURE_AFTER
      if (vid && pic) {
        setTimeout(() => {
          if (go.isConnected && !ready) pic.file.then((pf) => { if (pf && !ready) enable(pf); });
        }, Math.max(1500, vid.started + PICTURE_AFTER - Date.now()));
      }
      go.addEventListener("click", async () => {
        const copied = copyText(st.text); // on this tap, before the share menu (an iPhone drops the text that comes with a file)
        const attempts = isApple ? [{ files: [ready] }] : [{ files: [ready], text: st.text }, { files: [ready] }];
        for (const data of attempts) {
          try {
            await navigator.share(data);
            shared();
            return;
          } catch (err) {
            if (err && err.name === "AbortError") return; // the share menu was closed: nothing was shared
            if (err && err.name === "NotAllowedError") break;
          }
        }
        tries += 1;
        await copied;
        if (tries >= 2) toDownload(); // the share menu will not open on this phone: the picture can be saved instead
        else note.textContent = L("השיתוף לא נפתח. נסו ללחוץ שוב.", "Sharing didn't open. Try tapping again.");
      });
    }
    card.querySelector("[data-guest-continue]").addEventListener("click", () => (early ? startFull(o) : unlock(o)));
    const skip = card.querySelector("[data-guest-skip]");
    if (skip) skip.addEventListener("click", () => {
      close();
      remember(o.slug);
      showBar();
      taste(o); // from the tap itself; the request comes back after the taste, as before
    });
  }

  // Avraham, 2026-11-12: the sound goes down over one second before the request, and comes up over one second after it.
  // (An iPhone does not let a page change the volume: there the episode simply stops and starts.)
  const FADE = 1; // seconds
  let fadeTimer = null;
  let fullVolume = 1;
  function ramp(a, from, to, done) {
    clearInterval(fadeTimer);
    const t0 = performance.now();
    const set = (v) => { try { a.volume = Math.min(1, Math.max(0, v)); } catch (e) { /* no volume control here */ } };
    set(from);
    fadeTimer = setInterval(() => {
      const k = Math.min(1, (performance.now() - t0) / (FADE * 1000));
      set(from + (to - from) * k);
      if (k >= 1) {
        clearInterval(fadeTimer);
        fadeTimer = null;
        if (done) done();
      }
    }, 40);
  }

  function unlock(o) {
    if (GIFT) setGiftShared(o.slug);
    else markShared();
    track("unlock", o.slug);
    teaser = null;
    close();
    if (!GIFT) showBar();
    if (o.audio) {
      ramp(o.audio, 0, fullVolume, null);
      o.audio.play().catch(() => {}); // from the tap on "continue"
    }
  }

  const limitOf = (a) => (a.duration > 0 ? Math.min(TEASER, a.duration * 0.4) : TEASER);
  let fading = false;
  // the taste ends here: the sound fades, the episode waits, and the request comes up
  function onTime(e) {
    if ((!on && !GIFT) || !teaser || fading) return;
    const a = e.target;
    if (a.src !== teaser.src) return;
    const limit = limitOf(a);
    if (a.currentTime < limit - FADE) return;
    const o = teaser.o;
    const stop = () => {
      fading = false;
      a.pause();
      if (a.currentTime > limit + 0.5) a.currentTime = limit;
      try { a.volume = fullVolume; } catch (err) { /* no volume control here */ }
      if (teaser && teaser.o === o) ask(o);
    };
    if (a.currentTime >= limit) { // dragged past the taste, or came back to an episode that is waiting
      clearInterval(fadeTimer);
      stop();
      return;
    }
    if (a.paused) return;
    fading = true;
    fullVolume = a.volume > 0 ? a.volume : 1;
    ramp(a, fullVolume, 0, stop);
  }
  // The gift episode played to its end (called by js/app.js; Avraham, 2026-11-17): the window that invites to leave
  // details for the subscription, in his wording. An episode with "check yourself": when the questions are closed.
  // Since 22.12 it invites to join the subscription, also for whoever once left a phone number.
  function ended(o) {
    if (!on) return;
    ab("gift", giftArm, "finish", o.slug);
    if (EN && leadLeft()) return;
    const open = () => {
      if (on && (!root || root.hidden)) offer(o, state(), true);
    };
    if (o.quiz) document.addEventListener("zkb-quiz-close", open, { once: true });
    else setTimeout(open, 600);
  }
  const wired = new WeakSet();
  function watch(audio) {
    if (!audio || wired.has(audio)) return;
    wired.add(audio);
    audio.addEventListener("timeupdate", onTime);
    audio.addEventListener("seeking", onTime);
  }

  /* ---------- the subscription: join it now (Avraham 22.12: "את כל החלונות הקופצים שמזמינים להשאיר פרטים צריך
     להפוך לממש יכולת להזמין"). Until 22.12 this window asked for a phone "for when it opens" (guest_lead). Now the button
     opens the sales page at the plan card; c = which window, for the Sunday report. Texts: js/plans.config.js (join). ---------- */
  // The English site keeps the old window that takes a phone number: en/offer.html has no working checkout yet
  // (CHECKOUT_URL is empty), so a join button there would lead to a dead form (22.12).
  function leadOffer(o, s, atEnd) {
    track("offer", o.slug);
    if (atEnd) ab("gift", giftArm, "popup", o.slug);
    const t = s.today ? titleOf(s.today) : "";
    const hint = atEnd ? "" : s.reason === "day"
      ? `${L(`היום כבר בחרתם פרק${t ? `: "${esc(t)}"` : ""}. אפשר לשמוע אותו שוב כמה שרוצים, ומחר לבחור פרק חדש.`, `You already picked an episode today${t ? `: "${esc(t)}"` : ""}. You can listen to it again as many times as you like, and pick a new one tomorrow.`)}`
      : L("השבוע כבר האזנתם לשני פרקים. בשבוע הבא אפשר לבחור שוב.", "You've already heard two episodes this week. You can pick again next week.");
    // at the end of the gift episode: Avraham's own wording (2026-11-17), and the phone field is there at once
    const head = atEnd
      ? `<h2 class="share-sheet__title" id="gift-title">${L(`נהניתם מהסיפור? דמיינו שבכל יום מחכה לכם סיפור חדש!`, `Enjoyed the story? Imagine a new story waiting for you every day!`)}</h2>
      <p class="gift-sheet__text">${L(`אנחנו עובדים על אפשרות להצטרף למנוי מיוחד, שבמסגרתו תקבלו בכל יום סיפור חדש ממדור אחר: סיפורי צדיקים, סיפורי פרשת השבוע, סיפורי הרפתקאות ועוד מגוון סיפורים מרתקים עם מסרים לחיים.`, `We're working on a special subscription that brings you a new story every day, from a different section each time: stories of tzaddikim, stories of the weekly parsha, adventure stories and many more fascinating stories with lessons for life.`)}</p>
      <p class="gift-sheet__text">${L(`<strong>רוצים להיות הראשונים לקבל את המנוי כשהוא ייפתח?</strong><br>השאירו פרטים. אנחנו נעדכן אתכם ברגע שהאפשרות תהיה זמינה!`, `<strong>Want to be the first to get the subscription when it opens?</strong><br>Leave your details. We'll let you know the moment it's available!`)}</p>`
      : `<h2 class="share-sheet__title" id="gift-title">${L(`רוצים להאזין גם לפרק הזה?`, `Want to hear this episode too?`)}</h2>
      <p class="gift-sheet__text">${L(`כדי להאזין לפרק הזה ולכל הפרקים באתר, עומדת להיפתח <strong>תוכנית מנויים</strong>.`, `To hear this episode and every episode on the site, a <strong>subscription plan</strong> is about to open.`)}</p>
      <p class="gift-sheet__text">${L(`<strong>רוצים שנפנה אליכם כשהיא תהיה זמינה לציבור?</strong>`, `<strong>Would you like us to let you know when it opens to the public?</strong>`)}</p>`;
    show(`
      ${head}
      <div class="share-sheet__actions gift-sheet__ask"${atEnd ? " hidden" : ""}>
        <button class="btn btn--primary share-sheet__primary" type="button" data-gift-want${atEnd ? "" : " data-gift-first"}>${L(`כן, עדכנו אותי`, `Yes, let me know`)}</button>
        <button class="share-sheet__link" type="button" data-gift-close>${L(`לא עכשיו`, `Not now`)}</button>
      </div>
      <form class="gift-sheet__form"${atEnd ? "" : " hidden"} novalidate>
        <label class="gift-sheet__label" for="gift-phone">${L(`מספר הטלפון שלכם`, `Your phone number`)}</label>
        <input class="gift-sheet__input" id="gift-phone" name="phone" type="tel" inputmode="tel" autocomplete="tel" dir="ltr" placeholder="${L(`050-1234567`, `(555) 123-4567`)}" aria-describedby="gift-phone-note">
        <p class="share-sheet__note gift-sheet__note" id="gift-phone-note" role="status" aria-live="polite"></p>
        <div class="share-sheet__actions">
          <button class="btn btn--primary share-sheet__primary" type="submit"${atEnd ? " data-gift-first" : ""}>${atEnd ? L(`עדכנו אותי`, `Let me know`) : L(`שמירה`, `Save`)}</button>
          <button class="share-sheet__link" type="button" data-gift-close>${atEnd ? L(`לא עכשיו`, `Not now`) : L(`ביטול`, `Cancel`)}</button>
        </div>
      </form>
      ${hint ? `<p class="gift-sheet__hint">${hint}</p>` : ""}`);
    pendingGroup = true; // closed without a phone number: the group is offered next (groupInvite)
    const form = card.querySelector(".gift-sheet__form");
    const input = card.querySelector("#gift-phone");
    const note = card.querySelector(".gift-sheet__note");
    card.querySelector("[data-gift-want]").addEventListener("click", () => {
      card.querySelector(".gift-sheet__ask").hidden = true;
      form.hidden = false;
      input.focus();
    });
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const phone = input.value.replace(/[^0-9+]/g, "");
      if (!/^\+?[0-9]{9,15}$/.test(phone)) {
        note.textContent = L("נראה שחסרות ספרות במספר. בדקו ונסו שוב.", "It looks like some digits are missing. Please check and try again.");
        input.setAttribute("aria-invalid", "true");
        input.focus();
        return;
      }
      input.removeAttribute("aria-invalid");
      const submit = form.querySelector("[type='submit']");
      submit.disabled = true;
      note.textContent = L("שומרים…", "Saving…");
      rpc("guest_lead", { p_phone: phone, p_slug: o.slug, p_visitor: visitor() })
        .then((r) => {
          if (!r || !r.ok) throw new Error("lead");
          ab("gift", giftArm, "lead", null); // the step the A/B is judged by, from either window
          try {
            localStorage.setItem(LEAD_LEFT, "1");
          } catch (err) {
            // private browsing
          }
          if (PIXEL_ID && typeof window.fbq === "function") window.fbq("track", "Lead");
          show(`
            <h2 class="share-sheet__title" id="gift-title">${L(`תודה! רשמנו 🎧`, `Thank you! Got it 🎧`)}</h2>
            <p class="gift-sheet__text">${L(`נעדכן אתכם ברגע שתוכנית המנויים תיפתח.`, `We'll let you know as soon as the subscription plan opens.`)}</p>
            <p class="gift-sheet__text">${L(`ובינתיים, רוצים לקבל סיפור פעמיים בשבוע, בחינם? הצטרפו לקבוצת הוואטסאפ שלנו.`, `In the meantime, want a story every week, for free? Join our WhatsApp group.`)}</p>
            <div class="share-sheet__actions">${groupLink(true)}<button class="share-sheet__link" type="button" data-gift-close>${L(`סגירה`, `Close`)}</button></div>`);
          {
            groupSeen();
            wireGroup();
          }
        })
        .catch(() => {
          submit.disabled = false;
          note.textContent = L("לא הצלחנו לשמור. בדקו את החיבור לאינטרנט ונסו שוב.", "We couldn't save it. Please check your internet connection and try again.");
        });
    });
  }

  function joinBlock(c, kind) {
    const P = window.ZKB_PLANS || {};
    const J = P.join || {};
    const T = EN ? J.en || {} : J;
    const text = T[kind] || (EN ? "You can join the subscription." : "אפשר להצטרף למנוי.");
    const price = EN || !J.price ? "" : J.price.replace("{first}", P.firstMonth != null ? P.firstMonth : 1).replace("{price}", (P.full && P.full.price) || 34);
    const href = `${P.offerUrl || "offer.html"}?c=${c}${J.anchor || ""}`;
    return `<p class="gift-sheet__text">${esc(text)}</p>
      ${price ? `<p class="gift-sheet__text"><strong>${esc(price)}</strong></p>` : ""}
      <div class="share-sheet__actions">
        <a class="btn btn--primary share-sheet__primary" href="${esc(href)}" data-gift-join data-gift-first>${esc(T.button || L("להצטרפות", "Join"))}</a>
        <button class="share-sheet__link" type="button" data-gift-close>${L(`לא עכשיו`, `Not now`)}</button>
      </div>`;
  }
  // 31.12 (Avraham), the week before a trial cohort: until js/plans.config.js trialInvite.until the recording after the
  // episode is his invitation to the two free weeks, and the window at its end invites to the trial WhatsApp group.
  function trialNow() {
    const T = (window.ZKB_PLANS || {}).trialInvite;
    return !EN && T && T.clip && T.group && Date.now() < Date.parse(T.until) ? T : null;
  }
  function offer(o, s, atEnd) {
    if (EN) return leadOffer(o, s, atEnd);
    const T = atEnd ? trialNow() : null;
    if (T) {
      track("offer", o.slug);
      show(`
      <h2 class="share-sheet__title" id="gift-title">${esc(T.title)}</h2>
      <p class="gift-sheet__text">${esc(T.text)}</p>
      ${T.text2 ? `<p class="gift-sheet__text"><strong>${esc(T.text2)}</strong></p>` : ""}
      <div class="share-sheet__actions">
        <a class="btn btn--primary share-sheet__primary" href="${esc(T.group)}" target="_blank" rel="noopener" data-gift-join data-gift-first>${esc(T.button)}</a>
        <button class="share-sheet__link" type="button" data-gift-close>לא עכשיו</button>
      </div>`);
      return;
    }
    track("offer", o.slug);
    if (atEnd) ab("gift", giftArm, "popup", o.slug);
    const t = s.today ? titleOf(s.today) : "";
    const hint = atEnd ? "" : s.reason === "day"
      ? `${L(`היום כבר בחרתם פרק${t ? `: "${esc(t)}"` : ""}. אפשר לשמוע אותו שוב כמה שרוצים, ומחר לבחור פרק חדש.`, `You already picked an episode today${t ? `: "${esc(t)}"` : ""}. You can listen to it again as many times as you like, and pick a new one tomorrow.`)}`
      : L("השבוע כבר האזנתם לשני פרקים. בשבוע הבא אפשר לבחור שוב.", "You've already heard two episodes this week. You can pick again next week.");
    // at the end of the gift episode the title is Avraham's own wording (2026-11-17)
    const head = atEnd
      ? `<h2 class="share-sheet__title" id="gift-title">${L(`נהניתם מהסיפור? דמיינו שבכל יום מחכה לכם סיפור חדש!`, `Enjoyed the story? Imagine a new story waiting for you every day!`)}</h2>`
      : `<h2 class="share-sheet__title" id="gift-title">${L(`רוצים להאזין גם לפרק הזה?`, `Want to hear this episode too?`)}</h2>`;
    show(`
      ${head}
      ${joinBlock(atEnd ? (STATUS ? "status-end" : "gift-end") : (STATUS ? "status-more" : "gift-more"), atEnd ? "endText" : "moreText")}
      ${hint ? `<p class="gift-sheet__hint">${hint}</p>` : ""}`);
    pendingGroup = true; // closed without joining: the group is offered next (groupInvite)
    card.querySelector("[data-gift-join]").addEventListener("click", () => {
      pendingGroup = false;
      ab("gift", giftArm, "click", o.slug); // the step the A/B is judged by since 22.12 (was "lead")
    });
  }

  // "is this the episode you choose?" (the wording of the gift link, js/gift.js): said before any listening, so it is
  // clear that there is one episode a day (Avraham, 2026-11-12: "it made clear, before I listened, that I get one")
  function confirmPick(o) {
    if (STATUS) { // already posted the status: the whole episode, no taste and no request
      remember(o.slug);
      markShared();
      track("unlock", o.slug);
      showBar();
      teaser = null;
      go(o); // from the tap itself
      return;
    }
    ask(o, true);
  }

  // the chosen episode until its status is posted: it plays up to the taste, then the request
  function taste(o) {
    watch(o.audio);
    if (teaser && teaser.o.slug === o.slug && o.audio && o.audio.src === teaser.src && o.audio.currentTime >= limitOf(o.audio) - 0.3) {
      teaser.o = o;
      ask(o); // already waiting at the end of the taste
      return;
    }
    go(o);
    // o.src = the episode's own file: the element may be playing the invitation that comes before it (A/B, 2026-11-17)
    teaser = { o, src: o.src || (o.audio ? o.audio.src : "") };
    const st = statusOf(o.slug);
    if (st) mediaFile(st); // ready by the time the request comes up
    track("teaser", o.slug);
  }

  // called by the player's button (js/app.js) instead of playing straight away
  function play(o) {
    const s = state();
    if (s.today === o.slug && s.shared) {
      teaser = null;
      close(); // the request may still be open behind (came back after sharing)
      track("unlock", o.slug); // also counts whoever came back to a reloaded page after sharing
      go(o);
      return;
    }
    if (s.reason) {
      offer(o, s);
      return;
    }
    if (s.today === o.slug) {
      taste(o);
      return;
    }
    // s.open: another episode was tasted today and its status was not posted. This one can still be received, by
    // posting the status (the request comes without "skip", so there is no second taste).
    confirmPick(o);
  }

  function footerLogin() {
    const box = document.querySelector(".site-footer__inner");
    if (!on || !box || box.querySelector(".site-footer__login")) return;
    const a = document.createElement("a");
    a.className = "site-footer__login";
    a.href = "login.html";
    a.textContent = L("כניסת מנויים", "Subscriber login");
    box.appendChild(a);
  }

  const api = {
    active: () => on,
    play,
    // for js/app.js: the invitation to play before ("intro") or after ("outro") the gift episode, or nothing
    clip: (kind) => (on && !EN ? (kind === "outro" && trialNow() ? trialNow().clip : CLIPS[kind]) || null : null),
    clipDone: (kind, slug, played) => { if (played) ab("gift", giftArm, "invite", slug); },
    ended,
    // a logged-in subscriber opened the link: the full site
    disable() {
      on = false;
      teaser = null;
      document.documentElement.classList.remove("gift-mode", "guest-mode");
      if (bar) bar.remove();
      bar = null;
      document.querySelectorAll(".content-card--gift").forEach((c) => c.classList.remove("content-card--gift"));
      const f = document.querySelector(".site-footer__login");
      if (f) f.remove();
    },
  };

  function enable(shared) {
    if (on || (GIFT && shared !== true)) return;
    GIFT = false;
    on = true;
    window.ZkbGift = api;
    document.documentElement.classList.add("gift-mode", "guest-mode");
    loadPixel();
    if (!weekly && !STATUS) loadWeekly();
    else warmWeekly();
    track("enter", STATUS ? "via-status" : null); // the entry through the status link is told apart by this slug
    chooseArm();
    // came after a story page's invitation to the gift (js/story.js): the step that test is judged by
    if (!STATUS) ab("story", storedArm("zkb_ab_story"), "enter", null);
    showBar();
    footerLogin();
    window.addEventListener("load", showBar); // by now js/app.js has built the cards
    window.addEventListener("load", footerLogin);
  }

  // the look of what this file adds (kept here: css/style.css is shared with work in progress)
  const css = document.createElement("style");
  css.textContent = `
    .share-sheet .guest-sheet__status--banner { grid-template-columns: 1fr; justify-items: center; }
    .share-sheet .guest-sheet__status--banner .share-sheet__preview { width: min(100%, 250px); aspect-ratio: 1 / 1; object-fit: contain; }
    .share-sheet .guest-sheet__status--banner .share-sheet__steps { justify-self: stretch; }
    .site-footer__login { display: inline-block; margin-top: 0.9rem; padding: 0.45rem 0.2rem; color: inherit; font-weight: 600; text-decoration: underline; text-underline-offset: 3px; }`;
  document.head.appendChild(css);

  if (GIFT) loadWeekly();
  // taste / shared: for js/gift.js, the chosen episode of the gift
  window.ZkbGuest = { enable, taste, shared: giftShared };
  if (STATUS && !window.zkbGiftOff) enable(); // the status link: the guest mode, without the request
  else if (window.zkbGuestOn) enable(); // index.html decided before this file ran
})();
