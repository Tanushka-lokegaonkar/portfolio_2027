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
 * Work Experience desktop stage: left/right arrow carousel controls, clickable Earth dome,
 * celebrating astronaut, "CLICK TO OPEN" prompt, and corner-bracketed internship details panel.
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
    <>
      {/* Left carousel arrow */}
      <motion.button
        type="button"
        onClick={onPrevSlide}
        aria-label="Previous internship"
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.94 }}
        className="absolute top-1/2 left-6 z-30 flex min-h-11 min-w-11 -translate-y-1/2 cursor-pointer items-center justify-center border-0 bg-transparent p-2 transition-[filter] duration-200 hover:drop-shadow-[0_0_14px_rgba(206,183,255,0.85)] focus-visible:rounded-md md:left-10"
      >
        <Image
          src="/images/experience/arrow-left.svg"
          alt=""
          width={53}
          height={105}
          aria-hidden="true"
          className="h-auto w-10 select-none md:w-[48px]"
        />
      </motion.button>

      {/* Right carousel arrow */}
      <motion.button
        type="button"
        onClick={onNextSlide}
        aria-label="Next internship"
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.94 }}
        className="absolute top-1/2 right-6 z-30 flex min-h-11 min-w-11 -translate-y-1/2 cursor-pointer items-center justify-center border-0 bg-transparent p-2 transition-[filter] duration-200 hover:drop-shadow-[0_0_14px_rgba(206,183,255,0.85)] focus-visible:rounded-md md:right-10"
      >
        <Image
          src="/images/experience/arrow-right.svg"
          alt=""
          width={53}
          height={105}
          aria-hidden="true"
          className="h-auto w-10 select-none md:w-[48px]"
        />
      </motion.button>

      {/* Bottom-center Earth stage */}
      <div className="pointer-events-none absolute inset-x-0 -bottom-[5px] z-10 flex w-full justify-center">
        <div className="relative flex w-[102vw] max-w-[1680px] flex-col items-center">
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
            {/* Closed state: Astronaut on Earth's upper curved edge */}
            {!isDetailsOpen && (
              <motion.div
                layoutId="experience-astronaut"
                transition={{ duration: 0.4, ease: MOTION_EASE }}
                className="pointer-events-none absolute bottom-[52.2%] left-[50.46%] z-20 w-[6.2%] max-w-[96px] min-w-[66px] -translate-x-1/2"
              >
                <ExperienceAstronaut reducedMotion={prefersReducedMotion} />
              </motion.div>
            )}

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
                  sizes="102vw"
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

          {/* Closed ("CLICK TO OPEN") vs Open (Internship Details Panel) */}
          {!isDetailsOpen ? (
            <div className="pointer-events-none absolute inset-x-0 bottom-[16%] z-30 flex justify-center px-4">
              <motion.button
                type="button"
                onClick={onToggleDetails}
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.28, ease: MOTION_EASE }}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                className="pointer-events-auto relative cursor-pointer px-9 py-4 text-center"
              >
                <span
                  aria-hidden="true"
                  className="absolute top-0 left-0 h-7 w-7 border-t-2 border-l-2 border-[#EDE5FF] shadow-[-2px_-2px_10px_rgba(206,183,255,0.45)]"
                />
                <span
                  aria-hidden="true"
                  className="absolute right-0 bottom-0 h-7 w-7 border-r-2 border-b-2 border-[#EDE5FF] shadow-[2px_2px_10px_rgba(206,183,255,0.45)]"
                />
                <span className="font-hero-display text-hero-open-prompt block text-xl leading-[1.12] font-bold tracking-[0.08em] uppercase md:text-2xl">
                  {EXPERIENCE_CONTENT.clickToOpenTop}
                  <br />
                  {EXPERIENCE_CONTENT.clickToOpenBottom}
                </span>
              </motion.button>
            </div>
          ) : (
            <div className="pointer-events-none absolute inset-x-0 bottom-[12%] z-30 flex justify-center px-4">
              <motion.div
                role="region"
                aria-label={`${activeInternship.company} internship details`}
                initial={{ opacity: 0, y: 10, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.35, ease: MOTION_EASE }}
                className="pointer-events-auto relative w-[680px] max-w-[84vw]"
              >
                {/* Astronaut seated centrally on the panel's top edge */}
                <motion.div
                  layoutId="experience-astronaut"
                  transition={{ duration: 0.4, ease: MOTION_EASE }}
                  className="pointer-events-none absolute bottom-full left-1/2 z-20 mb-[1px] w-[82px] -translate-x-1/2"
                >
                  <ExperienceAstronaut reducedMotion={prefersReducedMotion} />
                </motion.div>

                {/* Top-left decorative corner bracket */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-2.5 -left-2.5 z-20 h-9 w-10 overflow-hidden"
                >
                  <Image
                    src="/images/hero/corner-brackets.svg"
                    alt=""
                    width={884}
                    height={367}
                    className="h-[224px] w-[540px] max-w-none select-none"
                  />
                </div>

                {/* Bottom-right decorative corner bracket */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-2.5 -bottom-2.5 z-20 h-9 w-10 overflow-hidden"
                >
                  <Image
                    src="/images/hero/corner-brackets.svg"
                    alt=""
                    width={884}
                    height={367}
                    className="absolute right-0 bottom-0 h-[224px] w-[540px] max-w-none select-none"
                  />
                </div>

                {/* Futuristic dark-blue translucent glass details panel */}
                <div className="relative border border-hero-lavender/45 bg-[#0d1536]/75 px-8 py-4.5 text-center shadow-[0_8px_24px_rgba(6,10,28,0.4)] backdrop-blur-md">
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
                      <div className="flex flex-wrap items-center justify-center gap-2">
                        <span className="rounded-full border border-hero-lavender/45 bg-[#CEB7FF]/14 px-3.5 py-0.5 font-sans text-xs font-medium text-[#EDE5FF]">
                          {`${activeInternship.company} · ${activeInternship.role}`}
                        </span>
                        {activeInternship.project && (
                          <span className="rounded-full border border-[#7DE8FF]/45 bg-[#38BDF8]/12 px-3 py-0.5 font-sans text-xs font-medium text-[#BDF4FF]">
                            {`Project: ${activeInternship.project}`}
                          </span>
                        )}
                      </div>

                      {/* Internship description */}
                      <p className="mt-2.5 font-sans text-sm leading-[1.55] font-normal text-white/95 md:text-[15px]">
                        {activeInternship.description}
                      </p>

                      {/* Key contribution when distinct from description */}
                      {activeInternship.keyContribution && (
                        <p className="mt-1.5 font-sans text-xs leading-relaxed font-medium text-[#E5DBFF] md:text-[13.5px]">
                          {activeInternship.keyContribution}
                        </p>
                      )}

                      {/* Technology and skills */}
                      <ul
                        aria-label="Key skills"
                        className="mt-3 flex flex-wrap items-center justify-center gap-2"
                      >
                        {activeInternship.skills.map((skill) => (
                          <li
                            key={skill}
                            className="rounded-full border border-[#CEB7FF]/35 bg-[#182148]/65 px-2.5 py-0.5 font-sans text-xs font-medium text-[#EDE5FF]"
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
        </div>
      </div>
    </>
  );
}
