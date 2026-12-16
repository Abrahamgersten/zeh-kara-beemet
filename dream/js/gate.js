/* כניסה אישית לאתר המלא של "ידעני והחלום הגדול" (החלטת אברהם, 16.12.2026): הרוכש נכנס עם הטלפון שלו.
   השרת (dream_enter, supabase/migrations/0039) בודק שהמספר שילם ושלא עברו את מספר המכשירים של המסלול.
   הנוסחים כאן למטה, ב-TEXT. השער פועל רק בכתובת של הרוכשים, yedani/ (העמוד נבנה מ-dream/index.html). dream/ נשאר פתוח למי שיש לו את הקישור.
   על מחשב הפיתוח אין שער, אלא אם מוסיפים ?gate=1. */
(function () {
  "use strict";
  var TEXT = {
    title: "ברוכים הבאים לידעני והחלום הגדול",
    lead: "האתר המלא פתוח למי שרכש את הסיפור. הקלידו את מספר הטלפון שאיתו הזמנתם, והסיפור ייפתח לכם.",
    label: "מספר הטלפון שלכם",
    button: "כניסה לסיפור",
    wait: "רק רגע, אנחנו בודקים את המספר.",
    bad: "המספר הזה נראה לא שלם. בדקו אותו והקלידו אותו שוב.",
    unknown: "לא מצאנו רכישה על המספר הזה. אם שילמתם ממש עכשיו, הכניסה נפתחת אחרי שאנחנו מאשרים את התשלום.",
    devices: "המספר הזה כבר מחובר במספר המכשירים שהמסלול שלכם מאפשר. כתבו לנו בוואטסאפ ונשחרר לכם מקום.",
    offline: "לא הצלחנו להתחבר לבדיקה. בדקו שיש אינטרנט ונסו שוב.",
    taste: "עוד לא רכשתם? הפרק הראשון מחכה לכם בחינם",
    tasteUrl: "../chalom/",
  };
  var API = "https://nuadpewhrhpdgznbbqbs.supabase.co/rest/v1/rpc/dream_enter";
  var KEY = "sb_publishable_AcpmlZnxKM4yJxr1OsoSjw_CG6Kt2pz"; // the publishable key, as in chalom/js/common.js
  var LIVE = location.hostname === "abrahamgersten.github.io";
  // the gate lives only on the buyers' address (yedani/, built by tools/build_dream_site.mjs). dream/ itself stays open
  // to whoever holds its link (Avraham, 16.12: buyers get "another link that opens only for subscribers").
  if (!/\/yedani\//.test(location.pathname)) return;
  if (!LIVE && !/[?&]gate=1/.test(location.search)) return;
  var root = document.documentElement;

  function get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function set(k, v) { try { v == null ? localStorage.removeItem(k) : localStorage.setItem(k, v); } catch (e) {} }
  function device() {
    var d = get("yd-device");
    if (!d) {
      d = Array.from(crypto.getRandomValues(new Uint8Array(16)), function (b) { return b.toString(16).padStart(2, "0"); }).join("");
      set("yd-device", d);
    }
    return d;
  }
  function ask(phone) {
    return fetch(API, {
      method: "POST",
      headers: { apikey: KEY, Authorization: "Bearer " + KEY, "Content-Type": "application/json" },
      body: JSON.stringify({ p_phone: phone, p_device: device() }),
    }).then(function (r) { if (!r.ok) throw new Error("http " + r.status); return r.json(); });
  }

  var saved = get("yd-phone");
  if (saved) {
    // already in on this device: the story opens at once, and the server is asked again in the background
    ask(saved).then(function (res) {
      if (res && res.ok === false) { set("yd-phone", null); lock(res.reason); }
    }).catch(function () {});
    return;
  }
  lock();

  function lock(reason) {
    root.classList.add("yd-locked");
    document.querySelectorAll("audio").forEach(function (a) { try { a.pause(); } catch (e) {} });
    if (document.body) draw(reason); else document.addEventListener("DOMContentLoaded", function () { draw(reason); });
  }

  function draw(reason) {
    if (document.getElementById("yd-gate")) return;
    var box = document.createElement("div");
    box.id = "yd-gate";
    box.className = "yd-gate";
    box.innerHTML =
      '<form class="yd-gate__card" novalidate>' +
      '<img class="yd-gate__img" src="../dream/icons/icon-192.png" alt="" width="84" height="84">' +
      '<h1 class="yd-gate__title"></h1><p class="yd-gate__lead"></p>' +
      '<label class="yd-gate__label" for="yd-gate-phone"></label>' +
      '<input class="yd-gate__input" id="yd-gate-phone" type="tel" inputmode="tel" autocomplete="tel" dir="ltr" placeholder="050-0000000" aria-describedby="yd-gate-msg">' +
      '<p class="yd-gate__msg" id="yd-gate-msg" role="alert" aria-live="polite"></p>' +
      '<button class="btn btn--primary yd-gate__btn" type="submit"></button>' +
      '<a class="yd-gate__taste"></a></form>';
    var q = function (s) { return box.querySelector(s); };
    q(".yd-gate__title").textContent = TEXT.title;
    q(".yd-gate__lead").textContent = TEXT.lead;
    q(".yd-gate__label").textContent = TEXT.label;
    q(".yd-gate__btn").textContent = TEXT.button;
    q(".yd-gate__taste").textContent = TEXT.taste;
    q(".yd-gate__taste").href = TEXT.tasteUrl;
    var input = q("input"), msg = q(".yd-gate__msg"), btn = q("button");
    if (reason && TEXT[reason]) msg.textContent = TEXT[reason];
    box.querySelector("form").addEventListener("submit", function (e) {
      e.preventDefault();
      var phone = input.value.replace(/\D/g, "");
      if (phone.length < 9) { msg.textContent = TEXT.bad; input.focus(); return; }
      btn.disabled = true;
      msg.textContent = TEXT.wait;
      ask(phone).then(function (res) {
        btn.disabled = false;
        if (res && res.ok) {
          set("yd-phone", phone);
          root.classList.remove("yd-locked");
          box.remove();
          return;
        }
        msg.textContent = TEXT[(res && res.reason) || "unknown"] || TEXT.unknown;
        input.focus();
      }).catch(function () { btn.disabled = false; msg.textContent = TEXT.offline; });
    });
    document.body.appendChild(box);
    input.focus();
  }
})();
