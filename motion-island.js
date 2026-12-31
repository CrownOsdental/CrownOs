// CrownOS React island: a focused Motion Primitives Text Effect pattern.
// The rest of the public website remains static HTML/CSS/JS.

import React from "react";
import { createRoot } from "react-dom/client";
import { motion } from "motion/react";

const heading = document.getElementById("hero-title");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Preserve the HTML heading for reduced-motion users and browsers with no JS/CDN access.
if (heading && !reduceMotion && "IntersectionObserver" in window) {
  const headingText =
    "Dental clinic management software that keeps every patient journey moving.";

  // Keep whitespace segments so the animated words retain natural spacing.
  const segments = headingText.split(/(\s+)/);
  const animatedSegments = [];
  let wordIndex = 0;

  segments.forEach((segment, index) => {
    if (!segment) return;

    if (/^\s+$/.test(segment)) {
      animatedSegments.push(segment);
      return;
    }

    const accent = segment === "moving.";
    const delay = Math.min(wordIndex++ * 0.075, 0.9);

    animatedSegments.push(
      React.createElement(
        motion.span,
        {
          key: \`word-\${index}\`,
          "aria-hidden": "true",
          initial: { opacity: 0, y: 28, filter: "blur(10px)" },
          animate: { opacity: 1, y: 0, filter: "blur(0px)" },
          transition: {
            duration: 0.72,
            delay,
            ease: [0.2, 0.72, 0.2, 1]
          },
          style: {
            display: "inline-block",
            whiteSpace: "pre",
            color: accent ? "var(--teal)" : "inherit",
            willChange: "transform, opacity, filter"
          }
        },
        segment
      )
    );
  });

  const root = createRoot(heading);
  let hasAnimated = false;

  const observer = new IntersectionObserver((entries) => {
    const entry = entries[0];
    if (!entry?.isIntersecting || hasAnimated) return;

    hasAnimated = true;
    observer.disconnect();

    // Start only when the hero is in view, so the motion is not over before it is seen.
    root.render(
      React.createElement(
        "span",
        { className: "motion-primitives-text-effect" },
        ...animatedSegments
      )
    );
  }, { threshold: 0.35 });

  observer.observe(heading);
}
