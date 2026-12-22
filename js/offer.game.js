// הדוגמה של משחק המשימות בדף המכירה (offer.html, #game). לא שומרת כלום ולא פונה לשרת.
// מתחילה ב-150 נקודות, כדי ששלושה סימונים של 5 יגיעו ל-165 ויפתחו את החוברת, כמו במשחק האמיתי (165 מ-22.12, מיגרציה 0044).
(function () {
  const board = document.getElementById("offer-game-board");
  if (!board) return;
  const START = 150, GOAL = 165, STEP = 5;
  const tasks = Array.from(board.querySelectorAll(".offer-game__task"));
  const points = document.getElementById("offer-game-points");
  const fill = document.getElementById("offer-game-fill");
  const status = document.getElementById("offer-game-status");
  const again = document.getElementById("offer-game-again");
  const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let cheer = 0;

  function render() {
    const total = START + STEP * tasks.filter((t) => t.getAttribute("aria-pressed") === "true").length;
    const won = total >= GOAL;
    points.textContent = total;
    fill.style.transform = "scaleX(" + total / GOAL + ")";
    status.textContent = won
      ? "הצלחתם! חוברת הקומיקס הראשונה נפתחה."
      : "עוד " + (GOAL - total) + " נקודות וחוברת הקומיקס שלכם.";
    board.classList.toggle("is-won", won);
    again.hidden = !won;
  }

  function balloon(btn) {
    if (calm) return;
    const r = btn.getBoundingClientRect();
    const x = r.left + r.width / 2;
    const wrap = document.createElement("div");
    wrap.className = "balloon-float";
    wrap.setAttribute("aria-hidden", "true");
    wrap.style.setProperty("--bx", x + "px");
    wrap.style.setProperty("--by", r.top + r.height / 2 + "px");
    wrap.style.setProperty("--drift", window.innerWidth / 2 - x + "px");
    wrap.innerHTML = '<img class="balloon-float__img" src="assets/images/balloons/balloon-5.png" alt=""><span class="balloon-float__string"></span>';
    wrap.addEventListener("animationend", (e) => { if (e.target === wrap) wrap.remove(); });
    document.body.appendChild(wrap);
  }

  tasks.forEach((btn) => btn.addEventListener("click", () => {
    if (btn.getAttribute("aria-pressed") === "true") return;
    btn.setAttribute("aria-pressed", "true");
    balloon(btn);
    cheer = (cheer % 5) + 1;
    new Audio("assets/sound/cheer-" + cheer + ".mp3").play().catch(() => {});
    render();
  }));

  again.addEventListener("click", () => {
    tasks.forEach((t) => t.setAttribute("aria-pressed", "false"));
    render();
    tasks[0].focus({ preventScroll: true });
  });

  render();
})();
