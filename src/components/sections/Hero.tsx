"use client";

import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

import { useIntro } from "@/components/providers/Intro";
import { useSmoothScroll } from "@/components/providers/SmoothScroll";
import { SocialIcons } from "@/components/ui/Social";
import { site } from "@/lib/content";
import { photos } from "@/lib/images";

const EASE = [0.16, 1, 0.3, 1] as const;

function Letters({ text, ready, delay = 0, className = "" }: { text: string; ready: boolean; delay?: number; className?: string }) {
  return (
    <span className={`inline-flex overflow-hidden pb-[0.04em] ${className}`} aria-hidden>
      {text.split("").map((ch, i) => (
        <motion.span
          key={i}
          className="inline-block will-change-transform"
          initial={{ y: "105%" }}
          animate={ready ? { y: "0%" } : {}}
          transition={{ duration: 1.3, ease: EASE, delay: delay + i * 0.06 }}
        >
          {ch}
        </motion.span>
      ))}
    </span>
  );
}

export function Hero() {
  const { ready } = useIntro();
  const { scrollTo } = useSmoothScroll();
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });

  const nameY = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "-45%"]);
  const figureY = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "12%"]);
  const figureScale = useTransform(scrollYProgress, [0, 1], [1, reduce ? 1 : 1.06]);
  const kcX = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "18%"]);
  const fade = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  return (
    <section
      id="top"
      ref={ref}
      aria-label="Cover — Arun KC, Multidisciplinary Talent"
      className="relative h-[100svh] min-h-[640px] overflow-hidden bg-ink text-bone"
    >
      <h1 className="sr-only">Arun KC — Multidisciplinary Talent. Actor, model, fitness trainer, martial artist, professional barista and creator based in Abu Dhabi, UAE.</h1>

      {/* studio light */}
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(60% 70% at 70% 42%, rgba(243,240,234,0.10) 0%, rgba(243,240,234,0.03) 38%, rgba(8,8,8,0) 70%)",
        }}
      />

      {/* top metadata */}
      <motion.div
        className="shell absolute inset-x-0 top-[76px] z-30 grid grid-cols-2 gap-4 border-t hairline pt-3 md:top-[92px] md:grid-cols-4"
        initial={{ opacity: 0 }}
        animate={ready ? { opacity: 1 } : {}}
        transition={{ duration: 1.2, delay: 0.9 }}
        style={{ opacity: fade }}
      >
        <p className="meta">{site.issue}</p>
        <p className="meta hidden text-ash md:block">{site.brand}</p>
        <p className="meta hidden text-ash md:block">Vol. I — Winter Edition</p>
        <p className="meta text-right">
          {site.location} / {site.country}
        </p>
      </motion.div>

      {/* ARUN — behind the figure */}
      <motion.div className="absolute inset-x-0 top-[17svh] z-10 md:top-[18vh] lg:top-[15vh]" style={{ y: nameY }}>
        <p className="display shell select-none whitespace-nowrap text-[30vw] leading-[0.8] tracking-[-0.05em] lg:text-[23.5vw]" aria-hidden>
          <Letters text="ARUN" ready={ready} delay={0.05} />
        </p>
      </motion.div>

      {/* figure */}
      <motion.div
        className="absolute bottom-0 right-0 z-20 h-[74svh] w-full sm:h-[80svh] lg:right-[5vw] lg:h-[88vh] lg:w-[min(52vw,82vh)]"
        style={{ y: figureY, scale: figureScale, transformOrigin: "50% 100%" }}
        initial={{ opacity: 0, clipPath: "inset(18% 0% 0% 0%)" }}
        animate={ready ? { opacity: 1, clipPath: "inset(0% 0% 0% 0%)" } : {}}
        transition={{ duration: 1.8, ease: [0.76, 0, 0.24, 1], delay: 0.15 }}
      >
        {/* mobile / tablet: linen portrait, desktop: tailored cover */}
        <Image
          src={photos.coverLinenCut.src}
          alt={photos.coverLinenCut.alt}
          fill
          priority
          sizes="100vw"
          quality={90}
          className="object-contain object-bottom lg:hidden"
        />
        <Image
          src={photos.coverVestCut.src}
          alt={photos.coverVestCut.alt}
          fill
          priority
          sizes="(min-width: 1024px) 52vw, 1px"
          quality={90}
          className="hidden object-contain object-bottom lg:block"
        />
        {/* ground fade */}
        <div aria-hidden className="absolute inset-x-0 bottom-0 h-[64%] bg-gradient-to-t from-ink from-30% via-ink/80 to-transparent lg:h-[28%] lg:from-0%" />
      </motion.div>

      {/* KC — in front of the figure */}
      <motion.div
        className="absolute z-30 right-[var(--gutter)] top-[41svh] sm:top-[44svh] lg:right-auto lg:left-[44vw] lg:top-auto lg:bottom-[9vh]"
        style={{ x: kcX }}
      >
        <p
          className="serif select-none whitespace-nowrap pr-[0.08em] text-[30vw] font-light italic leading-[0.8] tracking-[-0.04em] text-champagne lg:text-[17vw]"
          aria-hidden
        >
          <Letters text="KC" ready={ready} delay={0.35} />
        </p>
      </motion.div>

      {/* vertical metadata */}
      <motion.p
        className="meta vertical absolute left-[calc(var(--gutter)*0.35)] top-1/2 z-30 hidden -translate-y-1/2 rotate-180 text-ash xl:block"
        initial={{ opacity: 0 }}
        animate={ready ? { opacity: 1 } : {}}
        transition={{ delay: 1.4, duration: 1 }}
      >
        {site.coordinates}
      </motion.p>

      {/* cover lines */}
      <motion.div
        className="shell absolute inset-x-0 bottom-[calc(9svh+env(safe-area-inset-bottom))] z-30 lg:bottom-[11vh] lg:right-auto lg:w-[42vw]"
        style={{ opacity: fade }}
      >
        <motion.p
          className="meta mb-4 text-champagne"
          initial={{ opacity: 0, y: 14 }}
          animate={ready ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, ease: EASE, delay: 1.05 }}
        >
          {site.brand}
        </motion.p>
        <motion.p
          className="serif max-w-[16ch] text-[clamp(1.9rem,4.4vw,3.6rem)] font-light italic leading-[0.98] text-bone"
          initial={{ opacity: 0, y: 24 }}
          animate={ready ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1.2, ease: EASE, delay: 1.15 }}
        >
          The many disciplines of one man.
        </motion.p>
        <motion.ul
          className="meta mt-5 hidden max-w-[44ch] flex-wrap gap-x-3 gap-y-1 text-ash sm:flex [@media(max-height:820px)]:!hidden"
          initial={{ opacity: 0 }}
          animate={ready ? { opacity: 1 } : {}}
          transition={{ duration: 1, delay: 1.35 }}
        >
          {site.disciplines.map((d, i) => (
            <li key={d} className="flex items-center gap-3">
              {d}
              {i < site.disciplines.length - 1 && <span aria-hidden className="opacity-40">/</span>}
            </li>
          ))}
        </motion.ul>
        <motion.div
          className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3 md:mt-7"
          initial={{ opacity: 0, y: 12 }}
          animate={ready ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, ease: EASE, delay: 1.45 }}
        >
          <SocialIcons variant="hero" label="Arun KC on social media" />
          <button
            type="button"
            onClick={() => scrollTo("#connect")}
            className="meta group hidden min-h-11 items-center gap-3 text-bone sm:inline-flex"
          >
            <span className="h-px w-6 bg-champagne transition-all duration-500 group-hover:w-10" aria-hidden />
            <span className="link-underline">Connect with me</span>
          </button>
        </motion.div>
      </motion.div>

      {/* footer line */}
      <motion.div
        className="shell absolute inset-x-0 bottom-0 z-30 flex items-end justify-between pb-5 md:pb-6"
        initial={{ opacity: 0 }}
        animate={ready ? { opacity: 1 } : {}}
        transition={{ delay: 1.5, duration: 1 }}
      >
        <button
          onClick={() => scrollTo("#identity")}
          className="meta group flex items-center gap-4 text-bone"
          aria-label="Scroll to enter"
        >
          <span className="relative block h-10 w-px overflow-hidden bg-bone/20">
            <span className="scroll-cue absolute inset-0 bg-bone" />
          </span>
          <span className="link-underline">Scroll to enter</span>
        </button>
        <p className="meta hidden text-ash md:mr-28 md:block">No. 01 — 2026</p>
      </motion.div>
    </section>
  );
}
