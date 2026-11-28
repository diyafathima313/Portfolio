"use client";

import { useEffect, useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollSmoother } from "gsap/ScrollSmoother";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, ScrollSmoother);
}

export { gsap, ScrollSmoother, ScrollTrigger };

/** Only run animation setup for people who have not asked for reduced motion. */
export const NO_REDUCED_MOTION = "(prefers-reduced-motion: no-preference)";

/** Height of the fixed navigation plus breathing room, used for anchor offsets. */
export const NAV_OFFSET = 88;

/** useLayoutEffect on the client, useEffect during SSR. */
export const useIsoLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

/**
 * Scrolls to an in-page target. Uses ScrollSmoother when it is running so the
 * glide matches the rest of the page, and falls back to native scrolling.
 */
export function scrollToTarget(target: HTMLElement | null) {
  const smoother = ScrollSmoother.get();
  const toTop = !target || target.id === "home";

  if (smoother) {
    if (toTop) smoother.scrollTo(0, true);
    else smoother.scrollTo(target, true, `top ${NAV_OFFSET}px`);
    return;
  }

  if (toTop) window.scrollTo({ top: 0, behavior: "smooth" });
  else target.scrollIntoView({ behavior: "smooth", block: "start" });
}
