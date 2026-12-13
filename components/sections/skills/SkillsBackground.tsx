"use client";

import Image from "next/image";

/**
 * Full-bleed alien landscape background for the Skills section,
 * treated with a dark space atmosphere matching the Figma reference.
 */
export function SkillsBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden bg-hero-space"
    >
      {/* Top-anchored slight scale crops the bottom-right white cutout in the source PNG */}
      <div className="relative h-full w-full scale-[1.06] origin-top">
        <Image
          src="/images/skills/skills-background.png"
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-[35%_top] sm:object-top brightness-[0.66] contrast-[1.08] saturate-[1.15] select-none"
        />
      </div>

      {/* Moody purple-indigo atmospheric gradient for card and heading contrast */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0d0a22]/45 via-[#141030]/20 to-[#090616]/75" />
    </div>
  );
}
