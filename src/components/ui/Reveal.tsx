"use client";

import { useRef, type ReactNode } from "react";
import { NO_REDUCED_MOTION, gsap, useIsoLayoutEffect } from "@/lib/gsap";

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
};

export function Reveal({ children, className, delay = 0, y = 20 }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useIsoLayoutEffect(() => {
    const element = ref.current;
    if (!element) return;

    const media = gsap.matchMedia();
    media.add(NO_REDUCED_MOTION, () => {
      if (element.getBoundingClientRect().top < window.innerHeight) return;
      gsap.fromTo(
        element,
        { opacity: 0, y },
        {
          opacity: 1,
          y: 0,
          duration: 0.55,
          ease: "power3.out",
          delay,
          clearProps: "opacity,transform",
          scrollTrigger: { trigger: element, start: "top 92%", once: true },
        },
      );
    });

    return () => media.revert();
  }, [delay, y]);

  return <div ref={ref} className={className}>{children}</div>;
}
