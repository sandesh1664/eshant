"use client";

import { animate, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

import { FadeUp, Rule } from "@/components/ui/Reveal";
import { stats, type Stat } from "@/lib/content";

function Count({ stat }: { stat: Stat }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -15% 0px" });
  const reduce = useReducedMotion();
  const [val, setVal] = useState(stat.count !== undefined && !reduce ? "0" : stat.value);

  useEffect(() => {
    if (!inView || stat.count === undefined || reduce) return;
    const c = animate(0, stat.count, {
      duration: 2,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setVal(`${Math.round(v)}${stat.suffix ?? ""}`),
    });
    return () => c.stop();
  }, [inView, stat, reduce]);

  return (
    <span ref={ref} className="tabular-nums">
      {val}
    </span>
  );
}

export function Proof() {
  const pending = stats.some((s) => !s.verified);
  return (
    <section aria-labelledby="proof-title" className="relative bg-bone pb-24 pt-28 text-ink md:pb-32 md:pt-40">
      <div className="shell mb-14 flex items-center justify-between gap-6 md:mb-20">
        <p className="meta">Proof — In Numbers</p>
        <Rule className="flex-1 text-ink/15" />
        <p className="meta text-ink/55">P. 42</p>
      </div>

      <h2 id="proof-title" className="sr-only">
        Proof and achievements
      </h2>

      <dl className="shell grid grid-cols-1 border-t hairline-light md:grid-cols-2">
        {stats.map((s, i) => (
          <div
            key={s.label}
            className={`group relative flex flex-col justify-between gap-8 border-b hairline-light py-10 md:min-h-[46vh] md:py-14 ${
              i % 2 === 0 ? "md:border-r md:pr-10" : "md:pl-10"
            }`}
          >
            <dt className="meta flex items-center justify-between text-ink/60">
              <span>
                {String(i + 1).padStart(2, "0")} — {s.label}
              </span>
              {!s.verified && <span aria-label="pending confirmation">*</span>}
            </dt>
            <dd
              className={`display uppercase leading-[0.8] ${
                s.count === undefined ? "text-[clamp(4.5rem,11vw,10rem)]" : "text-[clamp(6rem,16vw,15rem)]"
              } ${i === 3 ? "text-champagne" : ""}`}
            >
              {s.count === undefined ? (
                <>
                  2<span className="serif align-top text-[0.4em] font-light normal-case italic">nd</span> Dan
                </>
              ) : (
                <Count stat={s} />
              )}
            </dd>
          </div>
        ))}
      </dl>

      {pending && (
        <FadeUp className="shell mt-6">
          <p className="meta text-ink/45">* Figures as supplied — final wording pending client confirmation.</p>
        </FadeUp>
      )}
    </section>
  );
}
