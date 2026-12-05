"use strict";
/* ידעני והחלום הגדול, אתר הטעימה (chalom/) ודף המכירה (chalom/buy/): מה ששני הדפים חולקים.
   - מי הקהל: ?for=school (הקישור שבסרטון למורים) = מורים ומוסדות; אחרת הורים. נשמר לאורך הביקור.
   - מאיפה הגיעו: ?c=<קוד> (parents, teachers, או כל קוד אחר שאברהם ייתן לקישור).
   - מעקב שלבים בלי שום פרט מזהה (supabase/migrations/0036_dream_taste.sql). נספר רק באתר החי; ?t=1 = בדיקה, לא נספר. */
(function () {
  const params = new URLSearchParams(location.search);
  function keep(key, value) {
    try {
      if (value) sessionStorage.setItem(key, value);
      return sessionStorage.getItem(key);
    } catch (e) {
      return value || null;
    }
  }
  const forParam = (params.get("for") || "").toLowerCase();
  const AUDIENCE = keep("yd-for", forParam === "school" || forParam === "family" ? forParam : "") || "family";
  const rawSource = (params.get("c") || "").toLowerCase();
  const SOURCE = keep("yd-src", /^[a-z0-9-]{2,40}$/.test(rawSource) ? rawSource : "") || "direct";
  const TEST = Boolean(keep("yd-test", params.get("t") === "1" ? "1" : ""));
  const API = "https://nuadpewhrhpdgznbbqbs.supabase.co/rest/v1/rpc/";
  const KEY = "sb_publishable_AcpmlZnxKM4yJxr1OsoSjw_CG6Kt2pz"; // the publishable key, as in js/map-campaign.js
  const LIVE = location.hostname === "abrahamgersten.github.io";

  function visitor() {
    try {
      let v = localStorage.getItem("zkb_story_visitor");
      if (!v) {
        v = crypto.randomUUID ? crypto.randomUUID() : Array.from(crypto.getRandomValues(new Uint8Array(16)), (b) => b.toString(16).padStart(2, "0")).join("");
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
    }).then((r) => (r.ok ? r.json().catch(() => null) : Promise.reject(new Error("http " + r.status))));
  }

  function track(action, detail) {
    if (TEST || !LIVE) return;
    try {
      rpc("log_dream_event", { p_action: action, p_visitor: visitor(), p_source: SOURCE, p_audience: AUDIENCE, p_detail: detail == null ? null : String(detail) }).catch(() => {});
    } catch (e) {
      // the count never affects the page
    }
  }

  // a link to the sales page keeps the audience (so a teacher lands on the school plans)
  function buyUrl(href, extra) {
    const u = new URL(href, location.href);
    if (AUDIENCE === "school") u.searchParams.set("for", "school");
    Object.keys(extra || {}).forEach((k) => u.searchParams.set(k, extra[k]));
    return u.pathname + u.search + u.hash;
  }

  // the same sentence for parents and for teachers: <span data-school="...">the parents' wording</span>
  function applyAudience(root) {
    document.documentElement.dataset.audience = AUDIENCE;
    if (AUDIENCE !== "school") return;
    (root || document).querySelectorAll("[data-school]").forEach((el) => {
      el.textContent = el.dataset.school;
    });
  }

  window.YdCommon = { AUDIENCE, SOURCE, TEST, LIVE, params, visitor, rpc, track, buyUrl, applyAudience };
})();
