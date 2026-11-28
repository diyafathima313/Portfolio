"use client";

import { motion, useReducedMotion } from "framer-motion";
import { parseWords, stripEmphasis } from "@/lib/text";

type AnimatedHeadingProps = {
  text: string;
  as?: "h1" | "h2" | "h3";
  className?: string;
  /** Extra classes for emphasised (*wrapped*) words. */
  emClassName?: string;
  delay?: number;
};

/** Staggered word-by-word 3D flip-up reveal on scroll (Framer Motion). */
export function AnimatedHeading({
  text,
  as: Tag = "h2",
  className = "h-section",
  emClassName = "italic text-plum",
  delay = 0,
}: AnimatedHeadingProps) {
  const words = parseWords(text);
  const reduced = useReducedMotion();
  const MotionTag = motion[Tag];

  return (
    <MotionTag
      className={className}
      data-scroll-heading
      aria-label={stripEmphasis(text)}
      initial={reduced ? false : "hidden"}
      whileInView={reduced ? undefined : "show"}
      viewport={{ once: true, margin: "0px 0px -80px 0px" }}
      transition={{ staggerChildren: 0.05, delayChildren: delay }}
    >
      {words.map((word, i) => (
        <span key={`${word.text}-${i}`} aria-hidden="true">
          {i > 0 && !word.glue ? " " : null}
          <span className="inline-block overflow-hidden align-top pb-[0.14em] -mb-[0.14em] pr-[0.06em] -mr-[0.06em] [perspective:700px]">
            <motion.span
              className={`inline-block origin-bottom will-change-transform ${word.em ? emClassName : ""}`}
              variants={{
                hidden: { y: "110%", rotateX: -75 },
                show: {
                  y: "0%",
                  rotateX: 0,
                  transition: { duration: 0.85, ease: [0.22, 1, 0.36, 1] },
                },
              }}
            >
              {word.text}
            </motion.span>
          </span>
        </span>
      ))}
    </MotionTag>
  );
}
