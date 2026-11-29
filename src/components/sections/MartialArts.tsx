"use client";

import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

import { Caption } from "@/components/ui/EditorialImage";
import { FadeUp, Rule } from "@/components/ui/Reveal";
import { moods } from "@/lib/images";

function Band() {
  const items = Array.from({ length: 6 });
  return (
    <div className="relative z-20 -mx-[10vw] my-24 -rotate-[7deg] bg-bone py-4 text-ink md:my-44 md:py-5" aria-hidden>
      <div className="marquee" style={{ ["--marquee-duration" as string]: "32s" }}>
        {[0, 1].map((k) => (
          <div key={k} className="flex shrink-0 items-center">
            {items.map((_, i) => (
              <span key={i} className="flex items-center gap-8 pr-8">
                <span className="display text-[clamp(2.2rem,5vw,4.5rem)] uppercase leading-none">2nd Dan</span>
                <span className="meta">Taekwondo</span>
                <span className="h-2 w-2 rotate-45 bg-ink" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export function MartialArts() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], reduce ? ["0%", "0%"] : ["-10%", "10%"]);
  const textX = useTransform(scrollYProgress, [0, 1], reduce ? ["0%", "0%"] : ["-6%", "6%"]);
  const clip = useTransform(
    scrollYProgress,
    [0, 0.45],
    reduce
      ? ["polygon(22% 0, 100% 0, 100% 84%, 0 100%)", "polygon(22% 0, 100% 0, 100% 84%, 0 100%)"]
      : ["polygon(100% 0, 100% 0, 100% 100%, 100% 100%)", "polygon(22% 0, 100% 0, 100% 84%, 0 100%)"],
  );

  const dojangRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: dp } = useScroll({ target: dojangRef, offset: ["start end", "end start"] });
  const dojangY = useTransform(dp, [0, 1], reduce ? ["0%", "0%"] : ["-8%", "8%"]);

  return (
    <section aria-labelledby="control-title" className="relative overflow-hidden bg-ink pb-28 pt-28 text-bone md:pb-40 md:pt-40">
      <div className="shell mb-14 flex items-center justify-between gap-6 md:mb-16">
        <p className="meta text-champagne">The Fight — Martial Arts</p>
        <Rule className="flex-1 text-bone/15" />
        <p className="meta text-ash">P. 24</p>
      </div>

      {/* diagonal composition */}
      <div ref={ref} className="relative md:h-[min(110vh,1000px)]">
        <motion.div
          className="relative mx-[var(--gutter)] aspect-[4/5] overflow-hidden md:absolute md:right-[var(--gutter)] md:top-0 md:mx-0 md:aspect-auto md:h-[86%] md:w-[62vw]"
          style={{ clipPath: clip }}
        >
          <motion.div className="absolute inset-x-0 -bottom-[12%] -top-[12%]" style={{ y: imgY }}>
            <Image src={moods.belt.src} alt={moods.belt.alt} fill sizes="(min-width:768px) 62vw, 100vw" placeholder="blur" className="object-cover" />
          </motion.div>
        </motion.div>

        <motion.h2
          id="control-title"
          className="display relative z-10 -mt-[0.45em] origin-left -rotate-[7deg] px-[var(--gutter)] text-[clamp(4rem,17vw,19rem)] uppercase leading-[0.8] text-bone mix-blend-difference md:absolute md:bottom-[6%] md:left-0 md:mt-0"
          style={{ x: textX }}
        >
          Control
        </motion.h2>

        <div className="shell mt-10 text-ash md:absolute md:right-0 md:bottom-0 md:mt-0">
          <Caption no="PL. 09" text="The black belt" mood />
        </div>
      </div>

      <Band />

      <div className="shell grid grid-cols-12 gap-x-6 gap-y-14">
        <div className="col-span-12 md:col-span-5">
          <p className="meta text-ash">Rank</p>
          <p className="display mt-4 whitespace-nowrap text-[clamp(4rem,9vw,9rem)] uppercase leading-[0.8]">
            2<sup className="serif align-top text-[0.35em] font-light italic">nd</sup> Dan
          </p>
          <div className="mt-6 flex gap-8 border-t hairline pt-4">
            <p className="meta">Taekwondo</p>
            <p className="meta text-ash">Black Belt</p>
          </div>
          <FadeUp>
            <p className="serif mt-12 max-w-[30ch] text-[clamp(1.6rem,2.4vw,2.3rem)] font-light italic leading-[1.15]">
              Precision, timing and restraint — power that is earned, never performed.
            </p>
            <p className="mt-6 max-w-[46ch] text-sm leading-relaxed text-ash">
              Martial arts is the backbone of the practice: the source of the focus Arun brings to camera, the control he coaches in
              the gym and the calm he carries behind the bar.
            </p>
          </FadeUp>
        </div>

        <div className="col-span-12 md:col-span-7">
          <div ref={dojangRef} className="relative aspect-[4/3] overflow-hidden md:aspect-[5/4]" style={{ clipPath: "polygon(0 8%, 100% 0, 100% 92%, 0 100%)" }}>
            <motion.div className="absolute inset-x-0 -bottom-[10%] -top-[10%]" style={{ y: dojangY }}>
              <Image src={moods.dojang.src} alt={moods.dojang.alt} fill sizes="(min-width:768px) 58vw, 100vw" placeholder="blur" className="object-cover" />
            </motion.div>
          </div>
          <div className="mt-4 flex justify-between text-ash">
            <Caption no="PL. 10" text="The dojang" mood />
            <span className="meta hidden sm:inline">Movement · Shadow · Discipline</span>
          </div>
        </div>
      </div>
    </section>
  );
}
