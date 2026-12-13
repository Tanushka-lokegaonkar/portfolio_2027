"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { HERO_CONTENT } from "@/data/hero";
import { MOTION_EASE } from "@/lib/motion";

interface HeroEarthStageProps {
  isIntroOpen: boolean;
  onToggleIntro: () => void;
}

function AstronautFigure({ reducedMotion }: { reducedMotion: boolean }) {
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
        src="/images/hero/astronaut.png"
        alt="Astronaut sitting with a laptop"
        width={203}
        height={246}
        priority
        className="h-auto w-full drop-shadow-[0_6px_14px_rgba(8,15,40,0.6)] select-none"
      />
    </motion.div>
  );
}

/**
 * Interactive bottom-center Earth dome, astronaut, "CLICK TO OPEN" prompt,
 * and compact corner-bracketed introduction panel.
 */
export function HeroEarthStage({
  isIntroOpen,
  onToggleIntro,
}: HeroEarthStageProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());

  return (
    <div className="pointer-events-none absolute inset-x-0 -bottom-[5px] z-10 flex w-full justify-center">
      {/* Shared stage anchored to bottom-center so Earth remains cropped cleanly at the viewport edge */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.75, delay: 0.22, ease: MOTION_EASE }}
        className="relative flex w-[195vw] max-w-[1680px] flex-col items-center sm:w-[148vw] md:w-[122vw] lg:w-[102vw]"
      >
        {/* Subtle floating motion on Earth */}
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
          {/* Closed state: Astronaut seated directly on Earth's upper curved crest */}
          {!isIntroOpen && (
            <motion.div
              layoutId="hero-astronaut"
              transition={{ duration: 0.4, ease: MOTION_EASE }}
              className="pointer-events-none absolute bottom-[52.2%] left-[50.46%] z-20 w-[9.5%] min-w-[58px] max-w-[112px] -translate-x-1/2 sm:w-[8.8%] md:w-[7.8%] lg:w-[7.2%]"
            >
              <AstronautFigure reducedMotion={prefersReducedMotion} />
            </motion.div>
          )}

          {/* Clickable Earth dome with baked outer dark ring cleanly masked and cyan atmosphere preserved */}
          <button
            type="button"
            onClick={onToggleIntro}
            aria-expanded={isIntroOpen}
            aria-label={
              isIntroOpen
                ? "Close introduction panel"
                : "Open introduction panel"
            }
            style={{
              clipPath: "ellipse(41.5% 83% at 50.46% 121.69%)",
            }}
            className="group pointer-events-auto relative block w-full cursor-pointer border-0 bg-transparent p-0 text-left focus-visible:outline-none"
          >
            {/* Subtle cyan/turquoise atmospheric glow hugging Earth's exact curvature */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-0 opacity-85 transition-opacity duration-300 group-hover:opacity-100"
              style={{
                background:
                  "radial-gradient(40.8% 81.6% at 50.46% 121.69%, rgba(56, 224, 247, 0.55) 88%, rgba(34, 211, 238, 0.22) 95%, transparent 100%)",
                filter: "blur(12px)",
              }}
            />

            {/* Anti-aliased radial mask clips out the baked grey/black outer ring in earth.png */}
            <div
              className="relative z-10 w-full"
              style={{
                filter: "drop-shadow(0 0 18px rgba(56, 224, 247, 0.45))",
              }}
            >
              <Image
                src="/images/hero/earth.png"
                alt="Planet Earth"
                width={1728}
                height={862}
                priority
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

        {/* Closed ("CLICK TO OPEN") vs Open (Compact corner-bracketed Introduction Panel) */}
        {!isIntroOpen ? (
          <div className="pointer-events-none absolute inset-x-0 bottom-[68px] z-30 flex justify-center px-4 sm:bottom-[15%] md:bottom-[16%]">
            <motion.button
              type="button"
              onClick={onToggleIntro}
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
                {HERO_CONTENT.clickToOpenTop}
                <br />
                {HERO_CONTENT.clickToOpenBottom}
              </span>
            </motion.button>
          </div>
        ) : (
          <div className="pointer-events-none absolute inset-x-0 bottom-[88px] z-30 flex justify-center px-4 min-[375px]:bottom-[92px] sm:bottom-[22%] md:bottom-[24%] lg:bottom-[20%]">
            <motion.div
              role="region"
              aria-label="Introduction"
              initial={{ opacity: 0, y: 10, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.35, ease: MOTION_EASE }}
              className="pointer-events-auto relative w-[84vw] max-w-[660px] sm:w-[70vw] md:w-[66vw] lg:w-[660px]"
            >
              {/* Astronaut sitting centrally directly on the panel's top edge */}
              <motion.div
                layoutId="hero-astronaut"
                transition={{ duration: 0.4, ease: MOTION_EASE }}
                className="pointer-events-none absolute bottom-full left-1/2 z-20 mb-[1px] w-[56px] -translate-x-1/2 min-[375px]:w-[62px] sm:w-[80px] md:w-[92px] lg:w-[100px]"
              >
                <AstronautFigure reducedMotion={prefersReducedMotion} />
              </motion.div>

              {/* Top-left decorative corner bracket aligned outside the panel's top-left corner */}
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

              {/* Bottom-right decorative corner bracket aligned outside the panel's bottom-right corner */}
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

              {/* Compact dark-blue translucent glass introduction panel */}
              <div className="relative border border-hero-lavender/45 bg-[#0d1536]/68 px-4 py-3 text-center shadow-[0_8px_24px_rgba(6,10,28,0.35)] backdrop-blur-md min-[375px]:px-5 min-[375px]:py-3.5 sm:px-7 sm:py-4 md:px-9 md:py-4.5">
                <p className="font-sans text-[11.5px] leading-[1.5] font-normal text-white/95 min-[375px]:text-[12px] min-[375px]:leading-[1.55] sm:text-[13.5px] md:text-[15px]">
                  {HERO_CONTENT.introPanelText}
                </p>
              </div>
            </motion.div>
          </div>
        )}
      </motion.div>
    </div>
  );
}
