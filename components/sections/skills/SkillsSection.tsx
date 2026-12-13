"use client";

import { useCallback, useRef, useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { SectionChrome } from "@/components/sections/shared/SectionChrome";
import { SKILLS_CONTENT } from "@/data/skills";
import { MOTION_EASE } from "@/lib/motion";
import { SkillsBackground } from "./SkillsBackground";
import { SkillsGrid } from "./SkillsGrid";
import { SkillsHeader } from "./SkillsHeader";

function StandingAstronaut({ reducedMotion }: { reducedMotion: boolean }) {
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
        src="/images/skills/skills-astronaut.png"
        alt={SKILLS_CONTENT.astronautAlt}
        width={223}
        height={268}
        className="h-auto w-full drop-shadow-[0_6px_14px_rgba(8,15,40,0.65)] select-none"
      />
    </motion.div>
  );
}

/**
 * Phase 2 Skills section recreating the Figma alien landscape, responsive skill grid,
 * lower-center Earth, standing astronaut, and shared navigation chrome.
 */
export function SkillsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [pulseKey, setPulseKey] = useState(0);
  const prefersReducedMotion = Boolean(useReducedMotion());

  const handlePressReplay = useCallback(() => {
    setPulseKey((prev) => prev + 1);
  }, []);

  const handleScrollNext = useCallback(() => {
    const sectionEl = sectionRef.current;
    if (!sectionEl) return;

    const nextSection = sectionEl.nextElementSibling;
    if (nextSection instanceof HTMLElement) {
      nextSection.scrollIntoView({ behavior: "smooth" });
      return;
    }

    window.scrollTo({
      top: sectionEl.offsetTop + sectionEl.offsetHeight,
      behavior: "smooth",
    });
  }, []);

  return (
    <section
      ref={sectionRef}
      id="skills"
      aria-label="Skills"
      className="relative flex min-h-dvh w-full flex-col justify-start overflow-hidden bg-hero-space lg:h-dvh lg:min-h-[700px]"
    >
      <SkillsBackground />

      <SectionChrome
        onPressTrigger={handlePressReplay}
        onScrollNext={handleScrollNext}
        pressLabel="Replay skills entrance animation"
        scrollLabel="Scroll to next section"
      />

      <SkillsHeader />

      {/* Lower-center Earth backdrop */}
      <div className="pointer-events-none absolute inset-x-0 -bottom-[5px] z-10 flex w-full justify-center">
        <div className="relative flex w-[165vw] max-w-[1680px] flex-col items-center min-[375px]:w-[160vw] sm:w-[132vw] md:w-[116vw] lg:w-[102vw]">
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
            {/* Cyan atmospheric glow matching Hero Earth treatment */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-0 opacity-85"
              style={{
                background:
                  "radial-gradient(40.8% 81.6% at 50.46% 121.69%, rgba(56, 224, 247, 0.55) 88%, rgba(34, 211, 238, 0.22) 95%, transparent 100%)",
                filter: "blur(12px)",
              }}
            />

            {/* Reused Earth asset with radial mask clipping out the baked outer black ring */}
            <div
              className="relative z-10 w-full"
              style={{
                filter: "drop-shadow(0 0 18px rgba(56, 224, 247, 0.45))",
              }}
            >
              <Image
                src="/images/hero/earth.png"
                alt={SKILLS_CONTENT.earthAlt}
                width={1728}
                height={862}
                sizes="(min-width: 1024px) 102vw, (min-width: 768px) 116vw, (min-width: 640px) 132vw, 165vw"
                style={{
                  maskImage:
                    "radial-gradient(37.78% 75.72% at 50.46% 121.69%, #000 99.3%, transparent 100%)",
                  WebkitMaskImage:
                    "radial-gradient(37.78% 75.72% at 50.46% 121.69%, #000 99.3%, transparent 100%)",
                }}
                className="h-auto w-full select-none"
              />
            </div>
          </motion.div>
        </div>
      </div>

      {/* Standing astronaut anchored directly to Earth's upper curved edge across all viewports */}
      <div className="pointer-events-none absolute inset-x-0 -bottom-[5px] z-30 flex w-full justify-center">
        <div className="relative flex w-[165vw] max-w-[1680px] flex-col items-center min-[375px]:w-[160vw] sm:w-[132vw] md:w-[116vw] lg:w-[102vw]">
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
            className="relative aspect-[1728/862] w-full"
          >
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: 0.15, ease: MOTION_EASE }}
              className="pointer-events-none absolute bottom-[52.2%] left-[50.46%] w-[9.2%] max-w-[70px] min-w-[48px] -translate-x-1/2 sm:w-[7.2%] md:w-[7%] lg:w-[5.8%] lg:min-w-[56px]"
            >
              <StandingAstronaut reducedMotion={prefersReducedMotion} />
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Skill grid with bottom clearance on mobile/tablet so Earth & astronaut never overlap cards */}
      <div className="relative z-20 mt-6 flex flex-1 flex-col items-center px-4 pb-[220px] min-[375px]:pb-[245px] min-[430px]:pb-[270px] sm:mt-8 sm:px-16 sm:pb-[290px] md:px-28 md:pb-[330px] lg:mt-auto lg:flex-none lg:px-28 lg:pb-16 xl:pb-20">
        <SkillsGrid pulseKey={pulseKey} />
      </div>
    </section>
  );
}
