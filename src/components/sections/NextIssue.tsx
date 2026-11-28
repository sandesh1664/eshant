"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

import { RevealLines, Rule } from "@/components/ui/Reveal";
import { nextIssue } from "@/lib/content";

export function NextIssue() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const yearX = useTransform(scrollYProgress, [0, 1], reduce ? ["0%", "0%"] : ["12%", "-12%"]);

  return (
    <section ref={ref} aria-labelledby="next-title" className="relative overflow-hidden bg-[#fbfaf7] pb-24 pt-28 text-ink md:pb-32 md:pt-40">
      <div className="shell mb-14 flex items-center justify-between gap-6 md:mb-16">
        <p className="meta">Coming Next</p>
        <Rule className="flex-1 text-ink/15" />
        <p className="meta text-ink/55">P. 58</p>
      </div>

      <div className="shell relative">
        <RevealLines
          as="h2"
          className="display text-[clamp(6rem,30vw,32rem)] uppercase leading-[0.76]"
          lines={[<span key="1" id="next-title">Next</span>]}
        />
        <motion.p
          className="display mt-2 whitespace-nowrap text-right text-[clamp(2.4rem,9vw,9rem)] uppercase leading-none"
          style={{ x: yearX }}
        >
          Issue <span className="serif font-light italic text-champagne">/</span> 2027
        </motion.p>
      </div>

      <div className="shell mt-20 grid grid-cols-12 gap-6 md:mt-28">
        <p className="meta col-span-12 text-ink/55 md:col-span-3">
          Future creative categories
          <br />
          In development
        </p>
        <ul className="col-span-12 border-t hairline-light md:col-span-9">
          {nextIssue.map((c, i) => (
            <motion.li
              key={c}
              className="group flex items-baseline justify-between gap-4 overflow-hidden border-b hairline-light py-3 md:py-4"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "0px 0px -10% 0px" }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: i * 0.05 }}
            >
              <span className="meta w-10 text-ink/45">{String(i + 1).padStart(2, "0")}</span>
              <span className="display flex-1 text-[clamp(2.6rem,7vw,6.5rem)] uppercase leading-[0.9] transition-[transform,color] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-4 group-hover:text-champagne">
                {c}
              </span>
              <span className="meta text-ink/45 opacity-100 transition-opacity duration-500 md:opacity-0 md:group-hover:opacity-100">
                2027
              </span>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
