"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, ExternalLink } from "lucide-react";
import { PROJECTS_CONTENT, type ProjectItem } from "@/data/projects";
import { MOTION_EASE } from "@/lib/motion";

interface ProjectsHeaderProps {
  activeProject: ProjectItem;
  activeIndex: number;
}

/**
 * Top-left MY GAMES dropdown, top-right CONTACT ME link,
 * top-center MY PROJECTS heading, and active project title.
 */
export function ProjectsHeader({
  activeProject,
  activeIndex,
}: ProjectsHeaderProps) {
  const [isGamesOpen, setIsGamesOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isGamesOpen) return;

    const handleOutsideClick = (event: globalThis.MouseEvent | TouchEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsGamesOpen(false);
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsGamesOpen(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("touchstart", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("touchstart", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [isGamesOpen]);

  const handleContactClick = (event: MouseEvent<HTMLAnchorElement>) => {
    const target = document.querySelector(PROJECTS_CONTENT.contactHref);
    if (target) {
      event.preventDefault();
      target.scrollIntoView({ behavior: "smooth" });
    } else {
      event.preventDefault();
    }
  };

  return (
    <>
      {/* Top-left MY GAMES dropdown */}
      <motion.div
        ref={dropdownRef}
        initial={{ opacity: 0, y: -10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, ease: MOTION_EASE }}
        className="absolute top-3.5 left-3.5 z-40 min-[375px]:top-4 min-[375px]:left-4 sm:top-7 sm:left-8 md:top-8 md:left-10"
      >
        <button
          type="button"
          onClick={() => setIsGamesOpen((prev) => !prev)}
          aria-expanded={isGamesOpen}
          aria-haspopup="menu"
          className="font-hero-condensed inline-flex min-h-11 cursor-pointer items-center gap-1.5 border border-hero-lavender/45 bg-[#0d1536]/55 px-2.5 py-1.5 text-sm font-bold tracking-[0.06em] text-white uppercase backdrop-blur-sm transition-all duration-200 hover:border-hero-lavender hover:bg-[#1a1545]/75 hover:text-hero-lavender hover:shadow-[0_0_14px_rgba(206,183,255,0.45)] min-[375px]:px-3 min-[375px]:text-base sm:px-3.5 sm:text-xl md:text-[1.35rem]"
        >
          <span>{PROJECTS_CONTENT.gamesLabel}</span>
          <ChevronDown
            className={`h-4 w-4 transition-transform duration-200 sm:h-5 sm:w-5 ${
              isGamesOpen ? "rotate-180 text-hero-lavender" : ""
            }`}
            aria-hidden="true"
          />
        </button>

        <AnimatePresence>
          {isGamesOpen && (
            <motion.div
              role="menu"
              aria-label="My Games"
              initial={{ opacity: 0, y: -6, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -6, scale: 0.97 }}
              transition={{ duration: 0.18, ease: MOTION_EASE }}
              className="mt-2 w-44 max-w-[calc(100vw-2rem)] border border-hero-lavender/55 bg-[#0d1536]/92 py-1.5 shadow-[0_12px_28px_rgba(6,10,28,0.65)] backdrop-blur-md min-[375px]:w-48 sm:w-54"
            >
              {PROJECTS_CONTENT.games.map((game) => (
                <a
                  key={game.id}
                  role="menuitem"
                  href={game.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setIsGamesOpen(false)}
                  className="flex min-h-[44px] items-center justify-between px-4 py-2 font-sans text-sm font-medium text-white/90 transition-colors duration-150 hover:bg-[#CEB7FF]/18 hover:text-hero-lavender"
                >
                  <span>{game.name}</span>
                  <ExternalLink className="h-3.5 w-3.5 opacity-70" aria-hidden="true" />
                </a>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Top-right CONTACT ME link */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, ease: MOTION_EASE }}
        className="absolute top-3.5 right-3.5 z-30 min-[375px]:top-4 min-[375px]:right-4 sm:top-7 sm:right-8 md:top-8 md:right-10"
      >
        <a
          href={PROJECTS_CONTENT.contactHref}
          onClick={handleContactClick}
          className="font-hero-condensed inline-flex min-h-11 items-center px-1 text-base font-bold tracking-[0.06em] text-white uppercase transition-all duration-200 hover:text-hero-lavender hover:drop-shadow-[0_0_12px_rgba(206,183,255,0.75)] min-[375px]:text-lg sm:min-h-0 sm:px-0 sm:text-xl md:text-[1.45rem]"
        >
          {PROJECTS_CONTENT.contactLabel}
        </a>
      </motion.div>

      {/* Top-center MY PROJECTS heading + active project title */}
      <motion.header
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.55, ease: MOTION_EASE }}
        className="relative z-20 mx-auto flex w-full max-w-[820px] flex-col items-center px-4 pt-[72px] min-[375px]:pt-[76px] sm:px-10 sm:pt-14 md:pt-16"
      >
        <span
          aria-hidden="true"
          className="mb-1.5 h-2 w-[176px] border border-hero-lavender/75 shadow-[0_0_10px_rgba(206,183,255,0.3)] min-[375px]:w-[195px] sm:mb-2 sm:h-2.5 sm:w-[245px] md:w-[275px]"
        />

        <h2 className="font-hero-display text-hero-outline text-center text-[1.35rem] leading-[1.08] font-bold tracking-[0.05em] whitespace-nowrap uppercase min-[375px]:text-[1.55rem] sm:text-[2.1rem] sm:tracking-[0.06em] md:text-[2.45rem] lg:text-[2.65rem]">
          {PROJECTS_CONTENT.heading}
        </h2>

        <span
          aria-hidden="true"
          className="mt-1.5 h-2 w-[176px] border border-hero-lavender/75 shadow-[0_0_10px_rgba(206,183,255,0.3)] min-[375px]:w-[195px] sm:mt-2 sm:h-2.5 sm:w-[245px] md:w-[275px]"
        />

        {/* Animated active project title */}
        <div className="mt-4 flex min-h-[3.25rem] w-full max-w-[740px] items-center justify-center px-7 min-[375px]:mt-5 sm:mt-7 sm:min-h-[3.5rem] sm:px-12 md:mt-8 md:px-14">
          <AnimatePresence mode="wait">
            <motion.p
              key={activeProject.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25, ease: MOTION_EASE }}
              className="font-hero-condensed text-center text-base leading-tight font-bold tracking-[0.04em] text-white uppercase drop-shadow-[0_2px_10px_rgba(8,6,24,0.75)] min-[375px]:text-lg min-[430px]:text-xl sm:text-2xl md:text-[1.8rem]"
            >
              {`PROJECT ${activeIndex + 1} : ${activeProject.title}`}
            </motion.p>
          </AnimatePresence>
        </div>
      </motion.header>
    </>
  );
}
