"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

import { SocialGlyph } from "@/components/ui/Social";
import { externalLinkProps, socialLinks, whatsappContact } from "@/lib/social";

/** Editorial social index — "Connect With Me". Lives inside the final cover. */
export function Connect() {
  return (
    <div id="connect" className="scroll-mt-24 pt-20 md:pt-28" aria-labelledby="connect-title">
      <div className="grid grid-cols-12 items-end gap-x-6 gap-y-8">
        <div className="col-span-12 lg:col-span-7">
          <p className="meta text-champagne">Social — 05 Channels</p>
          <h3 id="connect-title" className="display mt-5 text-[clamp(3.2rem,11vw,7.5rem)] uppercase lg:text-[clamp(3rem,7vw,7.5rem)]">
            <span className="block">Connect</span>
            <span className="serif block whitespace-nowrap pl-[0.9em] font-light normal-case italic text-champagne">with me</span>
          </h3>
        </div>
        <div className="col-span-12 flex flex-col items-start gap-5 lg:col-span-5 lg:items-end lg:text-right">
          <p className="max-w-[38ch] text-sm leading-relaxed text-ash">
            Behind the scenes, training, coffee and new work — follow the journey or reach out directly.
          </p>
          <a
            href={whatsappContact.url}
            {...externalLinkProps}
            aria-label={whatsappContact.ariaLabel}
            className="group relative inline-flex min-h-12 items-center gap-3 overflow-hidden rounded-full border border-champagne/60 px-6 text-bone transition-colors duration-500 hover:text-ink focus-visible:text-ink"
          >
            <span
              aria-hidden
              className="absolute inset-0 origin-left scale-x-0 bg-champagne transition-transform duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:scale-x-100 group-focus-visible:scale-x-100"
            />
            <SocialGlyph social={whatsappContact} size={15} className="relative" />
            <span className="meta relative">{whatsappContact.cta}</span>
            <ArrowUpRight size={14} strokeWidth={1.25} className="relative" aria-hidden />
          </a>
        </div>
      </div>

      <ul className="mt-12 border-t hairline md:mt-16" aria-label="Social profiles">
        {socialLinks.map((s, i) => (
          <motion.li
            key={s.id}
            className="border-b hairline"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "0px 0px -6% 0px" }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: i * 0.06 }}
          >
            <a
              href={s.url}
              {...externalLinkProps}
              aria-label={s.ariaLabel}
              data-social={s.id}
              className="group relative grid grid-cols-[auto_1fr_auto] items-center gap-x-4 py-5 sm:gap-x-6 md:grid-cols-[3rem_auto_1fr_auto_auto] md:py-6"
            >
              <span className="meta hidden text-ash md:block">{String(i + 1).padStart(2, "0")}</span>

              <span className="grid h-12 w-12 place-items-center rounded-full border border-bone/20 text-bone transition-[background-color,border-color,color] duration-500 group-hover:border-champagne group-hover:bg-champagne group-hover:text-ink group-focus-visible:border-champagne group-focus-visible:bg-champagne group-focus-visible:text-ink">
                <SocialGlyph social={s} size={17} />
              </span>

              <span className="min-w-0">
                <span className="display block text-[clamp(1.9rem,4.6vw,4rem)] leading-none transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-2">
                  {s.label}
                </span>
                <span className="meta mt-2 block truncate text-ash md:hidden">{s.cta}</span>
              </span>

              <span className="meta hidden text-ash md:block">{s.handle}</span>

              <span className="flex items-center gap-3">
                <span className="meta hidden text-bone/80 transition-colors duration-500 group-hover:text-champagne md:inline">
                  {s.cta}
                </span>
                <ArrowUpRight
                  size={20}
                  strokeWidth={1}
                  aria-hidden
                  className="text-bone/70 transition-[transform,color] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:rotate-45 group-hover:text-champagne"
                />
              </span>

              {/* champagne hairline sweep */}
              <span
                aria-hidden
                className="absolute bottom-[-1px] left-0 h-px w-full origin-left scale-x-0 bg-champagne transition-transform duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:scale-x-100"
              />
            </a>
          </motion.li>
        ))}
      </ul>
    </div>
  );
}
