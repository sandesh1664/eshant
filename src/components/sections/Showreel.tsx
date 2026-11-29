"use client";

import Image from "next/image";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { Pause, Play, Volume2, VolumeX } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { Rule } from "@/components/ui/Reveal";
import { showreel, site, whatsappLink } from "@/lib/content";
import { photos } from "@/lib/images";

function Player({ src }: { src: string }) {
  const video = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const v = video.current;
    if (!v) return;
    const onTime = () => setProgress(v.duration ? v.currentTime / v.duration : 0);
    const onPlay = () => setPlaying(true);
    const onPause = () => setPlaying(false);
    v.addEventListener("timeupdate", onTime);
    v.addEventListener("play", onPlay);
    v.addEventListener("pause", onPause);
    return () => {
      v.removeEventListener("timeupdate", onTime);
      v.removeEventListener("play", onPlay);
      v.removeEventListener("pause", onPause);
    };
  }, []);

  const toggle = () => {
    const v = video.current;
    if (!v) return;
    if (v.paused) void v.play();
    else v.pause();
  };

  return (
    <div className="relative h-full w-full bg-ink">
      <video
        ref={video}
        src={src}
        poster={photos.prayerBw.src.src}
        playsInline
        autoPlay
        muted={muted}
        preload="metadata"
        onClick={toggle}
        className="h-full w-full object-cover"
      />
      <div className="absolute inset-x-0 bottom-0 flex items-center gap-4 bg-gradient-to-t from-ink/80 to-transparent p-4 md:p-6">
        <button onClick={toggle} aria-label={playing ? "Pause showreel" : "Play showreel"} className="grid h-10 w-10 place-items-center rounded-full border border-bone/40 hover:border-champagne">
          {playing ? <Pause size={16} strokeWidth={1.25} /> : <Play size={16} strokeWidth={1.25} />}
        </button>
        <div
          role="slider"
          aria-label="Seek"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(progress * 100)}
          tabIndex={0}
          className="relative h-px flex-1 cursor-pointer bg-bone/25"
          onClick={(e) => {
            const v = video.current;
            if (!v || !v.duration) return;
            const r = e.currentTarget.getBoundingClientRect();
            v.currentTime = ((e.clientX - r.left) / r.width) * v.duration;
          }}
          onKeyDown={(e) => {
            const v = video.current;
            if (!v) return;
            if (e.key === "ArrowRight") v.currentTime = Math.min(v.duration, v.currentTime + 5);
            if (e.key === "ArrowLeft") v.currentTime = Math.max(0, v.currentTime - 5);
          }}
        >
          <span className="absolute inset-y-[-1px] left-0 bg-champagne" style={{ width: `${progress * 100}%` }} />
        </div>
        <button onClick={() => setMuted((m) => !m)} aria-label={muted ? "Unmute" : "Mute"} className="grid h-10 w-10 place-items-center">
          {muted ? <VolumeX size={16} strokeWidth={1.25} /> : <Volume2 size={16} strokeWidth={1.25} />}
        </button>
      </div>
    </div>
  );
}

export function Showreel() {
  const ref = useRef<HTMLDivElement>(null);
  const [started, setStarted] = useState(false);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "center center"] });
  const inset = useTransform(scrollYProgress, [0, 1], ["12%", "0%"]);
  const clipPath = useTransform(inset, (v) => `inset(${v} ${v} ${v} ${v})`);

  return (
    <section id="reel" aria-labelledby="reel-title" className="relative bg-ink pb-28 pt-28 text-bone md:pb-40 md:pt-40">
      <div className="shell mb-12 flex items-center justify-between gap-6">
        <p className="meta text-champagne">
          {site.name} / {showreel.title}
        </p>
        <Rule className="flex-1 text-bone/15" />
        <p className="meta text-ash">P. 52</p>
      </div>

      <div className="shell mb-10 flex flex-wrap items-end justify-between gap-6">
        <h2 id="reel-title" className="display text-[clamp(3rem,8vw,8rem)] uppercase">
          Showreel <span className="serif font-light normal-case italic text-champagne">001</span>
        </h2>
        <p className="meta text-ash">{showreel.duration}</p>
      </div>

      <div ref={ref} className="shell">
        <motion.div className="relative aspect-[4/5] overflow-hidden bg-charcoal sm:aspect-video" style={{ clipPath }}>
          {showreel.src && started ? (
            <Player src={showreel.src} />
          ) : (
            <>
              <Image src={photos.prayerBw.src} alt="" fill sizes="100vw" placeholder="blur" className="object-cover opacity-35" style={{ objectPosition: "60% 30%" }} />
              {/* letterbox */}
              <div aria-hidden className="absolute inset-x-0 top-0 h-[9%] bg-ink" />
              <div aria-hidden className="absolute inset-x-0 bottom-0 h-[9%] bg-ink" />

              <div className="absolute inset-x-0 top-[9%] flex justify-between p-4 md:p-6">
                <span className="meta text-bone/70">Reel 001 — Performance</span>
                {!showreel.src && <span className="meta border border-champagne/60 px-2 py-1 text-champagne">Video placeholder</span>}
              </div>

              <div className="absolute inset-0 grid place-items-center">
                <button
                  type="button"
                  onClick={() => setStarted(true)}
                  data-cursor="Play"
                  aria-label={showreel.src ? "Play showreel" : "Showreel coming soon — video placeholder"}
                  className="group relative grid h-40 w-40 place-items-center rounded-full border border-bone/30 transition-[border-color,transform] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-105 hover:border-champagne md:h-56 md:w-56"
                >
                  <span className="display text-4xl uppercase tracking-[0.02em] md:text-6xl">Play</span>
                  <span aria-hidden className="absolute inset-3 rounded-full border border-bone/10" />
                </button>
              </div>

              <div className="absolute inset-x-0 bottom-[9%] flex justify-between p-4 md:p-6">
                <span className="meta text-bone/70">{showreel.duration}</span>
                <span className="meta tabular-nums text-bone/70">00:00 / 01:30</span>
              </div>

              <AnimatePresence>
                {!showreel.src && started && (
                  <motion.div
                    role="status"
                    className="absolute inset-0 flex flex-col items-center justify-center gap-6 bg-ink/90 p-6 text-center"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    <p className="meta text-champagne">Placeholder — client video pending</p>
                    <p className="serif max-w-[22ch] text-[clamp(1.8rem,4vw,3.4rem)] font-light italic leading-[1.05]">
                      Showreel 001 is in the edit.
                    </p>
                    <div className="flex flex-wrap justify-center gap-6">
                      <a
                        href={whatsappLink("Hello Arun, could you share your showreel?")}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="meta link-underline text-bone"
                      >
                        Request the reel via WhatsApp →
                      </a>
                      <button onClick={() => setStarted(false)} className="meta link-underline text-ash">
                        Close
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </>
          )}
        </motion.div>
      </div>
    </section>
  );
}
