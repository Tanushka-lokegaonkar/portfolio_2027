"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { HERO_CONTENT } from "@/data/hero";
import { MOTION_EASE } from "@/lib/motion";

/**
 * Center name display paired with a small circular holographic portrait clear of Earth and the astronaut.
 */
export function HeroIdentity() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.18, ease: MOTION_EASE }}
      className="relative z-20 mt-4 flex flex-wrap items-center justify-center gap-3 px-4 min-[375px]:mt-5 min-[375px]:gap-3.5 sm:mt-8 sm:gap-5 md:mt-10"
    >
      {/* Circular holographic portrait */}
      <div className="relative h-11 w-11 shrink-0 rounded-full p-[2px] min-[375px]:h-12 min-[375px]:w-12 sm:h-14 sm:w-14 md:h-16 md:w-16">
        {/* Outer holographic aura */}
        <div
          aria-hidden="true"
          className="absolute -inset-1 rounded-full bg-gradient-to-tr from-[#CEB7FF]/55 via-[#7DE8FF]/35 to-[#CEB7FF]/55 blur-[5px]"
        />
        <div className="relative h-full w-full overflow-hidden rounded-full border border-hero-lavender/85 bg-[#120b28] shadow-[inset_0_0_12px_rgba(125,232,255,0.35)]">
          <Image
            src="/images/profile/DSC_2371.jpg"
            alt={HERO_CONTENT.portraitAlt}
            fill
            sizes="(min-width: 768px) 64px, (min-width: 640px) 56px, 48px"
            className="object-cover object-top brightness-105 contrast-105"
          />
          {/* Subtle holographic cyan/violet tint & scanline sheen */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-full bg-gradient-to-b from-[#7DE8FF]/20 via-transparent to-[#CEB7FF]/25 mix-blend-screen"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-full opacity-25"
            style={{
              backgroundImage:
                "repeating-linear-gradient(to bottom, rgba(206,183,255,0.35) 0px, rgba(206,183,255,0.35) 1px, transparent 1px, transparent 4px)",
            }}
          />
        </div>
      </div>

      {/* Center prominent name */}
      <p className="font-hero-display text-hero-outline text-center text-[1.28rem] leading-none font-bold tracking-[0.06em] uppercase min-[375px]:text-[1.48rem] min-[420px]:text-[1.65rem] sm:text-[2.1rem] sm:tracking-[0.07em] md:text-[2.45rem]">
        {HERO_CONTENT.nameHeading}
      </p>
    </motion.div>
  );
}

