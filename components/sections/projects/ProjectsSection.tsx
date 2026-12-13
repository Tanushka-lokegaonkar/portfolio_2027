"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { PROJECTS_CONTENT } from "@/data/projects";
import { ProjectsBackground } from "./ProjectsBackground";
import { ProjectsEarthStage } from "./ProjectsEarthStage";
import { ProjectsHeader } from "./ProjectsHeader";
import { ProjectsIndicators } from "./ProjectsIndicators";

/**
 * Projects section featuring the three featured projects carousel,
 * clickable Earth details panel, and top-left MY GAMES dropdown.
 */
export function ProjectsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isDetailsOpen, setIsDetailsOpen] = useState(false);

  const projects = PROJECTS_CONTENT.projects;
  const activeProject = projects[activeIndex] ?? projects[0];

  const handlePrevProject = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + projects.length) % projects.length);
  }, [projects.length]);

  const handleNextProject = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % projects.length);
  }, [projects.length]);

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
        handlePrevProject();
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        handleNextProject();
      } else if (event.key === "Escape") {
        setIsDetailsOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleNextProject, handlePrevProject]);

  return (
    <section
      ref={sectionRef}
      id="projects"
      aria-label="Projects"
      className="relative flex min-h-[640px] w-full flex-col justify-start overflow-hidden bg-hero-space min-[390px]:min-h-dvh lg:h-dvh lg:min-h-[720px]"
    >
      <ProjectsBackground />

      <ProjectsHeader
        activeProject={activeProject}
        activeIndex={activeIndex}
      />

      <ProjectsEarthStage
        activeProject={activeProject}
        isDetailsOpen={isDetailsOpen}
        onToggleDetails={handleToggleDetails}
        onPrevProject={handlePrevProject}
        onNextProject={handleNextProject}
      />

      <ProjectsIndicators
        isDetailsOpen={isDetailsOpen}
        onPressTrigger={handleToggleDetails}
        onScrollNext={handleScrollNext}
      />
    </section>
  );
}
