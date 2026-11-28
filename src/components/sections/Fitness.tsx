"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

import { Caption, EditorialImage } from "@/components/ui/EditorialImage";
import { FadeUp, RevealLines, Rule } from "@/components/ui/Reveal";
import { moods } from "@/lib/images";

const WORDS = [
  { w: "Discipline", dir: -1, cls: "" },
  { w: "Train", dir: 1, cls: "outline-text pl-[10vw] md:pl-[18vw]" },
  { w: "Move", dir: -1, cls: "pl-[6vw]" },
  { w: "Repeat", dir: 1, cls: "text-champagne pl-[8vw] md:pl-[30vw]" },
];

function KineticWord({ word, dir, cls, i }: { word: string; dir: number; cls: string; i: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const x = useTransform(scrollYProgress, [0, 1], [`${dir * -8}%`, `${dir * 8}%`]);
  return (
    <div ref={ref} className="overflow-hidden">
      <motion.p
        className={`whitespace-nowrap text-[clamp(4rem,15.5vw,16rem)] font-black uppercase leading-[0.82] tracking-[-0.065em] ${cls}`}
        style={{ x: reduce ? 0 : x }}
        initial={{ y: "100%" }}
        whileInView={{ y: "0%" }}
        viewport={{ once: true }}
        transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1], delay: i * 0.08 }}
      >
        {word}
      </motion.p>
    </div>
  );
}

export function Fitness() {
  return (
    <section aria-labelledby="body-title" className="relative overflow-hidden bg-ink pb-28 pt-28 text-bone md:pb-40 md:pt-40">
      <div className="shell mb-14 flex items-center justify-between gap-6 md:mb-20">
        <p className="meta text-champagne">The Body — Fitness</p>
        <Rule className="flex-1 text-bone/15" />
        <p className="meta text-ash">P. 18</p>
      </div>

      <h2 id="body-title" className="sr-only">
        Discipline. Train. Move. Repeat.
      </h2>
      <div className="shell" aria-hidden>
        {WORDS.map((w, i) => (
          <KineticWord key={w.w} word={w.w} dir={w.dir} cls={w.cls} i={i} />
        ))}
      </div>

      <figure className="mt-20 md:mt-28">
        <EditorialImage photo={moods.barbell} ratio="21/9" sizes="100vw" parallax={12} hover="none" className="max-md:!aspect-[4/3]" />
        <figcaption className="shell mt-4 flex justify-between text-ash">
          <Caption no="PL. 07" text="Strength" mood />
          <span className="meta hidden sm:inline">Fitness Trainer</span>
        </figcaption>
      </figure>

      <div className="shell mt-24 grid grid-cols-12 gap-x-6 gap-y-14 md:mt-36">
        <figure className="col-span-9 md:col-span-4 md:col-start-2">
          <EditorialImage photo={moods.kettlebell} ratio="3/4" sizes="(min-width:768px) 34vw, 75vw" parallax={10} hover="none" from="left" />
          <figcaption className="mt-4 text-ash">
            <Caption no="PL. 08" text="Conditioning" mood />
          </figcaption>
        </figure>

        <div className="col-span-12 flex flex-col justify-between gap-12 md:col-span-6 md:col-start-7">
          <div>
            <p className="meta text-ash">The rule</p>
            <RevealLines
              as="p"
              className="display mt-6 text-[clamp(2.6rem,5.4vw,6rem)] uppercase"
              lines={[
                <span key="1">Consistency</span>,
                <span key="2" className="serif pl-[0.4em] font-light italic text-champagne">&gt;</span>,
                <span key="3">Motivation</span>,
              ]}
            />
          </div>

          <div className="grid gap-px border-y hairline sm:grid-cols-3 md:grid-cols-1 lg:grid-cols-3">
            {[
              ["Strength", "Foundational power built through progressive, deliberate loading."],
              ["Conditioning", "Engine, endurance and recovery — the capacity to repeat."],
              ["Performance", "Movement quality that carries onto set, stage and mat."],
            ].map(([t, d], i) => (
              <FadeUp key={t} delay={i * 0.08} className="py-6 sm:pr-6">
                <p className="meta text-bone">
                  0{i + 1} — {t}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-ash">{d}</p>
              </FadeUp>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
