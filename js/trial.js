"use strict";

/* ---------------------------------------------------------------
   שבועיים התנסות בתוכנית המנויים (אברהם, 28.12.2026): "באתר שיהיה פתוח לחברים שניכנסים להתנסות של השבועיים בתוכנית
   המנויים שהסיפורים יהיו מוגבלים ויהיה כתוב שהם זמינים למנויים - וכל שאר התכנים שיהיו פתוחים".
     * הקישור: index.html?trial=<קוד המחזור>, בתיאור של קבוצת ההתנסות בוואטסאפ. הקוד נשמר במכשיר (localStorage zkb_trial),
       כך שגם כניסה מהמסך הראשי, בלי הקישור, נפתחת כמו בהתנסות.
     * השרת (supabase/migrations/0050: trial_state) אומר אם המחזור קיים ואם הוא נגמר. נגמר: לדף המנוי (?c=trial-end).
       קוד לא מוכר: הדלת הרגילה של האתר (login.html).
     * js/plan.js נועל רק את הסיפורים בהמשכים עם "פתוח למנויים"; כל שאר התכנים פתוחים, גם "זה קרה באמת"
       (אברהם, 29.12: "רק הסיפורים בהמשכים סגורים הסיפורי צדיקים צריכים להיות פתוחים").
     * מנוי מחובר שפותח את הקישור רואה את האתר כרגיל: index.html בודק אותו קודם, ורק אחר כך קורא ל-start().
     * נספר בשרת (trial_event): כניסה (פעם ביום לדפדפן), לחיצה על סיפור נעול, לחיצה על "לפרטים על המנוי".
       רוני המתכנת/Tools/daily_plan/trial.py status מציג את המספרים, ושם גם קובעים מתי מחזור מתחיל ונגמר.
   window.ZkbTrial.code       קוד המחזור במכשיר הזה, או null
   window.ZkbTrial.start()    נקרא מ-index.html כשאין מנוי מחובר
   window.ZkbTrial.event(k)   'lock' | 'offer'
--------------------------------------------------------------- */
(function () {
  const API = "https://nuadpewhrhpdgznbbqbs.supabase.co/rest/v1/rpc/";
  const KEY = "sb_publishable_AcpmlZnxKM4yJxr1OsoSjw_CG6Kt2pz"; // the public key of js/supabase-config.js (this file is not a module)
  const STORE = "zkb_trial";
  const OK_AT = "zkb_trial_ok"; // when the server last said yes: a short outage does not lock out someone already in

  const fromUrl = (/[?&]trial=([a-f0-9]{16})(?:&|$)/.exec(location.search) || [])[1] || null;
  let code = fromUrl;
  try {
    if (fromUrl) localStorage.setItem(STORE, fromUrl);
    else code = localStorage.getItem(STORE);
  } catch (e) {}
  if (code && !/^[a-f0-9]{16}$/.test(code)) code = null;

  function visitor() {
    try {
      let v = localStorage.getItem("zkb_story_visitor");
      if (!v) {
        v = crypto.randomUUID ? crypto.randomUUID() : String(Math.random()).slice(2) + Date.now();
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
      headers: { apikey: KEY, Authorization: "Bearer " + KEY, "Content-Type": "application/json" },
      body: JSON.stringify(body),
    }).then((r) => {
      if (!r.ok) throw new Error("trial " + r.status);
      return r.status === 204 ? null : r.json();
    });
  }

  const sent = {};
  function event(kind) {
    if (!code || /[?&]t=1(?:&|$)/.test(location.search)) return; // ?t=1: a test visit, not counted
    if (kind !== "enter" && sent[kind] > 3) return;
    sent[kind] = (sent[kind] || 0) + 1;
    rpc("trial_event", { p_code: code, p_visitor: visitor(), p_kind: kind }).catch(() => {});
  }

  function endText(iso) {
    if (!iso) return "";
    // ends_at is the start of the day after the last one
    const last = new Date(new Date(iso).getTime() - 60 * 1000);
    const day = last.toLocaleDateString("he-IL", { weekday: "long", timeZone: "Asia/Jerusalem" });
    const date = last.toLocaleDateString("he-IL", { day: "numeric", month: "numeric", timeZone: "Asia/Jerusalem" });
    return ` ההתנסות שלכם פתוחה עד ${day}, ${date}.`;
  }

  // the line above the sections: where they are and what is open
  function ribbon(state) {
    const at = document.getElementById("categories");
    if (!at || document.getElementById("trial-ribbon")) return;
    const box = document.createElement("section");
    box.id = "trial-ribbon";
    box.className = "trial-ribbon";
    box.setAttribute("aria-label", "שבועיים התנסות");
    box.innerHTML = `
      <div class="trial-ribbon__inner">
        <span class="trial-ribbon__moon" aria-hidden="true">🌙</span>
        <div class="trial-ribbon__text">
          <strong>ברוכים הבאים לשבועיים ההתנסות בתוכנית המנויים!</strong>
          <span>כל התכנים באתר פתוחים לכם, והסיפורים בהמשכים פתוחים למנויים.${endText(state && state.ends_at)}</span>
        </div>
        <a class="btn btn--primary btn--sm trial-ribbon__go" href="offer.html?c=trial#plans">לפרטים על המנוי</a>
        <a class="trial-ribbon__login" href="login.html">כבר מנויים? כניסה</a>
      </div>`;
    box.querySelector(".trial-ribbon__go").addEventListener("click", () => event("offer"));
    at.parentNode.insertBefore(box, at);
  }

  function reveal() {
    document.body.classList.remove("auth-pending");
    document.documentElement.classList.add("trial-mode");
  }

  function open(state) {
    reveal();
    const go = () => {
      if (window.ZkbPlan) window.ZkbPlan.trial();
      ribbon(state);
    };
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", go);
    else go();
  }

  function start() {
    if (!code) {
      location.replace("login.html");
      return;
    }
    rpc("trial_state", { p_code: code })
      .then((s) => {
        if (!s || !s.valid) {
          try { localStorage.removeItem(STORE); } catch (e) {}
          location.replace("login.html");
          return;
        }
        if (s.ended) {
          location.replace("offer.html?c=trial-end#plans");
          return;
        }
        try { localStorage.setItem(OK_AT, String(Date.now())); } catch (e) {}
        open(s);
        event("enter");
      })
      .catch(() => {
        // the server did not answer: someone the server said yes to in the last three days goes on; anyone else waits at the door
        let ok = 0;
        try { ok = Number(localStorage.getItem(OK_AT)) || 0; } catch (e) {}
        if (Date.now() - ok < 3 * 24 * 3600 * 1000) open(null);
        else location.replace("login.html");
      });
  }

  window.ZkbTrial = { code, start, event };
})();
