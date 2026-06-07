"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Custom cursor: a small solid dot that tracks instantly, plus a larger ring
 * that trails with easing and grows over interactive elements ([data-cursor]).
 *
 * Disabled entirely on touch devices and for users who prefer reduced motion —
 * in those cases the native cursor is left untouched.
 */
export function CustomCursor() {
  const ringRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduce) return;

    setEnabled(true);
    document.body.setAttribute("data-custom-cursor", "on");

    const ring = ringRef.current!;
    const dot = dotRef.current!;

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let ringX = mouseX;
    let ringY = mouseY;
    let raf = 0;

    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      dot.style.transform = `translate(${mouseX}px, ${mouseY}px)`;
      // Grow the ring when hovering interactive elements.
      const target = e.target as HTMLElement;
      const interactive = target.closest(
        "[data-cursor='hover'], a, button, input, textarea, [role='button']",
      );
      ring.dataset.hover = interactive ? "true" : "false";
    };

    const loop = () => {
      ringX += (mouseX - ringX) * 0.18;
      ringY += (mouseY - ringY) * 0.18;
      ring.style.transform = `translate(${ringX}px, ${ringY}px)`;
      raf = requestAnimationFrame(loop);
    };

    const onLeave = () => {
      ring.style.opacity = "0";
      dot.style.opacity = "0";
    };
    const onEnter = () => {
      ring.style.opacity = "1";
      dot.style.opacity = "1";
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    document.addEventListener("mouseenter", onEnter);
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      document.removeEventListener("mouseenter", onEnter);
      document.body.removeAttribute("data-custom-cursor");
    };
  }, []);

  if (!enabled) return null;

  return (
    <>
      <div
        ref={dotRef}
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[9999] -ml-[3px] -mt-[3px] h-1.5 w-1.5 rounded-full bg-cyan mix-blend-screen"
      />
      <div
        ref={ringRef}
        aria-hidden
        data-hover="false"
        className="pointer-events-none fixed left-0 top-0 z-[9999] -ml-4 -mt-4 h-8 w-8 rounded-full border border-violet-soft/70 transition-[width,height,opacity,background-color,margin] duration-200 ease-out data-[hover=true]:-ml-7 data-[hover=true]:-mt-7 data-[hover=true]:h-14 data-[hover=true]:w-14 data-[hover=true]:border-cyan/60 data-[hover=true]:bg-cyan/5"
      />
    </>
  );
}
