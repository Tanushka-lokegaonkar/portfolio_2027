"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { MOTION_EASE } from "@/lib/motion";

interface HeroIndicatorsProps {
  isIntroOpen: boolean;
  onPressTrigger: () => void;
  onScrollNext: () => void;
}

/**
 * Bottom-left PRESS (Enter/click) and bottom-right SCROLL SVG indicators.
 */
export function HeroIndicators({
  isIntroOpen,
  onPressTrigger,
  onScrollNext,
}: HeroIndicatorsProps) {
  return (
    <>
      {/* Bottom-left PRESS indicator */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, delay: 0.3, ease: MOTION_EASE }}
        className="absolute bottom-3.5 left-3.5 z-30 min-[375px]:bottom-4 min-[375px]:left-4 sm:bottom-7 sm:left-7 md:bottom-8 md:left-10"
      >
        <motion.button
          type="button"
          onClick={onPressTrigger}
          aria-pressed={isIntroOpen}
          aria-label={
            isIntroOpen
              ? "Press Enter or click to close introduction"
              : "Press Enter or click to open introduction"
          }
          whileHover={{ scale: 1.06 }}
          whileTap={{ scale: 0.95 }}
          className="-m-1 block w-9 cursor-pointer border-0 bg-transparent p-1 transition-[filter] duration-200 hover:drop-shadow-[0_0_14px_rgba(206,183,255,0.85)] focus-visible:rounded-md min-[375px]:w-10 sm:m-0 sm:w-14 sm:p-0 md:w-[62px]"
        >
          <Image
            src="/images/hero/press-icon.svg"
            alt="Press Enter"
            width={78}
            height={125}
            priority
            className="h-auto w-full select-none"
          />
        </motion.button>
      </motion.div>

      {/* Bottom-right SCROLL indicator */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, delay: 0.3, ease: MOTION_EASE }}
        className="absolute right-3.5 bottom-3.5 z-30 min-[375px]:right-4 min-[375px]:bottom-4 sm:right-7 sm:bottom-7 md:right-10 md:bottom-8"
      >
        <motion.button
          type="button"
          onClick={onScrollNext}
          aria-label="Scroll to next section"
          whileHover={{ scale: 1.06 }}
          whileTap={{ scale: 0.95 }}
          className="-m-1 block w-10 cursor-pointer border-0 bg-transparent p-1 transition-[filter] duration-200 hover:drop-shadow-[0_0_14px_rgba(206,183,255,0.85)] focus-visible:rounded-md min-[375px]:w-11 sm:m-0 sm:w-16 sm:p-0 md:w-[70px]"
        >
          <Image
            src="/images/hero/scroll-icon.svg"
            alt="Scroll down"
            width={90}
            height={126}
            priority
            className="h-auto w-full select-none"
          />
        </motion.button>
      </motion.div>
    </>
  );
}

