"use client";

import Image from "next/image";

/**
 * Full-bleed alien monolith space background for the Projects section,
 * cropping the white top and bottom margins present in the source PNG.
 */
export function ProjectsBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden bg-hero-space"
    >
      {/* Offset vertically to cleanly crop the white sky/ground border bands in the raw PNG */}
      <div className="relative -top-[14%] h-[117%] w-full">
        <Image
          src="/images/projects/projects-background.png"
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-center brightness-[0.84] contrast-[1.06] select-none"
        />
      </div>

      {/* Subtle dark space vignette matching the Figma night-sky depth */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#070412]/75 via-transparent to-[#090415]/50" />
    </div>
  );
}
