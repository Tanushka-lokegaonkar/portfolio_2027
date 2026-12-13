"use client";

import { motion } from "framer-motion";
import { SKILLS_CONTENT } from "@/data/skills";
import { MOTION_EASE } from "@/lib/motion";

/**
 * Top-center "MY SKILLS" heading framed by hollow horizontal bars and supporting subheading.
 */
export function SkillsHeader() {
  return (
    <motion.header
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.55, ease: MOTION_EASE }}
      className="relative z-20 mx-auto flex w-full max-w-[820px] flex-col items-center px-4 pt-[72px] min-[375px]:pt-16 sm:px-8 sm:pt-14 md:pt-16"
    >
      {/* Top hollow horizontal bar */}
      <span
        aria-hidden="true"
        className="mb-1.5 h-2 w-[172px] border border-hero-lavender/75 shadow-[0_0_10px_rgba(206,183,255,0.3)] min-[375px]:w-[188px] sm:mb-2 sm:h-2.5 sm:w-[225px] md:w-[255px]"
      />

      {/* Main section heading */}
      <h2 className="font-hero-display text-hero-outline text-center text-[1.45rem] leading-[1.08] font-bold tracking-[0.05em] whitespace-nowrap uppercase min-[375px]:text-[1.65rem] sm:text-[2.15rem] sm:tracking-[0.06em] md:text-[2.45rem] lg:text-[2.65rem]">
        {SKILLS_CONTENT.heading}
      </h2>

      {/* Bottom hollow horizontal bar */}
      <span
        aria-hidden="true"
        className="mt-1.5 h-2 w-[172px] border border-hero-lavender/75 shadow-[0_0_10px_rgba(206,183,255,0.3)] min-[375px]:w-[188px] sm:mt-2 sm:h-2.5 sm:w-[225px] md:w-[255px]"
      />

      {/* Condensed supporting subheading */}
      <p className="font-hero-condensed mt-4 text-center text-[15px] font-bold tracking-[0.04em] text-white uppercase drop-shadow-[0_2px_10px_rgba(8,6,24,0.65)] min-[375px]:mt-5 min-[375px]:text-lg sm:mt-8 sm:text-2xl md:mt-9 md:text-[1.65rem]">
        {SKILLS_CONTENT.subheading}
      </p>
    </motion.header>
  );
}
