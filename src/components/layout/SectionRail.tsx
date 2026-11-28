"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const sections = [
  { id: "home", label: "Intro" },
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "workflow", label: "Process" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
] as const;

const EASE = [0.22, 1, 0.36, 1] as const;

/** Fixed chapter indicator on wide screens: "03 / 08 — Experience" plus clickable dots. */
export function SectionRail() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const els = sections
      .map((s) => document.getElementById(s.id))
      .filter((el): el is HTMLElement => el !== null);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const i = sections.findIndex((s) => s.id === entry.target.id);
          if (i >= 0) setIndex(i);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const current = sections[index];

  return (
    <nav
      aria-label="Page sections"
      className="pointer-events-none fixed left-5 top-1/2 z-[60] hidden -translate-y-1/2 flex-col items-center gap-5 mix-blend-difference 2xl:flex"
    >
      <div className="flex h-12 flex-col items-center overflow-hidden font-display text-sm italic text-cream">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={index}
            initial={{ y: 20, opacity: 0, rotateX: -90 }}
            animate={{ y: 0, opacity: 1, rotateX: 0 }}
            exit={{ y: -20, opacity: 0, rotateX: 90 }}
            transition={{ duration: 0.5, ease: EASE }}
          >
            {String(index + 1).padStart(2, "0")}
          </motion.span>
        </AnimatePresence>
        <span className="text-cream/50">{String(sections.length).padStart(2, "0")}</span>
      </div>

      <ul className="pointer-events-auto flex flex-col items-center gap-2.5">
        {sections.map((s, i) => (
          <li key={s.id}>
            <a
              href={`#${s.id}`}
              aria-label={s.label}
              aria-current={i === index ? "location" : undefined}
              className="group flex h-4 w-4 items-center justify-center"
            >
              <motion.span
                className="block w-[3px] rounded-full bg-cream"
                animate={{ height: i === index ? 22 : 6, opacity: i === index ? 1 : 0.4 }}
                transition={{ duration: 0.45, ease: EASE }}
              />
            </a>
          </li>
        ))}
      </ul>

      <div className="h-28 overflow-hidden">
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={current.id}
            className="block text-[0.65rem] font-bold uppercase tracking-[0.25em] text-cream [writing-mode:vertical-rl]"
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -30, opacity: 0 }}
            transition={{ duration: 0.4, ease: EASE }}
          >
            {current.label}
          </motion.span>
        </AnimatePresence>
      </div>
    </nav>
  );
}
