/**
 * Decorative hero background: soft orbs, a faint report grid and flowing plum
 * waves along the bottom edge. Animated from Hero.tsx (GSAP); aria-hidden.
 */

const PERIOD = 1440;

/** A periodic sine ribbon two periods wide, so sliding it by half loops seamlessly. */
function wavePath(amp: number, base: number, cycles: number, phase: number) {
  const width = PERIOD * 2;
  const pts: string[] = [];
  for (let x = 0; x <= width; x += 24) {
    const y = base + Math.sin((x / PERIOD) * Math.PI * 2 * cycles + phase) * amp;
    pts.push(`${x},${y.toFixed(1)}`);
  }
  return `M0,320 L${pts.join(" L")} L${width},320 Z`;
}

const waves = [
  { d: wavePath(34, 120, 1, 0.4), fill: "url(#hero-wave-a)", cls: "hero-wave hero-wave-1", depth: 0.4 },
  { d: wavePath(26, 170, 2, 1.8), fill: "url(#hero-wave-b)", cls: "hero-wave hero-wave-2", depth: 0.7 },
  { d: wavePath(20, 230, 1, 3.1), fill: "url(#hero-wave-c)", cls: "hero-wave hero-wave-3", depth: 1 },
];

// Rising data particles: fixed values so server and client markup match.
const particles = [
  { left: 6, size: 6, dur: 14, delay: 0, drift: 30, color: "#de7178" },
  { left: 14, size: 4, dur: 18, delay: 4, drift: -20, color: "#812c4b" },
  { left: 22, size: 8, dur: 16, delay: 9, drift: 40, color: "#e2a888" },
  { left: 31, size: 5, dur: 20, delay: 2, drift: -30, color: "#de7178" },
  { left: 40, size: 4, dur: 15, delay: 7, drift: 25, color: "#812c4b" },
  { left: 48, size: 7, dur: 19, delay: 11, drift: -15, color: "#e2a888" },
  { left: 57, size: 5, dur: 17, delay: 3, drift: 35, color: "#de7178" },
  { left: 65, size: 4, dur: 21, delay: 8, drift: -25, color: "#812c4b" },
  { left: 73, size: 6, dur: 16, delay: 1, drift: 20, color: "#e2a888" },
  { left: 81, size: 5, dur: 18, delay: 6, drift: -35, color: "#de7178" },
  { left: 89, size: 7, dur: 20, delay: 10, drift: 15, color: "#812c4b" },
  { left: 95, size: 4, dur: 15, delay: 5, drift: -20, color: "#e2a888" },
];

export function HeroBackdrop() {
  return (
    <div aria-hidden="true" className="hero-backdrop pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      {/* Soft blush wash */}
      <div className="absolute inset-0 bg-[radial-gradient(110%_80%_at_85%_15%,#fbe1e6_0%,transparent_55%),radial-gradient(80%_70%_at_0%_100%,#f8dfe2_0%,transparent_60%)]" />

      <div data-depth="1.2" className="absolute -right-[8%] -top-[20%] h-[40rem] w-[40rem]">
        <div className="hero-orb h-full w-full rounded-full bg-[radial-gradient(circle,rgba(222,113,120,0.22),transparent_65%)] blur-2xl" />
      </div>
      <div data-depth="0.7" className="absolute -left-[14%] top-[25%] h-[30rem] w-[30rem]">
        <div className="hero-orb h-full w-full rounded-full bg-[radial-gradient(circle,rgba(226,168,136,0.22),transparent_65%)] blur-2xl" />
      </div>

      {/* Report grid, fading toward the edges */}
      <div
        data-depth="0.3"
        className="hero-grid absolute -inset-10 opacity-50 [background-image:linear-gradient(rgba(129,44,75,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(129,44,75,0.06)_1px,transparent_1px)] [background-size:56px_56px] [mask-image:radial-gradient(ellipse_65%_55%_at_45%_35%,black_15%,transparent_75%)]"
      />

      {/* Rising data particles */}
      <div className="absolute inset-0 motion-reduce:hidden">
        {particles.map((pt, i) => (
          <span
            key={i}
            className="absolute bottom-[8%] rounded-full opacity-0 motion-safe:animate-[particle-rise_var(--dur)_ease-in-out_infinite]"
            style={
              {
                left: `${pt.left}%`,
                width: pt.size,
                height: pt.size,
                background: pt.color,
                boxShadow: `0 0 ${pt.size * 2}px ${pt.color}66`,
                animationDelay: `${pt.delay}s`,
                "--dur": `${pt.dur}s`,
                "--drift": `${pt.drift}px`,
              } as React.CSSProperties
            }
          />
        ))}
      </div>

      {/* Flowing waves along the bottom */}
      <div className="hero-waves absolute inset-x-0 bottom-0 h-[22%] min-h-[10rem] lg:h-[38%] lg:min-h-[14rem]">
        <svg className="absolute h-0 w-0">
          <defs>
            <linearGradient id="hero-wave-a" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#f6d9cb" stopOpacity="0.5" />
              <stop offset="100%" stopColor="#de7178" stopOpacity="0.25" />
            </linearGradient>
            <linearGradient id="hero-wave-b" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#f3c9cf" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#933753" stopOpacity="0.35" />
            </linearGradient>
            <linearGradient id="hero-wave-c" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#fbe7ea" stopOpacity="0.9" />
              <stop offset="60%" stopColor="#c45a78" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#812c4b" stopOpacity="0.7" />
            </linearGradient>
          </defs>
        </svg>
        {waves.map((w) => (
          <div key={w.cls} data-depth={w.depth} className="absolute inset-0">
            <svg
              viewBox={`0 0 ${PERIOD * 2} 320`}
              preserveAspectRatio="none"
              className={`${w.cls} absolute inset-y-0 left-0 h-full w-[200%]`}
            >
              <path d={w.d} fill={w.fill} />
            </svg>
          </div>
        ))}
        {/* Fine highlight line riding the top wave */}
        <svg
          viewBox={`0 0 ${PERIOD * 2} 320`}
          preserveAspectRatio="none"
          className="hero-wave hero-wave-1 absolute inset-y-0 left-0 h-full w-[200%]"
        >
          <path
            d={wavePath(34, 112, 1, 0.4).replace(/^M0,320 L/, "M").replace(/ L\d+,320 Z$/, "")}
            fill="none"
            stroke="#812c4b"
            strokeOpacity="0.25"
            strokeWidth="1.5"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
      </div>
    </div>
  );
}
