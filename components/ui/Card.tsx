import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";

export type CardVariant = "default" | "elevated" | "muted";
export type CardPadding = "none" | "sm" | "md" | "lg";

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: CardVariant;
  padding?: CardPadding;
  interactive?: boolean;
  children: ReactNode;
}

const VARIANT_CLASSES: Record<CardVariant, string> = {
  default: "bg-surface border border-border",
  elevated: "bg-surface-elevated border border-border shadow-sm",
  muted: "bg-surface-muted border border-transparent",
};

const PADDING_CLASSES: Record<CardPadding, string> = {
  none: "",
  sm: "p-4 sm:p-5",
  md: "p-5 sm:p-6 md:p-7",
  lg: "p-6 sm:p-8 md:p-10",
};

/**
 * Reusable surface container with responsive padding and border tokens.
 */
export function Card({
  variant = "default",
  padding = "md",
  interactive = false,
  className,
  children,
  ...props
}: CardProps) {
  return (
    <div
      className={cn(
        "rounded-lg transition-colors duration-200",
        VARIANT_CLASSES[variant],
        PADDING_CLASSES[padding],
        interactive && "hover:border-border-strong",
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}

