"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { HeroBackground } from "./HeroBackground";
import { HeroEarthStage } from "./HeroEarthStage";
import { HeroHeader } from "./HeroHeader";
import { HeroIdentity } from "./HeroIdentity";
import { HeroIndicators } from "./HeroIndicators";

/**
 * Phase 1 space-themed Hero section matching the Figma design template.
 */
export function HeroSection() {
  const [isIntroOpen, setIsIntroOpen] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  const toggleIntro = useCallback(() => {
    setIsIntroOpen((prev) => !prev);
  }, []);

  const handleScrollNext = useCallback(() => {
    const heroEl = sectionRef.current;
    if (!heroEl) return;

    const nextSection = heroEl.nextElementSibling;
    if (nextSection instanceof HTMLElement) {
      nextSection.scrollIntoView({ behavior: "smooth" });
      return;
    }

    window.scrollTo({
      top: heroEl.offsetHeight,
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
        activeTag === "SELECT" ||
        activeTag === "A" ||
        activeTag === "BUTTON"
      ) {
        return;
      }

      if (event.key === "Enter") {
        event.preventDefault();
        toggleIntro();
      } else if (event.key === "Escape") {
        setIsIntroOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [toggleIntro]);

  return (
    <section
      ref={sectionRef}
      id="hero"
      aria-label="Hero"
      className="relative flex h-dvh min-h-[560px] w-full flex-col justify-start overflow-hidden bg-hero-space sm:min-h-[640px]"
    >
      <HeroBackground />
      <HeroHeader />
      <HeroIdentity />
      <HeroEarthStage isIntroOpen={isIntroOpen} onToggleIntro={toggleIntro} />
      <HeroIndicators
        isIntroOpen={isIntroOpen}
        onPressTrigger={toggleIntro}
        onScrollNext={handleScrollNext}
      />
    </section>
  );
}

