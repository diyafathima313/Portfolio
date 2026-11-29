import { ArrowUp, Mail } from "lucide-react";
import { GitHubIcon } from "@/components/ui/GitHubIcon";
import { LinkedInIcon } from "@/components/ui/LinkedInIcon";
import { ScrollParallax } from "@/components/ui/ScrollParallax";
import { Wordmark } from "@/components/ui/Wordmark";
import { footerLinks, profile } from "@/data/portfolio";

const socials = [
  { label: "Email", href: `mailto:${profile.email}`, Icon: Mail, external: false },
  { label: "LinkedIn", href: profile.linkedin, Icon: LinkedInIcon, external: true },
  { label: "GitHub", href: profile.github, Icon: GitHubIcon, external: true },
] as const;

export function Footer() {
  return (
    <footer className="relative isolate overflow-clip border-t border-plum/10 bg-cream-soft">
      <ScrollParallax
        distance={-22}
        className="pointer-events-none absolute -right-32 bottom-[-16rem] -z-10 h-[34rem] w-[34rem] rounded-full bg-[radial-gradient(circle,rgba(222,113,120,0.25),transparent_68%)]"
      />
      <ScrollParallax
        distance={16}
        className="pointer-events-none absolute -left-40 top-[-14rem] -z-10 h-[31rem] w-[31rem] rounded-full bg-[radial-gradient(circle,rgba(226,168,136,0.3),transparent_68%)]"
      />

      <div className="container-x grid gap-8 pt-12 md:grid-cols-[1.15fr_1fr_auto] md:gap-10 md:pt-16">
        <div>
          <p className="font-display text-2xl font-medium text-ink">{profile.name}</p>
          <p className="mt-2 text-sm text-ink-soft">{profile.role}</p>
          <p className="mt-1 text-sm text-ink-soft">{profile.location}, India</p>
        </div>

        <nav aria-label="Footer">
          <p className="eyebrow text-plum">Explore</p>
          <ul className="mt-3 grid grid-cols-2 gap-x-6 gap-y-2.5 text-sm font-semibold text-ink-soft">
            {footerLinks.map((link) => (
              <li key={link.id}>
                <a href={`#${link.id}`} className="transition-colors hover:text-plum">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="eyebrow text-plum">Connect</p>
          <ul className="mt-3 flex flex-wrap gap-2 md:flex-col">
            {socials.map(({ label, href, Icon, external }) => (
              <li key={label}>
                <a
                  href={href}
                  target={external ? "_blank" : undefined}
                  rel={external ? "noopener noreferrer" : undefined}
                  className="inline-flex min-h-10 items-center gap-2 rounded-full border border-plum/15 px-3.5 text-sm font-semibold text-plum transition-colors hover:border-plum hover:bg-plum hover:text-cream"
                >
                  <Icon size={16} aria-hidden="true" />
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <Wordmark />

      <div className="container-x">
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t border-plum/15 py-4 text-xs text-ink-soft">
          <p>© {new Date().getFullYear()} {profile.name}</p>
          <a href="#home" className="inline-flex min-h-10 items-center gap-2 font-semibold text-plum">
            Back to top
            <ArrowUp size={14} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
