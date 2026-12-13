"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";

interface StarPoint {
  id: number;
  top: string;
  left: string;
  size: number;
  duration: number;
  delay: number;
  tint: "white" | "lavender" | "cyan";
  desktopOnly?: boolean;
}

const TWINKLE_STARS: StarPoint[] = [
  { id: 1, top: "9%", left: "26%", size: 2.5, duration: 3.1, delay: 0.2, tint: "white" },
  { id: 2, top: "14%", left: "44%", size: 2, duration: 4.0, delay: 0.9, tint: "lavender", desktopOnly: true },
  { id: 3, top: "8%", left: "63%", size: 3, duration: 3.4, delay: 0.5, tint: "cyan" },
  { id: 4, top: "18%", left: "78%", size: 2, duration: 2.9, delay: 1.4, tint: "white", desktopOnly: true },
  { id: 5, top: "24%", left: "16%", size: 2.5, duration: 3.8, delay: 0.7, tint: "cyan" },
  { id: 6, top: "28%", left: "34%", size: 2, duration: 4.3, delay: 1.1, tint: "lavender", desktopOnly: true },
  { id: 7, top: "22%", left: "54%", size: 2.5, duration: 3.2, delay: 0.3, tint: "white" },
  { id: 8, top: "31%", left: "68%", size: 3, duration: 3.7, delay: 1.6, tint: "cyan", desktopOnly: true },
  { id: 9, top: "15%", left: "89%", size: 2, duration: 2.8, delay: 0.4, tint: "lavender" },
  { id: 10, top: "36%", left: "23%", size: 2, duration: 3.9, delay: 1.8, tint: "white", desktopOnly: true },
  { id: 11, top: "38%", left: "81%", size: 2.5, duration: 3.3, delay: 0.6, tint: "cyan" },
  { id: 12, top: "43%", left: "42%", size: 2, duration: 4.2, delay: 1.2, tint: "lavender", desktopOnly: true },
  { id: 13, top: "41%", left: "60%", size: 2, duration: 3.5, delay: 0.8, tint: "white" },
  { id: 14, top: "11%", left: "14%", size: 2, duration: 3.6, delay: 1.5, tint: "lavender", desktopOnly: true },
];

const TINT_CLASSES: Record<StarPoint["tint"], string> = {
  white: "bg-white shadow-[0_0_8px_rgba(255,255,255,0.85)]",
  lavender: "bg-[#CEB7FF] shadow-[0_0_8px_rgba(206,183,255,0.85)]",
  cyan: "bg-[#7DE8FF] shadow-[0_0_8px_rgba(125,232,255,0.85)]",
};

/**
 * Full-bleed galaxy scene using the supplied background artwork and gentle twinkling stars.
 */
export function HeroBackground() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden bg-hero-space"
    >
      {/* Slight top-anchored scale crops the faint white bottom border in the source PNG */}
      <div className="relative h-full w-full scale-[1.03] origin-top">
        <Image
          src="/images/hero/galaxy-background.png"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-top select-none"
        />
      </div>

      {/* Subtle atmospheric vignette for legible typography */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0b0518]/35 via-transparent to-[#090415]/40" />

      {/* Lightweight opacity-only twinkling stars, reduced on mobile and static under reduced-motion */}
      {TWINKLE_STARS.map((star) => (
        <motion.span
          key={star.id}
          className={`absolute rounded-full ${TINT_CLASSES[star.tint]} ${
            star.desktopOnly ? "hidden sm:block" : ""
          }`}
          style={{
            top: star.top,
            left: star.left,
            width: star.size,
            height: star.size,
          }}
          initial={{ opacity: prefersReducedMotion ? 0.6 : 0.25 }}
          animate={
            prefersReducedMotion
              ? { opacity: 0.6 }
              : { opacity: [0.25, 0.92, 0.3] }
          }
          transition={
            prefersReducedMotion
              ? undefined
              : {
                  duration: star.duration,
                  delay: star.delay,
                  repeat: Infinity,
                  repeatType: "reverse",
                  ease: "easeInOut",
                }
          }
        />
      ))}
    </div>
  );
}
