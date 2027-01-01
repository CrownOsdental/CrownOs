// CrownOS motion system — Anime.js 5.1.0.
// Motion is restrained and purposeful: product focus, scan movement and scroll reveals.
import { animate, stagger } from "https://cdn.jsdelivr.net/npm/animejs@5.1.0/+esm";

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
document.documentElement.dataset.animejs = "5.1.0";

if (!reduceMotion) {
  const entrance = document.querySelectorAll(".hero-eyebrow, .hero-title, .hero-lead, .hero-actions, .hero-proof");
  if (entrance.length) {
    animate(entrance, {
      opacity: [0, 1],
      translateY: [26, 0],
      filter: ["blur(7px)", "blur(0px)"],
      delay: stagger(135, { start: 180 }),
      duration: 900,
      ease: "out(4)"
    });
  }

  const tooth = document.querySelector(".hero-tooth");
  if (tooth) {
    animate(tooth, {
      translateY: [0, -11, 0],
      scale: [1.015, 1.035, 1.015],
      duration: 7400,
      loop: true,
      ease: "inOutSine"
    });
  }

  const rings = document.querySelectorAll(".hero-scan-ring");
  rings.forEach((ring, index) => {
    animate(ring, {
      rotate: index === 0 ? [0, 360] : [0, -360],
      duration: index === 0 ? 42000 : 56000,
      loop: true,
      ease: "linear"
    });
  });

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const node = entry.target;
      observer.unobserve(node);
      animate(node, {
        opacity: [0, 1],
        translateY: [34, 0],
        filter: ["blur(5px)", "blur(0px)"],
        duration: 780,
        ease: "out(3)"
      });
    });
  }, { threshold: 0.14, rootMargin: "0px 0px -7% 0px" });

  document.querySelectorAll(".reveal").forEach((node) => {
    node.style.opacity = "0";
    node.style.transform = "translateY(26px)";
    revealObserver.observe(node);
  });

  const waves = document.querySelectorAll(".voice-waveform i, .voice-react-wave i");
  if (waves.length) {
    animate(waves, {
      scaleY: [0.34, 1.05, 0.5],
      opacity: [0.4, 1, 0.55],
      delay: stagger(42, { from: "center" }),
      duration: 950,
      alternate: true,
      loop: true,
      ease: "inOutSine"
    });
  }

  const timeline = document.querySelector("[data-timeline]");
  const timelineFill = document.querySelector(".timeline-line-fill");
  if (timeline && timelineFill) {
    const timelineObserver = new IntersectionObserver((entries) => {
      if (!entries.some((entry) => entry.isIntersecting)) return;
      timelineObserver.disconnect();
      animate(timelineFill, {
        width: ["0%", "100%"],
        duration: 1650,
        ease: "inOut(3)"
      });
      const points = timeline.querySelectorAll(".timeline-number");
      animate(points, {
        borderColor: ["rgba(217,247,106,.12)", "rgba(217,247,106,.72)"],
        color: ["#78847d", "#d9f76a"],
        delay: stagger(260, { start: 260 }),
        duration: 600,
        ease: "out(3)"
      });
    }, { threshold: 0.35 });
    timelineObserver.observe(timeline);
  }

  const voiceOrbit = document.querySelector(".voice-orbit-one");
  const voiceOrbitTwo = document.querySelector(".voice-orbit-two");
  if (voiceOrbit) animate(voiceOrbit, { rotate: [ -18, 342 ], duration: 36000, loop: true, ease: "linear" });
  if (voiceOrbitTwo) animate(voiceOrbitTwo, { rotate: [ 24, -336 ], duration: 48000, loop: true, ease: "linear" });

  const ribbon = document.querySelector(".ribbon-track");
  if (ribbon) ribbon.addEventListener("mouseenter", () => animate(ribbon, { pause: true }));
  if (ribbon) ribbon.addEventListener("mouseleave", () => animate(ribbon, { pause: false }));

  const hero = document.querySelector(".hero");
  if (hero && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    let frame = 0;
    hero.addEventListener("pointermove", (event) => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        const bounds = hero.getBoundingClientRect();
        const x = (event.clientX - bounds.left) / bounds.width - 0.5;
        const y = (event.clientY - bounds.top) / bounds.height - 0.5;
        if (tooth) animate(tooth, {
          translateX: x * 12,
          translateY: y * 9,
          duration: 520,
          ease: "out(3)"
        });
        frame = 0;
      });
    });
    hero.addEventListener("pointerleave", () => {
      if (tooth) animate(tooth, { translateX: 0, duration: 700, ease: "out(3)" });
    });
  }
}

document.querySelectorAll(".intro-row, .team-role").forEach((item) => {
  if (reduceMotion) return;
  item.addEventListener("mouseenter", () => animate(item, { translateX: 4, duration: 180, ease: "out(3)" }));
  item.addEventListener("mouseleave", () => animate(item, { translateX: 0, duration: 260, ease: "out(3)" }));
});
