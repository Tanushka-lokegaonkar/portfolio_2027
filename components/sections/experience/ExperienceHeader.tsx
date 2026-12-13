"use client";

import { AnimatePresence, motion } from "framer-motion";
import { EXPERIENCE_CONTENT, type ExperienceItem } from "@/data/experience";
import { MOTION_EASE } from "@/lib/motion";

interface ExperienceHeaderProps {
  activeInternship: ExperienceItem;
  totalCount: number;
}

/**
 * Top-center "MY WORK EXPERIENCE" heading framed by hollow horizontal bars,
 * followed by the active internship company, role, and 01 / 03 slide counter.
 */
export function ExperienceHeader({
  activeInternship,
  totalCount,
}: ExperienceHeaderProps) {
  const formattedTotal = String(totalCount).padStart(2, "0");

  return (
    <motion.header
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.55, ease: MOTION_EASE }}
      className="relative z-20 mx-auto flex w-full max-w-[900px] flex-col items-center px-4 pt-13 min-[375px]:pt-14 sm:px-8 sm:pt-14 md:pt-16"
    >
      {/* Top hollow horizontal bar */}
      <span
        aria-hidden="true"
        className="mb-1.5 h-2 w-[210px] border border-hero-lavender/75 shadow-[0_0_10px_rgba(206,183,255,0.3)] min-[375px]:w-[240px] sm:mb-2 sm:h-2.5 sm:w-[280px] md:w-[360px]"
      />

      {/* Main section heading */}
      <h2 className="font-hero-display text-hero-outline text-center text-[1.35rem] leading-[1.08] font-bold tracking-[0.05em] whitespace-nowrap uppercase min-[375px]:text-[1.52rem] sm:text-[2rem] sm:tracking-[0.06em] md:text-[2.45rem] lg:text-[2.65rem]">
        {EXPERIENCE_CONTENT.heading}
      </h2>

      {/* Bottom hollow horizontal bar */}
      <span
        aria-hidden="true"
        className="mt-1.5 h-2 w-[210px] border border-hero-lavender/75 shadow-[0_0_10px_rgba(206,183,255,0.3)] min-[375px]:w-[240px] sm:mt-2 sm:h-2.5 sm:w-[280px] md:w-[360px]"
      />

      {/* Active internship title, role, and slide indicator */}
      <div className="mt-3.5 flex min-h-[3.5rem] w-full max-w-[740px] flex-col items-center justify-center px-6 sm:mt-6 sm:min-h-[4.25rem] sm:px-10 md:mt-8 md:min-h-[4.75rem]">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeInternship.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: MOTION_EASE }}
            className="flex flex-col items-center text-center"
          >
            <p className="font-hero-condensed text-lg leading-tight font-bold tracking-[0.04em] text-white uppercase drop-shadow-[0_2px_10px_rgba(8,6,24,0.75)] min-[375px]:text-xl sm:text-2xl md:text-[1.95rem]">
              {`INTERNSHIP ${activeInternship.slideNumber} – ${activeInternship.companyShort}`}
            </p>
            <div className="mt-1 flex flex-wrap items-center justify-center gap-2 sm:mt-1.5 sm:gap-3">
              <p className="font-hero-condensed text-sm font-bold tracking-[0.06em] text-[#EDE5FF] uppercase drop-shadow-[0_2px_8px_rgba(8,6,24,0.7)] min-[375px]:text-base md:text-xl">
                {activeInternship.role}
              </p>
              <span
                aria-label={`Slide ${activeInternship.slideNumber} of ${formattedTotal}`}
                className="rounded-full border border-hero-lavender/50 bg-[#0d1536]/65 px-2 py-0.5 font-mono text-[11px] font-medium tracking-wider text-hero-lavender backdrop-blur-sm sm:px-2.5 sm:text-xs"
              >
                {`${activeInternship.slideNumber} / ${formattedTotal}`}
              </span>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </motion.header>
  );
}
