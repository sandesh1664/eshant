"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { useMemo, useState } from "react";

import { useLightbox } from "@/components/providers/Lightbox";
import { RevealLines, Rule } from "@/components/ui/Reveal";
import { contactSheet } from "@/lib/images";

const CATEGORIES = [
  { name: "Portrait", code: "001" },
  { name: "Fitness", code: "002" },
  { name: "Coffee", code: "003" },
  { name: "Lifestyle", code: "004" },
  { name: "Fashion", code: "005" },
];

export function ContactSheet() {
  const { open } = useLightbox();
  const [filter, setFilter] = useState<string | null>(null);
  const items = useMemo(() => (filter ? contactSheet.filter((f) => f.category === filter) : contactSheet), [filter]);

  return (
    <section aria-labelledby="sheet-title" className="relative bg-ink pb-28 pt-28 text-bone md:pb-40 md:pt-40">
      <div className="shell mb-14 flex items-center justify-between gap-6 md:mb-20">
        <p className="meta text-champagne">Contact Sheet — Roll 01</p>
        <Rule className="flex-1 text-bone/15" />
        <p className="meta text-ash">P. 46</p>
      </div>

      <div className="shell grid grid-cols-12 items-end gap-6">
        <RevealLines
          as="h2"
          className="display col-span-12 text-[clamp(3.4rem,10vw,10rem)] uppercase lg:col-span-7"
          lines={[
            <span key="1" id="sheet-title">Contact</span>,
            <span key="2" className="serif pl-[8vw] font-light normal-case italic text-champagne">sheet</span>,
          ]}
        />
        <div className="col-span-12 lg:col-span-5">
          <p className="meta mb-4 text-ash">Filter the roll</p>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter contact sheet by category">
            <button
              onClick={() => setFilter(null)}
              aria-pressed={filter === null}
              className={`meta border px-3 py-2 transition-colors duration-300 ${filter === null ? "border-bone bg-bone text-ink" : "hairline text-bone hover:border-bone/50"}`}
            >
              All / {String(contactSheet.length).padStart(3, "0")}
            </button>
            {CATEGORIES.map((c) => (
              <button
                key={c.name}
                onClick={() => setFilter(c.name)}
                aria-pressed={filter === c.name}
                className={`meta border px-3 py-2 transition-colors duration-300 ${
                  filter === c.name ? "border-bone bg-bone text-ink" : "hairline text-bone hover:border-bone/50"
                }`}
              >
                {c.name} / {c.code}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* the sheet */}
      <div className="shell mt-14 md:mt-20">
        <div className="border hairline bg-charcoal/60 p-3 sm:p-5 md:p-8">
          <div className="mb-4 flex justify-between text-champagne/70">
            <span className="meta">AK — 400 TX</span>
            <span className="meta">Arun KC / Issue 01</span>
          </div>
          <motion.ul layout className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
            <AnimatePresence mode="popLayout">
              {items.map((f, i) => {
                const n = contactSheet.indexOf(f);
                return (
                  <motion.li
                    layout
                    key={f.src.src}
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <div className="mb-1.5 flex items-center justify-between text-champagne/70">
                      <span className="meta tabular-nums">▸ {String(n + 1).padStart(2, "0")}A</span>
                      <span className="meta hidden sm:inline">
                        {f.category} / {f.code}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => open(items, i)}
                      data-cursor="View"
                      aria-label={`Open ${f.category} ${f.code}: ${f.caption}`}
                      className="group relative block aspect-[4/5] w-full overflow-hidden bg-ink"
                    >
                      <Image
                        src={f.src}
                        alt={f.alt}
                        fill
                        sizes="(min-width:1024px) 22vw, (min-width:640px) 30vw, 46vw"
                        placeholder="blur"
                        className="object-cover grayscale transition-[transform,filter] duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105 group-hover:grayscale-0"
                      />
                      <span className="absolute inset-0 border border-bone/0 transition-colors duration-500 group-hover:border-bone/60" />
                      {f.pick && (
                        <span
                          aria-hidden
                          className="pointer-events-none absolute left-[8%] top-[6%] h-[86%] w-[84%] -rotate-3 rounded-[50%] border-2 border-champagne/80"
                        />
                      )}
                    </button>
                    <p className="meta mt-2 truncate text-bone/55">
                      {f.caption}
                      {f.mood ? " · Mood" : ""}
                    </p>
                  </motion.li>
                );
              })}
            </AnimatePresence>
          </motion.ul>
          <div className="mt-5 flex justify-between text-champagne/60">
            <span className="meta">Circled — editor’s picks</span>
            <span className="meta">Click a frame to enlarge</span>
          </div>
        </div>
      </div>
    </section>
  );
}
