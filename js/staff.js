/* Buttons that only Avraham and the site's admins see (Avraham, 2026-12-16): on every recording card
     "לקבוצת המנויים"  shares the episode with the text for the subscribers' WhatsApp group: no invitation to the free
                       group, and a link to the site in general (since 16.12, his word; not #ep-<slug>; each subscriber enters by
                       their own plan, js/plan.js);
     "שליחת ההקלטה"    shares the recording itself as an audio file (the way the bots send it: a regular MP3, no text).
   Who sees them: whoever is_admin() says yes to (the same list as admin.html). The texts: ZKB_PLANS.subscribersGroup
   in js/plans.config.js. Nothing here is loaded for a guest: index.html calls initStaff() only for a logged-in subscriber. */
import { getSupabaseClient } from "./auth.js";

const SITE = "https://abrahamgersten.github.io/zeh-kara-beemet/";
const DEFAULTS = {
  text: "*{title}*\n\n{description}\n\nההקלטה מחכה לכם כאן למטה 🎧\n\nרוצים עוד? שלושה סיפורים ברצף מהמדור הזה, בלחיצה אחת:\n{row}\n\nוכל שאר התכנים שלכם מחכים באתר:\n{link}",
  messageButton: "לקבוצת המנויים",
  audioButton: "שליחת ההקלטה",
};
const isApple = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);

function conf() {
  return Object.assign({}, DEFAULTS, (window.ZKB_PLANS && window.ZKB_PLANS.subscribersGroup) || {});
}

function cardInfo(card) {
  const btn = card.querySelector("[data-share-slug]");
  const title = card.querySelector(".content-card__title");
  const desc = card.querySelector(".content-card__desc");
  const player = card.querySelector(".player[data-src]");
  const img = card.querySelector(".content-card__main-img");
  return {
    slug: btn ? btn.dataset.shareSlug : "",
    title: title ? title.textContent.trim() : "",
    description: desc ? desc.textContent.replace(/^\s*על הפרק:\s*/, "").trim() : "",
    audio: player ? new URL(player.dataset.src, location.href).href : "",
    image: img ? img.dataset.full || img.currentSrc || img.src : "",
  };
}

function note(btn, text) {
  const old = btn.textContent;
  btn.textContent = text;
  setTimeout(() => { btn.textContent = old; }, 2600);
}

async function fileFrom(url, name, type) {
  const res = await fetch(url);
  if (!res.ok) throw new Error("fetch " + res.status);
  const blob = await res.blob();
  return new File([blob], name, { type: type || blob.type });
}

const safeName = (s) => s.replace(/[\\/:*?"<>|]+/g, " ").replace(/\s+/g, " ").trim().slice(0, 80) || "הקלטה";

async function shareMessage(btn, card) {
  const c = conf(), ep = cardInfo(card);
  const text = c.text.replace("{title}", ep.title).replace("{description}", ep.description).replace("{row}", ep.slug ? SITE + "#row-" + ep.slug : "") /* three in a row from this section (Avraham 2.1.2027; js/app.js rowLinkCard) */
    .replace("{link}", SITE) /* the site in general, not this episode: the recording itself follows in the group (Avraham, 16.12) */
    .replace(/\n{3,}/g, "\n\n");
  const whatsapp = "https://wa.me/?text=" + encodeURIComponent(text);
  if (typeof navigator.share !== "function") { window.open(whatsapp, "_blank", "noopener"); return; }
  try {
    // with the episode's picture where the phone keeps the text next to a file (the same rule as the regular share)
    if (!isApple && ep.image && typeof navigator.canShare === "function") {
      const pic = await fileFrom(ep.image, ep.slug + ".jpg", "image/jpeg").catch(() => null);
      if (pic && navigator.canShare({ files: [pic] })) { await navigator.share({ text, files: [pic] }); return; }
    }
    await navigator.share({ text });
  } catch (err) {
    if (err && err.name === "AbortError") return;
    window.open(whatsapp, "_blank", "noopener");
  }
}

async function shareAudio(btn, card) {
  const ep = cardInfo(card);
  if (!ep.audio) return;
  const old = btn.textContent;
  btn.disabled = true;
  btn.textContent = "מכין את ההקלטה...";
  try {
    const file = await fileFrom(ep.audio, safeName(ep.title) + ".mp3", "audio/mpeg");
    btn.textContent = old;
    btn.disabled = false;
    if (typeof navigator.share === "function" && typeof navigator.canShare === "function" && navigator.canShare({ files: [file] })) {
      await navigator.share({ files: [file] });
      return;
    }
    // a computer: the file is saved, to drag into WhatsApp
    const a = document.createElement("a");
    a.href = URL.createObjectURL(file);
    a.download = file.name;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 60000);
    note(btn, "ההקלטה נשמרה במחשב");
  } catch (err) {
    btn.textContent = old;
    btn.disabled = false;
    if (err && err.name === "AbortError") return;
    note(btn, "לא הצלחנו להכין את ההקלטה");
  }
}

function addButtons() {
  const c = conf();
  document.querySelectorAll(".content-card__share").forEach((box) => {
    if (box.querySelector("[data-staff]") || !box.querySelector("[data-share-slug]")) return;
    box.insertAdjacentHTML("beforeend",
      `<div class="content-card__staff" data-staff>
         <button class="btn btn--outline content-card__staff-btn" type="button" data-staff-message>${c.messageButton}</button>
         <button class="btn btn--outline content-card__staff-btn" type="button" data-staff-audio>${c.audioButton}</button>
       </div>`);
  });
}

export async function initStaff() {
  const supabase = getSupabaseClient();
  if (!supabase) return;
  const { data, error } = await supabase.rpc("is_admin");
  if (!error) {
    // js/app.js shows the episodes that did not open to everyone yet only on a device with this mark (Avraham 24.12).
    // His first visit on a device: they were left out, so the page is drawn once more, with them.
    try {
      const was = localStorage.getItem("zkb_admin") === "1";
      if (data) localStorage.setItem("zkb_admin", "1"); else localStorage.removeItem("zkb_admin");
      if (data && !was && window.zkbHeldHidden > 0 && !sessionStorage.getItem("zkb_admin_redraw")) {
        sessionStorage.setItem("zkb_admin_redraw", "1");
        location.reload();
        return;
      }
    } catch (e) { /* private mode: he sees the site as everyone does */ }
    // js/dream-lock.js opens "ידעני והחלום הגדול" for him (Avraham 29.12)
    window.dispatchEvent(new CustomEvent("zkb:admin", { detail: !!data }));
  }
  if (error || !data) return;
  const run = () => {
    addButtons();
    document.addEventListener("click", (e) => {
      const m = e.target.closest("[data-staff-message]"), a = e.target.closest("[data-staff-audio]");
      if (!m && !a) return;
      const card = (m || a).closest(".content-card");
      if (!card) return;
      if (m) shareMessage(m, card); else shareAudio(a, card);
    });
    // cards that are drawn later (a folder that opens, "more episodes")
    const host = document.getElementById("category-sections");
    if (host) new MutationObserver(() => addButtons()).observe(host, { childList: true, subtree: true });
  };
  if (document.readyState === "complete") run(); else window.addEventListener("load", run);
}
