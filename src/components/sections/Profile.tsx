"use client";

import { motion } from "framer-motion";

import { Caption, EditorialImage } from "@/components/ui/EditorialImage";
import { FadeUp, RevealLines } from "@/components/ui/Reveal";
import { profileDisciplines, site } from "@/lib/content";
import { photos } from "@/lib/images";

/** Two-page magazine spread on paper stock. */
export function Profile() {
  return (
    <section aria-labelledby="profile-title" className="relative bg-bone text-ink">
      <div className="grid lg:grid-cols-2">
        {/* LEFT PAGE */}
        <div className="relative border-b hairline-light lg:border-b-0 lg:border-r">
          <div className="relative h-[86svh] min-h-[560px] lg:sticky lg:top-0 lg:h-[100svh]">
            <EditorialImage
              photo={photos.linen}
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="!absolute inset-0 h-full"
              parallax={6}
              hover="none"
              objectPosition="50% 20%"
              from="left"
            />
            <div className="pointer-events-none absolute inset-0 flex flex-col justify-between p-[var(--gutter)] text-bone mix-blend-difference">
              <div className="flex items-start justify-between">
                <p className="meta">Profile</p>
                <p className="meta vertical">Arun KC — {site.height} — {site.location}</p>
              </div>
              <div className="flex items-end justify-between">
                <Caption no="PL. 02" text={photos.linen.caption} />
                <p className="meta">04</p>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT PAGE */}
        <div className="shell relative flex flex-col justify-between gap-16 py-20 lg:min-h-[100svh] lg:py-28 lg:pl-[5vw] lg:pr-[5vw]">
          <div className="flex items-center justify-between">
            <p className="meta text-ink/60">The Editorial Profile</p>
            <p className="meta text-ink/60">Issue 01</p>
          </div>

          <div>
            <RevealLines
              as="h2"
              className="display text-[clamp(3.2rem,7vw,7.5rem)]"
              lines={[
                <span key="1" id="profile-title">The man</span>,
                <span key="2" className="serif pl-[0.6em] font-light italic">in full.</span>,
              ]}
            />
            <FadeUp className="mt-10 grid gap-8 sm:grid-cols-[1fr_auto] sm:items-end">
              <p className="max-w-[46ch] text-[0.95rem] leading-[1.75] text-ink/75">
                Six disciplines, practised with one temperament. Each informs the others — the stillness of martial arts on set,
                the patience of the coffee bar in front of a lens, the consistency of training behind every frame.
              </p>
              <figure className="w-28 sm:w-32">
                <EditorialImage photo={photos.headshotBw} ratio="3/4" sizes="140px" parallax={0} hover="none" objectPosition="50% 35%" />
                <figcaption className="mt-2 text-ink/60">
                  <Caption no="PL. 03" text="Digitals" />
                </figcaption>
              </figure>
            </FadeUp>
          </div>

          <ol className="border-t hairline-light">
            {profileDisciplines.map((d, i) => (
              <motion.li
                key={d.no}
                className="group grid grid-cols-[2.5rem_1fr] items-baseline gap-x-4 border-b hairline-light py-4 sm:grid-cols-[3rem_1fr_auto] md:py-5"
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "0px 0px -8% 0px" }}
                transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: i * 0.06 }}
              >
                <span className="meta text-ink/50">{d.no}</span>
                <span className="display text-[clamp(1.8rem,3.2vw,2.9rem)] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-3">
                  {d.title}
                </span>
                <span className="meta col-start-2 mt-1 text-ink/55 sm:col-start-3 sm:mt-0 sm:text-right">{d.note}</span>
              </motion.li>
            ))}
          </ol>

          <div className="flex items-center justify-between">
            <p className="meta text-ink/50">
              {site.location} · {site.country}
            </p>
            <p className="meta text-ink/50">05</p>
          </div>
        </div>
      </div>
    </section>
  );
}
