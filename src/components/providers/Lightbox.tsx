"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";

import type { Photo } from "@/lib/images";
import { useSmoothScroll } from "./SmoothScroll";

export type LightboxItem = Photo & { category?: string; code?: string };

type Ctx = { open: (items: LightboxItem[], index: number) => void };
const LightboxContext = createContext<Ctx>({ open: () => {} });
export const useLightbox = () => useContext(LightboxContext);

export function LightboxProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<LightboxItem[]>([]);
  const [index, setIndex] = useState(-1);
  const [dir, setDir] = useState(1);
  const { stop, start } = useSmoothScroll();
  const closeRef = useRef<HTMLButtonElement>(null);
  const returnFocus = useRef<HTMLElement | null>(null);

  const isOpen = index >= 0;

  const open = useCallback((list: LightboxItem[], i: number) => {
    returnFocus.current = document.activeElement as HTMLElement;
    setItems(list);
    setDir(1);
    setIndex(i);
  }, []);

  const close = useCallback(() => {
    setIndex(-1);
    returnFocus.current?.focus?.();
  }, []);

  const go = useCallback(
    (d: number) => {
      setDir(d);
      setIndex((i) => (i + d + items.length) % items.length);
    },
    [items.length],
  );

  useEffect(() => {
    if (!isOpen) return;
    stop();
    document.documentElement.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
      start();
    };
  }, [isOpen, close, go, stop, start]);

  const item = isOpen ? items[index] : null;

  return (
    <LightboxContext.Provider value={{ open }}>
      {children}
      <AnimatePresence>
        {item && (
          <motion.div
            key="lightbox"
            role="dialog"
            aria-modal="true"
            aria-label="Image viewer"
            className="fixed inset-0 z-[120] flex flex-col bg-ink/[0.97] text-bone"
            initial={{ clipPath: "inset(100% 0 0 0)" }}
            animate={{ clipPath: "inset(0% 0 0 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
          >
            <div className="shell flex items-center justify-between border-b hairline py-4">
              <p className="meta text-ash">
                {item.category ? `${item.category} / ${item.code}` : "Plate"} —{" "}
                <span className="text-bone">
                  {String(index + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
                </span>
              </p>
              <button
                ref={closeRef}
                onClick={close}
                className="meta group flex items-center gap-3 text-bone"
                aria-label="Close image viewer"
              >
                <span className="hidden sm:inline">Close</span>
                <span className="grid h-10 w-10 place-items-center rounded-full border hairline transition-colors group-hover:border-champagne group-hover:text-champagne">
                  <X size={16} strokeWidth={1.25} />
                </span>
              </button>
            </div>

            <div className="relative flex-1 overflow-hidden">
              <AnimatePresence initial={false} custom={dir} mode="popLayout">
                <motion.div
                  key={index}
                  custom={dir}
                  className="absolute inset-0 p-4 sm:p-10"
                  initial={{ opacity: 0, x: dir * 80 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: dir * -80 }}
                  transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                  drag="x"
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.25}
                  onDragEnd={(_, info) => {
                    if (info.offset.x < -80) go(1);
                    else if (info.offset.x > 80) go(-1);
                  }}
                >
                  <div className="relative h-full w-full">
                    <Image
                      src={item.src}
                      alt={item.alt}
                      fill
                      sizes="100vw"
                      quality={90}
                      className="pointer-events-none object-contain"
                      priority
                    />
                  </div>
                </motion.div>
              </AnimatePresence>

              {items.length > 1 && (
                <>
                  <button
                    onClick={() => go(-1)}
                    aria-label="Previous image"
                    className="absolute left-3 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full border hairline bg-ink/40 transition-colors hover:border-champagne hover:text-champagne sm:left-8"
                  >
                    <ArrowLeft size={18} strokeWidth={1.25} />
                  </button>
                  <button
                    onClick={() => go(1)}
                    aria-label="Next image"
                    className="absolute right-3 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full border hairline bg-ink/40 transition-colors hover:border-champagne hover:text-champagne sm:right-8"
                  >
                    <ArrowRight size={18} strokeWidth={1.25} />
                  </button>
                </>
              )}
            </div>

            <div className="shell flex flex-col gap-1 border-t hairline py-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="serif text-xl italic text-bone sm:text-2xl">{item.caption}</p>
              <p className="meta text-ash">
                {item.mood ? "Mood plate — client photography to follow" : "Arun KC — Issue 01"}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </LightboxContext.Provider>
  );
}
