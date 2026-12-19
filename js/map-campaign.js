"use strict";

/* ---------------------------------------------------------------
   דף ההאזנה של היעד המשותף לקבוצות (s/wondrous-map/) - נוצר ע"י tools/build_map_campaign.mjs.
   אברהם, 2026-11-25: "על כל 100 משתתפים חדשים לשחרר פרק חדש" של "המפה המופלאה".
   באותו ערב: "שהפרק הנוכחי יהיה זה שבולט לעין מייד, שהתמונה תהיה מרובעת כמו בשאר הפרקים, ששאר הפרקים
   יופיעו מתחת, ושיהיה גם את הכפתור של נגן ברצף". השיתוף עצמו עבר לשני דפים פשוטים (share/, status/,
   js/map-share.js), וכאן נשארו רק שני קישורים אליהם.

   אילו פרקים פתוחים וכמה משפחות יש בקבוצות: קובץ מצב קטן (map/state.json במאגר ההקלטות), שמעדכן
   רוני המתכנת/Tools/map_campaign/update.py. לא נקרא: פרק 1, שכתוב בדף עצמו.
   הנגן עצמו הוא js/serial.js, שנטען אחרי שהפרקים נכנסו לדף. סדר ההשמעה הוא לפי data-order
   (פרק 1, 2, 3...), גם כשהפרק החדש מוצג ראשון.
--------------------------------------------------------------- */
(function () {
  let CFG = {};
  try {
    CFG = JSON.parse(document.getElementById("map-config").textContent) || {};
  } catch (e) {
    return;
  }
  const params = new URLSearchParams(location.search);
  // the links of the first version (25.11 noon) opened this page on a share button: they go to the simple pages
  const old = params.get("share");
  if (old === "groups" || old === "status") {
    location.replace("../../" + (old === "groups" ? "share" : "status") + "/");
    return;
  }
  // (14.12) the same page in English and French (en/s/wondrous-map/, fr/s/wondrous-map/, tools/build_map_campaign_lang.mjs):
  // the wording comes in CFG.strings, the site root in CFG.up, and a chapter's picture or recording may be a full URL
  const LANG = CFG.lang || "he";
  const UP = CFG.up || "../../";
  const T = Object.assign({
    playAll: "נגן ברצף את כל הפרקים הזמינים", fresh: "הפרק החדש · ", chapterOf: "פרק {i} מתוך {n}",
    play: "הפעלת ", seek: "התקדמות ההקראה של ", error: "לא הצלחנו לטעון את ההקלטה. בדקו את החיבור לאינטרנט ונסו שוב.",
    count: "אנחנו כבר {n} משפחות", allOpen: "כל {n} הפרקים כבר פתוחים. תודה לכל מי שהזמין עוד משפחה!",
    left: "עוד {n} משפחות, ופרק {k} נפתח לכולם.", left1: "עוד {n} משפחות, ופרק {k} נפתח לכולם.",
    at: "כשנגיע ל-{n} משפחות, פרק {k} נפתח לכולם.", toGoal: " עוד {n} משפחות, והגענו ליעד.", bar: "כמה התקדמנו אל היעד",
    locale: "he-IL",
  }, CFG.strings || {});
  const fill = (t, o) => String(t).replace(/\{(\w+)\}/g, (m, k) => (k in o ? o[k] : m));
  const url = (rel) => (/^https?:/.test(rel) ? rel : UP + rel);
  // every click of the campaign is counted in its own table (Avraham, 26.11; supabase/migrations/0034)
  const TEST = params.get("t") === "1";
  const API = "https://nuadpewhrhpdgznbbqbs.supabase.co/rest/v1/rpc/";
  const KEY = "sb_publishable_AcpmlZnxKM4yJxr1OsoSjw_CG6Kt2pz"; // the publishable key, as in js/map-share.js
  const SOURCE = (params.get("c") || "direct").toLowerCase();
  function visitor() {
    try {
      let v = localStorage.getItem("zkb_story_visitor");
      if (!v) {
        v = (crypto.randomUUID ? crypto.randomUUID() : Array.from(crypto.getRandomValues(new Uint8Array(16)), (b) => b.toString(16).padStart(2, "0")).join(""));
        localStorage.setItem("zkb_story_visitor", v);
      }
      return v;
    } catch (e) {
      return null;
    }
  }
  function step(action) {
    if (TEST || location.hostname !== "abrahamgersten.github.io") return;
    try {
      fetch(API + "log_map_event", {
        method: "POST",
        keepalive: true,
        headers: { apikey: KEY, Authorization: "Bearer " + KEY, "Content-Type": "application/json" },
        body: JSON.stringify({ p_action: (LANG === "he" ? "" : LANG + "-") + action, p_visitor: visitor(), p_source: SOURCE }),
      }).catch(() => {});
    } catch (e) {
      // never affects the page
    }
  }
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  // a light copy of the picture (WebP, 800 wide) in the copies repo, and the original if it is missing (19.12)
  const IMG_COPY = "https://abrahamgersten.github.io/zeh-kara-beemet-audio-mid-en/img/";
  const imgSrc = (rel) => {
    const full = esc(url(rel));
    const m = /(?:^|\/)assets\/images\/((?:serials\/|en\/|jokes\/)?[^\/?#"']+\.(?:jpe?g|png))$/i.exec(rel || "");
    return m ? `src="${IMG_COPY}${m[1]}.webp" onerror="this.onerror=null;this.src='${full}'"` : `src="${full}"`;
  };
  const num = (n) => Number(n).toLocaleString(T.locale);

  function chapterHTML(ch, i, total, now) {
    const media = ch.image
      ? `<div class="content-card__media"><img class="content-card__main-img" ${imgSrc(ch.image)} alt="${esc(ch.title)}" width="1024" height="1024"${now ? ' fetchpriority="high"' : ' loading="lazy"'}></div>`
      : "";
    const row = now && i > 0
      ? `<div class="map-row"><button class="btn btn--outline" type="button" id="map-play-all">${esc(T.playAll)}</button></div>`
      : "";
    return `<article class="content-card is-visible serial-chapter${now ? " serial-now" : ""}" id="${esc(ch.slug)}">${media}
      <div class="content-card__body">
        <span class="content-card__eyebrow">${now && total > 1 ? esc(T.fresh) : ""}${esc(fill(T.chapterOf, { i: i + 1, n: total }))}</span>
        <h2 class="content-card__title">${esc(ch.title)}</h2>
        ${ch.description ? `<p class="content-card__desc">${esc(ch.description)}</p>` : ""}
        <div class="player-wrap">
          <div class="player" data-src="${esc(url(ch.audio))}" data-slug="${esc(ch.slug)}" data-title="${esc(ch.title)}" data-order="${i + 1}" data-seconds="${Number(ch.seconds) || ""}">
            <button class="player__btn" type="button" aria-label="${esc(T.play + ch.title)}">▶</button>
            <div class="player__body">
              <input class="player__seek" type="range" min="0" max="100" value="0" step="0.1" aria-label="${esc(T.seek + ch.title)}">
              <div class="player__times"><span class="player__current">0:00</span><span class="player__duration">--:--</span></div>
            </div>
          </div>
          <p class="story-player-error" role="alert" hidden>${esc(T.error)}</p>
        </div>${row}
      </div>
    </article>`;
  }

  function paint(state) {
    const total = CFG.total || state.chapters.length;
    const open = state.chapters.length;
    const done = open >= total;
    const goal = Number(CFG.goal) || 0;

    // the newest chapter first and big, the earlier ones under it in their order
    $("map-now").innerHTML = chapterHTML(state.chapters[open - 1], open - 1, total, true);
    const earlier = state.chapters.slice(0, open - 1);
    $("map-chapters").innerHTML = earlier.map((ch, i) => chapterHTML(ch, i, total, false)).join("\n");
    $("map-chapters").hidden = $("map-earlier").hidden = !earlier.length;
    $("serial-data").textContent = JSON.stringify({ serial: CFG.serial, lang: LANG, chapters: state.chapters.map((c) => c.slug) });

    const count = Number(state.count) > 0 ? Number(state.count) : null;
    $("map-count").textContent = count ? fill(T.count, { n: num(count) }) : "";
    const bar = $("map-bar");
    if (done) {
      $("map-left").textContent = fill(T.allOpen, { n: total });
      bar.hidden = true;
      return;
    }
    const nextAt = Number(state.next_at) || 0;
    const left = count && nextAt ? Math.max(1, nextAt - count) : null;
    const toGoal = count && goal > count ? goal - count : null;
    const nextLine = state.left_text ? state.left_text : left
      ? fill(left === 1 ? T.left1 : T.left, { n: num(left), k: open + 1 })
      : fill(T.at, { n: num(nextAt), k: open + 1 });
    $("map-left").textContent = nextLine + (toGoal ? fill(T.toGoal, { n: num(toGoal) }) : "");
    if (count && goal) {
      const start = CFG.start != null ? Number(CFG.start) : 2600; // where the count stood when the goal was set
      const pct = Math.max(4, Math.min(100, Math.round(((count - start) / (goal - start)) * 100)));
      bar.hidden = false;
      bar.setAttribute("aria-valuenow", String(pct));
      bar.setAttribute("aria-label", T.bar);
      requestAnimationFrame(() => { bar.firstElementChild.style.width = pct + "%"; });
    }
  }

  function startPlayer() {
    const s = document.createElement("script");
    s.src = UP + "js/serial.js?v=4";
    s.onload = () => {
      const all = $("map-play-all");
      if (all && window.ZkbSerial) all.addEventListener("click", () => { step("play-all"); window.ZkbSerial.playAll(); });
    };
    document.body.appendChild(s);
  }

  const valid = (st) => st && Array.isArray(st.chapters) && st.chapters.length > 0 && st.chapters.every((c) => c && c.slug && c.title && c.audio);
  fetch(CFG.state + "?v=" + Math.floor(Date.now() / 300000), { cache: "no-store" })
    .then((r) => (r.ok ? r.json() : null))
    .catch(() => null)
    .then((st) => {
      paint(valid(st) ? st : CFG.fallback);
      startPlayer();
    });

  // "open" and "join" are counted by js/serial.js for the story counters; here the same and the rest, for the campaign
  step("page-open");
  document.addEventListener("click", (e) => {
    const a = e.target.closest && e.target.closest("[data-step]");
    if (a) step(a.dataset.step);
    const play = e.target.closest && e.target.closest(".player__btn");
    if (play) step("play-ch-" + (play.closest(".player").dataset.order || "0"));
  });
})();
