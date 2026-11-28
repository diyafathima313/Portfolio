"use client";

import { useRef } from "react";
import { NO_REDUCED_MOTION, ScrollTrigger, gsap, useIsoLayoutEffect } from "@/lib/gsap";
import { expertiseItems } from "@/data/portfolio";

// Repeat the list so one copy always overfills even wide screens.
const loop = [...expertiseItems, ...expertiseItems];

function Row({ hidden = false }: { hidden?: boolean }) {
  return (
    <ul
      aria-hidden={hidden || undefined}
      aria-label={hidden ? undefined : "Core expertise"}
      className={`flex shrink-0 items-center ${hidden ? "motion-reduce:hidden" : "motion-reduce:flex-wrap"}`}
    >
      {loop.map((item, i) => (
        <li
          key={`${item}-${i}`}
          aria-hidden={!hidden && i >= expertiseItems.length ? true : undefined}
          className={`font-display flex items-center gap-6 pr-6 text-2xl italic text-plum md:text-3xl ${
            !hidden && i >= expertiseItems.length ? "motion-reduce:hidden" : ""
          }`}
        >
          {item}
          <span aria-hidden="true" className="text-base not-italic text-rose">✦</span>
        </li>
      ))}
    </ul>
  );
}

/** Infinite marquee that follows scroll direction and slows on hover (GSAP). */
export function ExpertiseStrip() {
  const root = useRef<HTMLDivElement>(null);

  useIsoLayoutEffect(() => {
    const el = root.current;
    if (!el) return;
    const mm = gsap.matchMedia();

    mm.add(NO_REDUCED_MOTION, () => {
      const loopTween = gsap.to(".marquee-track", {
        xPercent: -50,
        duration: 28,
        ease: "none",
        repeat: -1,
      });
      // Start far from zero so reversing (scrolling up) never hits the start.
      loopTween.totalTime(loopTween.duration() * 100);

      let direction = 1;
      const trigger = ScrollTrigger.create({
        trigger: el,
        start: "top bottom",
        end: "bottom top",
        onUpdate: (self) => {
          if (self.direction === direction) return;
          direction = self.direction;
          gsap.to(loopTween, { timeScale: direction, duration: 0.6, ease: "power2.out", overwrite: true });
        },
      });

      const slow = () => gsap.to(loopTween, { timeScale: 0.25 * direction, duration: 0.5, overwrite: true });
      const resume = () => gsap.to(loopTween, { timeScale: direction, duration: 0.5, overwrite: true });
      el.addEventListener("pointerenter", slow);
      el.addEventListener("pointerleave", resume);

      return () => {
        trigger.kill();
        el.removeEventListener("pointerenter", slow);
        el.removeEventListener("pointerleave", resume);
      };
    }, root);

    return () => mm.revert();
  }, []);

  return (
    <div ref={root} className="relative overflow-hidden border-b border-plum/10 bg-blush/40 py-5 md:py-6">
      <div className="marquee-track flex w-max motion-reduce:w-full motion-reduce:justify-center motion-reduce:px-5">
        <Row />
        <Row hidden />
      </div>
      <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-cream to-transparent md:w-32" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-cream to-transparent md:w-32" />
    </div>
  );
}
