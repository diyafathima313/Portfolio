"use client";

import { useEffect, useState } from "react";
import { animate, motion, useMotionValue, useTransform } from "framer-motion";
import { profile } from "@/data/portfolio";

export function Preloader() {
  const [phase, setPhase] = useState<"counting" | "fading" | "done">("counting");
  const progress = useMotionValue(1);
  const percent = useTransform(progress, (value) => Math.round(value));
  const scaleX = useTransform(progress, (value) => value / 100);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const dismissForReducedMotion = () => {
      if (reduced.matches) setPhase("done");
    };

    if (reduced.matches) {
      dismissForReducedMotion();
      return;
    }

    let active = true;
    let assetTimeout: number;
    let fadeTimeout: number | undefined;
    let dismissTimeout: number | undefined;
    let finish: ReturnType<typeof animate> | undefined;

    const portrait = document.querySelector<HTMLImageElement>("#home .hero-img");
    const assets = Promise.allSettled([document.fonts.ready, portrait?.decode()]);
    const deadline = new Promise<void>((resolve) => {
      assetTimeout = window.setTimeout(resolve, 1050);
    });
    const count = animate(progress, 92, { duration: 0.72, ease: "linear" });

    void Promise.all([count, Promise.race([assets, deadline])]).then(() => {
      if (!active) return;
      window.clearTimeout(assetTimeout);
      finish = animate(progress, 100, {
        duration: 0.14,
        ease: "easeOut",
        onComplete: () => {
          fadeTimeout = window.setTimeout(() => {
            setPhase("fading");
            dismissTimeout = window.setTimeout(() => setPhase("done"), 280);
          }, 140);
        },
      });
    });

    reduced.addEventListener("change", dismissForReducedMotion);
    return () => {
      active = false;
      count.stop();
      finish?.stop();
      window.clearTimeout(assetTimeout);
      window.clearTimeout(fadeTimeout);
      window.clearTimeout(dismissTimeout);
      reduced.removeEventListener("change", dismissForReducedMotion);
    };
  }, [progress]);

  if (phase === "done") return null;

  return (
    <div
      className={`portfolio-loader fixed inset-0 z-[100] grid touch-none grid-rows-[auto_1fr_auto] bg-plum-deep text-cream transition-opacity duration-[280ms] ease-out motion-reduce:hidden ${
        phase === "fading" ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_46%,#812c4b_0%,transparent_65%)]" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-20 [background-image:linear-gradient(rgba(252,236,226,0.18)_1px,transparent_1px),linear-gradient(90deg,rgba(252,236,226,0.18)_1px,transparent_1px)] [background-size:48px_48px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />

      <div className="relative mx-auto mt-6 flex w-full max-w-[80rem] items-center justify-between gap-4 px-5 text-sm font-semibold sm:mt-10 sm:px-10">
        <span>{profile.name}</span>
        <span className="eyebrow text-cream/70">Portfolio</span>
      </div>

      <div aria-hidden="true" className="relative grid place-items-center">
        <div className="grid h-40 w-40 place-items-center rounded-full border border-cream/25 font-display text-7xl italic leading-none sm:h-60 sm:w-60 sm:text-9xl">
          {profile.initials}
        </div>
      </div>

      <div className="relative mx-auto mb-8 w-full max-w-[80rem] px-5 sm:mb-12 sm:px-10">
        <div className="mb-4 flex items-end justify-between gap-4">
          <p role="status" className="text-sm font-semibold text-cream/80">Loading portfolio</p>
          <p aria-hidden="true" className="font-display text-5xl leading-none tabular-nums sm:text-7xl">
            <motion.span data-loading-percent>{percent}</motion.span>
            <span className="text-rose">%</span>
          </p>
        </div>
        <div aria-hidden="true" className="h-0.5 overflow-hidden rounded-full bg-cream/20">
          <motion.div className="h-full origin-left bg-linear-to-r from-peach via-rose to-cream" style={{ scaleX }} />
        </div>
      </div>
    </div>
  );
}
