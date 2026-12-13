"use strict";

/* ---------------------------------------------------------------
   שני דפי השיתוף הפשוטים (share/ ו-status/) - נוצרים ע"י tools/build_map_campaign.mjs.
   אברהם, 2026-11-25: "קישור לשיתוף ההודעה עם כפתור אחד מאוד ברור בלי עוד דברים, וקישור לשיתוף הסטטוס
   עם כפתור מאוד ברור כנ"ל", ו"שהסרטון שמעלים לסטטוס יהיה קל מאוד ושייקח זמן מינימלי לטעינה".

   share/   סרטון ההזמנה של בצלאל + נוסח ההזמנה של אברהם (לחברים ולקבוצות).
   status/  הסטטוס השבועי, כמו בבוט "סטטוס" ובכפתור השיתוף באתר (guest_status): בחמישי ובשישי סרטון
            "מה בפרשה", בשאר הימים הטריילר של בצלאל לסיפור השבועי, עם הכיתוב של הבוט.

   הסרטון מתחיל לרדת ברגע שהדף נפתח, כדי שהלחיצה עצמה תפתח את תפריט השיתוף של הטלפון. אין דרך לשתף
   מדף אינטרנט בלי נגיעה של האדם, ואין דרך לבחור בשבילו "סטטוס". באייפון וואטסאפ משמיט מלל שמגיע עם
   קובץ, ולכן המלל מועתק באותה לחיצה. במחשב: הסרטון נשמר והמלל מועתק.
   1.12 (אברהם): קישור אחד, share/, ובו שני כפתורים: שליחת ההזמנה לקבוצות (עם הרעיונות לאן לשלוח),
   והעלאת הטריילר השבועי לסטטוס. status/ מפנה ל-share/. כל כפתור עובד בנפרד (setup), ושני הסרטונים
   מתחילים לרדת כשהדף נפתח.
   ?t=1 = בדיקה, לא נספר.
--------------------------------------------------------------- */
(function () {
  let CFG = {};
  try {
    CFG = JSON.parse(document.getElementById("share-config").textContent) || {};
  } catch (e) {
    return;
  }
  // 14.12: the English and French share pages (en/share/, fr/share/, Tools/multilang/build_pages.py) use this same file:
  // their wording comes in CFG.strings, and their steps are counted under actions that start with the language ("en-share-tap").
  const T = Object.assign({
    preparing: "מכינים את הסרטון...",
    where: "בוואטסאפ בוחרים חברים, משפחה או קבוצות, ושולחים.",
    whereStatus: "בוואטסאפ בוחרים למעלה \"הסטטוס שלי\", ושולחים.",
    copied: "המלל הועתק: מדביקים אותו בלחיצה ארוכה.",
    thanks: "תודה רבה! 💛",
    again: "הסרטון מוכן. לחצו שוב על הכפתור.",
    fail: "לא הצלחנו להכין את הסרטון. בדקו את החיבור לאינטרנט ונסו שוב.",
    computer: "הסרטון נשמר במחשב, והמלל הועתק.\nפותחים את וואטסאפ, מצרפים את הסרטון ומדביקים את המלל.",
    computer_no_copy: "הסרטון נשמר במחשב. פותחים את וואטסאפ ומצרפים אותו.",
  }, CFG.strings || {});
  const LANG = CFG.lang || "he";
  const TEST = new URLSearchParams(location.search).get("t") === "1";
  const KEY = "sb_publishable_AcpmlZnxKM4yJxr1OsoSjw_CG6Kt2pz";
  const API = "https://nuadpewhrhpdgznbbqbs.supabase.co/rest/v1/rpc/";
  const isApple = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  const isPhone = isApple || /Android/i.test(navigator.userAgent);
  const canShareFiles = isPhone && typeof navigator.share === "function" && typeof navigator.canShare === "function" && typeof File === "function";

  function rpc(name, body) {
    return fetch(API + name, {
      method: "POST",
      headers: { apikey: KEY, Authorization: "Bearer " + KEY, "Content-Type": "application/json" },
      body: JSON.stringify(body || {}),
      keepalive: true,
    });
  }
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
  // every step of the page is counted (Avraham, 26.11: "follow the clicks on everything in this move, to learn from it"):
  // view, tap, done (the share menu finished), cancel (it was closed), retry (one more tap was needed), fail (no video)
  const SOURCE = (new URLSearchParams(location.search).get("c") || (/\/s\/wondrous-map\//.test(document.referrer) ? "page" : "direct")).toLowerCase();
  function logStep(action) {
    if (TEST || location.hostname !== "abrahamgersten.github.io") return;
    try {
      rpc("log_map_event", { p_action: (LANG === "he" ? "" : LANG + "-") + action, p_visitor: visitor(), p_source: SOURCE }).catch(() => {});
    } catch (e) {
      // never affects the page
    }
  }
  function track(event) {
    if (TEST || LANG !== "he" || location.hostname !== "abrahamgersten.github.io") return;
    try {
      rpc("log_story_event", { p_slug: CFG.serial, p_lang: LANG, p_event: event, p_visitor: visitor(), p_campaign: null }).catch(() => {});
    } catch (e) {
      // never affects the page
    }
  }

  function copy(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) return navigator.clipboard.writeText(text).then(() => true, () => false);
    return Promise.resolve(false);
  }
  function saveToComputer(file) {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(file);
    a.download = file.name;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 60000);
  }

  function setup(KIND, btn, noteEl) {
    if (!btn || !noteEl) return;
    const LABEL = btn.textContent;
    const note = (text) => { noteEl.textContent = text || ""; };
    const step = (name) => logStep((KIND === "status" ? "status" : "share") + "-" + name);

    // what the button sends: { video | image, text, name }
    const item = KIND === "groups"
      ? Promise.resolve({ video: CFG.invite.video, text: CFG.invite.text, name: CFG.invite.name || "sipur-lifnei-hashena.mp4" })
      : rpc("guest_status")
        .then((r) => (r.ok ? r.json() : null))
        .then((m) => {
          if (!m || !m.text) return null;
          const arm = /[89ab]/i.test((visitor() || "0").slice(-1)) ? "b" : "a";
          const video = m.video || (m.videos || {})[arm] || null;
          const image = (m.images || {})[arm] || m.image || null;
          return video || image ? { video, image, text: m.text, name: (m.slug || "story") + "-status." + (video ? "mp4" : "jpg") } : null;
        })
        .catch(() => null)
        .then((it) => it || (CFG.statusFallback.image ? { image: CFG.statusFallback.image, text: CFG.statusFallback.text, name: "sipur-status.jpg" } : null));

    let got = null; // the item, once known
    let ready = null; // the File, once it is here
    let loading = null;
    let waiting = false; // the button was tapped before the video arrived
    const rec = { loaded: 0, total: 0 };

    function progress() {
      if (!waiting) return;
      const pct = rec.total ? Math.min(99, Math.round((rec.loaded / rec.total) * 100)) : null;
      btn.textContent = pct === null ? T.preparing : `${T.preparing} ${pct}%`;
    }

    function load() {
      if (loading) return loading;
      rec.loaded = rec.total = 0;
      loading = item
        .then((it) => {
          got = it;
          if (!it) return null;
          return fetch(it.video || it.image).then((r) => {
            if (!r.ok) return null;
            rec.total = Number(r.headers.get("content-length")) || 0;
            const type = it.video ? "video/mp4" : r.headers.get("content-type") || "image/jpeg";
            if (!rec.total || !r.body || typeof r.body.getReader !== "function") return r.blob().then((b) => new File([b], it.name, { type }));
            const reader = r.body.getReader();
            const parts = [];
            const pump = () => reader.read().then(({ done, value }) => {
              if (done) return new File(parts, it.name, { type });
              parts.push(value);
              rec.loaded += value.length;
              progress();
              return pump();
            });
            return pump();
          });
        })
        .catch(() => null)
        .then((file) => {
          ready = file && (!canShareFiles || navigator.canShare({ files: [file] })) ? file : null;
          if (!ready) loading = null; // tried again on the next tap
          return ready;
        });
      return loading;
    }

    const WHERE = KIND === "status" ? T.whereStatus : T.where;

    async function send() {
      track(KIND === "status" ? "status" : "share");
      if (!canShareFiles) {
        step("done-computer");
        // a computer: the file is saved and the text is copied
        saveToComputer(ready);
        const ok = await copy(got.text);
        note(ok ? T.computer : T.computer_no_copy);
        return;
      }
      note(isApple ? WHERE + "\n" + T.copied : WHERE);
      const copied = isApple ? copy(got.text) : Promise.resolve(false); // on this tap, before the menu (iPhone drops the text)
      const attempts = isApple ? [{ files: [ready] }] : [{ files: [ready], text: got.text }, { files: [ready] }];
      for (const data of attempts) {
        try {
          await navigator.share(data);
          note(T.thanks);
          step("done");
          return;
        } catch (err) {
          if (err && err.name === "AbortError") { step("cancel"); return; } // closed the share menu: the instructions stay
          if (err && err.name === "NotAllowedError") break; // the wait for the download used up the tap: one more tap works
        }
      }
      await copied;
      step("retry");
      note(T.again);
    }

    btn.addEventListener("click", async () => {
      step("tap");
      if (ready && got) {
        send(); // one synchronous step from the tap: Safari needs that
        return;
      }
      if (waiting) return;
      waiting = true;
      btn.disabled = true;
      progress();
      const file = await load();
      waiting = false;
      btn.disabled = false;
      btn.textContent = LABEL;
      if (!file) {
        step("fail");
        note(T.fail);
        return;
      }
      send(); // a short wait usually keeps the tap; when not, send() asks for one more tap
    });

    load(); // the videos start coming down right away, so the tap itself opens the share menu
  }

  logStep("share-view");
  setup("groups", document.getElementById("go-groups"), document.getElementById("note-groups"));
  setup("status", document.getElementById("go-status"), document.getElementById("note-status"));
})();
