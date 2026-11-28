"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";

import { Caption, EditorialImage } from "@/components/ui/EditorialImage";
import { FadeUp, RevealLines, Rule } from "@/components/ui/Reveal";
import { moods, type Photo } from "@/lib/images";

const CRAFT: { t: string; d: string; img: Photo; pos?: string }[] = [
  { t: "Espresso", d: "Dose, distribution, extraction — nine bars of precision in under thirty seconds.", img: moods.espresso, pos: "70% 50%" },
  { t: "V60", d: "Manual pour-over: bloom, spiral, patience. Clarity in the cup.", img: moods.v60 },
  { t: "Brewing", d: "Ratio, grind size and temperature — the quiet science behind every recipe.", img: moods.grind },
  { t: "Sensory", d: "Aroma, acidity, sweetness, body. Tasting with intention and vocabulary.", img: moods.espresso, pos: "85% 70%" },
  { t: "Hospitality", d: "The cup is only half of it. Warmth, memory and care complete the experience.", img: moods.v60, pos: "50% 80%" },
];

const SEQUENCE = [
  { step: "Grind", img: moods.grind, note: "Particle & dose" },
  { step: "Pour", img: moods.v60, note: "Bloom & flow" },
  { step: "Taste", img: moods.espresso, note: "Balance & body" },
  { step: "Refine", img: null, note: "Adjust & repeat" },
];

export function Coffee() {
  const [active, setActive] = useState(0);
  const current = CRAFT[active];

  return (
    <section aria-labelledby="craft-title" className="relative overflow-hidden bg-espresso pb-28 pt-28 text-bone md:pb-40 md:pt-40">
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(50%_40%_at_80%_10%,rgba(180,154,114,0.16),transparent_70%),radial-gradient(40%_40%_at_10%_70%,rgba(180,154,114,0.08),transparent_70%)]" />

      <div className="shell relative mb-14 flex items-center justify-between gap-6 md:mb-20">
        <p className="meta text-champagne">The Craft — Specialty Coffee</p>
        <Rule className="flex-1 text-champagne/25" />
        <p className="meta text-champagne/60">P. 30</p>
      </div>

      <div className="shell relative grid grid-cols-12 items-end gap-6">
        <RevealLines
          as="h2"
          className="serif col-span-12 text-[clamp(6rem,24vw,26rem)] font-light italic leading-[0.75] tracking-[-0.05em] text-champagne lg:col-span-9"
          lines={[<span key="1" id="craft-title">Craft</span>]}
        />
        <FadeUp className="col-span-12 lg:col-span-3 lg:pb-8">
          <p className="meta">Specialty Coffee</p>
          <p className="mt-4 text-sm leading-relaxed text-bone/60">
            Professional barista. A sensory discipline of patience, precision and hospitality — served one cup at a time.
          </p>
        </FadeUp>
      </div>

      {/* index + preview */}
      <div className="shell relative mt-20 grid grid-cols-12 gap-x-6 gap-y-10 md:mt-28">
        <div className="col-span-12 md:col-span-5 md:col-start-1">
          <div className="relative aspect-[4/5] overflow-hidden md:sticky md:top-24">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.div
                key={active}
                className="absolute inset-0"
                initial={{ clipPath: "inset(0 0 100% 0)", scale: 1.1 }}
                animate={{ clipPath: "inset(0 0 0% 0)", scale: 1 }}
                exit={{ opacity: 0.4 }}
                transition={{ duration: 1, ease: [0.76, 0, 0.24, 1] }}
              >
                <Image
                  src={current.img.src}
                  alt={current.img.alt}
                  fill
                  sizes="(min-width:768px) 40vw, 100vw"
                  placeholder="blur"
                  className="object-cover"
                  style={{ objectPosition: current.pos ?? "50% 50%" }}
                />
              </motion.div>
            </AnimatePresence>
            <div className="absolute inset-x-0 bottom-0 flex justify-between bg-gradient-to-t from-espresso/80 to-transparent p-4 pt-16">
              <span className="meta text-champagne">{String(active + 1).padStart(2, "0")} — {current.t}</span>
              <span className="meta text-bone/50">Mood plate</span>
            </div>
          </div>
        </div>

        <ul className="col-span-12 border-t border-champagne/20 md:col-span-6 md:col-start-7" role="list">
          {CRAFT.map((c, i) => {
            const on = i === active;
            return (
              <li key={c.t} className="border-b border-champagne/20">
                <button
                  type="button"
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  onClick={() => setActive(i)}
                  aria-pressed={on}
                  className="group grid w-full grid-cols-[2.5rem_1fr] items-baseline gap-x-4 py-6 text-left md:py-8"
                >
                  <span className={`meta transition-colors duration-500 ${on ? "text-champagne" : "text-bone/40"}`}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span>
                    <span
                      className={`display block text-[clamp(2.4rem,5vw,4.6rem)] transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                        on ? "translate-x-2 text-champagne" : "text-bone/80 group-hover:text-bone"
                      }`}
                    >
                      {c.t}
                    </span>
                    <span
                      className={`grid transition-[grid-template-rows,opacity] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                        on ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                      }`}
                    >
                      <span className="overflow-hidden">
                        <span className="block max-w-[44ch] pt-3 text-sm leading-relaxed text-bone/60">{c.d}</span>
                      </span>
                    </span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      {/* sequence */}
      <div className="relative mt-28 md:mt-40">
        <div className="shell mb-10 flex flex-wrap items-baseline justify-between gap-4">
          <p className="display text-[clamp(1.8rem,4.2vw,3.8rem)] uppercase">
            Grind <span className="serif italic text-champagne">→</span> Pour <span className="serif italic text-champagne">→</span> Taste{" "}
            <span className="serif italic text-champagne">→</span> Refine
          </p>
          <p className="meta text-bone/50">The ritual, in four frames</p>
        </div>

        <ol className="shell flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4 [scrollbar-width:none] md:grid md:grid-cols-4 md:gap-6 md:overflow-visible">
          {SEQUENCE.map((s, i) => (
            <li key={s.step} className="w-[72vw] shrink-0 snap-start sm:w-[44vw] md:w-auto">
              {s.img ? (
                <EditorialImage
                  photo={s.img}
                  ratio="3/4"
                  sizes="(min-width:768px) 24vw, 72vw"
                  parallax={6}
                  objectPosition={i === 2 ? "75% 50%" : "50% 50%"}
                />
              ) : (
                <FadeUp className="flex aspect-[3/4] flex-col justify-between border border-champagne/30 p-5">
                  <span className="meta text-champagne">Iteration</span>
                  <span className="serif text-[clamp(2.4rem,4vw,3.6rem)] font-light italic leading-[0.95] text-champagne">
                    Dial in.
                    <br />
                    Adjust.
                    <br />
                    Repeat.
                  </span>
                  <span className="meta text-bone/50">The standard is the habit</span>
                </FadeUp>
              )}
              <div className="mt-4 flex items-baseline justify-between border-t border-champagne/20 pt-3">
                <span className="display text-2xl">
                  <span className="meta mr-3 align-middle text-champagne">0{i + 1}</span>
                  {s.step}
                </span>
                <span className="meta text-bone/45">{s.note}</span>
              </div>
            </li>
          ))}
        </ol>
        <div className="shell mt-4 text-bone/40">
          <Caption no="PL. 11—13" text="Coffee sequence" mood />
        </div>
      </div>
    </section>
  );
}
