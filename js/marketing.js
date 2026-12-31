// Meta pixel for remarketing and lookalike audiences (Avraham 1.1.2027). Off until PIXEL_ID is filled in.
// Loaded only on the pages parents read (sipurim/, offer.html), and only after the visitor agrees.
(function () {
  var PIXEL_ID = ""; // digits, from Meta Events Manager
  var KEY = "zkb-marketing-consent";
  if (!/^\d{10,20}$/.test(PIXEL_ID)) return;

  function load() {
    !function (f, b, e, v, n, t, s) { if (f.fbq) return; n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); }; if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = "2.0"; n.queue = []; t = b.createElement(e); t.async = !0; t.src = v; s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s); }(window, document, "script", "https://connect.facebook.net/en_US/fbevents.js");
    window.fbq("init", PIXEL_ID);
    window.fbq("track", "PageView");
    if (/offer\.html$/.test(location.pathname)) window.fbq("track", "ViewContent");
  }

  var choice = null;
  try { choice = localStorage.getItem(KEY); } catch (e) {}
  if (choice === "yes") return load();
  if (choice === "no") return;

  var box = document.createElement("div");
  box.setAttribute("role", "dialog");
  box.setAttribute("aria-label", "אישור עוגיות פרסום");
  box.dir = "rtl";
  box.style.cssText = "position:fixed;inset-inline:8px;bottom:8px;z-index:9999;background:#1f2a37;color:#fff;border-radius:14px;padding:12px;text-align:center;font:16px/1.5 Heebo,Arial,sans-serif";
  box.innerHTML = '<p style="margin:0 0 8px">להורים: מותר להשתמש בעוגיות של פייסבוק כדי להציג לכם פרסומות שלנו?</p>';
  [["yes", "מאשרים"], ["no", "לא תודה"]].forEach(function (b) {
    var btn = document.createElement("button");
    btn.type = "button";
    btn.textContent = b[1];
    btn.style.cssText = "margin:0 6px;border:0;border-radius:999px;padding:8px 20px;font:inherit;font-weight:700;cursor:pointer;background:#fff;color:#1f2a37";
    btn.onclick = function () {
      try { localStorage.setItem(KEY, b[0]); } catch (e) {}
      box.remove();
      if (b[0] === "yes") load();
    };
    box.appendChild(btn);
  });
  document.body.appendChild(box);
})();
