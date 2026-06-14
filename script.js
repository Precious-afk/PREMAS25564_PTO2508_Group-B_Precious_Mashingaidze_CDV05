/* ==========================================================
   Portfolio — Precious Mashingaidze
   script.js — interactive behaviour for the site
   ==========================================================
   Notes:
   - Users with prefers-reduced-motion get no animation
     (handled entirely in styles.css).
   - The page is fully readable with JavaScript disabled.
   ========================================================== */

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in");
        // Stop watching once revealed — no need to re-animate
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 } // trigger when ~12% of the section is visible
);

document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

/* Photo flip card: hover works on desktop (pure CSS), but touch
   screens have no hover — so a tap toggles the flip instead. */
const flipCard = document.querySelector(".flip");
if (flipCard) {
  flipCard.addEventListener("click", () => flipCard.classList.toggle("flipped"));
  // Allow keyboard users to flip with Enter or Space too
  flipCard.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      flipCard.classList.toggle("flipped");
    }
  });
}