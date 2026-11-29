"use client";

import { motion, useScroll, useSpring, useTransform } from "framer-motion";

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 });
  const pct = useTransform(scrollYProgress, (v) => `${String(Math.round(v * 100)).padStart(2, "0")}`);

  return (
    <>
      <motion.div
        aria-hidden
        className="fixed inset-x-0 top-0 z-[110] h-px origin-left bg-champagne"
        style={{ scaleX }}
      />
      <div
        aria-hidden
        className="pointer-events-none fixed bottom-6 left-[calc(var(--gutter)*0.28)] z-[100] hidden flex-col-reverse items-center gap-3 text-bone mix-blend-difference md:flex"
      >
        <span className="meta tabular-nums">
          <motion.span>{pct}</motion.span>
        </span>
        <span className="h-10 w-px overflow-hidden bg-current/25">
          <motion.span className="block h-full w-full origin-top bg-current" style={{ scaleY: scaleX }} />
        </span>
      </div>
    </>
  );
}
