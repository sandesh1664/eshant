"use client";

import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import { useRef } from "react";

import { useSmoothScroll } from "@/components/providers/SmoothScroll";
import { SocialIcons } from "@/components/ui/Social";
import { Connect } from "./Connect";
import { bookingActions, site, whatsapp, whatsappLink } from "@/lib/content";
import { photos } from "@/lib/images";

export function FinalCover() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollTo } = useSmoothScroll();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });
  const nameY = useTransform(scrollYProgress, [0, 1], reduce ? ["0%", "0%"] : ["40%", "0%"]);
  const figY = useTransform(scrollYProgress, [0, 1], reduce ? ["0%", "0%"] : ["14%", "0%"]);

  return (
    <section id="contact" ref={ref} aria-labelledby="contact-title" className="relative overflow-hidden bg-ink text-bone">
      <div
        aria-hidden
        className="absolute inset-0"
        style={{ background: "radial-gradient(50% 60% at 50% 45%, rgba(243,240,234,0.09) 0%, rgba(8,8,8,0) 70%)" }}
      />

      <div className="relative min-h-[100svh] pt-24 md:pt-28">
        <div className="shell relative z-30 grid grid-cols-2 gap-4 border-t hairline pt-3 md:grid-cols-4">
          <p className="meta">{site.issue} — Back Cover</p>
          <p className="meta hidden text-ash md:block">Bookings open</p>
          <p className="meta hidden text-ash md:block">{site.brand}</p>
          <p className="meta text-right">
            {site.location} · {site.country}
          </p>
        </div>

        <motion.h2
          id="contact-title"
          className="display relative z-10 mt-[8vh] whitespace-nowrap text-center text-[19vw] uppercase leading-[0.8] tracking-[-0.05em] md:mt-[6vh] md:text-[17vw]"
          style={{ y: nameY }}
        >
          Arun <span className="serif font-light italic normal-case text-champagne">KC</span>
        </motion.h2>

        <motion.div
          className="absolute bottom-0 left-1/2 z-20 h-[62svh] w-[120vw] -translate-x-1/2 sm:w-[90vw] md:h-[76svh] md:w-[60vw] lg:w-[46vw]"
          style={{ y: figY }}
        >
          <Image
            src={photos.coverLinenCut.src}
            alt={photos.coverLinenCut.alt}
            fill
            sizes="(min-width:1024px) 46vw, 100vw"
            quality={90}
            className="object-contain object-bottom"
          />
          <div aria-hidden className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-ink via-ink/80 to-transparent" />
        </motion.div>

        <div className="shell absolute inset-x-0 bottom-0 z-30 pb-8">
          <p className="meta mb-2 text-center text-champagne">{site.brand}</p>
          <p className="meta text-center text-ash">
            {site.location} · {site.country}
          </p>
        </div>
      </div>

      {/* booking actions */}
      <div className="shell relative z-30 pb-10">
        <ul className="grid border-t hairline md:grid-cols-3">
          {bookingActions.map((a, i) => (
            <li key={a.label} className={`border-b hairline md:border-b-0 ${i > 0 ? "md:border-l" : ""}`}>
              <a
                href={whatsappLink(a.message)}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative flex h-full flex-col justify-between gap-10 overflow-hidden px-1 py-8 md:min-h-[300px] md:px-8 md:py-10"
              >
                <span
                  aria-hidden
                  className="absolute inset-0 origin-bottom scale-y-0 bg-bone transition-transform duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:scale-y-100 group-focus-visible:scale-y-100"
                />
                <span className="relative flex items-center justify-between transition-colors duration-500 group-hover:text-ink group-focus-visible:text-ink">
                  <span className="meta">0{i + 1}</span>
                  <ArrowUpRight
                    size={22}
                    strokeWidth={1}
                    className="transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:rotate-45"
                    aria-hidden
                  />
                </span>
                <span className="relative transition-colors duration-500 group-hover:text-ink group-focus-visible:text-ink">
                  <span className="display block text-[clamp(2.4rem,11vw,4rem)] uppercase leading-[0.85] md:text-[3.2vw]">{a.label}</span>
                  <span className="meta mt-4 block text-ash transition-colors duration-500 group-hover:text-ink/60">
                    {a.note} — via WhatsApp
                  </span>
                </span>
              </a>
            </li>
          ))}
        </ul>

        <Connect />

        <div className="mt-10 flex flex-col items-start justify-between gap-6 border-t hairline pt-8 md:flex-row md:items-end">
          <div>
            <p className="meta text-ash">Direct — WhatsApp</p>
            <a
              href={whatsappLink("Hello Arun, I found you through your website.")}
              target="_blank"
              rel="noopener noreferrer"
              className="display link-underline mt-3 inline-block text-[clamp(2rem,4.4vw,4rem)] leading-none"
              aria-label={`Message Arun on WhatsApp at ${whatsapp.display}`}
            >
              {whatsapp.local}
            </a>
            <p className="meta mt-3 text-ash">{whatsapp.display}</p>
          </div>
          <button onClick={() => scrollTo(0)} className="meta group inline-flex items-center gap-3 text-bone" aria-label="Back to the cover">
            <span className="link-underline">Back to cover</span>
            <span className="grid h-10 w-10 place-items-center rounded-full border hairline transition-colors group-hover:border-champagne group-hover:text-champagne">
              <ArrowUp size={14} strokeWidth={1.25} />
            </span>
          </button>
        </div>
      </div>

      <footer className="shell relative z-30 border-t hairline pb-[calc(5.5rem+env(safe-area-inset-bottom))] pt-6 text-ash md:pb-8 md:pr-28">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-6">
            <p className="meta">© {new Date().getFullYear()} Arun KC — All rights reserved</p>
            <p className="meta hidden 2xl:block">Luxury Editorial × Cinema × Fashion × Performance × Human</p>
          </div>
          <div className="flex items-center gap-4">
            <p className="meta hidden sm:block">Follow</p>
            <span aria-hidden className="hidden h-px w-8 bg-current opacity-30 sm:block" />
            <SocialIcons variant="footer" className="-ml-3 !flex-nowrap sm:ml-0" label="Arun KC social profiles" />
          </div>
        </div>
      </footer>
    </section>
  );
}
