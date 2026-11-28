"use client";

import { useEffect, useState } from "react";
import {
  AnimatePresence,
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from "framer-motion";
import { useReady } from "@/components/providers/Providers";
import { ScrollSmoother, scrollToTarget } from "@/lib/gsap";
import { profile } from "@/data/portfolio";

const EASE_CURTAIN = [0.76, 0, 0.24, 1] as const;
const EASE_OUT = [0.22, 1, 0.36, 1] as const;

const steps = ["Collecting data", "Reconciling figures", "Building report", "Ready"] as const;

/** Waits for fonts and the hero portrait, capped so a slow network never blocks the page. */
function pageAssetsReady() {
  const fonts = document.fonts ? document.fonts.ready.then(() => undefined) : Promise.resolve();
  const images = Promise.all(
    Array.from(document.images)
      .filter((img) => !img.complete)
      .slice(0, 4)
      .map((img) => new Promise<void>((r) => img.addEventListener("load", () => r(), { once: true }))),
  ).then(() => undefined);
  const cap = new Promise<void>((r) => setTimeout(r, 2500));
  return Promise.race([Promise.all([fonts, images]).then(() => undefined), cap]);
}

/** DF monogram + 1→100 counter, then a curved curtain lift into the hero. */
export function Preloader() {
  const { setReady } = useReady();
  const reduced = useReducedMotion();
  const [visible, setVisible] = useState(true);
  const progress = useMotionValue(1);
  const count = useTransform(progress, (v) => String(Math.round(v)).padStart(3, "0"));
  const barScale = useTransform(progress, (v) => v / 100);
  const stepIndex = useTransform(progress, (v) => (v >= 100 ? 3 : Math.min(2, Math.floor(v / 34))));
  const [step, setStep] = useState(0);

  useEffect(() => stepIndex.on("change", (v) => setStep(v)), [stepIndex]);

  useEffect(() => {
    const root = document.documentElement;
    root.style.overflow = "hidden";
    let cancelled = false;

    // Count to ~86 on a timer, then finish once assets are in.
    const first = animate(progress, 86, { duration: reduced ? 0.2 : 1.5, ease: [0.33, 0, 0.2, 1] });
    Promise.all([first.then(() => undefined), pageAssetsReady()]).then(() => {
      if (cancelled) return;
      animate(progress, 100, {
        duration: reduced ? 0.1 : 0.45,
        ease: "easeOut",
        onComplete: () => {
          if (cancelled) return;
          setTimeout(() => {
            setVisible(false);
            // Start the hero while the curtain is lifting, not after it.
            setTimeout(() => setReady(true), reduced ? 0 : 280);
          }, reduced ? 0 : 250);
        },
      });
    });

    return () => {
      cancelled = true;
      first.stop();
      root.style.overflow = "";
    };
  }, [progress, reduced, setReady]);

  const release = () => {
    document.documentElement.style.overflow = "";
    const smoother = ScrollSmoother.get();
    smoother?.paused(false);
    const target = document.getElementById(window.location.hash.slice(1));
    if (target) scrollToTarget(target);
    else if (smoother) smoother.scrollTop(0);
    else window.scrollTo(0, 0);
  };

  return (
    <AnimatePresence onExitComplete={release}>
      {visible ? (
        <motion.div
          key="preloader"
          data-preloader
          role="status"
          aria-live="polite"
          aria-label="Loading portfolio"
          className="on-dark fixed inset-0 z-[100] flex flex-col justify-between bg-plum-deep p-6 text-cream md:p-10"
          exit={
            reduced
              ? { opacity: 0, transition: { duration: 0.3 } }
              : { y: "-100%", transition: { duration: 0.9, ease: EASE_CURTAIN } }
          }
        >
          {/* Curved lower edge trailing the curtain */}
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-full h-[12vw] bg-plum-deep"
            style={{ borderRadius: "0 0 50% 50% / 0 0 100% 100%" }}
          />

          {/* Faint report grid + glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-40 [background-image:linear-gradient(rgba(252,236,226,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(252,236,226,0.06)_1px,transparent_1px)] [background-size:64px_64px] [mask-image:radial-gradient(ellipse_60%_55%_at_50%_50%,black,transparent_75%)]"
          />
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 h-[60vmin] w-[60vmin] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(222,113,120,0.28),transparent_65%)] blur-2xl"
            animate={reduced ? undefined : { scale: [0.9, 1.1, 0.9] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          />

          <motion.div
            className="relative flex items-start justify-between text-xs font-semibold uppercase tracking-[0.2em] text-cream/70"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: EASE_OUT }}
          >
            <span>{profile.name}</span>
            <span>Portfolio · {new Date().getFullYear()}</span>
          </motion.div>

          <div className="relative flex flex-1 items-center justify-center [perspective:900px]">
            <div
              className="font-display flex text-[clamp(7rem,28vw,17rem)] leading-none italic"
              aria-hidden="true"
            >
              {profile.initials.split("").map((letter, i) => (
                <span key={letter} className="inline-block overflow-hidden pb-[0.08em] pr-[0.04em]">
                  <motion.span
                    className="inline-block origin-bottom"
                    initial={{ y: "105%", rotateX: -85, opacity: 0 }}
                    animate={{ y: "0%", rotateX: 0, opacity: 1 }}
                    transition={{ duration: reduced ? 0 : 1, delay: reduced ? 0 : 0.2 + i * 0.14, ease: EASE_OUT }}
                  >
                    {letter}
                  </motion.span>
                </span>
              ))}
              <motion.span
                className="ml-1 self-end pb-[0.3em] text-[0.18em] not-italic text-rose"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: reduced ? 0 : 0.6, type: "spring", stiffness: 300, damping: 14 }}
              >
                ●
              </motion.span>
            </div>
          </div>

          <div className="relative">
            <div className="mb-4 flex items-end justify-between gap-6">
              <div className="min-w-0">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cream/50">
                  {profile.role}
                </p>
                <div className="mt-2 h-5 overflow-hidden text-sm font-semibold text-cream/80">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.p
                      key={step}
                      initial={{ y: 18, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={{ y: -18, opacity: 0 }}
                      transition={{ duration: 0.3, ease: EASE_OUT }}
                    >
                      {steps[step]}…
                    </motion.p>
                  </AnimatePresence>
                </div>
              </div>
              <span className="font-display text-6xl tabular-nums leading-none md:text-8xl">
                <motion.span>{count}</motion.span>
                <span className="text-rose">%</span>
              </span>
            </div>
            <div className="h-[2px] w-full overflow-hidden rounded-full bg-cream/15">
              <motion.div
                className="h-full origin-left bg-gradient-to-r from-peach via-rose to-cream"
                style={{ scaleX: barScale }}
              />
            </div>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
