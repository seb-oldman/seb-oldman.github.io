// ----- Customize this -----
const NAME = "Sebastian Oldman"; // ← replace with your name

// ----- Type-in animation with reduced-motion support -----
(function () {
  // Safety: ensure DOM is present even if defer is removed
  function start() {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const nameEl = document.getElementById("name");
    const cursor = document.querySelector(".cursor");
    if (!nameEl) return;

    if (prefersReduced) {
      nameEl.textContent = NAME;
      if (cursor) cursor.style.opacity = 0.35;
      return;
    }

    const chars = [...NAME];
    let i = 0;

    function step() {
      if (i < chars.length) {
        nameEl.textContent += chars[i++];
        setTimeout(step, 60 + Math.random() * 80);
      } else if (cursor) {
        setTimeout(() => { cursor.style.opacity = 0.35; }, 700);
      }
    }

    setTimeout(step, 120);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start, { once: true });
  } else {
    start();
  }
})();

