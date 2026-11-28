"use client";

import { useRef } from "react";
import { ArrowRight } from "lucide-react";
import { NO_REDUCED_MOTION, gsap, useIsoLayoutEffect } from "@/lib/gsap";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { TiltCard } from "@/components/ui/TiltCard";
import { workflow } from "@/data/portfolio";

const total = String(workflow.length).padStart(2, "0");

/**
 * Desktop: the section pins and the six steps travel sideways with the scroll,
 * each swinging in from a 3D angle while a progress bar and step counter follow.
 * Smaller screens: each card rises and settles in 3D as it scrolls into view.
 * Every animation is scrubbed (tied to the scrollbar) and reverses on the way back.
 */
export function Workflow() {
  const root = useRef<HTMLElement>(null);
  const pin = useRef<HTMLDivElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLOListElement>(null);
  const counter = useRef<HTMLSpanElement>(null);

  useIsoLayoutEffect(() => {
    const section = root.current;
    if (!section) return;
    const mm = gsap.matchMedia();

    mm.add(
      `${NO_REDUCED_MOTION} and (min-width: 1024px)`,
      () => {
        const pinEl = pin.current;
        const view = viewport.current;
        const list = track.current;
        if (!pinEl || !view || !list) return;

        const distance = () => Math.max(0, list.scrollWidth - view.clientWidth);
        const cards = gsap.utils.toArray<HTMLElement>(".workflow-card", section);

        const move = gsap.to(list, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: pinEl,
            start: "top top",
            end: () => `+=${distance() + window.innerHeight * 0.5}`,
            pin: true,
            scrub: 0.8,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              const step = Math.min(cards.length, Math.floor(self.progress * cards.length) + 1);
              if (counter.current) counter.current.textContent = String(step).padStart(2, "0");
            },
          },
        });

        gsap.fromTo(".workflow-progress", { scaleX: 0 }, {
          scaleX: 1,
          ease: "none",
          scrollTrigger: {
            trigger: pinEl,
            start: "top top",
            end: () => `+=${distance() + window.innerHeight * 0.5}`,
            scrub: 0.8,
            invalidateOnRefresh: true,
          },
        });

        // Each card swings in as it travels into view, then its accent rule draws.
        cards.forEach((card) => {
          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: card,
              containerAnimation: move,
              start: "left 100%",
              end: "left 60%",
              scrub: true,
            },
          });
          tl.fromTo(
            card,
            { rotationY: -35, z: -160, autoAlpha: 0.25, transformPerspective: 1200, transformOrigin: "0% 50%" },
            { rotationY: 0, z: 0, autoAlpha: 1, ease: "power2.out" },
          ).fromTo(card.querySelector(".workflow-rule"), { scaleX: 0 }, { scaleX: 1, ease: "none" }, 0.3);
        });
      },
      root,
    );

    mm.add(
      `${NO_REDUCED_MOTION} and (max-width: 1023.98px)`,
      () => {
        gsap.utils.toArray<HTMLElement>(".workflow-card", section).forEach((card) => {
          const tl = gsap.timeline({
            scrollTrigger: { trigger: card, start: "top 96%", end: "top 62%", scrub: 0.8 },
          });
          tl.fromTo(
            card,
            { y: 80, rotationX: 22, autoAlpha: 0, transformPerspective: 1100, transformOrigin: "50% 100%" },
            { y: 0, rotationX: 0, autoAlpha: 1, ease: "power2.out" },
          ).fromTo(card.querySelector(".workflow-rule"), { scaleX: 0 }, { scaleX: 1, ease: "none" }, 0.3);
        });
      },
      root,
    );

    return () => mm.revert();
  }, []);

  return (
    <section id="workflow" ref={root} aria-label="How I work" className="relative">
      <div ref={pin} className="section-y lg:flex lg:min-h-[100svh] lg:items-center lg:py-0 lg:pt-20">
        <div className="container-x lg:grid lg:grid-cols-12 lg:items-center lg:gap-10">
          <div className="lg:col-span-4">
            <SectionHeader
              label="How I work"
              heading="From raw data to *decision.*"
              intro="Six practical steps in my day-to-day MIS work, from collecting the data to the report on a manager's desk."
              drift={false}
            />

            {/* Progress (desktop) */}
            <div aria-hidden="true" className="mt-8 hidden lg:block">
              <div className="flex items-baseline justify-between font-display text-plum">
                <span className="text-sm font-semibold uppercase not-italic tracking-[0.18em] text-ink-soft [font-family:var(--font-sans)]">
                  Step
                </span>
                <span className="text-3xl italic">
                  <span ref={counter}>01</span>
                  <span className="text-ink-soft/60"> / {total}</span>
                </span>
              </div>
              <div className="mt-3 h-[3px] overflow-hidden rounded-full bg-plum/10">
                <span className="workflow-progress block h-full origin-left rounded-full bg-gradient-to-r from-plum via-rose to-peach" />
              </div>
              <p className="mt-4 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-ink-soft">
                Keep scrolling <ArrowRight size={14} className="text-plum motion-safe:animate-pulse" />
              </p>
            </div>
          </div>

          <div
            ref={viewport}
            className="mt-10 lg:col-span-8 lg:mt-0 lg:-mr-[max(3rem,calc((100vw-80rem)/2+3rem))] lg:overflow-hidden lg:motion-reduce:overflow-x-auto lg:py-6 lg:[mask-image:linear-gradient(90deg,transparent,black_6%,black_88%,transparent)]"
          >
            <ol
              ref={track}
              className="grid gap-4 sm:grid-cols-2 lg:flex lg:w-max lg:gap-5 lg:pl-[6%] lg:pr-24"
            >
              {workflow.map((item, index) => (
                <li key={item.step} className="workflow-card lg:w-[21rem] lg:shrink-0">
                  <TiltCard className="h-full" max={4}>
                    <article className="group relative flex h-full min-h-[17rem] flex-col overflow-hidden rounded-[1.75rem] border border-plum/10 bg-cream-soft/90 p-6 shadow-[0_24px_50px_-36px_rgba(58,18,38,0.45)] backdrop-blur transition-[border-color,background-color,box-shadow] duration-300 hover:border-plum/25 hover:bg-cream-soft hover:shadow-[0_28px_60px_-30px_rgba(58,18,38,0.5)] md:p-7">
                      <span
                        aria-hidden="true"
                        className="workflow-rule absolute inset-x-0 top-0 h-[3px] origin-left bg-gradient-to-r from-plum via-rose to-peach"
                      />
                      <div className="flex items-baseline justify-between gap-4">
                        <span
                          className="font-display text-5xl italic leading-none text-plum md:text-6xl"
                          style={{ transform: "translateZ(40px)" }}
                        >
                          0{index + 1}
                        </span>
                        <span className="eyebrow text-ink-soft">{item.step}</span>
                      </div>
                      <h3 className="font-display mt-6 text-2xl leading-tight md:text-3xl">{item.title}</h3>
                      <p className="mt-3 text-sm leading-relaxed text-ink-soft">{item.text}</p>
                      <ul className="mt-auto flex flex-wrap gap-2 pt-5" aria-label={`${item.step} tools`}>
                        {item.tools.map((tool) => (
                          <li key={tool} className="rounded-full bg-plum/10 px-3 py-1 text-xs font-semibold text-plum">
                            {tool}
                          </li>
                        ))}
                      </ul>
                    </article>
                  </TiltCard>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
