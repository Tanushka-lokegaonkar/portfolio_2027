import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";

export type BadgeVariant = "default" | "accent" | "outline";

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
  children: ReactNode;
}

const BADGE_CLASSES: Record<BadgeVariant, string> = {
  default: "bg-surface-muted text-foreground-muted border border-transparent",
  accent: "bg-accent text-accent-foreground border border-transparent",
  outline: "bg-transparent text-foreground-muted border border-border",
};

/**
 * Compact pill badge for tags, skills, categories, and metadata labels.
 */
export function Badge({
  variant = "default",
  className,
  children,
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-pill px-3 py-1 text-xs font-medium leading-none",
        BADGE_CLASSES[variant],
        className,
      )}
      {...props}
    >
      {children}
    </span>
  );
}

