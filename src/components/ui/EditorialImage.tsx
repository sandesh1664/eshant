"use client";

import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

import type { Photo } from "@/lib/images";

type Props = {
  photo: Photo;
  /** CSS aspect ratio for the frame, e.g. "3/4". Omit to fill parent (parent needs size). */
  ratio?: string;
  sizes: string;
  className?: string;
  imgClassName?: string;
  /** parallax travel in percent of frame height */
  parallax?: number;
  priority?: boolean;
  /** reveal direction of the clip-path wipe */
  from?: "bottom" | "top" | "left" | "right";
  /** hover: slow zoom + optional grayscale → colour */
  hover?: "zoom" | "color" | "none";
  objectPosition?: string;
  onClick?: () => void;
  cursorLabel?: string;
  quality?: number;
  /** static crop zoom (e.g. 1.35 for a tighter close-up) */
  zoom?: number;
};

const clipFrom = {
  bottom: "inset(100% 0% 0% 0%)",
  top: "inset(0% 0% 100% 0%)",
  left: "inset(0% 100% 0% 0%)",
  right: "inset(0% 0% 0% 100%)",
};

/**
 * Cinematic image: clip-path wipe reveal on enter, subtle scroll parallax,
 * optional hover treatment. Uses next/image for responsive, optimised delivery.
 */
export function EditorialImage({
  photo,
  ratio,
  sizes,
  className = "",
  imgClassName = "",
  parallax = 8,
  priority,
  from = "bottom",
  hover = "zoom",
  objectPosition = "50% 50%",
  onClick,
  cursorLabel,
  quality,
  zoom = 1,
}: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [`-${parallax}%`, `${parallax}%`]);

  const Wrapper = onClick ? motion.button : motion.div;

  return (
    <Wrapper
      ref={ref as never}
      type={onClick ? "button" : undefined}
      onClick={onClick}
      aria-label={onClick ? `Open image: ${photo.caption}` : undefined}
      data-cursor={cursorLabel ?? (onClick ? "View" : undefined)}
      className={`group relative block w-full overflow-hidden bg-charcoal text-left ${className}`}
      style={ratio ? { aspectRatio: ratio } : undefined}
      initial={reduce ? { opacity: 0 } : { clipPath: clipFrom[from] }}
      whileInView={reduce ? { opacity: 1 } : { clipPath: "inset(0% 0% 0% 0%)" }}
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      transition={{ duration: 1.4, ease: [0.76, 0, 0.24, 1] }}
    >
      <motion.div
        className="absolute inset-x-0"
        style={{
          top: `-${parallax}%`,
          bottom: `-${parallax}%`,
          y: reduce ? 0 : y,
        }}
      >
        <motion.div
          className="relative h-full w-full"
          initial={reduce ? undefined : { scale: 1.18 }}
          whileInView={reduce ? undefined : { scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 2, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="absolute inset-0" style={zoom !== 1 ? { transform: `scale(${zoom})`, transformOrigin: objectPosition } : undefined}>
          <Image
            src={photo.src}
            alt={photo.alt}
            fill
            sizes={sizes}
            priority={priority}
            quality={quality}
            placeholder="blur"
            className={`object-cover transition-[transform,filter] duration-[1600ms] ease-[cubic-bezier(0.16,1,0.3,1)] ${
              hover === "zoom" ? "group-hover:scale-[1.045]" : ""
            } ${hover === "color" ? "grayscale group-hover:scale-[1.035] group-hover:grayscale-0" : ""} ${imgClassName}`}
            style={{ objectPosition }}
          />
          </div>
        </motion.div>
      </motion.div>
    </Wrapper>
  );
}

/** Tiny editorial caption under/next to plates */
export function Caption({
  no,
  text,
  mood,
  className = "",
}: {
  no: string;
  text: string;
  mood?: boolean;
  className?: string;
}) {
  return (
    <p className={`meta flex flex-wrap items-baseline gap-x-3 gap-y-1 ${className}`}>
      <span className="opacity-100">{no}</span>
      <span className="h-px w-6 translate-y-[-0.25em] bg-current opacity-40" aria-hidden />
      <span className="opacity-70">{text}</span>
      {mood && <span className="opacity-45">· Mood plate</span>}
    </p>
  );
}
