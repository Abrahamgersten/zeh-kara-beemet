"use strict";
/* תנועה עדינה בפתיחת האתר הראשי (אברהם, 10.12.2026: לקחת לכאן את מה שנלמד בדף המכירה).
   האתר הזה נפתח כל יום, ולכן כאן פחות: שמי כוכבים שקטים ברקע תמיד, ומילות הכותרת עולות אחת אחרי השנייה
   רק בכניסה הראשונה בכל ביקור (sessionStorage). משותף לעברית, לאנגלית ולצרפתית. הכללים ב-css/style.css. */
(function () {
  const hero = document.querySelector("#hero.hero");
  if (!hero) return;
  const sky = document.createElement("div");
  sky.className = "hero__sky";
  sky.setAttribute("aria-hidden", "true");
  sky.innerHTML = "<i></i><i></i>";
  hero.insertBefore(sky, hero.querySelector(".hero__content"));
  let first = true;
  try {
    first = !sessionStorage.getItem("zkb_hero_seen");
    sessionStorage.setItem("zkb_hero_seen", "1");
  } catch (_) {}
  if (!first) return;
  const title = hero.querySelector(".hero__title");
  if (title && !title.children.length) {
    title.innerHTML = title.textContent.trim().split(/\s+/).map((w, i) =>
      `<span class="kin"><span style="animation-delay:${120 + i * 130}ms">${w}</span></span>`).join(" ");
    setTimeout(() => title.querySelectorAll(".kin").forEach((k) => k.classList.add("kin--done")), 2200);
  }
  document.documentElement.classList.add("hero-motion");
})();
