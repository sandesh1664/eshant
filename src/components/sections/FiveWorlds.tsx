"use client";

import Image from "next/image";
import { motion, useMotionValueEvent, useScroll, useTransform, type MotionValue } from "framer-motion";
import { useEffect, useRef, useState } from "react";

import { site } from "@/lib/content";
import { moods, photos } from "@/lib/images";

const WORLDS = [
  { no: "01", key: "Screen", role: "Actor" },
  { no: "02", key: "Frame", role: "Model" },
  { no: "03", key: "Body", role: "Fitness" },
  { no: "04", key: "Fight", role: "Martial Artist" },
  { no: "05", key: "Craft", role: "Specialty Coffee" },
];

function useIsDesktop() {
  const [is, setIs] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const update = () => setIs(mq.matches && !window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  return is;
}

/** Parallax drift of panel contents as the track moves past */
function useDrift(progress: MotionValue<number>, i: number, amount = 14) {
  const n = WORLDS.length - 1;
  return useTransform(progress, [(i - 1) / n, i / n, (i + 1) / n], [`${-amount}%`, "0%", `${amount}%`]);
}

function PanelShell({
  children,
  className = "",
  label,
}: {
  children: React.ReactNode;
  className?: string;
  label: string;
}) {
  return (
    <article
      aria-label={label}
      className={`relative flex min-h-[100svh] w-full shrink-0 overflow-hidden lg:h-[100svh] lg:min-h-0 lg:w-screen ${className}`}
    >
      {children}
    </article>
  );
}

function PanelHead({ no, k, role, dark = true }: { no: string; k: string; role: string; dark?: boolean }) {
  return (
    <div className={`shell absolute inset-x-0 top-24 z-20 flex items-center justify-between md:top-28 ${dark ? "text-bone" : "text-ink"}`}>
      <p className="meta">
        {no} — {k} / {role}
      </p>
      <p className={`meta ${dark ? "text-ash" : "text-ink/50"}`}>The Five Worlds</p>
    </div>
  );
}

/* 01 — SCREEN */
function Screen({ progress }: { progress: MotionValue<number> }) {
  const x = useDrift(progress, 0, 6);
  return (
    <PanelShell label="01 Screen — Actor" className="items-center bg-ink text-bone">
      <PanelHead no="01" k="Screen" role="Actor" />
      <div className="shell relative z-10 w-full pb-16 pt-40 lg:py-0">
        <div className="relative mx-auto w-full lg:w-[70vw]">
          <div className="mb-3 flex justify-between text-ash">
            <span className="meta">Sc. 01 — Tk. 03</span>
            <span className="meta tabular-nums">TC 01:00:24:07</span>
          </div>
          <div className="relative aspect-[4/5] overflow-hidden bg-charcoal sm:aspect-[2.39/1]">
            <motion.div className="absolute inset-y-0 -left-[8%] -right-[8%]" style={{ x }}>
              <Image
                src={photos.prayerBw.src}
                alt={photos.prayerBw.alt}
                fill
                sizes="(min-width: 1024px) 80vw, 100vw"
                placeholder="blur"
                className="object-cover"
                style={{ objectPosition: "60% 30%" }}
              />
            </motion.div>
            <div aria-hidden className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(8,8,8,0.65)_100%)]" />
          </div>
          <div className="mt-3 hidden justify-between text-ash sm:flex">
            <span className="meta">2.39 : 1 — Monochrome</span>
            <span className="meta">Performance</span>
          </div>
          <h3 className="display outline-text pointer-events-none absolute -bottom-[0.2em] left-[-0.04em] text-[clamp(5rem,16vw,15rem)] uppercase text-bone sm:-bottom-[0.32em]">
            Screen
          </h3>
        </div>
        <p className="mt-24 max-w-[38ch] text-sm leading-relaxed text-ash sm:mt-28 lg:absolute lg:bottom-[-4.5rem] lg:right-[var(--gutter)] lg:mt-0 lg:text-right">
          <span className="text-bone">Actor.</span> Stillness, intention and presence — performance built for the camera.
        </p>
      </div>
    </PanelShell>
  );
}

/* 02 — FRAME */
function Frame({ progress }: { progress: MotionValue<number> }) {
  const y = useDrift(progress, 1, 8);
  return (
    <PanelShell label="02 Frame — Model" className="items-center bg-bone text-ink">
      <PanelHead no="02" k="Frame" role="Model" dark={false} />
      <div className="shell relative z-10 grid w-full grid-cols-12 items-center gap-6 pb-16 pt-40 lg:py-0">
        <h3 className="display col-span-12 text-[clamp(5rem,17vw,17rem)] uppercase leading-[0.78] lg:col-span-7">
          Fra
          <br />
          <span className="serif font-light italic normal-case">me</span>
        </h3>
        <div className="col-span-10 col-start-2 sm:col-span-6 sm:col-start-4 lg:col-span-3 lg:col-start-9">
          <div className="crop-marks text-ink/60">
            <div className="relative aspect-[3/4] overflow-hidden bg-ink/5">
              <motion.div className="absolute inset-x-0 -bottom-[10%] -top-[10%]" style={{ y }}>
                <Image
                  src={photos.abudhabiBw.src}
                  alt={photos.abudhabiBw.alt}
                  fill
                  sizes="(min-width: 1024px) 26vw, 60vw"
                  placeholder="blur"
                  className="object-cover"
                  style={{ objectPosition: "55% 30%" }}
                />
              </motion.div>
            </div>
          </div>
          <div className="mt-5 flex items-baseline justify-between">
            <p className="meta">Model</p>
            <p className="meta text-ink/55">{site.height}</p>
          </div>
          <p className="meta mt-2 text-ink/55">{site.categories}</p>
        </div>
      </div>
    </PanelShell>
  );
}

/* 03 — BODY */
function Body({ progress }: { progress: MotionValue<number> }) {
  const x = useDrift(progress, 2, 8);
  return (
    <PanelShell label="03 Body — Fitness" className="items-end bg-charcoal text-bone">
      <motion.div className="absolute inset-y-0 -left-[10%] -right-[10%]" style={{ x }}>
        <Image src={moods.barbell.src} alt={moods.barbell.alt} fill sizes="(min-width:1024px) 120vw, 200vw" placeholder="blur" className="object-cover opacity-60" />
      </motion.div>
      <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/30 to-charcoal/60" />
      <PanelHead no="03" k="Body" role="Fitness" />
      <div className="shell relative z-10 w-full pb-14 lg:pb-16">
        <h3 className="text-[clamp(6rem,27vw,27rem)] font-black uppercase leading-[0.75] tracking-[-0.07em]">Body</h3>
        <div className="mt-6 flex flex-col justify-between gap-3 border-t hairline pt-4 sm:flex-row">
          <p className="meta">Fitness Trainer — Strength / Conditioning / Performance</p>
          <p className="meta text-ash">Pl. — {moods.barbell.caption} · Mood plate</p>
        </div>
      </div>
    </PanelShell>
  );
}

/* 04 — FIGHT */
function Fight({ progress }: { progress: MotionValue<number> }) {
  const x = useDrift(progress, 3, 10);
  return (
    <PanelShell label="04 Fight — Martial Artist" className="items-center bg-ink text-bone">
      <div
        className="absolute inset-0 overflow-hidden"
        style={{ clipPath: "polygon(38% 0, 100% 0, 100% 100%, 12% 100%)" }}
      >
        <motion.div className="absolute inset-y-0 -left-[10%] -right-[10%]" style={{ x }}>
          <Image src={moods.dojang.src} alt={moods.dojang.alt} fill sizes="100vw" placeholder="blur" className="object-cover opacity-80" />
        </motion.div>
      </div>
      <PanelHead no="04" k="Fight" role="Martial Artist" />
      <div className="shell relative z-10 w-full">
        <h3 className="display origin-left -rotate-[8deg] text-[clamp(5.5rem,20vw,20rem)] uppercase leading-[0.8] text-bone mix-blend-difference">
          Fight
        </h3>
        <div className="mt-10 inline-flex -rotate-[8deg] origin-left items-center gap-4 bg-bone px-5 py-3 text-ink md:mt-14">
          <span className="display text-3xl md:text-5xl">2nd Dan</span>
          <span className="meta">Taekwondo</span>
        </div>
      </div>
      <p className="meta shell absolute right-0 top-[45%] z-10 hidden text-ash vertical lg:block">Discipline · Control · Respect</p>
    </PanelShell>
  );
}

/* 05 — CRAFT */
function Craft({ progress }: { progress: MotionValue<number> }) {
  const y = useDrift(progress, 4, 8);
  return (
    <PanelShell label="05 Craft — Specialty Coffee" className="items-center bg-espresso text-bone">
      <div aria-hidden className="absolute inset-0 bg-[radial-gradient(60%_60%_at_30%_50%,rgba(180,154,114,0.18),transparent_70%)]" />
      <PanelHead no="05" k="Craft" role="Specialty Coffee" />
      <div className="shell relative z-10 grid w-full grid-cols-12 items-center gap-6 pb-16 pt-40 lg:py-0">
        <div className="col-span-12 sm:col-span-8 sm:col-start-3 lg:col-span-4 lg:col-start-2">
          <div className="relative aspect-[4/5] overflow-hidden rounded-t-full">
            <motion.div className="absolute inset-x-0 -bottom-[10%] -top-[10%]" style={{ y }}>
              <Image src={moods.espresso.src} alt={moods.espresso.alt} fill sizes="(min-width:1024px) 34vw, 80vw" placeholder="blur" className="object-cover" style={{ objectPosition: "70% 50%" }} />
            </motion.div>
          </div>
          <p className="meta mt-4 text-champagne/80">Pl. — Espresso · Mood plate</p>
        </div>
        <div className="col-span-12 lg:col-span-6 lg:col-start-7">
          <h3 className="serif text-[clamp(5rem,15vw,14rem)] font-light italic leading-[0.8] tracking-[-0.04em] text-champagne">
            Craft
          </h3>
          <p className="meta mt-6">Professional Barista — Specialty Coffee</p>
          <p className="mt-4 max-w-[40ch] text-sm leading-relaxed text-bone/60">
            Espresso, V60 and the sensory detail of a perfect cup — served with genuine hospitality.
          </p>
        </div>
      </div>
    </PanelShell>
  );
}

export function FiveWorlds() {
  const ref = useRef<HTMLElement>(null);
  const isDesktop = useIsDesktop();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, [0, 1], ["0vw", `-${(WORLDS.length - 1) * 100}vw`]);
  const [active, setActive] = useState(0);

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    setActive(Math.min(WORLDS.length - 1, Math.max(0, Math.round(v * (WORLDS.length - 1)))));
  });

  const lightPanel = active === 1;

  return (
    <section
      id="disciplines"
      ref={ref}
      aria-label="The Five Worlds — disciplines"
      className="relative bg-ink"
      style={{ height: isDesktop ? `${WORLDS.length * 100}vh` : undefined }}
    >
      <div className={isDesktop ? "sticky top-0 h-[100svh] overflow-hidden" : ""}>
        <motion.div className="flex flex-col lg:h-full lg:flex-row" style={{ x: isDesktop ? x : 0 }}>
          <Screen progress={scrollYProgress} />
          <Frame progress={scrollYProgress} />
          <Body progress={scrollYProgress} />
          <Fight progress={scrollYProgress} />
          <Craft progress={scrollYProgress} />
        </motion.div>

        {/* desktop index */}
        {isDesktop && (
          <div
            className={`shell pointer-events-none absolute inset-x-0 bottom-6 z-30 flex items-center gap-6 transition-colors duration-700 ${
              lightPanel ? "text-ink" : "text-bone"
            }`}
          >
            <span className="meta tabular-nums">
              {WORLDS[active].no} / 05
            </span>
            <span className="relative h-px w-40 bg-current/20">
              <motion.span className="absolute inset-0 origin-left bg-current" style={{ scaleX: scrollYProgress }} />
            </span>
            <ul className="flex gap-5">
              {WORLDS.map((w, i) => (
                <li key={w.key} className={`meta transition-opacity duration-500 ${i === active ? "opacity-100" : "opacity-35"}`}>
                  {w.key}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}
