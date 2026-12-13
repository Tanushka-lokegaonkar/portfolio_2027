"use client";

import { motion } from "framer-motion";
import { SKILLS_CONTENT } from "@/data/skills";
import { cn } from "@/lib/cn";
import { MOTION_EASE } from "@/lib/motion";

interface SkillsGridProps {
  pulseKey?: number;
}

/**
 * Responsive skill card grid (2 cols mobile, 3 cols tablet, 4 cols desktop)
 * with translucent space-glass styling and staggered Framer Motion entrance.
 */
export function SkillsGrid({ pulseKey = 0 }: SkillsGridProps) {
  return (
    <motion.ul
      key={pulseKey}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.12 }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: 0.045,
            delayChildren: 0.06,
          },
        },
      }}
      className="relative z-20 mx-auto grid w-full max-w-[880px] grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 md:gap-5 lg:grid-cols-4 lg:gap-x-10 lg:gap-y-5"
    >
      {SKILLS_CONTENT.skills.map((skill, index) => (
        <motion.li
          key={skill.id}
          variants={{
            hidden: { opacity: 0, y: 14 },
            visible: {
              opacity: 1,
              y: 0,
              transition: { duration: 0.4, ease: MOTION_EASE },
            },
          }}
          className={cn(
            index === 12 && "lg:col-start-2",
          )}
        >
          <div className="flex h-full min-h-[58px] items-center justify-center border border-[#ECE4FF]/70 bg-[#121938]/38 px-2.5 py-3 text-center backdrop-blur-[3px] transition-all duration-200 hover:-translate-y-1 hover:border-hero-lavender hover:bg-[#19234d]/55 hover:shadow-[0_0_20px_rgba(206,183,255,0.35)] min-[375px]:px-3 sm:min-h-[64px] sm:px-4 sm:py-4 md:min-h-[72px] md:py-[20px]">
            <span className="font-sans text-xs leading-snug font-medium tracking-[0.01em] break-words text-white sm:text-sm md:text-[15px]">
              {skill.name}
            </span>
          </div>
        </motion.li>
      ))}
    </motion.ul>
  );
}
