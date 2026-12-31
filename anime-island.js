// CrownOS Anime.js integration — pinned to Anime.js 5.1.0.
// The static site stays build-free: Anime.js is loaded as an ES module from jsDelivr.

import { animate, stagger } from "https://cdn.jsdelivr.net/npm/animejs@5.1.0/+esm";

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const journeyBoard = document.querySelector(".journey-board");

// This flag is set only after the Anime.js module has loaded successfully.
document.documentElement.dataset.animejs = "5.1.0";

if (!reduceMotion && journeyBoard && "IntersectionObserver" in window) {
  const journeySteps = Array.from(journeyBoard.querySelectorAll(".journey-step"));

  if (journeySteps.length) {
    const observer = new IntersectionObserver((entries) => {
      if (!entries.some((entry) => entry.isIntersecting)) return;

      observer.disconnect();

      // Reveal the real patient workflow in sequence as the board enters view.
      animate(journeySteps, {
        opacity: [0, 1],
        y: [22, 0],
        delay: stagger(115),
        duration: 680,
        ease: "out(3)"
      });
    }, {
      threshold: 0.12,
      rootMargin: "0px 0px -8% 0px"
    });

    observer.observe(journeyBoard);
  }
}

// Give each workflow row a small, controlled response to pointer interaction.
if (!reduceMotion && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
  document.querySelectorAll(".journey-step").forEach((step) => {
    step.addEventListener("pointerenter", () => {
      animate(step, { x: 5, duration: 180, ease: "out(3)" });
    });

    step.addEventListener("pointerleave", () => {
      animate(step, { x: 0, duration: 240, ease: "out(3)" });
    });
  });
}
