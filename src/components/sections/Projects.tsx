"use client";

import { useRef } from "react";
import {
  ArrowDownRight,
  ArrowRight,
  BarChart3,
  ClipboardList,
  Database,
  Filter,
  Lightbulb,
  Table2,
  Target,
  type LucideIcon,
} from "lucide-react";
import { motion } from "framer-motion";
import { NO_REDUCED_MOTION, gsap, useIsoLayoutEffect } from "@/lib/gsap";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ScrollParallax } from "@/components/ui/ScrollParallax";
import { TiltCard } from "@/components/ui/TiltCard";
import { projects } from "@/data/portfolio";

const processStages = [
  {
    label: "Frame the question",
    title: "Start with a clear question.",
    description:
      "Good analysis begins with the decision, not the dashboard. Define what needs to be learned and which data can answer it.",
    icon: Target,
    examples: [
      "A Microsoft Forms questionnaire explores consumer spending behaviour.",
      "A Kaggle dataset covering 2020–2024 provides a foundation for sales analysis.",
    ],
    tools: ["Research question", "Microsoft Forms", "Kaggle"],
  },
  {
    label: "Prepare the data",
    title: "Make the data reliable.",
    description:
      "Consistent, well-prepared inputs make every comparison easier to trust—from survey responses to sales records.",
    icon: ClipboardList,
    examples: [
      "Survey responses are collected in a structure ready for Excel analysis.",
      "The sales dataset is prepared and organised before patterns are explored.",
    ],
    tools: ["Microsoft Forms", "Advanced Excel", "Data preparation"],
  },
  {
    label: "Analyse patterns",
    title: "Find the patterns that matter.",
    description:
      "Use structured analysis and visual exploration to turn raw records into understandable trends and comparisons.",
    icon: BarChart3,
    examples: [
      "Excel analysis explores the survey responses and spending preferences.",
      "Power BI visualisations surface sales trends and product performance.",
    ],
    tools: ["Advanced Excel", "Power BI", "Data visualisation"],
  },
  {
    label: "Share the insight",
    title: "Make the findings useful.",
    description:
      "Bring the analysis together in clear dashboards and takeaways that make the story easier to understand and act on.",
    icon: Lightbulb,
    examples: [
      "Dashboards and recommendations communicate the research findings.",
      "Interactive reports highlight insights into sales behaviour.",
    ],
    tools: ["Dashboards", "Clear takeaways", "Recommendations"],
  },
] as const;

const flowIcons: Record<string, LucideIcon> = {
  "Microsoft Forms": ClipboardList,
  "Advanced Excel": Table2,
  "Power BI": BarChart3,
  Insights: Lightbulb,
  "Kaggle dataset": Database,
  "Data preparation": Filter,
};

export function Projects() {
  const root = useRef<HTMLElement>(null);

  // Scroll-scrubbed: every animation here follows the scrollbar and reverses on the way back.
  useIsoLayoutEffect(() => {
    const section = root.current;
    if (!section) return;
    const mm = gsap.matchMedia();

    mm.add(
      {
        desktop: `${NO_REDUCED_MOTION} and (min-width: 1024px)`,
        mobile: `${NO_REDUCED_MOTION} and (max-width: 1023.98px)`,
      },
      (ctx) => {
        const desktop = Boolean(ctx.conditions?.desktop);

        // Project cards swing in from opposite sides, then their details follow.
        gsap.utils.toArray<HTMLElement>(".project-card", section).forEach((card, i) => {
          const side = i % 2 === 0 ? -1 : 1;
          const tl = gsap.timeline({
            scrollTrigger: { trigger: card, start: "top 95%", end: "top 35%", scrub: 0.8 },
          });
          tl.fromTo(
            card,
            desktop
              ? { x: side * 140, rotationY: side * -22, rotationX: 8, autoAlpha: 0, transformPerspective: 1400 }
              : { y: 90, rotationX: 18, autoAlpha: 0, transformPerspective: 1100 },
            { x: 0, y: 0, rotationY: 0, rotationX: 0, autoAlpha: 1, ease: "power2.out", duration: 1 },
          )
            .from(card.querySelectorAll(".project-point"), { x: -24, autoAlpha: 0, stagger: 0.12, duration: 0.5 }, 0.45)
            .from(card.querySelectorAll(".project-flow"), { scale: 0.6, autoAlpha: 0, stagger: 0.08, duration: 0.4, ease: "back.out(2)" }, 0.7);
        });

        // Process: the connector draws across while each stage rises in sequence.
        const grid = section.querySelector<HTMLElement>(".process-wrap");
        if (grid) {
          const tl = gsap.timeline({
            scrollTrigger: { trigger: grid, start: "top 90%", end: desktop ? "top 30%" : "bottom 75%", scrub: 0.8 },
          });
          tl.fromTo(".process-line", { scaleX: 0 }, { scaleX: 1, ease: "none", duration: 1.6 }, 0);
          gsap.utils.toArray<HTMLElement>(".process-node", section).forEach((node, i) => {
            tl.fromTo(
              node,
              { scale: 0.5, backgroundColor: "#fff7f1", color: "#812c4b" },
              { scale: 1, backgroundColor: "#812c4b", color: "#fff7f1", duration: 0.3, ease: "back.out(2)" },
              (i / 3) * 1.6,
            );
          });
          gsap.utils.toArray<HTMLElement>(".process-card", section).forEach((card, i) => {
            tl.fromTo(
              card,
              { y: 110, rotationX: 28, z: -120, autoAlpha: 0, transformPerspective: 1200, transformOrigin: "50% 100%" },
              { y: 0, rotationX: 0, z: 0, autoAlpha: 1, ease: "power2.out", duration: 0.7 },
              i * 0.5,
            ).from(card.querySelector(".process-num"), { scale: 0.4, autoAlpha: 0, duration: 0.5, ease: "back.out(2)" }, i * 0.5 + 0.25);
          });
        }
      },
      root,
    );

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={root}
      id="projects"
      aria-label="Projects"
      className="section-y isolate relative overflow-clip border-y border-plum/10 bg-blush/30"
    >
      <ScrollParallax
        distance={-18}
        className="pointer-events-none absolute -left-48 top-24 h-[32rem] w-[32rem] rounded-full bg-[radial-gradient(circle,rgba(222,113,120,0.12),transparent_68%)] blur-2xl"
      />
      <ScrollParallax
        distance={14}
        className="pointer-events-none absolute -right-52 top-[32rem] h-[36rem] w-[36rem] rounded-full bg-[radial-gradient(circle,rgba(129,44,75,0.09),transparent_68%)] blur-2xl"
      />

      <div className="container-x relative">
        <SectionHeader
          label="Projects"
          heading="Research and *dashboards.*"
        />

        <div className="mt-10 md:mt-14">
          <ol className="grid gap-4 lg:grid-cols-2">
            {projects.map((project) => (
              <li key={project.index} className="project-card">
                <TiltCard className="h-full" max={3}>
                <article className="flex h-full flex-col rounded-3xl border border-plum/15 bg-cream-soft p-5 shadow-[0_20px_50px_-40px_rgba(58,18,38,0.5)] transition-colors duration-300 hover:border-plum/35 sm:p-7">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="font-display text-4xl italic leading-none text-plum">
                      {project.index}
                    </span>
                    <span className="rounded-full border border-plum/15 px-3 py-1 text-[0.65rem] font-bold uppercase tracking-[0.12em] text-ink-soft">
                      {project.type}
                    </span>
                  </div>
                  <h3 className="font-display mt-5 text-2xl leading-tight text-ink sm:text-3xl">
                    {project.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink-soft">{project.description}</p>

                  <ul className="mt-5 space-y-2.5 text-sm leading-relaxed text-ink-soft">
                    {project.highlights.map((highlight) => (
                      <li key={highlight} className="project-point flex gap-3">
                        <span
                          aria-hidden="true"
                          className="mt-[0.7em] h-px w-3 shrink-0 bg-rose"
                        />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>

                  <ol
                    className="mt-6 flex flex-wrap gap-2 border-t border-plum/10 pt-5"
                    aria-label={`${project.short} end-to-end workflow`}
                  >
                    {project.flow.map((step, stepIndex) => {
                      const Icon = flowIcons[step] ?? Filter;
                      return (
                        <li
                          key={step}
                          className="project-flow flex items-center gap-2 rounded-full bg-plum/10 px-3 py-1.5 text-xs font-semibold text-plum"
                        >
                          <Icon size={14} aria-hidden="true" />
                          {step}
                          {stepIndex < project.flow.length - 1 ? (
                            <ArrowRight size={12} className="text-rose" aria-hidden="true" />
                          ) : null}
                        </li>
                      );
                    })}
                  </ol>

                  <ul className="mt-4 flex flex-wrap gap-2" aria-label={`${project.short} tools`}>
                    {project.tools.map((tool) => (
                      <li
                        key={tool}
                        className="rounded-full border border-plum/10 px-2.5 py-1 text-[0.7rem] font-medium text-ink-soft"
                      >
                        {tool}
                      </li>
                    ))}
                  </ul>
                </article>
                </TiltCard>
              </li>
            ))}
          </ol>

          <motion.a
            href="#contact"
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.98 }}
            className="mt-8 inline-flex min-h-11 items-center gap-2 rounded-full bg-plum px-5 py-2.5 text-sm font-semibold text-cream transition-colors hover:bg-plum-deep focus-visible:outline-plum"
          >
            Discuss a project
            <ArrowDownRight size={16} aria-hidden="true" />
          </motion.a>
        </div>

        <div className="mt-14 border-t border-plum/15 pt-10 md:mt-16 md:pt-12">
          <motion.div
            className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between"
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            <div>
              <p className="eyebrow text-plum">The operating process</p>
              <h3 className="font-display mt-2 text-3xl text-ink sm:text-4xl">
                How the projects came together
              </h3>
            </div>
          </motion.div>

          <div className="process-wrap">
          {/* Timeline track: the line draws and each node lights up as you scroll (wide screens) */}
          <div aria-hidden="true" className="relative mb-6 hidden grid-cols-4 gap-4 xl:grid">
            <span className="absolute left-[12.5%] right-[12.5%] top-1/2 h-[2px] -translate-y-1/2 rounded-full bg-plum/10" />
            <span className="process-line absolute left-[12.5%] right-[12.5%] top-1/2 h-[2px] -translate-y-1/2 origin-left rounded-full bg-gradient-to-r from-plum via-rose to-peach" />
            {processStages.map((stage, i) => (
              <span key={stage.label} className="relative z-10 flex justify-center">
                <span className="process-node flex h-10 w-10 items-center justify-center rounded-full border-2 border-plum bg-cream-soft text-xs font-bold text-plum shadow-[0_8px_20px_-10px_rgba(129,44,75,0.6)]">
                  0{i + 1}
                </span>
              </span>
            ))}
          </div>
          <ol className="process-grid relative grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {processStages.map((stage, index) => {
              const Icon = stage.icon;
              return (
                <li key={stage.label} className="process-card relative h-full">
                  <article className="group flex h-full flex-col rounded-3xl border border-plum/10 bg-gradient-to-br from-cream-soft via-cream-soft to-blush/40 p-5 shadow-[0_20px_55px_-42px_rgba(58,18,38,0.35)] transition duration-300 hover:-translate-y-1 hover:border-plum/25 hover:shadow-[0_24px_60px_-40px_rgba(58,18,38,0.42)] sm:p-6">
                    <div className="flex items-center justify-between gap-3">
                      <span className="process-num font-display text-5xl italic leading-none text-plum md:text-6xl">
                        0{index + 1}
                      </span>
                      <span className="flex h-10 w-10 items-center justify-center rounded-full border border-plum/15 bg-blush/60 text-plum transition-colors duration-300 group-hover:bg-plum group-hover:text-cream">
                        <Icon size={18} aria-hidden="true" />
                      </span>
                    </div>

                    <p className="eyebrow mt-6 text-plum">{stage.label}</p>
                    <h4 className="font-display mt-2 text-2xl leading-tight text-ink">
                      {stage.title}
                    </h4>
                    <p className="mt-3 text-sm leading-relaxed text-ink-soft">
                      {stage.description}
                    </p>

                    <ul className="mt-5 space-y-3 border-t border-plum/10 pt-4">
                      {stage.examples.map((example) => (
                        <li key={example} className="flex gap-2.5 text-sm leading-relaxed text-ink-soft">
                          <span
                            aria-hidden="true"
                            className="mt-[0.7em] h-px w-3 shrink-0 bg-rose"
                          />
                          <span>{example}</span>
                        </li>
                      ))}
                    </ul>

                    <ul className="mt-auto flex flex-wrap gap-2 pt-5" aria-label={`${stage.label} tools`}>
                      {stage.tools.map((tool) => (
                        <li
                          key={tool}
                          className="rounded-full border border-plum/15 bg-cream/70 px-2.5 py-1 text-[0.7rem] font-semibold text-plum"
                        >
                          {tool}
                        </li>
                      ))}
                    </ul>
                  </article>
                </li>
              );
            })}
          </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
