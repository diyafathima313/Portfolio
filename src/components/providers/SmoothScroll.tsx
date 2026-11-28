"use client";

import type { ReactNode } from "react";
import {
  NO_REDUCED_MOTION,
  ScrollSmoother,
  gsap,
  scrollToTarget,
  useIsoLayoutEffect,
} from "@/lib/gsap";

/**
 * Creates the ScrollSmoother. It is rendered as the first child of the wrapper
 * so its layout effect runs before any section registers a ScrollTrigger.
 */
function SmootherInit() {
  useIsoLayoutEffect(() => {
    const root = document.documentElement;
    const mm = gsap.matchMedia();

    mm.add(NO_REDUCED_MOTION, () => {
      const smoother = ScrollSmoother.create({
        wrapper: "#smooth-wrapper",
        content: "#smooth-content",
        smooth: 1.1,
        smoothTouch: false,
        effects: true,
      });
      root.classList.add("has-smoother");
      // Hold the page still while the loading screen is up; it releases this.
      if (document.querySelector("[data-preloader]")) smoother.paused(true);

      return () => {
        smoother.kill();
        root.classList.remove("has-smoother");
      };
    });

    // Every in-page link glides to its section with the nav offset applied.
    const onClick = (event: MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }
      const link = (event.target as Element | null)?.closest?.<HTMLAnchorElement>('a[href^="#"]');
      const hash = link?.getAttribute("href");
      if (!link || !hash || hash.length < 2) return;

      const target = document.getElementById(hash.slice(1));
      if (!target) return;

      event.preventDefault();
      scrollToTarget(target);
      if (target.tabIndex === -1) target.focus({ preventScroll: true });
      history.replaceState(null, "", hash === "#home" ? window.location.pathname : hash);
    };

    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("click", onClick);
      mm.revert();
    };
  }, []);

  return null;
}

/** Wraps scrolling content. Fixed UI (nav, back-to-top) must live outside it. */
export function SmoothScroll({ children }: { children: ReactNode }) {
  return (
    <div id="smooth-wrapper">
      <SmootherInit />
      <div id="smooth-content">{children}</div>
    </div>
  );
}
