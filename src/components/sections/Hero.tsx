"use client";

import { useRef } from "react";
import Image from "next/image";
import { ArrowRight, Download, Mail, MapPin } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { GitHubIcon } from "@/components/ui/GitHubIcon";
import { LinkedInIcon } from "@/components/ui/LinkedInIcon";
import { NO_REDUCED_MOTION, gsap, useIsoLayoutEffect } from "@/lib/gsap";
import { profile } from "@/data/portfolio";

const nameLines = [
  [{ text: "Diya", em: false }],
  [
    { text: "Fathima", em: false },
    { text: "M", em: true },
  ],
] as const;

const socials = [
  { label: "LinkedIn", href: profile.linkedin, Icon: LinkedInIcon, external: true },
  { label: "GitHub", href: profile.github, Icon: GitHubIcon, external: true },
  { label: "Email", href: `mailto:${profile.email}`, Icon: Mail, external: false },
] as const;

export function Hero() {
  const root = useRef<HTMLElement>(null);

  useIsoLayoutEffect(() => {
    const section = root.current;
    const portrait = section?.querySelector(".hero-portrait");
    if (!section || !portrait) return;

    const media = gsap.matchMedia();
    media.add(NO_REDUCED_MOTION, () => {
      gsap.to(portrait, {
        yPercent: -8,
        ease: "none",
        scrollTrigger: { trigger: section, start: "top top", end: "bottom top", scrub: true },
      });
    });

    return () => media.revert();
  }, []);

  return (
    <section
      id="home"
      ref={root}
      aria-labelledby="hero-title"
      className="relative isolate overflow-clip border-b border-plum/10 bg-[#fdf4f3] pb-8 pt-28 lg:flex lg:min-h-[100svh] lg:flex-col lg:justify-center lg:pb-16 lg:pt-28 short:pb-6! short:pt-24!"
    >

      <div className="container-x relative">
        <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-10">
          {/* Copy */}
          <div className="relative z-10">
            <p className="eyebrow mb-5 flex flex-wrap items-center gap-x-3 gap-y-2 text-plum short:mb-3!">
              <span aria-hidden="true" className="h-2 w-2 rounded-full bg-plum" />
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
                  className="block"
                >
                  <span>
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

            <p className="mt-5 max-w-xl text-base leading-relaxed text-ink-soft md:text-lg short:mt-3! short:text-base!">
              {profile.heroLine}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3 short:mt-5!">
              <Button href="#projects" icon={<ArrowRight size={17} />}>
                View projects
              </Button>
              <Button href={profile.cv} variant="secondary" download icon={<Download size={16} />}>
                Download CV
              </Button>
            </div>

            <ul className="mt-6 flex gap-3" aria-label="Contact links">
              {socials.map(({ label, href, Icon, external }) => (
                <li key={label}>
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
          <div className="relative mx-auto aspect-square w-full max-w-[30rem]">
            <Image
              src={profile.bannerImage}
              alt="Portrait of Diya Fathima M"
              fill
              preload
              sizes="(min-width: 1024px) 44vw, (min-width: 480px) 30rem, 100vw"
              className="hero-portrait object-contain object-bottom"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
