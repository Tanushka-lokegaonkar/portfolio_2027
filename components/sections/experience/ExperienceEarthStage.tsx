"use client";

import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { EXPERIENCE_CONTENT, type ExperienceItem } from "@/data/experience";
import { MOTION_EASE } from "@/lib/motion";

interface ExperienceEarthStageProps {
  activeInternship: ExperienceItem;
  isDetailsOpen: boolean;
  onToggleDetails: () => void;
  onPrevSlide: () => void;
  onNextSlide: () => void;
}

function ExperienceAstronaut({ reducedMotion }: { reducedMotion: boolean }) {
  return (
    <motion.div
      animate={
        reducedMotion
          ? undefined
          : {
              y: [0, -3, 0],
              rotate: [-0.8, 1, -0.8],
            }
      }
      transition={
        reducedMotion
          ? undefined
          : {
              duration: 5.2,
              repeat: Infinity,
              ease: "easeInOut",
            }
      }
    >
      <Image
        src="/images/experience/experience-astronaut.png"
        alt={EXPERIENCE_CONTENT.astronautAlt}
        width={201}
        height={250}
        className="h-auto w-full drop-shadow-[0_6px_14px_rgba(8,15,40,0.65)] select-none"
      />
    </motion.div>
  );
}

/**
 * Work Experience stage: left/right arrow carousel controls, clickable Earth dome,
 * celebrating astronaut, "CLICK TO OPEN" prompt, and corner-bracketed internship details panel.
 *
 * Mobile/tablet (< lg) places the open panel cleanly below the header and keeps the
 * astronaut anchored to Earth's upper curved surface below the panel.
 * Desktop (lg+) preserves the approved Figma overlay composition.
 */
export function ExperienceEarthStage({
  activeInternship,
  isDetailsOpen,
  onToggleDetails,
  onPrevSlide,
  onNextSlide,
}: ExperienceEarthStageProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());

  return (
    <div className="relative z-10 flex w-full flex-1 flex-col items-center justify-start lg:justify-end">
      {/* Left carousel arrow (minimum 44x44px touch target) */}
      <motion.button
        type="button"
        onClick={onPrevSlide}
        aria-label="Previous internship"
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.94 }}
        className="absolute top-[35%] left-1 z-30 flex min-h-11 min-w-11 -translate-y-1/2 cursor-pointer items-center justify-center border-0 bg-transparent p-2 transition-[filter] duration-200 hover:drop-shadow-[0_0_14px_rgba(206,183,255,0.85)] focus-visible:rounded-md min-[375px]:left-1.5 min-[375px]:top-[36%] sm:top-[38%] sm:left-6 md:left-10 lg:top-1/2"
      >
        <Image
          src="/images/experience/arrow-left.svg"
          alt=""
          width={53}
          height={105}
          aria-hidden="true"
          className="h-auto w-5 select-none min-[375px]:w-6 sm:w-9 md:w-[48px]"
        />
      </motion.button>

      {/* Right carousel arrow (minimum 44x44px touch target) */}
      <motion.button
        type="button"
        onClick={onNextSlide}
        aria-label="Next internship"
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.94 }}
        className="absolute top-[35%] right-1 z-30 flex min-h-11 min-w-11 -translate-y-1/2 cursor-pointer items-center justify-center border-0 bg-transparent p-2 transition-[filter] duration-200 hover:drop-shadow-[0_0_14px_rgba(206,183,255,0.85)] focus-visible:rounded-md min-[375px]:right-1.5 min-[375px]:top-[36%] sm:top-[38%] sm:right-6 md:right-10 lg:top-1/2"
      >
        <Image
          src="/images/experience/arrow-right.svg"
          alt=""
          width={53}
          height={105}
          aria-hidden="true"
          className="h-auto w-5 select-none min-[375px]:w-6 sm:w-9 md:w-[48px]"
        />
      </motion.button>

      {/* Open state: Internship details panel (in-flow below header on < lg; over Earth on lg+) */}
      {isDetailsOpen && (
        <div className="pointer-events-none relative z-30 mt-3 -mb-5 flex w-full justify-center px-13 min-[375px]:mt-4 min-[375px]:px-14 sm:px-20 lg:pointer-events-none lg:absolute lg:inset-x-0 lg:bottom-[12%] lg:my-0 lg:px-4">
          <motion.div
            role="region"
            aria-label={`${activeInternship.company} internship details`}
            initial={{ opacity: 0, y: 10, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.35, ease: MOTION_EASE }}
            className="pointer-events-auto relative w-full max-w-[540px] lg:w-[680px] lg:max-w-[84vw]"
          >
            {/* Desktop only: Astronaut seated centrally on the panel's top edge */}
            <div className="pointer-events-none absolute bottom-full left-1/2 z-20 mb-[1px] hidden w-[82px] -translate-x-1/2 lg:block">
              <ExperienceAstronaut reducedMotion={prefersReducedMotion} />
            </div>

            {/* Top-left decorative corner bracket */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-1.5 -left-1.5 z-20 h-7 w-8 overflow-hidden sm:-top-2.5 sm:-left-2.5 sm:h-9 sm:w-10"
            >
              <Image
                src="/images/hero/corner-brackets.svg"
                alt=""
                width={884}
                height={367}
                className="h-[180px] w-[434px] max-w-none select-none sm:h-[224px] sm:w-[540px]"
              />
            </div>

            {/* Bottom-right decorative corner bracket */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-1.5 -bottom-1.5 z-20 h-7 w-8 overflow-hidden sm:-right-2.5 sm:-bottom-2.5 sm:h-9 sm:w-10"
            >
              <Image
                src="/images/hero/corner-brackets.svg"
                alt=""
                width={884}
                height={367}
                className="absolute right-0 bottom-0 h-[180px] w-[434px] max-w-none select-none sm:h-[224px] sm:w-[540px]"
              />
            </div>

            {/* Futuristic dark-blue translucent glass details panel */}
            <div className="relative border border-hero-lavender/45 bg-[#0d1536]/75 px-4 py-3 text-center shadow-[0_8px_24px_rgba(6,10,28,0.4)] backdrop-blur-md min-[375px]:px-5 min-[375px]:py-3.5 sm:px-7 sm:py-4 lg:px-8 lg:py-4.5">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeInternship.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.22, ease: MOTION_EASE }}
                  className="flex flex-col items-center"
                >
                  {/* Company, role, and optional project tag */}
                  <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2">
                    <span className="rounded-full border border-hero-lavender/45 bg-[#CEB7FF]/14 px-3 py-0.5 font-sans text-[11px] font-medium text-[#EDE5FF] sm:px-3.5 sm:text-xs">
                      {`${activeInternship.company} · ${activeInternship.role}`}
                    </span>
                    {activeInternship.project && (
                      <span className="rounded-full border border-[#7DE8FF]/45 bg-[#38BDF8]/12 px-2.5 py-0.5 font-sans text-[11px] font-medium text-[#BDF4FF] sm:px-3 sm:text-xs">
                        {`Project: ${activeInternship.project}`}
                      </span>
                    )}
                  </div>

                  {/* Internship description */}
                  <p className="mt-2 font-sans text-xs leading-[1.55] font-normal text-white/95 min-[375px]:text-[13px] sm:mt-2.5 sm:text-sm md:text-[15px]">
                    {activeInternship.description}
                  </p>

                  {/* Key contribution when distinct from description */}
                  {activeInternship.keyContribution && (
                    <p className="mt-1.5 font-sans text-[11.5px] leading-relaxed font-medium text-[#E5DBFF] min-[375px]:text-xs md:text-[13.5px]">
                      {activeInternship.keyContribution}
                    </p>
                  )}

                  {/* Technology and skills */}
                  <ul
                    aria-label="Key skills"
                    className="mt-2.5 flex flex-wrap items-center justify-center gap-1.5 sm:mt-3 sm:gap-2"
                  >
                    {activeInternship.skills.map((skill) => (
                      <li
                        key={skill}
                        className="rounded-full border border-[#CEB7FF]/35 bg-[#182148]/65 px-2.5 py-0.5 font-sans text-[10.5px] font-medium text-[#EDE5FF] sm:text-xs"
                      >
                        {skill}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      )}

      {/* Bottom-center Earth & Astronaut stage */}
      <div className="pointer-events-none relative z-10 mt-auto flex w-full justify-center lg:absolute lg:inset-x-0 lg:-bottom-[5px] lg:mt-0">
        <div className="relative -mb-[5px] flex w-[168vw] max-w-[1680px] flex-col items-center min-[375px]:w-[162vw] sm:w-[134vw] md:w-[116vw] lg:mb-0 lg:w-[102vw]">
          <motion.div
            animate={prefersReducedMotion ? undefined : { y: [0, -4, 0] }}
            transition={
              prefersReducedMotion
                ? undefined
                : {
                    duration: 8,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }
            }
            className="relative w-full"
          >
            {/* Astronaut anchored on Earth's upper curve (hidden on desktop only when overlay panel is open) */}
            <div
              className={`pointer-events-none absolute bottom-[52.2%] left-[50.46%] z-20 w-[8.5%] max-w-[96px] min-w-[46px] -translate-x-1/2 sm:w-[7.5%] md:w-[6.8%] lg:w-[6.2%] lg:min-w-[66px] ${
                isDetailsOpen ? "lg:hidden" : ""
              }`}
            >
              <ExperienceAstronaut reducedMotion={prefersReducedMotion} />
            </div>

            {/* Clickable Earth dome */}
            <button
              type="button"
              onClick={onToggleDetails}
              aria-expanded={isDetailsOpen}
              aria-label={
                isDetailsOpen
                  ? `Close details for ${activeInternship.company}`
                  : `Open details for ${activeInternship.company}`
              }
              style={{
                clipPath: "ellipse(41.5% 83% at 50.46% 121.69%)",
              }}
              className="group pointer-events-auto relative block w-full cursor-pointer border-0 bg-transparent p-0 text-left focus-visible:outline-none"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-0 opacity-85 transition-opacity duration-300 group-hover:opacity-100"
                style={{
                  background:
                    "radial-gradient(40.8% 81.6% at 50.46% 121.69%, rgba(56, 224, 247, 0.55) 88%, rgba(34, 211, 238, 0.22) 95%, transparent 100%)",
                  filter: "blur(12px)",
                }}
              />

              <div
                className="relative z-10 w-full"
                style={{
                  filter: "drop-shadow(0 0 18px rgba(56, 224, 247, 0.45))",
                }}
              >
                <Image
                  src="/images/hero/earth.png"
                  alt={EXPERIENCE_CONTENT.earthAlt}
                  width={1728}
                  height={862}
                  sizes="(min-width: 1024px) 102vw, (min-width: 768px) 116vw, (min-width: 640px) 134vw, 168vw"
                  style={{
                    maskImage:
                      "radial-gradient(37.78% 75.72% at 50.46% 121.69%, #000 99.3%, transparent 100%)",
                    WebkitMaskImage:
                      "radial-gradient(37.78% 75.72% at 50.46% 121.69%, #000 99.3%, transparent 100%)",
                  }}
                  className="h-auto w-full select-none"
                />
              </div>
            </button>
          </motion.div>

          {/* Closed ("CLICK TO OPEN") prompt centered on Earth */}
          {!isDetailsOpen && (
            <div className="pointer-events-none absolute inset-x-0 bottom-[42px] z-30 flex justify-center px-4 min-[375px]:bottom-[50px] sm:bottom-[15%] lg:bottom-[16%]">
              <motion.button
                type="button"
                onClick={onToggleDetails}
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.28, ease: MOTION_EASE }}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                className="pointer-events-auto relative cursor-pointer px-6 py-2.5 text-center sm:px-9 sm:py-4"
              >
                <span
                  aria-hidden="true"
                  className="absolute top-0 left-0 h-5 w-5 border-t-2 border-l-2 border-[#EDE5FF] shadow-[-2px_-2px_10px_rgba(206,183,255,0.45)] sm:h-7 sm:w-7"
                />
                <span
                  aria-hidden="true"
                  className="absolute right-0 bottom-0 h-5 w-5 border-r-2 border-b-2 border-[#EDE5FF] shadow-[2px_2px_10px_rgba(206,183,255,0.45)] sm:h-7 sm:w-7"
                />
                <span className="font-hero-display text-hero-open-prompt block text-sm leading-[1.12] font-bold tracking-[0.08em] uppercase min-[375px]:text-base sm:text-xl md:text-2xl">
                  {EXPERIENCE_CONTENT.clickToOpenTop}
                  <br />
                  {EXPERIENCE_CONTENT.clickToOpenBottom}
                </span>
              </motion.button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
