"use client";

import { AnimatePresence, animate, motion, useMotionValue, useTransform } from "framer-motion";
import { useEffect, useState } from "react";

import { useIntro } from "@/components/providers/Intro";
import { useSmoothScroll } from "@/components/providers/SmoothScroll";
import { site } from "@/lib/content";

const STRIPS = 5;

/** Magazine-style opening: counter → strips lift like pages turning to reveal the cover. */
export function Preloader() {
  const { setReady } = useIntro();
  const { stop, start, lenis } = useSmoothScroll();
  const [phase, setPhase] = useState<"count" | "lift" | "done">("count");
  const progress = useMotionValue(0);
  const counter = useTransform(progress, (v) => String(Math.round(v)).padStart(3, "0"));
  const bar = useTransform(progress, [0, 100], [0, 1]);

  useEffect(() => {
    window.scrollTo(0, 0);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.documentElement.style.overflow = "hidden";

    if (reduce) {
      setPhase("done");
      setReady(true);
      document.documentElement.style.overflow = "";
      return;
    }

    const controls = animate(progress, 100, {
      duration: 1.9,
      ease: [0.65, 0, 0.35, 1],
      onComplete: () => {
        setPhase("lift");
        setTimeout(() => setReady(true), 250);
        setTimeout(() => {
          setPhase("done");
          document.documentElement.style.overflow = "";
        }, 1500);
      },
    });
    return () => controls.stop();
  }, [progress, setReady]);

  // keep Lenis paused while the intro is on screen
  useEffect(() => {
    if (!lenis) return;
    if (phase === "done") start();
    else stop();
  }, [phase, lenis, start, stop]);

  return (
    <AnimatePresence>
      {phase !== "done" && (
        <motion.div className="fixed inset-0 z-[200]" aria-hidden exit={{ opacity: 0 }} transition={{ duration: 0.2 }}>
          {/* page strips */}
          <div className="absolute inset-0 flex">
            {Array.from({ length: STRIPS }).map((_, i) => (
              <motion.div
                key={i}
                className="h-full flex-1 bg-ink"
                style={{ marginLeft: i === 0 ? 0 : -1 }}
                animate={phase === "lift" ? { y: "-100%" } : { y: "0%" }}
                transition={{ duration: 1.05, ease: [0.76, 0, 0.24, 1], delay: phase === "lift" ? i * 0.07 : 0 }}
              />
            ))}
          </div>

          <motion.div
            className="shell absolute inset-0 flex flex-col justify-between py-6 text-bone md:py-8"
            animate={phase === "lift" ? { opacity: 0, y: -30 } : { opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
          >
            <div className="flex items-start justify-between">
              <p className="meta text-ash">{site.issue}</p>
              <p className="meta text-ash">{site.brand}</p>
            </div>

            <div className="flex flex-col items-center gap-5">
              <motion.span
                className="display text-[clamp(4.5rem,12vw,9rem)] leading-none"
                initial={{ opacity: 0, letterSpacing: "0.3em" }}
                animate={{ opacity: 1, letterSpacing: "-0.02em" }}
                transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }}
              >
                AK
              </motion.span>
              <span className="meta text-ash">Arun KC — The many disciplines of one man</span>
            </div>

            <div className="flex items-end justify-between gap-6">
              <motion.span className="display text-[clamp(3rem,9vw,7.5rem)] leading-none tabular-nums text-bone">
                {counter}
              </motion.span>
              <div className="mb-3 hidden h-px flex-1 bg-bone/15 sm:block">
                <motion.div className="h-full origin-left bg-champagne" style={{ scaleX: bar }} />
              </div>
              <p className="meta mb-2 text-right text-ash">
                {site.location}
                <br />
                {site.country}
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
