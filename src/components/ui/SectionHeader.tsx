import type { ReactNode } from "react";
import { AnimatedHeading } from "./AnimatedHeading";
import { Reveal } from "./Reveal";

type SectionHeaderProps = {
  label: string;
  heading: string;
  intro?: ReactNode;
  tone?: "light" | "dark";
  /** Let the header drift slightly behind the page (ScrollSmoother lag). */
  drift?: boolean;
};

export function SectionHeader({
  label,
  heading,
  intro,
  tone = "light",
  drift = true,
}: SectionHeaderProps) {
  const dark = tone === "dark";
  return (
    <header className="max-w-4xl" data-lag={drift ? 0.12 : undefined}>
      <Reveal>
        <p
          className={`eyebrow mb-6 flex items-center gap-3 ${
            dark ? "text-rose" : "text-plum"
          }`}
        >
          <span
            aria-hidden="true"
            className={`h-px w-10 ${dark ? "bg-rose/60" : "bg-plum/40"}`}
          />
          <span>{label}</span>
        </p>
      </Reveal>
      <AnimatedHeading
        text={heading}
        emClassName={dark ? "italic text-rose" : "italic text-plum"}
        className={`h-section ${dark ? "text-cream" : "text-ink"}`}
      />
      {intro ? (
        <Reveal delay={0.15}>
          <p
            className={`mt-6 max-w-xl text-base leading-relaxed md:text-lg ${
              dark ? "text-cream/70" : "text-ink-soft"
            }`}
          >
            {intro}
          </p>
        </Reveal>
      ) : null}
    </header>
  );
}
