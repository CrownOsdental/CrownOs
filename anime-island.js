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
      translateY: [14, 0],
      
      delay: stagger(135, { start: 180 }),
      duration: 1100,
      ease: "out(2)"
    });
  }


  const heroDemoFrame = document.querySelector(".hero-demo-frame");
  if (heroDemoFrame) {
    animate(heroDemoFrame, {
      opacity: [0, 1],
      translateY: [24, 0],
      scale: [.985, 1],
      delay: 430,
      duration: 1150,
      ease: "out(2)"
    });
    animate(heroDemoFrame, {
      translateY: [0, -3, 0],
      duration: 8500,
      loop: true,
      ease: "inOutSine"
    });
  }
  const heroDemoSound = document.querySelector(".hero-demo-sound");
  if (heroDemoSound) {
    heroDemoSound.addEventListener("mouseenter", () => animate(heroDemoSound, { translateY: -2, duration: 220, ease: "out(2)" }));
    heroDemoSound.addEventListener("mouseleave", () => animate(heroDemoSound, { translateY: 0, duration: 320, ease: "out(2)" }));
  }

  const tooth = document.querySelector(".hero-tooth");
  if (tooth) {
    animate(tooth, {
      translateY: [0, -5, 0],
      scale: [1.01, 1.018, 1.01],
      duration: 9200,
      loop: true,
      ease: "inOutSine"
    });
  }

  const rings = document.querySelectorAll(".hero-scan-ring");
  rings.forEach((ring, index) => {
    animate(ring, {
      rotate: index === 0 ? [0, 360] : [0, -360],
      duration: index === 0 ? 62000 : 76000,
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
        translateY: [16, 0],
        
        duration: 1050,
        ease: "out(2)"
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
      scaleY: [0.5, 0.82, 0.56],
      opacity: [0.58, 0.82, 0.62],
      delay: stagger(58, { from: "center" }),
      duration: 1350,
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
        duration: 2200,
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
          translateX: x * 6,
          translateY: y * 4,
          duration: 850,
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
  item.addEventListener("mouseenter", () => animate(item, { translateX: 2, duration: 360, ease: "out(3)" }));
  item.addEventListener("mouseleave", () => animate(item, { translateX: 0, duration: 260, ease: "out(3)" }));
});


/* Animated clinic preview + voice interaction feedback */
if (!reduceMotion) {
  const previewCards = document.querySelectorAll(
    ".clinic-preview-fallback .preview-stat, .clinic-preview-fallback .preview-appointment, .clinic-preview-fallback .preview-focus-card, .workspace-showcase-frame .clinic-stat-card"
  );
  if (previewCards.length) {
    animate(previewCards, {
      opacity: [0, 1],
      translateY: [12, 0],
      delay: stagger(75, { start: 180 }),
      duration: 850,
      ease: "out(2)"
    });
  }

  const floatingNotes = document.querySelectorAll(
    ".preview-float-note, .workspace-floating-note"
  );
  if (floatingNotes.length) {
    animate(floatingNotes, {
      opacity: [0, 1],
      translateY: [10, 0],
      delay: stagger(180, { start: 420 }),
      duration: 1050,
      ease: "out(2)"
    });
  }

  const previewFrame = document.querySelector(
    ".clinic-preview-fallback, .workspace-showcase-frame"
  );
  if (previewFrame) {
    animate(previewFrame, {
      boxShadow: [
        "0 24px 66px rgba(53,88,67,.06)",
        "0 30px 82px rgba(53,88,67,.105)",
        "0 24px 66px rgba(53,88,67,.06)"
      ],
      duration: 6200,
      loop: true,
      ease: "inOutSine"
    });
  }
}

const voiceDemoMic = document.getElementById("voice-demo-mic");
if (voiceDemoMic && !reduceMotion) {
  voiceDemoMic.addEventListener("click", () => {
    animate(voiceDemoMic, {
      scale: [1, .92, 1.04, 1],
      duration: 520,
      ease: "out(3)"
    });
  });
}
