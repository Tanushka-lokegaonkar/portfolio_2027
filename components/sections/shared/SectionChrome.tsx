"use client";

import { useId, type MouseEvent } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { HERO_CONTENT, type SocialLinkItem } from "@/data/hero";
import { MOTION_EASE } from "@/lib/motion";

export function SharedSocialGlyph({
  id,
  className,
}: {
  id: SocialLinkItem["id"];
  className?: string;
}) {
  const maskId = useId();
  const sizeClass =
    className ??
    "h-5 w-5 min-[375px]:h-[22px] min-[375px]:w-[22px] sm:h-7 sm:w-7";

  if (id === "github") {
    return (
      <svg viewBox="0 0 24 24" className={sizeClass} fill="currentColor" aria-hidden="true">
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
        />
      </svg>
    );
  }

  if (id === "instagram") {
    return (
      <svg viewBox="0 0 24 24" className={sizeClass} fill="currentColor" aria-hidden="true">
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M7.5 2h9A5.5 5.5 0 0122 7.5v9a5.5 5.5 0 01-5.5 5.5h-9A5.5 5.5 0 012 16.5v-9A5.5 5.5 0 017.5 2zm0 2A3.5 3.5 0 004 7.5v9A3.5 3.5 0 007.5 20h9a3.5 3.5 0 003.5-3.5v-9A3.5 3.5 0 0016.5 4h-9zm9.75 1.75a1.25 1.25 0 110 2.5 1.25 1.25 0 010-2.5zM12 7a5 5 0 110 10 5 5 0 010-10zm0 2a3 3 0 100 6 3 3 0 000-6z"
        />
      </svg>
    );
  }

  if (id === "linkedin") {
    return (
      <svg viewBox="0 0 24 24" className={sizeClass} fill="currentColor" aria-hidden="true">
        <path d="M5.5 3A2.5 2.5 0 003 5.5v13A2.5 2.5 0 005.5 21h13a2.5 2.5 0 002.5-2.5v-13A2.5 2.5 0 0018.5 3h-13zM8.2 10.2v7.3H5.8v-7.3h2.4zM8.35 7.45a1.38 1.38 0 11-2.76 0 1.38 1.38 0 012.76 0zM18.2 17.5h-2.4v-3.8c0-.95-.34-1.6-1.19-1.6-.65 0-1.03.44-1.2.86-.06.15-.08.36-.08.57v3.97h-2.4s.03-6.44 0-7.3h2.4v1.04c.32-.49.89-1.19 2.16-1.19 1.58 0 2.71 1.03 2.71 3.24v4.21z" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" className={sizeClass} fill="currentColor" aria-hidden="true">
      <defs>
        <mask id={maskId}>
          <rect width="24" height="24" fill="black" />
          <circle cx="12" cy="10.8" r="8.4" fill="white" />
          <circle cx="9.1" cy="9.1" r="1.15" fill="black" />
          <circle cx="14.9" cy="9.1" r="1.15" fill="black" />
          <path
            d="M8.1 12.1c0 2.2 1.75 3.8 3.9 3.8s3.9-1.6 3.9-3.8c0-.3-.25-.55-.55-.55H8.65c-.3 0-.55.25-.55.55z"
            fill="black"
          />
          <path
            d="M4.1 20.8c-.9-.6-1.6-1.9-1.6-3.4 0-1.3.2-2.7.5-3.2.4-.6 1.1-.3 1.2.5l.2 1 .3-1.9c.1-.7.9-.9 1.3-.3.3.5.2 1.4.2 1.9l.5-1.5c.3-.6 1.1-.6 1.3.1.2.6-.1 1.7-.2 2.2.6-.4 1.3-.8 1.8-.5.6.3.5 1.2-.2 2-.8.9-1.6 2-2.7 2.8-.8.6-1.9.7-2.6.3z"
            fill="white"
            stroke="black"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          <g transform="translate(24 0) scale(-1 1)">
            <path
              d="M4.1 20.8c-.9-.6-1.6-1.9-1.6-3.4 0-1.3.2-2.7.5-3.2.4-.6 1.1-.3 1.2.5l.2 1 .3-1.9c.1-.7.9-.9 1.3-.3.3.5.2 1.4.2 1.9l.5-1.5c.3-.6 1.1-.6 1.3.1.2.6-.1 1.7-.2 2.2.6-.4 1.3-.8 1.8-.5.6.3.5 1.2-.2 2-.8.9-1.6 2-2.7 2.8-.8.6-1.9.7-2.6.3z"
              fill="white"
              stroke="black"
              strokeWidth="1.7"
              strokeLinejoin="round"
            />
          </g>
        </mask>
      </defs>
      <rect width="24" height="24" fill="currentColor" mask={`url(#${maskId})`} />
    </svg>
  );
}

interface SectionChromeProps {
  onPressTrigger?: () => void;
  onScrollNext?: () => void;
  pressLabel?: string;
  scrollLabel?: string;
  pressPressed?: boolean;
  showSocials?: boolean;
}

/**
 * Reusable portfolio edge navigation: Contact Me, social links, and Press/Scroll indicators.
 */
export function SectionChrome({
  onPressTrigger,
  onScrollNext,
  pressLabel = "Press action",
  scrollLabel = "Scroll to next section",
  pressPressed,
  showSocials = true,
}: SectionChromeProps) {
  const handleSocialClick = (
    event: MouseEvent<HTMLAnchorElement>,
    href: string | null,
  ) => {
    if (!href) {
      event.preventDefault();
    }
  };

  const handleContactClick = (event: MouseEvent<HTMLAnchorElement>) => {
    const target = document.querySelector(HERO_CONTENT.contactHref);
    if (target) {
      event.preventDefault();
      target.scrollIntoView({ behavior: "smooth" });
    } else {
      event.preventDefault();
    }
  };

  return (
    <>
      {/* Top-right CONTACT ME link */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, ease: MOTION_EASE }}
        className="absolute top-3.5 right-4 z-30 min-[375px]:top-4 min-[375px]:right-5 sm:top-7 sm:right-8 md:top-8 md:right-10"
      >
        <a
          href={HERO_CONTENT.contactHref}
          onClick={handleContactClick}
          className="font-hero-condensed inline-flex min-h-11 items-center px-1 text-base font-bold tracking-[0.06em] text-white uppercase transition-all duration-200 hover:text-hero-lavender hover:drop-shadow-[0_0_12px_rgba(206,183,255,0.75)] min-[375px]:text-lg sm:min-h-0 sm:px-0 sm:text-xl md:text-[1.45rem]"
        >
          {HERO_CONTENT.contactLabel}
        </a>
      </motion.div>

      {/* Left social icons: horizontal row on mobile, vertical stack on tablet/desktop */}
      {showSocials && (
        <motion.nav
          aria-label="Social links"
          initial={{ opacity: 0, x: -12 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, delay: 0.1, ease: MOTION_EASE }}
          className="absolute top-3.5 left-3.5 z-30 flex flex-row items-center gap-1.5 min-[375px]:top-4 min-[375px]:left-4 min-[375px]:gap-2.5 sm:top-[28.5%] sm:left-7 sm:flex-col sm:gap-6 md:left-9 lg:left-11"
        >
          {HERO_CONTENT.socialLinks.map((item) => (
            <a
              key={item.id}
              href={item.href ?? "#"}
              target={item.href ? "_blank" : undefined}
              rel={item.href ? "noopener noreferrer" : undefined}
              aria-label={item.label}
              title={item.label}
              onClick={(event) => handleSocialClick(event, item.href)}
              className="inline-flex min-h-11 min-w-9 items-center justify-center text-[#ECE4FF]/90 transition-all duration-200 hover:scale-110 hover:text-white hover:drop-shadow-[0_0_12px_rgba(206,183,255,0.8)] focus-visible:rounded-sm sm:min-h-0 sm:min-w-0"
            >
              <SharedSocialGlyph id={item.id} />
            </a>
          ))}
        </motion.nav>
      )}

      {/* Bottom-left PRESS indicator */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.55, delay: 0.25, ease: MOTION_EASE }}
        className="absolute bottom-3.5 left-3.5 z-30 min-[375px]:bottom-4 min-[375px]:left-4 sm:bottom-7 sm:left-7 md:bottom-8 md:left-10"
      >
        <motion.button
          type="button"
          onClick={onPressTrigger}
          aria-pressed={pressPressed}
          aria-label={pressLabel}
          whileHover={{ scale: 1.06 }}
          whileTap={{ scale: 0.95 }}
          className="-m-1 block w-9 cursor-pointer border-0 bg-transparent p-1 transition-[filter] duration-200 hover:drop-shadow-[0_0_14px_rgba(206,183,255,0.85)] focus-visible:rounded-md min-[375px]:w-10 sm:m-0 sm:w-14 sm:p-0 md:w-[62px]"
        >
          <Image
            src="/images/hero/press-icon.svg"
            alt="Press Enter"
            width={78}
            height={125}
            className="h-auto w-full select-none"
          />
        </motion.button>
      </motion.div>

      {/* Bottom-right SCROLL indicator */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.55, delay: 0.25, ease: MOTION_EASE }}
        className="absolute right-3.5 bottom-3.5 z-30 min-[375px]:right-4 min-[375px]:bottom-4 sm:right-7 sm:bottom-7 md:right-10 md:bottom-8"
      >
        <motion.button
          type="button"
          onClick={onScrollNext}
          aria-label={scrollLabel}
          whileHover={{ scale: 1.06 }}
          whileTap={{ scale: 0.95 }}
          className="-m-1 block w-10 cursor-pointer border-0 bg-transparent p-1 transition-[filter] duration-200 hover:drop-shadow-[0_0_14px_rgba(206,183,255,0.85)] focus-visible:rounded-md min-[375px]:w-11 sm:m-0 sm:w-16 sm:p-0 md:w-[70px]"
        >
          <Image
            src="/images/hero/scroll-icon.svg"
            alt="Scroll down"
            width={90}
            height={126}
            className="h-auto w-full select-none"
          />
        </motion.button>
      </motion.div>
    </>
  );
}
