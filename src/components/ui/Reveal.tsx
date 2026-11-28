"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import { createElement, type ElementType, type ReactNode } from "react";

const EASE = [0.16, 1, 0.3, 1] as const;

// motion components must be created once, not on every render
const motionCache = new Map<ElementType, ElementType>();
function getMotion(tag: ElementType): ElementType {
  let c = motionCache.get(tag);
  if (!c) {
    c = motion.create(tag as "div") as unknown as ElementType;
    motionCache.set(tag, c);
  }
  return c;
}

/**
 * Masked line-by-line headline reveal. Pass `lines` as an array to control the
 * exact editorial line breaks.
 */
export function RevealLines({
  lines,
  as = "h2",
  className = "",
  lineClassName = "",
  delay = 0,
  stagger = 0.09,
  once = true,
  animate,
}: {
  lines: ReactNode[];
  as?: ElementType;
  className?: string;
  lineClassName?: string | ((i: number) => string);
  delay?: number;
  stagger?: number;
  once?: boolean;
  /** when provided, animation is driven by this flag instead of viewport */
  animate?: boolean;
}) {
  const reduce = useReducedMotion();
  const container: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: stagger, delayChildren: delay } },
  };
  const line: Variants = {
    hidden: { y: reduce ? 0 : "108%", opacity: reduce ? 0 : 1 },
    show: { y: "0%", opacity: 1, transition: { duration: 1.1, ease: EASE } },
  };

  const driven = animate !== undefined;

  return createElement(
    getMotion(as),
    {
      className,
      variants: container,
      initial: "hidden",
      ...(driven
        ? { animate: animate ? "show" : "hidden" }
        : { whileInView: "show", viewport: { once, margin: "0px 0px -12% 0px" } }),
    },
    lines.map((l, i) => (
      <span key={i} className="block overflow-hidden pb-[0.06em] -mb-[0.06em]">
        <motion.span
          variants={line}
          className={`block will-change-transform ${typeof lineClassName === "function" ? lineClassName(i) : lineClassName}`}
        >
          {l}
        </motion.span>
      </span>
    )),
  );
}

/** Simple fade-up for paragraphs and metadata */
export function FadeUp({
  children,
  className = "",
  delay = 0,
  as = "div",
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  as?: ElementType;
}) {
  const reduce = useReducedMotion();
  return createElement(
    getMotion(as),
    {
      className,
      initial: { opacity: 0, y: reduce ? 0 : 24 },
      whileInView: { opacity: 1, y: 0 },
      viewport: { once: true, margin: "0px 0px -10% 0px" },
      transition: { duration: 1, ease: EASE, delay },
    },
    children,
  );
}

/** Thin rule that draws itself in */
export function Rule({ className = "", vertical = false, delay = 0 }: { className?: string; vertical?: boolean; delay?: number }) {
  return (
    <motion.span
      aria-hidden
      className={`block bg-current ${vertical ? "w-px" : "h-px"} ${className}`}
      style={{ transformOrigin: vertical ? "top" : "left" }}
      initial={{ scaleX: vertical ? 1 : 0, scaleY: vertical ? 0 : 1 }}
      whileInView={{ scaleX: 1, scaleY: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 1.4, ease: [0.76, 0, 0.24, 1], delay }}
    />
  );
}
