"use client";

import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";

/**
 * Site-wide animated backdrop, fixed behind all content: slow aurora blobs
 * (CSS keyframes, GPU-only) and a faint panning dot grid. The whole layer
 * drifts and rotates a little as the page is scrolled (Framer Motion).
 */
export function SiteBackground() {
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const smooth = useSpring(scrollYProgress, { stiffness: 60, damping: 20 });
  const y = useTransform(smooth, [0, 1], ["0%", "-18%"]);
  const rotate = useTransform(smooth, [0, 1], [0, 25]);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <motion.div className="absolute -inset-[20%]" style={reduced ? undefined : { y, rotate }}>
        <div className="bg-blob absolute left-[8%] top-[10%] h-[38vmax] w-[38vmax] rounded-full bg-[radial-gradient(circle,rgba(222,113,120,0.20),transparent_65%)] blur-3xl motion-safe:animate-[aurora-a_38s_ease-in-out_infinite]" />
        <div className="bg-blob absolute right-[6%] top-[30%] h-[42vmax] w-[42vmax] rounded-full bg-[radial-gradient(circle,rgba(226,168,136,0.22),transparent_65%)] blur-3xl motion-safe:animate-[aurora-b_46s_ease-in-out_infinite]" />
        <div className="bg-blob absolute bottom-[8%] left-[30%] h-[36vmax] w-[36vmax] rounded-full bg-[radial-gradient(circle,rgba(129,44,75,0.12),transparent_65%)] blur-3xl motion-safe:animate-[aurora-c_54s_ease-in-out_infinite]" />
      </motion.div>

      {/* Faint data dot grid, slowly panning */}
      <div className="absolute inset-0 opacity-55 [background-image:radial-gradient(rgba(129,44,75,0.10)_1px,transparent_1.2px)] [background-size:28px_28px] [mask-image:radial-gradient(ellipse_80%_70%_at_50%_40%,black_30%,transparent_85%)] motion-safe:animate-[grid-pan_60s_linear_infinite]" />
    </div>
  );
}
