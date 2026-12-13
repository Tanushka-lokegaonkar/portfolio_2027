import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Container, type ContainerSize } from "./Container";

export type SectionSurface = "default" | "muted" | "surface";
export type SectionSpacing = "none" | "sm" | "md" | "lg";

interface SectionProps extends HTMLAttributes<HTMLElement> {
  surface?: SectionSurface;
  spacing?: SectionSpacing;
  contained?: boolean;
  containerSize?: ContainerSize;
  children: ReactNode;
}

const SURFACE_CLASSES: Record<SectionSurface, string> = {
  default: "bg-background",
  muted: "bg-surface-muted",
  surface: "bg-surface",
};

const SPACING_CLASSES: Record<SectionSpacing, string> = {
  none: "",
  sm: "py-10 sm:py-12 md:py-16",
  md: "py-14 sm:py-18 md:py-24",
  lg: "py-16 sm:py-24 md:py-32",
};

/**
 * Semantic page section wrapper enforcing consistent vertical rhythm and surface tokens.
 */
export function Section({
  surface = "default",
  spacing = "md",
  contained = true,
  containerSize = "default",
  className,
  children,
  ...props
}: SectionProps) {
  return (
    <section
      className={cn(
        "w-full",
        SURFACE_CLASSES[surface],
        SPACING_CLASSES[spacing],
        className,
      )}
      {...props}
    >
      {contained ? <Container size={containerSize}>{children}</Container> : children}
    </section>
  );
}

