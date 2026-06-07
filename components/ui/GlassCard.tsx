"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type GlassCardProps = {
  children: ReactNode;
  className?: string;
  /** Adds a hover "lift + glow" interaction. */
  interactive?: boolean;
  glow?: "violet" | "cyan" | "none";
};

/**
 * Frosted-glass surface — the recurring material of the site.
 * When `interactive`, it lifts and gains an accent glow on hover.
 */
export function GlassCard({
  children,
  className,
  interactive = false,
  glow = "violet",
}: GlassCardProps) {
  const reduce = useReducedMotion();

  const glowClass =
    glow === "violet"
      ? "hover:shadow-glow hover:border-violet/40"
      : glow === "cyan"
        ? "hover:shadow-glow-cyan hover:border-cyan/40"
        : "";

  return (
    <motion.div
      whileHover={interactive && !reduce ? { y: -6 } : undefined}
      transition={{ type: "spring", stiffness: 250, damping: 20 }}
      className={cn(
        "glass rounded-3xl",
        interactive && "transition-[border-color,box-shadow] duration-300",
        interactive && glowClass,
        className,
      )}
    >
      {children}
    </motion.div>
  );
}
