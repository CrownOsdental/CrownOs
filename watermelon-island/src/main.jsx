import React, { useEffect, useRef } from "react";
import { createRoot } from "react-dom/client";
import { MotionConfig, motion, useReducedMotion } from "motion/react";
import { ContinuousTabs } from "@/components/watermelon/continuous-tabs";
import "./styles.css";

const WORKFLOW_TABS = [
  { id: "appointments", label: "Appointments" },
  { id: "records", label: "Patient records" },
  { id: "billing", label: "Treatment & billing" },
  { id: "followups", label: "Communication" }
];

const HERO_WORDS = [
  "Dental", "clinic", "management", "software", "that", "keeps", "every", "patient", "journey", "moving."
];

function HeroTextEffect() {
  const reduceMotion = useReducedMotion();

  return (
    <MotionConfig reducedMotion="user">
      <span aria-label="Dental clinic management software that keeps every patient journey moving.">
        {HERO_WORDS.map((word, index) => {
          const accent = word === "moving.";
          return (
            <motion.span
              key={word + index}
              aria-hidden="true"
              initial={reduceMotion ? false : { opacity: 0, y: 22, filter: "blur(7px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{
                duration: 0.62,
                delay: reduceMotion ? 0 : Math.min(index * 0.065, 0.65),
                ease: [0.2, 0.72, 0.2, 1]
              }}
              className={accent ? "crown-hero-word crown-hero-word-accent" : "crown-hero-word"}
            >
              {word}
            </motion.span>
          );
        })}
      </span>
    </MotionConfig>
  );
}

function WorkflowTabs() {
  const activeId = useRef("appointments");

  useEffect(() => {
    const root = document.getElementById("watermelon-tabs-root");
    if (!root) return undefined;

    const syncTabA11y = () => {
      const nav = root.querySelector("nav");
      if (!nav) return false;

      nav.setAttribute("role", "tablist");
      nav.setAttribute("aria-label", "Explore CrownOS workflows");

      const buttons = Array.from(nav.querySelectorAll("button"));
      buttons.forEach((button, index) => {
        const tab = WORKFLOW_TABS[index];
        if (!tab) return;
        button.type = "button";
        button.setAttribute("role", "tab");
        button.setAttribute("aria-controls", "panel-" + tab.id);
        button.setAttribute("aria-selected", String(activeId.current === tab.id));
        button.tabIndex = activeId.current === tab.id ? 0 : -1;
      });

      document.documentElement.dataset.watermelonReady = "true";
      return true;
    };

    const observer = new MutationObserver(syncTabA11y);
    observer.observe(root, { childList: true, subtree: true });
    syncTabA11y();

    return () => observer.disconnect();
  }, []);

  const selectWorkflow = (id) => {
    activeId.current = id;

    const root = document.getElementById("watermelon-tabs-root");
    const buttons = root ? Array.from(root.querySelectorAll("nav button")) : [];
    buttons.forEach((button, index) => {
      const selected = WORKFLOW_TABS[index]?.id === id;
      button.setAttribute("aria-selected", String(selected));
      button.tabIndex = selected ? 0 : -1;
    });

    // Keep the existing static product panels and analytics behaviour as the source of truth.
    document.getElementById("tab-" + id)?.click();
  };

  return (
    <div className="watermelon-tabs-shell">
      <ContinuousTabs
        tabs={WORKFLOW_TABS}
        defaultActiveId="appointments"
        onChange={selectWorkflow}
      />
    </div>
  );
}

const heroTitle = document.getElementById("hero-title");
if (heroTitle) {
  createRoot(heroTitle).render(<HeroTextEffect />);
}

const tabsMount = document.getElementById("watermelon-tabs-root");
if (tabsMount) {
  createRoot(tabsMount).render(<WorkflowTabs />);
}
