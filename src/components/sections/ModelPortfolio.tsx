"use client";

import { useLightbox, type LightboxItem } from "@/components/providers/Lightbox";
import { Caption, EditorialImage } from "@/components/ui/EditorialImage";
import { FadeUp, RevealLines, Rule } from "@/components/ui/Reveal";
import { site } from "@/lib/content";
import { photos } from "@/lib/images";

const frames: LightboxItem[] = [
  { ...photos.linen, category: "Frame", code: "001", caption: "Oversized portrait — linen study" },
  { ...photos.headshot, category: "Frame", code: "002", caption: "Close-up — digitals" },
  { ...photos.abudhabi, category: "Frame", code: "003", caption: "Three-quarter length — on location, Abu Dhabi" },
  { ...photos.vest, category: "Frame", code: "004", caption: "Tailoring — studio, monochrome" },
  { ...photos.prayer, category: "Frame", code: "005", caption: "Stillness — study in golden light" },
];

export function ModelPortfolio() {
  const { open } = useLightbox();
  const view = (i: number) => () => open(frames, i);

  return (
    <section id="work" aria-labelledby="frame-title" className="relative overflow-hidden bg-bone pb-28 pt-28 text-ink md:pb-40 md:pt-40">
      <div className="shell">
        <div className="mb-12 flex items-center justify-between gap-6">
          <p className="meta">Model Portfolio</p>
          <Rule className="flex-1 text-ink/15" />
          <p className="meta text-ink/55">P. 12</p>
        </div>

        <div className="grid grid-cols-12 items-end gap-x-6 gap-y-10">
          <RevealLines
            as="h2"
            className="display col-span-12 text-[clamp(4.2rem,15vw,16rem)] uppercase lg:col-span-8"
            lines={[
              <span key="1" id="frame-title" className="serif text-[0.42em] font-light normal-case italic tracking-[-0.02em]">
                the
              </span>,
              <span key="2">Frame</span>,
            ]}
          />
          <FadeUp className="col-span-12 lg:col-span-4">
            <dl className="border-t hairline-light">
              {[
                ["Height", site.height],
                ["Base", `${site.location} / ${site.country}`],
                ["Work", site.categories],
              ].map(([k, v]) => (
                <div key={k} className="flex items-baseline justify-between gap-4 border-b hairline-light py-3">
                  <dt className="meta text-ink/50">{k}</dt>
                  <dd className="meta text-right">{v}</dd>
                </div>
              ))}
            </dl>
          </FadeUp>
        </div>
      </div>

      {/* gallery */}
      <div className="shell mt-16 grid grid-cols-12 gap-x-4 gap-y-14 md:mt-24 md:gap-x-6 md:gap-y-24">
        {/* oversized portrait */}
        <figure className="col-span-12 md:col-span-7">
          <EditorialImage
            photo={frames[0]}
            ratio="4/5"
            sizes="(min-width: 768px) 58vw, 100vw"
            onClick={view(0)}
            objectPosition="50% 25%"
            priority={false}
          />
          <figcaption className="mt-4 flex justify-between text-ink/70">
            <Caption no="FR. 001" text={frames[0].caption} />
            <span className="meta hidden sm:inline">B/W</span>
          </figcaption>
        </figure>

        {/* close-up + statement */}
        <div className="col-span-12 flex flex-col justify-between gap-12 md:col-span-4 md:col-start-9">
          <FadeUp>
            <p className="serif text-[clamp(1.8rem,2.6vw,2.6rem)] font-light italic leading-[1.1]">
              “Presence is the quietest form of performance.”
            </p>
            <p className="meta mt-4 text-ink/50">Editorial note</p>
          </FadeUp>
          <figure className="w-3/4 self-end md:w-full">
            <EditorialImage
              photo={frames[1]}
              ratio="1/1"
              sizes="(min-width: 768px) 30vw, 75vw"
              onClick={view(1)}
              hover="color"
              objectPosition="50% 38%"
              zoom={1.35}
              from="top"
            />
            <figcaption className="mt-4 text-ink/70">
              <Caption no="FR. 002" text="Close-up" />
            </figcaption>
          </figure>
        </div>

        {/* vertical full length */}
        <figure className="col-span-8 md:col-span-4 md:col-start-2 md:-mt-10">
          <EditorialImage photo={frames[2]} ratio="3/4" sizes="(min-width: 768px) 34vw, 66vw" onClick={view(2)} hover="color" objectPosition="50% 30%" from="left" />
          <figcaption className="mt-4 text-ink/70">
            <Caption no="FR. 003" text="Three-quarter length" />
          </figcaption>
        </figure>

        <div className="col-span-4 flex items-end md:hidden">
          <p className="meta vertical rotate-180 text-ink/50">Commercial · Editorial · Lifestyle</p>
        </div>

        {/* tailoring landscape */}
        <figure className="col-span-12 md:col-span-6 md:col-start-7 md:mt-40">
          <EditorialImage photo={frames[3]} ratio="16/10" sizes="(min-width: 768px) 50vw, 100vw" onClick={view(3)} objectPosition="85% 30%" from="right" />
          <figcaption className="mt-4 text-ink/70">
            <Caption no="FR. 004" text={frames[3].caption} />
          </figcaption>
        </figure>

        {/* cinematic wide */}
        <figure className="col-span-12">
          <EditorialImage
            photo={frames[4]}
            ratio="21/9"
            sizes="100vw"
            onClick={view(4)}
            hover="color"
            objectPosition="55% 38%"
            className="max-md:!aspect-[4/5]"
          />
          <figcaption className="mt-4 flex flex-wrap justify-between gap-2 text-ink/70">
            <Caption no="FR. 005" text={frames[4].caption} />
            <span className="meta">Hover for colour — Click to view</span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
