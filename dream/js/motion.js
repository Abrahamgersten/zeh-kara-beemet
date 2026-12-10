"use strict";
/* תנועה באתרי "ידעני והחלום הגדול" (dream/css/motion.css). אותו קובץ לאתר המלא, לאתר הטעימה ולדף המכירה:
   שמי כוכבים והכוכב הרחוק בפתיחה, מילות הכותרת עולות אחת אחרי השנייה, וכל חלק נכנס פעם אחת כשמגיעים אליו.
   בלי הקובץ הזה האתרים נראים ועובדים כרגיל. */
(function () {
  document.documentElement.classList.add("motion");
  const hero = document.querySelector(".hero");
  if (hero) {
    const title = hero.querySelector(".hero__title");
    const kin = () => {
      if (!title || title.querySelector(".kin") || title.children.length) return;
      title.innerHTML = title.textContent.trim().split(/\s+/).map((w, i) =>
        `<span class="kin"><span style="animation-delay:${150 + i * 110}ms">${w}</span></span>`).join(" ");
    };
    kin();
    const sky = document.createElement("div");
    sky.className = "hero__sky";
    sky.setAttribute("aria-hidden", "true");
    sky.innerHTML = '<i></i><i></i><i></i><span class="hero__star"></span><span class="hero__shoot"></span>';
    hero.insertBefore(sky, hero.querySelector(".hero__content"));
    // a page script may rewrite the title (the school version); it is split again after that
    setTimeout(kin, 0);
  }
  // once the words are in, the mask is lifted, so that it does not cut the title's shadow
  setTimeout(() => document.querySelectorAll(".kin").forEach((k) => k.classList.add("kin--done")), 2200);
  function watch() {
    document.querySelectorAll(".section-title").forEach((t) => {
      if (!t.querySelector(".mark") && !t.children.length) t.innerHTML = `<span class="mark">${t.textContent}</span>`;
    });
    const targets = [...document.querySelectorAll(".chapter-card, .locked-card, .section-title, .next-band")].filter((t) => !t.hasAttribute("data-reveal"));
    targets.forEach((t) => t.setAttribute("data-reveal", ""));
    if (!("IntersectionObserver" in window)) { targets.forEach((t) => t.classList.add("is-in")); return; }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); } });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.05 });
    targets.forEach((t) => io.observe(t));
  }
  // the cards are built by the page's own scripts, which are loaded before this file
  const start = () => { setTimeout(watch, 0); setTimeout(watch, 1500); };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
})();
