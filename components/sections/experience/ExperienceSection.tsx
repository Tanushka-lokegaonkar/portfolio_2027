"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { SectionChrome } from "@/components/sections/shared/SectionChrome";
import { EXPERIENCE_CONTENT } from "@/data/experience";
import { ExperienceBackground } from "./ExperienceBackground";
import { ExperienceEarthStage } from "./ExperienceEarthStage";
import { ExperienceHeader } from "./ExperienceHeader";

/**
 * Phase 4 Work Experience section featuring the 3-internship carousel,
 * 01 / 03 slide indicator, clickable Earth details panel, and shared navigation chrome.
 */
export function ExperienceSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isDetailsOpen, setIsDetailsOpen] = useState(false);

  const internships = EXPERIENCE_CONTENT.internships;
  const activeInternship = internships[activeIndex] ?? internships[0];

  const handlePrevSlide = useCallback(() => {
    setActiveIndex(
      (prev) => (prev - 1 + internships.length) % internships.length,
    );
  }, [internships.length]);

  const handleNextSlide = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % internships.length);
  }, [internships.length]);

  const handleToggleDetails = useCallback(() => {
    setIsDetailsOpen((prev) => !prev);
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

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.repeat || event.metaKey || event.ctrlKey || event.altKey) {
        return;
      }

      const activeTag = document.activeElement?.tagName;
      if (
        activeTag === "INPUT" ||
        activeTag === "TEXTAREA" ||
        activeTag === "SELECT"
      ) {
        return;
      }

      const sectionEl = sectionRef.current;
      if (!sectionEl) return;

      const rect = sectionEl.getBoundingClientRect();
      const isInView =
        rect.top < window.innerHeight * 0.55 &&
        rect.bottom > window.innerHeight * 0.45;
      const isFocusedInside = sectionEl.contains(document.activeElement);

      if (!isInView && !isFocusedInside) {
        return;
      }

      if (event.key === "ArrowLeft") {
        event.preventDefault();
        handlePrevSlide();
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        handleNextSlide();
      } else if (event.key === "Escape") {
        setIsDetailsOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleNextSlide, handlePrevSlide]);

  return (
    <section
      ref={sectionRef}
      id="experience"
      aria-label="Work Experience"
      className="relative isolate flex min-h-svh w-full flex-col justify-start overflow-x-clip overflow-y-hidden bg-hero-space lg:h-dvh lg:min-h-[720px]"
    >
      <ExperienceBackground />

      <SectionChrome
        showSocials={false}
        onPressTrigger={handleToggleDetails}
        pressPressed={isDetailsOpen}
        onScrollNext={handleScrollNext}
        pressLabel={
          isDetailsOpen
            ? "Close internship details"
            : "Open internship details"
        }
        scrollLabel="Scroll to next section"
      />

      <ExperienceHeader
        activeInternship={activeInternship}
        totalCount={internships.length}
      />

      <ExperienceEarthStage
        activeInternship={activeInternship}
        isDetailsOpen={isDetailsOpen}
        onToggleDetails={handleToggleDetails}
        onPrevSlide={handlePrevSlide}
        onNextSlide={handleNextSlide}
      />
    </section>
  );
}
