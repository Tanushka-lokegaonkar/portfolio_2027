import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";

export type HeadingLevel = "h1" | "h2" | "h3" | "h4";
export type HeadingSize = "display" | "h1" | "h2" | "h3" | "h4";

interface HeadingProps extends HTMLAttributes<HTMLHeadingElement> {
  as?: HeadingLevel;
  size?: HeadingSize;
  children: ReactNode;
}

const HEADING_CLASSES: Record<HeadingSize, string> = {
  display:
    "font-display text-4xl font-semibold tracking-tight leading-[1.08] sm:text-5xl lg:text-6xl",
  h1: "font-display text-3xl font-semibold tracking-tight leading-[1.12] sm:text-4xl lg:text-5xl",
  h2: "font-display text-2xl font-semibold tracking-tight leading-[1.18] sm:text-3xl lg:text-4xl",
  h3: "font-display text-xl font-semibold tracking-tight leading-[1.25] sm:text-2xl",
  h4: "font-display text-lg font-medium tracking-tight leading-[1.3] sm:text-xl",
};

/**
 * Responsive display and section heading primitive mapped to design system typography tokens.
 */
export function Heading({
  as: Tag = "h2",
  size,
  className,
  children,
  ...props
}: HeadingProps) {
  const resolvedSize = size ?? Tag;
  return (
    <Tag
      className={cn("text-foreground", HEADING_CLASSES[resolvedSize], className)}
      {...props}
    >
      {children}
    </Tag>
  );
}

export type TextVariant = "lead" | "body" | "muted" | "caption" | "mono";

interface TextProps extends HTMLAttributes<HTMLElement> {
  as?: "p" | "span" | "div";
  variant?: TextVariant;
  children: ReactNode;
}

const TEXT_CLASSES: Record<TextVariant, string> = {
  lead: "text-base leading-relaxed text-foreground-muted sm:text-lg md:text-xl",
  body: "text-sm leading-relaxed text-foreground sm:text-base",
  muted: "text-sm leading-relaxed text-foreground-muted sm:text-base",
  caption: "text-xs leading-normal text-foreground-subtle sm:text-sm",
  mono: "font-mono text-xs tracking-wide uppercase text-foreground-subtle sm:text-sm",
};

/**
 * Reusable body, lead, caption, and monospace label typography primitive.
 */
export function Text({
  as: Tag = "p",
  variant = "body",
  className,
  children,
  ...props
}: TextProps) {
  return (
    <Tag className={cn(TEXT_CLASSES[variant], className)} {...props}>
      {children}
    </Tag>
  );
}

