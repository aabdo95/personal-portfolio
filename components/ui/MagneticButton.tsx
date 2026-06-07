"use client";

import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import Link from "next/link";
import { useRef, type ReactNode } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "ghost" | "outline";

type MagneticButtonProps = {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: Variant;
  className?: string;
  /** External link target. */
  external?: boolean;
  ariaLabel?: string;
  download?: boolean;
};

const variants: Record<Variant, string> = {
  primary:
    "bg-violet-cyan text-base-deep font-semibold shadow-glow hover:shadow-[0_0_55px_-8px_rgba(139,92,246,0.7)]",
  outline:
    "glass text-ink hover:border-violet/50 hover:text-white",
  ghost: "text-ink-muted hover:text-white",
};

/**
 * A button/link that subtly leans toward the cursor (magnetic effect) and
 * scales on hover. Magnetism is disabled for reduced-motion users.
 */
export function MagneticButton({
  children,
  href,
  onClick,
  variant = "primary",
  className,
  external,
  ariaLabel,
  download,
}: MagneticButtonProps) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 200, damping: 15, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 200, damping: 15, mass: 0.4 });

  function handleMove(e: React.MouseEvent) {
    if (reduce || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const relX = e.clientX - (rect.left + rect.width / 2);
    const relY = e.clientY - (rect.top + rect.height / 2);
    x.set(relX * 0.25);
    y.set(relY * 0.3);
  }

  function reset() {
    x.set(0);
    y.set(0);
  }

  const classes = cn(
    "relative inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm transition-[box-shadow,color,border-color] duration-300 will-change-transform",
    variants[variant],
    className,
  );

  const inner = (
    <motion.div
      ref={ref}
      style={{ x: sx, y: sy }}
      onMouseMove={handleMove}
      onMouseLeave={reset}
      whileHover={reduce ? undefined : { scale: 1.04 }}
      whileTap={reduce ? undefined : { scale: 0.97 }}
      className="inline-flex"
      data-cursor="hover"
    >
      {href ? (
        external ? (
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={ariaLabel}
            download={download}
            className={classes}
          >
            {children}
          </a>
        ) : (
          <Link href={href} aria-label={ariaLabel} download={download} className={classes}>
            {children}
          </Link>
        )
      ) : (
        <button type="button" onClick={onClick} aria-label={ariaLabel} className={classes}>
          {children}
        </button>
      )}
    </motion.div>
  );

  return inner;
}
