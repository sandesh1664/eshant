"use client";

import { motion, useScroll, useSpring } from "framer-motion";
import { useRef } from "react";

import { Caption, EditorialImage } from "@/components/ui/EditorialImage";
import { FadeUp, RevealLines, Rule } from "@/components/ui/Reveal";
import { chapters, whatsappLink } from "@/lib/content";
import { moods, photos, type Photo } from "@/lib/images";

const IMG: Record<(typeof chapters)[number]["image"], Photo> = {
  belt: moods.belt,
  espresso: moods.espresso,
  kettlebell: moods.kettlebell,
  abudhabi: photos.abudhabiBw,
  prayer: photos.prayerBw,
};

export function Experience() {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 60%"] });
  const line = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  return (
    <section id="experience" aria-labelledby="experience-title" className="relative bg-charcoal pb-28 pt-28 text-bone md:pb-40 md:pt-40">
      <div className="shell mb-14 flex items-center justify-between gap-6 md:mb-20">
        <p className="meta text-champagne">The Journey — Experience</p>
        <Rule className="flex-1 text-bone/15" />
        <p className="meta text-ash">P. 36</p>
      </div>

      <div className="shell grid grid-cols-12 items-end gap-6">
        <RevealLines
          as="h2"
          className="display col-span-12 text-[clamp(3.6rem,10vw,10rem)] uppercase lg:col-span-8"
          lines={[
            <span key="1" id="experience-title">Five</span>,
            <span key="2" className="pl-[10vw]">
              <span className="serif font-light normal-case italic text-champagne">chapters</span>
            </span>,
          ]}
        />
        <FadeUp className="col-span-12 lg:col-span-4">
          <p className="max-w-[40ch] text-sm leading-relaxed text-ash">
            Not a CV — a sequence of practices. Each chapter is a discipline Arun has made his own, told in the order they shaped him.
          </p>
        </FadeUp>
      </div>

      <ol ref={ref} className="shell relative mt-20 md:mt-28">
        {/* spine */}
        <span aria-hidden className="absolute bottom-0 left-[calc(var(--gutter)+0.5rem)] top-0 w-px bg-bone/10 md:left-1/2">
          <motion.span className="absolute inset-0 origin-top bg-champagne" style={{ scaleY: line }} />
        </span>

        {chapters.map((c, i) => {
          const flip = i % 2 === 1;
          return (
            <li key={c.numeral} className="relative grid grid-cols-1 gap-8 pb-20 pl-10 md:grid-cols-2 md:gap-0 md:pb-32 md:pl-0">
              {/* node */}
              <span aria-hidden className="absolute left-[0.5rem] top-[1.1rem] h-2 w-2 -translate-x-1/2 rotate-45 border border-champagne bg-charcoal md:left-1/2" />

              <div className={`md:px-[4vw] ${flip ? "md:order-2" : "md:text-right"}`}>
                <FadeUp>
                  <p className="display text-[clamp(5rem,12vw,11rem)] leading-[0.8] text-bone/90">{c.year ?? c.numeral}</p>
                  <p className="meta mt-4 text-champagne">
                    {c.discipline}
                    {c.place ? ` — ${c.place}` : ""}
                  </p>
                </FadeUp>
              </div>

              <div className={`md:px-[4vw] ${flip ? "md:order-1 md:text-right" : ""}`}>
                <FadeUp delay={0.08}>
                  <h3 className="serif text-[clamp(2rem,3.4vw,3.2rem)] font-light italic leading-none">{c.title}</h3>
                  <p className={`mt-4 max-w-[42ch] text-sm leading-relaxed text-ash ${flip ? "md:ml-auto" : ""}`}>{c.text}</p>
                </FadeUp>
                <figure className={`mt-8 w-40 sm:w-48 ${flip ? "md:ml-auto" : ""}`}>
                  <EditorialImage photo={IMG[c.image]} ratio="4/5" sizes="200px" parallax={6} hover="none" />
                  <figcaption className="mt-2 text-bone/45">
                    <Caption no={`CH. ${c.numeral}`} text={c.title.replace("The ", "")} mood={IMG[c.image].mood} />
                  </figcaption>
                </figure>
              </div>
            </li>
          );
        })}
      </ol>

      <div className="shell">
        <FadeUp className="flex flex-col justify-between gap-4 border-t hairline pt-6 sm:flex-row sm:items-center">
          <p className="meta text-ash">Full credits, venues and dates available on request</p>
          <a
            href={whatsappLink("Hello Arun, could you share your full credits and experience?")}
            target="_blank"
            rel="noopener noreferrer"
            className="meta link-underline self-start text-bone sm:self-auto"
          >
            Request full résumé →
          </a>
        </FadeUp>
      </div>
    </section>
  );
}
