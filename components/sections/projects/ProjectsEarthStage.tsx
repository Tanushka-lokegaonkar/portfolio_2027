"use client";

import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { PROJECTS_CONTENT, type ProjectItem } from "@/data/projects";
import { MOTION_EASE } from "@/lib/motion";

interface ProjectsEarthStageProps {
  activeProject: ProjectItem;
  isDetailsOpen: boolean;
  onToggleDetails: () => void;
  onPrevProject: () => void;
  onNextProject: () => void;
}

function StandingProjectsAstronaut({ reducedMotion }: { reducedMotion: boolean }) {
  return (
    <motion.div
      animate={
        reducedMotion
          ? undefined
          : {
              y: [0, -3, 0],
              rotate: [-0.6, 0.8, -0.6],
            }
      }
      transition={
        reducedMotion
          ? undefined
          : {
              duration: 5.4,
              repeat: Infinity,
              ease: "easeInOut",
            }
      }
    >
      <Image
        src="/images/projects/projects-astronaut.png"
        alt={PROJECTS_CONTENT.astronautAlt}
        width={192}
        height={302}
        className="h-auto w-full drop-shadow-[0_6px_14px_rgba(8,15,40,0.65)] select-none"
      />
    </motion.div>
  );
}

function GitHubIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" fill="currentColor" aria-hidden="true">
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
      />
    </svg>
  );
}

/**
 * Projects interactive stage: left/right arrow carousel controls, clickable Earth dome,
 * thumbs-up astronaut, "CLICK TO OPEN" prompt, and corner-bracketed project details panel.
 */
export function ProjectsEarthStage({
  activeProject,
  isDetailsOpen,
  onToggleDetails,
  onPrevProject,
  onNextProject,
}: ProjectsEarthStageProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());

  return (
    <>
      {/* Left carousel arrow (minimum 44x44px touch target) */}
      <motion.button
        type="button"
        onClick={onPrevProject}
        aria-label="Previous project"
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.94 }}
        className="absolute top-[40%] left-1.5 z-30 flex min-h-11 min-w-11 -translate-y-1/2 cursor-pointer items-center justify-center border-0 bg-transparent p-2 transition-[filter] duration-200 hover:drop-shadow-[0_0_14px_rgba(206,183,255,0.85)] focus-visible:rounded-md min-[375px]:left-2.5 sm:top-1/2 sm:left-6 md:left-10"
      >
        <Image
          src="/images/projects/arrow-left.svg"
          alt=""
          width={53}
          height={105}
          aria-hidden="true"
          className="h-auto w-5 select-none min-[375px]:w-6 sm:w-10 md:w-[48px]"
        />
      </motion.button>

      {/* Right carousel arrow (minimum 44x44px touch target) */}
      <motion.button
        type="button"
        onClick={onNextProject}
        aria-label="Next project"
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.94 }}
        className="absolute top-[40%] right-1.5 z-30 flex min-h-11 min-w-11 -translate-y-1/2 cursor-pointer items-center justify-center border-0 bg-transparent p-2 transition-[filter] duration-200 hover:drop-shadow-[0_0_14px_rgba(206,183,255,0.85)] focus-visible:rounded-md min-[375px]:right-2.5 sm:top-1/2 sm:right-6 md:right-10"
      >
        <Image
          src="/images/projects/arrow-right.svg"
          alt=""
          width={53}
          height={105}
          aria-hidden="true"
          className="h-auto w-5 select-none min-[375px]:w-6 sm:w-10 md:w-[48px]"
        />
      </motion.button>

      {/* Bottom-center Earth stage */}
      <div className="pointer-events-none absolute inset-x-0 -bottom-[5px] z-10 flex w-full justify-center">
        <div className="relative flex w-[195vw] max-w-[1680px] flex-col items-center sm:w-[148vw] md:w-[122vw] lg:w-[102vw]">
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
            {/* Closed state: Astronaut standing on Earth's upper curved edge */}
            {!isDetailsOpen && (
              <motion.div
                layoutId="projects-astronaut"
                transition={{ duration: 0.4, ease: MOTION_EASE }}
                className="pointer-events-none absolute bottom-[52.2%] left-[50.46%] z-20 w-[8.5%] max-w-[94px] min-w-[52px] -translate-x-1/2 sm:w-[7.6%] md:w-[6.6%] lg:w-[6%]"
              >
                <StandingProjectsAstronaut reducedMotion={prefersReducedMotion} />
              </motion.div>
            )}

            {/* Clickable Earth dome */}
            <button
              type="button"
              onClick={onToggleDetails}
              aria-expanded={isDetailsOpen}
              aria-label={
                isDetailsOpen
                  ? `Close details for ${activeProject.title}`
                  : `Open details for ${activeProject.title}`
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
                  alt={PROJECTS_CONTENT.earthAlt}
                  width={1728}
                  height={862}
                  sizes="(min-width: 1024px) 102vw, (min-width: 768px) 122vw, (min-width: 640px) 148vw, 195vw"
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

          {/* Closed ("CLICK TO OPEN") vs Open (Corner-bracketed Project Details Panel) */}
          {!isDetailsOpen ? (
            <div className="pointer-events-none absolute inset-x-0 bottom-[68px] z-30 flex justify-center px-4 sm:bottom-[15%] md:bottom-[16%]">
              <motion.button
                type="button"
                onClick={onToggleDetails}
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.28, ease: MOTION_EASE }}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                className="pointer-events-auto relative cursor-pointer px-6 py-3 text-center sm:px-9 sm:py-4"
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
                  {PROJECTS_CONTENT.clickToOpenTop}
                  <br />
                  {PROJECTS_CONTENT.clickToOpenBottom}
                </span>
              </motion.button>
            </div>
          ) : (
            <div className="pointer-events-none absolute inset-x-0 bottom-[92px] z-30 flex justify-center px-4 min-[375px]:bottom-[96px] sm:bottom-[19%] md:bottom-[20%] lg:bottom-[15%]">
              <motion.div
                role="region"
                aria-label={`${activeProject.title} details`}
                initial={{ opacity: 0, y: 10, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.35, ease: MOTION_EASE }}
                className="pointer-events-auto relative w-[76vw] max-w-[660px] min-[375px]:w-[78vw] sm:w-[68vw] md:w-[64vw] lg:w-[660px]"
              >
                {/* Astronaut standing centrally on the panel's top edge */}
                <motion.div
                  layoutId="projects-astronaut"
                  transition={{ duration: 0.4, ease: MOTION_EASE }}
                  className="pointer-events-none absolute bottom-full left-1/2 z-20 mb-[1px] w-[48px] -translate-x-1/2 min-[375px]:w-[54px] sm:w-[68px] md:w-[76px] lg:w-[80px]"
                >
                  <StandingProjectsAstronaut reducedMotion={prefersReducedMotion} />
                </motion.div>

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

                {/* Translucent dark-blue glass project details container */}
                <div className="relative border border-hero-lavender/45 bg-[#0d1536]/72 px-4 py-3.5 text-center shadow-[0_8px_24px_rgba(6,10,28,0.4)] backdrop-blur-md min-[375px]:px-5 min-[375px]:py-4 sm:px-7 sm:py-4.5 md:px-9 md:py-5">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeProject.id}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.22, ease: MOTION_EASE }}
                      className="flex flex-col items-center"
                    >
                      {/* GitHub link (Project 1 only) or Status Badge (Projects 2 & 3) */}
                      {activeProject.githubUrl ? (
                        <a
                          href={activeProject.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-8 items-center gap-2 rounded-full border border-hero-lavender/50 bg-[#CEB7FF]/12 px-3.5 py-1 font-sans text-xs font-medium text-[#EDE5FF] transition-all duration-200 hover:border-hero-lavender hover:bg-[#CEB7FF]/25 hover:text-white hover:shadow-[0_0_12px_rgba(206,183,255,0.4)]"
                        >
                          <GitHubIcon />
                          <span>GitHub Repository</span>
                          <ExternalLink className="h-3 w-3 opacity-80" aria-hidden="true" />
                        </a>
                      ) : activeProject.statusBadge ? (
                        <span className="inline-flex items-center rounded-full border border-hero-lavender/40 bg-[#CEB7FF]/12 px-3.5 py-1 font-sans text-[11px] font-medium tracking-wide text-[#EDE5FF] uppercase sm:text-xs">
                          {activeProject.statusBadge}
                        </span>
                      ) : null}

                      {/* Description */}
                      <p className="mt-2.5 font-sans text-[11.5px] leading-[1.52] font-normal text-white/95 min-[375px]:text-[12px] min-[375px]:leading-[1.55] sm:text-[13.5px] md:text-[15px]">
                        {activeProject.description}
                      </p>

                      {/* Technology tags */}
                      <ul
                        aria-label="Technologies used"
                        className="mt-3 flex flex-wrap items-center justify-center gap-1.5 sm:gap-2"
                      >
                        {activeProject.technologies.map((tech) => (
                          <li
                            key={tech}
                            className="rounded-full border border-[#CEB7FF]/35 bg-[#182148]/65 px-2.5 py-0.5 font-sans text-[10.5px] font-medium text-[#EDE5FF] sm:text-xs"
                          >
                            {tech}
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
