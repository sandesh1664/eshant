"use client";

import { Caption, EditorialImage } from "@/components/ui/EditorialImage";
import { FadeUp, RevealLines, Rule } from "@/components/ui/Reveal";
import { bio, site } from "@/lib/content";
import { photos } from "@/lib/images";

export function CoverStory() {
  return (
    <section id="identity" aria-labelledby="cover-story-title" className="relative bg-ink pb-28 pt-28 text-bone md:pb-40 md:pt-44">
      <div className="shell">
        <div className="mb-14 flex items-center justify-between gap-6 md:mb-20">
          <p className="meta text-champagne">Cover Story</p>
          <Rule className="flex-1 text-bone/15" />
          <p className="meta text-ash">P. 02</p>
        </div>

        <h2 id="cover-story-title" className="sr-only">
          One person. Many disciplines. One standard.
        </h2>
        <RevealLines
          as="div"
          className="display text-[clamp(2.6rem,10vw,11rem)] uppercase"
          lines={[
            <span key="a">One Person.</span>,
            <span key="b" className="block pl-[4vw] md:pl-[14vw]">
              <span className="serif font-light normal-case italic tracking-[-0.03em] text-champagne">Many</span> Disciplines.
            </span>,
            <span key="c" className="block pl-[2vw] md:pl-[6vw]">
              One Standard.
            </span>,
          ]}
        />
      </div>

      <div className="shell mt-20 grid grid-cols-12 gap-x-4 gap-y-12 md:mt-32 md:gap-x-6">
        <div className="col-span-12 hidden md:col-span-2 md:block">
          <p className="meta vertical rotate-180 text-ash">
            The Profile — {site.location}, {site.country}
          </p>
        </div>

        <figure className="col-span-10 col-start-2 md:col-span-4 md:col-start-3">
          <EditorialImage photo={photos.prayerBw} ratio="4/5" sizes="(min-width: 768px) 34vw, 84vw" parallax={10} hover="none" />
          <figcaption className="mt-4 text-ash">
            <Caption no="PL. 01" text={photos.prayerBw.caption} />
          </figcaption>
        </figure>

        <div className="col-span-12 flex flex-col justify-end md:col-span-5 md:col-start-8">
          <FadeUp>
            <p className="serif text-[clamp(1.7rem,2.7vw,2.6rem)] font-light leading-[1.12] text-bone">
              <span className="display float-left mr-3 mt-1 text-[4.6em] leading-[0.72] text-champagne">A</span>
              {bio.lead.slice(1)}
            </p>
          </FadeUp>
          <FadeUp delay={0.1}>
            <p className="mt-8 max-w-[52ch] text-[0.95rem] leading-[1.75] text-ash">{bio.body}</p>
          </FadeUp>
          <FadeUp delay={0.2} className="mt-10 grid grid-cols-2 gap-6 border-t hairline pt-6">
            <div>
              <p className="meta text-ash">Base</p>
              <p className="mt-2 text-sm text-bone">
                {site.location}, {site.country}
              </p>
            </div>
            <div>
              <p className="meta text-ash">Rank</p>
              <p className="mt-2 text-sm text-bone">2nd Dan — Taekwondo</p>
            </div>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}
