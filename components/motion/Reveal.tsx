"use client";

import type { ReactNode } from "react";
import { motion, type HTMLMotionProps } from "framer-motion";
import {
  fadeInVariants,
  fadeUpVariants,
  staggerContainerVariants,
  VIEWPORT_ONCE,
} from "@/lib/motion";

interface RevealProps extends Omit<HTMLMotionProps<"div">, "children"> {
  children: ReactNode;
  variant?: "fadeUp" | "fadeIn";
  delay?: number;
}

/**
 * Scroll-triggered entrance animation wrapper using standardized Framer Motion presets.
 */
export function Reveal({
  children,
  variant = "fadeUp",
  delay = 0,
  className,
  ...props
}: RevealProps) {
  const variants = variant === "fadeIn" ? fadeInVariants : fadeUpVariants;

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT_ONCE}
      variants={variants}
      transition={{ delay }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
}

interface StaggerGroupProps extends Omit<HTMLMotionProps<"div">, "children"> {
  children: ReactNode;
}

/**
 * Staggers child StaggerItem animations when entering the viewport.
 */
export function StaggerGroup({
  children,
  className,
  ...props
}: StaggerGroupProps) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT_ONCE}
      variants={staggerContainerVariants}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
}

interface StaggerItemProps extends Omit<HTMLMotionProps<"div">, "children"> {
  children: ReactNode;
}

/**
 * Individual staggered element intended for use inside StaggerGroup.
 */
export function StaggerItem({
  children,
  className,
  ...props
}: StaggerItemProps) {
  return (
    <motion.div variants={fadeUpVariants} className={className} {...props}>
      {children}
    </motion.div>
  );
}

