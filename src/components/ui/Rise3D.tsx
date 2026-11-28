"use client";

import { useRef, type ReactNode } from "react";
import { NO_REDUCED_MOTION, gsap, useIsoLayoutEffect } from "@/lib/gsap";

type Rise3DProps = {
  children: ReactNode;
  className?: string;
  /** Tilt in degrees the element starts at, leaning back into the page. */
  tilt?: number;
};

/**
 * Scroll-scrubbed 3D entrance: the element rises out of the page, tilted back,
 * and settles flat as it scrolls into view (GSAP ScrollTrigger).
 */
export function Rise3D({ children, className = "", tilt = 16 }: Rise3DProps) {
  const ref = useRef<HTMLDivElement>(null);

  useIsoLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const mm = gsap.matchMedia();
    mm.add(NO_REDUCED_MOTION, () => {
      gsap.fromTo(
        el,
        { rotationX: tilt, y: 70, z: -80, autoAlpha: 0, transformPerspective: 1100, transformOrigin: "50% 100%" },
        {
          rotationX: 0,
          y: 0,
          z: 0,
          autoAlpha: 1,
          ease: "power2.out",
          scrollTrigger: { trigger: el, start: "top 98%", end: "top 70%", scrub: 0.7 },
        },
      );
    });
    return () => mm.revert();
  }, [tilt]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

/** ScrollSmoother parallax: `speed` < 1 lags behind the scroll, > 1 runs ahead. */
export function Depth({
  children,
  className = "",
  speed,
  lag,
}: {
  children: ReactNode;
  className?: string;
  speed?: number;
  lag?: number;
}) {
  return (
    <div className={className} data-speed={speed} data-lag={lag}>
      {children}
    </div>
  );
}
