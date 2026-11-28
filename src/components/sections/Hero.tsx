"use client";

import { useEffect, useRef, type ReactNode } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Award,
  BarChart3,
  Database,
  Download,
  FolderKanban,
  LayoutGrid,
  Mail,
  MapPin,
  ShieldCheck,
  TrendingUp,
  type LucideIcon,
} from "lucide-react";
import { useReady } from "@/components/providers/Providers";
import { Button } from "@/components/ui/Button";
import { GitHubIcon } from "@/components/ui/GitHubIcon";
import { LinkedInIcon } from "@/components/ui/LinkedInIcon";
import { NO_REDUCED_MOTION, gsap, useIsoLayoutEffect } from "@/lib/gsap";
import { certifications, profile, projects } from "@/data/portfolio";
import { HeroBackdrop } from "./HeroBackdrop";

const nameLines = [
  [{ text: "Diya", em: false }],
  [
    { text: "Fathima", em: false },
    { text: "M", em: true },
  ],
] as const;

/* Simple tool marks (not official logos) for the connected tool cards. */
function PowerBiMark() {
  return (
    <svg viewBox="0 0 32 32" className="h-9 w-9 shrink-0" aria-hidden="true">
      <rect x="4" y="14" width="6" height="14" rx="1.5" fill="#f2c811" opacity="0.7" />
      <rect x="12" y="9" width="6" height="19" rx="1.5" fill="#f2c811" opacity="0.85" />
      <rect x="20" y="4" width="7" height="24" rx="1.5" fill="#e8b100" />
    </svg>
  );
}
function SapMark() {
  return (
    <span
      aria-hidden="true"
      className="flex h-9 w-12 shrink-0 items-center bg-gradient-to-b from-[#1fa7f0] to-[#0a6ed1] pl-1.5 text-[0.8rem] font-black italic tracking-tight text-white [clip-path:polygon(0_0,100%_0,62%_100%,0_100%)]"
    >
      SAP
    </span>
  );
}
function ExcelMark() {
  return (
    <span
      aria-hidden="true"
      className="relative flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-gradient-to-br from-[#21a366] to-[#107c41] text-base font-black text-white"
    >
      <span className="absolute inset-y-0 right-0 w-3 bg-[#33c481]/60" />
      <span className="relative -ml-1">X</span>
    </span>
  );
}

const tools: { title: string; sub: string; mark: ReactNode; pos: string }[] = [
  { title: "Power BI", sub: "Dashboards & insights", mark: <PowerBiMark />, pos: "left-[4%] top-[10%]" },
  { title: "SAP", sub: "Data & reporting", mark: <SapMark />, pos: "left-[0%] top-[33%]" },
  { title: "Excel", sub: "Analysis & MIS reports", mark: <ExcelMark />, pos: "left-[-4%] top-[56%]" },
];

// Every figure is derived from the CV data, so it can never drift.
const stats: { Icon: LucideIcon; value: string; label: string }[] = [
  { Icon: FolderKanban, value: String(projects.length), label: "Analytics projects" },
  { Icon: Award, value: String(certifications.length), label: "Certifications" },
  { Icon: BarChart3, value: "MIS & Reporting", label: "Core expertise" },
  { Icon: ShieldCheck, value: "Audit Support", label: "Reconciliations" },
];

const focus: { Icon: LucideIcon; label: string }[] = [
  { Icon: BarChart3, label: "MIS Reporting" },
  { Icon: LayoutGrid, label: "Data Analytics" },
  { Icon: Database, label: "Business Operations" },
  { Icon: TrendingUp, label: "Process Improvement" },
];

const socials = [
  { label: "LinkedIn", href: profile.linkedin, Icon: LinkedInIcon, external: true },
  { label: "GitHub", href: profile.github, Icon: GitHubIcon, external: true },
  { label: "Email", href: `mailto:${profile.email}`, Icon: Mail, external: false },
] as const;

export function Hero() {
  const root = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { ready } = useReady();
  const intro = useRef<gsap.core.Timeline | null>(null);

  useIsoLayoutEffect(() => {
    const section = root.current;
    if (!section) return;
    const mm = gsap.matchMedia();

    mm.add(
      NO_REDUCED_MOTION,
      () => {
        // Built paused; it plays when the loading screen lifts.
        const tl = gsap.timeline({ paused: true, defaults: { ease: "power4.out" } });
        intro.current = tl;

        tl.from(".hero-circle", { scale: 0.4, autoAlpha: 0, duration: 1.4, ease: "expo.out" }, 0)
          .from(".hero-arc", { rotation: -90, autoAlpha: 0, duration: 1.6, ease: "expo.out", transformOrigin: "50% 50%" }, 0.1)
          .from(".hero-img", { yPercent: 12, autoAlpha: 0, duration: 1.2, ease: "power3.out" }, 0.15)
          .from(".hero-line-inner", { yPercent: 115, rotationX: -70, transformOrigin: "50% 100%", duration: 1.1, stagger: 0.1 }, 0.1)
          .fromTo(".hero-swoosh", { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1, ease: "power2.inOut" }, 0.6)
          .from(".hero-fade", { y: 22, autoAlpha: 0, duration: 0.7, stagger: 0.07 }, 0.4)
          .fromTo(".hero-connector", { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.4, ease: "power2.inOut" }, 0.7)
          .from(".hero-tool", { x: -40, autoAlpha: 0, duration: 0.8, stagger: 0.14, ease: "back.out(1.6)" }, 0.8)
          .from(".hero-stats", { y: 40, autoAlpha: 0, duration: 0.9, ease: "power3.out" }, 0.9)
          .from(".hero-stat", { y: 16, autoAlpha: 0, duration: 0.6, stagger: 0.08 }, 1.05)
          .from(".hero-focus", { y: 16, autoAlpha: 0, duration: 0.6, stagger: 0.05 }, 1.2)
          .from(".hero-waves", { yPercent: 30, autoAlpha: 0, duration: 1.6, ease: "power3.out" }, 0)
          .from(".hero-grid", { autoAlpha: 0, duration: 1.4, ease: "none" }, 0);

        // Waves flow sideways forever, each at its own pace.
        [70, 48, 34].forEach((duration, i) => {
          gsap.to(gsap.utils.toArray(`.hero-wave-${i + 1}`, section), { xPercent: -50, duration, ease: "none", repeat: -1 });
        });

        gsap.utils.toArray<HTMLElement>(".hero-orb", section).forEach((orb, i) => {
          gsap.to(orb, {
            x: gsap.utils.random(-60, 60),
            y: gsap.utils.random(-50, 50),
            scale: gsap.utils.random(0.9, 1.15),
            duration: gsap.utils.random(7, 11),
            delay: i * 0.6,
            ease: "sine.inOut",
            repeat: -1,
            yoyo: true,
          });
        });

        // Scroll out: copy lifts away, portrait and backdrop move at their own depth.
        const out = { trigger: section, start: "top top", end: "bottom top", scrub: true };
        gsap.to(".hero-copy", { yPercent: -16, autoAlpha: 0.2, ease: "none", scrollTrigger: out });
        gsap.to(".hero-portrait-parallax", { yPercent: -8, ease: "none", scrollTrigger: out });
        gsap.to(".hero-backdrop", { yPercent: 14, ease: "none", scrollTrigger: out });
        gsap.to(".hero-stage", { rotationX: 6, scale: 0.95, ease: "none", scrollTrigger: out });

        return () => {
          intro.current = null;
        };
      },
      root,
    );

    // Mouse parallax + 3D tilt on fine pointers only.
    mm.add(
      `${NO_REDUCED_MOTION} and (pointer: fine)`,
      () => {
        const layers = gsap.utils.toArray<HTMLElement>("[data-depth]", section).map((el) => {
          const depth = Number(el.dataset.depth) || 1;
          return {
            depth,
            x: gsap.quickTo(el, "x", { duration: 1.2, ease: "power3.out" }),
            y: gsap.quickTo(el, "y", { duration: 1.2, ease: "power3.out" }),
          };
        });
        const stage = section.querySelector<HTMLElement>(".hero-tilt");
        const tiltX = stage ? gsap.quickTo(stage, "rotationX", { duration: 1, ease: "power3.out" }) : null;
        const tiltY = stage ? gsap.quickTo(stage, "rotationY", { duration: 1, ease: "power3.out" }) : null;

        const onMove = (event: PointerEvent) => {
          const rect = section.getBoundingClientRect();
          const nx = (event.clientX - rect.left) / rect.width - 0.5;
          const ny = (event.clientY - rect.top) / rect.height - 0.5;
          layers.forEach((l) => {
            l.x(nx * l.depth * -30);
            l.y(ny * l.depth * -20);
          });
          tiltY?.(nx * 8);
          tiltX?.(-ny * 6);
        };
        const onLeave = () => {
          layers.forEach((l) => (l.x(0), l.y(0)));
          tiltX?.(0);
          tiltY?.(0);
        };

        section.addEventListener("pointermove", onMove);
        section.addEventListener("pointerleave", onLeave);
        return () => {
          section.removeEventListener("pointermove", onMove);
          section.removeEventListener("pointerleave", onLeave);
        };
      },
      root,
    );

    return () => mm.revert();
  }, []);

  useEffect(() => {
    if (ready) intro.current?.play();
  }, [ready]);

  return (
    <section
      id="home"
      ref={root}
      aria-labelledby="hero-title"
      className="relative isolate overflow-clip border-b border-plum/10 bg-[#fdf4f3] pb-8 pt-28 lg:flex lg:min-h-[100svh] lg:flex-col lg:justify-center lg:pb-16 lg:pt-28 short:pb-6! short:pt-24!"
    >
      <HeroBackdrop />

      <div className="container-x relative">
        <div className="grid gap-y-8 lg:grid-cols-12 lg:gap-x-6 lg:gap-y-6 short:gap-y-4!">
          {/* Copy */}
          <div className="hero-copy relative z-10 lg:col-span-6 lg:col-start-1 lg:row-start-1 lg:self-center">
            <p className="hero-fade eyebrow mb-5 flex flex-wrap items-center gap-x-3 gap-y-2 text-plum short:mb-3!">
              <span aria-hidden="true" className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full rounded-full bg-plum/50 motion-safe:animate-ping" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-plum" />
              </span>
              {profile.role}
              <span aria-hidden="true" className="h-3 w-px bg-plum/25" />
              <span className="flex items-center gap-1.5 text-ink-soft">
                <MapPin size={13} aria-hidden="true" />
                {profile.location}, India
              </span>
            </p>

            <h1
              id="hero-title"
              className="font-display text-[clamp(3.4rem,12vw,5.75rem)] font-medium leading-[0.92] tracking-[-0.035em] text-ink lg:text-[clamp(4.5rem,6.6vw,7rem)] short:text-[clamp(3.25rem,min(6.6vw,11vh),6rem)]!"
              aria-label={profile.name}
            >
              {nameLines.map((line, i) => (
                <span
                  key={i}
                  aria-hidden="true"
                  className="block overflow-hidden pb-[0.12em] -mb-[0.12em] pr-[0.05em] [perspective:800px]"
                >
                  <span className="hero-line-inner block will-change-transform">
                    {line.map((word, j) => (
                      <span key={word.text}>
                        <span className={word.em ? "text-plum" : ""}>{word.text}</span>
                        {j < line.length - 1 ? " " : null}
                      </span>
                    ))}
                  </span>
                </span>
              ))}
            </h1>

            {/* Swoosh under the name */}
            <svg viewBox="0 0 300 24" className="mt-2 h-4 w-48 md:w-60 short:mt-1! short:h-3!" aria-hidden="true">
              <path
                className="hero-swoosh"
                d="M4,18 C70,4 170,2 296,14"
                fill="none"
                stroke="#812c4b"
                strokeWidth="5"
                strokeLinecap="round"
                pathLength={1}
                strokeDasharray="1"
              />
            </svg>

            <p className="hero-fade mt-5 max-w-xl text-base leading-relaxed text-ink-soft md:text-lg short:mt-3! short:text-base!">
              {profile.heroLine}
            </p>

            <div className="hero-fade mt-7 flex flex-wrap items-center gap-3 short:mt-5!">
              <Button href="#projects" icon={<ArrowRight size={17} />}>
                View projects
              </Button>
              <Button href={profile.cv} variant="secondary" download icon={<Download size={16} />}>
                Download CV
              </Button>
            </div>
          </div>

          {/* Portrait stage */}
          <div className="hero-stage relative mx-auto aspect-square w-full max-w-[30rem] [perspective:1200px] lg:col-span-6 lg:col-start-7 lg:row-span-2 lg:row-start-1 lg:aspect-auto lg:min-h-[36rem] lg:max-w-none short:min-h-0!">
            <div className="hero-tilt absolute inset-0 [transform-style:preserve-3d]">
              {/* Plum disc + dotted orbit */}
              <div aria-hidden="true" data-depth="0.4" className="absolute right-[2%] top-[4%] aspect-square w-[80%] short:top-[2%]! short:h-[90%]! short:w-auto!">
                <div className="hero-circle absolute inset-0 rounded-full bg-[radial-gradient(circle_at_35%_30%,#b0466c_0%,#933753_45%,#6e2140_100%)] shadow-[0_40px_90px_-30px_rgba(129,44,75,0.6)]" />
                <svg viewBox="0 0 100 100" className="hero-arc absolute -inset-[7%] h-[114%] w-[114%] overflow-visible">
                  <g className="origin-center motion-safe:animate-[spin_70s_linear_infinite] [transform-box:fill-box]">
                    <circle cx="50" cy="50" r="49" fill="none" stroke="none" />
                    <path d="M50,1 A49,49 0 0 1 99,50" fill="none" stroke="#812c4b" strokeOpacity="0.45" strokeWidth="0.4" strokeDasharray="0.8 1.6" />
                    <path d="M8,30 A46,46 0 0 1 30,6" fill="none" stroke="#de7178" strokeOpacity="0.55" strokeWidth="0.3" />
                    <circle cx="99" cy="50" r="0.9" fill="#de7178" />
                  </g>
                </svg>
              </div>

              <div className="hero-portrait-parallax absolute bottom-0 right-0 top-0 w-[88%]">
                <Image
                  src={profile.bannerImage}
                  alt="Portrait of Diya Fathima M"
                  fill
                  preload
                  sizes="(min-width: 1024px) 44vw, (min-width: 480px) 30rem, 100vw"
                  className="hero-img object-contain object-bottom drop-shadow-[0_30px_40px_rgba(58,18,38,0.22)]"
                />
              </div>

              {/* Connected tool cards */}
              <svg
                aria-hidden="true"
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
                className="pointer-events-none absolute left-[10%] top-[16%] hidden h-[66%] w-[20%] md:block"
              >
                <path
                  className="hero-connector"
                  d="M70,0 C55,25 60,35 45,50 C35,62 30,80 55,100"
                  fill="none"
                  stroke="#812c4b"
                  strokeOpacity="0.45"
                  strokeWidth="1.5"
                  strokeDasharray="1"
                  pathLength={1}
                  vectorEffect="non-scaling-stroke"
                />
              </svg>

              {tools.map((tool, i) => (
                <div key={tool.title} className={`hero-tool absolute z-10 hidden md:block ${tool.pos}`}>
                  <motion.div
                    className="flex items-center gap-3 rounded-2xl border border-white/80 bg-white/85 py-2.5 pl-3 pr-5 shadow-[0_18px_40px_-18px_rgba(58,18,38,0.35)] backdrop-blur-md"
                    animate={reduced ? undefined : { y: [0, -7, 0] }}
                    transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: i * 0.7 }}
                    whileHover={{ scale: 1.05, x: 4 }}
                  >
                    {tool.mark}
                    <span className="leading-tight">
                      <span className="block text-[0.95rem] font-bold text-ink">{tool.title}</span>
                      <span className="block text-xs font-medium text-ink-soft">{tool.sub}</span>
                    </span>
                  </motion.div>
                </div>
              ))}
            </div>
          </div>

          {/* Stats */}
          <div className="hero-stats relative z-10 lg:col-span-8 lg:col-start-1 lg:row-start-2 lg:self-end">
            <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-white/80 bg-plum/10 shadow-[0_24px_60px_-30px_rgba(58,18,38,0.4)] backdrop-blur-xl md:grid-cols-4">
              {stats.map(({ Icon, value, label }) => (
                <div key={label} className="hero-stat flex items-center gap-3 bg-white/85 px-4 py-4 md:py-5 short:py-3!">
                  <Icon size={26} strokeWidth={1.6} className="shrink-0 text-plum" aria-hidden="true" />
                  <div className="flex min-w-0 flex-col">
                    <dt className="order-2 text-xs font-medium text-ink-soft md:text-[0.8rem]">{label}</dt>
                    <dd
                      className={`leading-tight text-ink ${
                        /^\d/.test(value) ? "font-display text-3xl font-semibold" : "whitespace-nowrap text-[0.9rem] font-bold"
                      }`}
                    >
                      {value}
                    </dd>
                  </div>
                </div>
              ))}
            </dl>
          </div>

          {/* Focus areas + socials */}
          <div className="relative z-10 flex flex-col gap-5 lg:col-span-12 lg:row-start-3 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <p className="hero-focus shrink-0 font-bold text-ink sm:border-r sm:border-plum/15 sm:pr-5">
                Areas of focus
              </p>
              <ul className="flex flex-wrap gap-2.5">
                {focus.map(({ Icon, label }) => (
                  <li
                    key={label}
                    className="hero-focus flex items-center gap-2 rounded-full border border-white/80 bg-white/80 px-4 py-2 short:py-1.5! text-sm font-semibold text-ink shadow-[0_10px_24px_-16px_rgba(58,18,38,0.4)] backdrop-blur"
                  >
                    <Icon size={16} className="text-plum" aria-hidden="true" />
                    {label}
                  </li>
                ))}
              </ul>
            </div>

            <ul className="flex gap-3" aria-label="Contact links">
              {socials.map(({ label, href, Icon, external }) => (
                <li key={label} className="hero-focus">
                  <a
                    href={href}
                    aria-label={label}
                    target={external ? "_blank" : undefined}
                    rel={external ? "noopener noreferrer" : undefined}
                    className="flex h-12 w-12 short:h-10! short:w-10! items-center justify-center rounded-full border border-white/80 bg-white/85 text-ink shadow-[0_10px_24px_-14px_rgba(58,18,38,0.45)] transition-colors duration-300 hover:bg-plum hover:text-cream"
                  >
                    <Icon size={20} aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
