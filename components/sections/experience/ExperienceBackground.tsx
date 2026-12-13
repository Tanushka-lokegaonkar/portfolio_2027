"use client";

import Image from "next/image";

/**
 * Full-bleed Work Experience alien canyon background, cropping the white
 * top/bottom border margins present in the exported PNG.
 */
export function ExperienceBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden bg-hero-space"
    >
      {/* Slight top/bottom vertical bleed cleanly crops white border edges in the source PNG */}
      <div className="relative -top-[2%] h-[110%] w-full">
        <Image
          src="/images/experience/experience-background.png"
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-center brightness-[0.86] contrast-[1.06] select-none"
        />
      </div>

      {/* Subtle deep-space vignette matching the Figma screenshot contrast */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a0518]/45 via-transparent to-[#080412]/55" />
    </div>
  );
}
