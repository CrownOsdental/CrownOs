// CrownOS React island: Motion Primitives Text Effect pattern.
// Kept isolated so the rest of the public site remains static HTML/CSS/JS.

import React from "react";
import { createRoot } from "react-dom/client";
import { motion } from "motion/react";

const heading = document.getElementById("hero-title");
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// The original HTML heading remains visible as a no-JavaScript / CDN-failure fallback.
if (heading && !prefersReducedMotion) {
  const headingText =
    "Dental clinic management software that keeps every patient journey moving.";
  const segments = headingText.split(/(\s+)/);
  let wordIndex = 0;

  const animatedSegments = segments.map((segment, index) => {
    if (!segment || /^\s+$/.test(segment)) return segment;

    const isAccent = segment === "moving.";
    const delay = Math.min(wordIndex++ * 0.045, 0.7);

    return React.createElement(
      motion.span,
      {
        key: `word-${index}`,
        "aria-hidden": "true",
        initial: { opacity: 0, y: 14, filter: "blur(7px)" },
        animate: { opacity: 1, y: 0, filter: "blur(0px)" },
        transition: {
          duration: 0.46,
          delay,
          ease: [0.2, 0.72, 0.2, 1]
        },
        style: {
          display: "inline-block",
          whiteSpace: "pre",
          color: isAccent ? "var(--teal)" : "inherit"
        }
      },
      segment
    );
  });

  function HeroTextEffect() {
    return React.createElement(React.Fragment, null, ...animatedSegments);
  }

  createRoot(heading).render(React.createElement(HeroTextEffect));
}
