"use client";

import { useEffect, useRef } from "react";

/**
 * Hand-rolled canvas constellation field.
 *
 * Design goals:
 *  - Tasteful & low-opacity so text stays readable.
 *  - Subtly reacts to the cursor (nearby particles drift toward it; a faint
 *    "aura" of links brightens around the pointer).
 *  - Performant: particle count + DPR scale down on small screens, the loop
 *    pauses when the tab is hidden, and it bails out entirely under
 *    prefers-reduced-motion (a static low-density field is drawn instead).
 */

type Particle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
};

const VIOLET = "139,92,246";
const CYAN = "34,211,238";

export function ParticleField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let particles: Particle[] = [];
    let raf = 0;
    let running = true;

    const mouse = { x: -9999, y: -9999, active: false };

    function densityFor(w: number) {
      // Roughly one particle per ~14k px², capped for performance.
      const target = Math.round((w * height) / 14000);
      return Math.min(reduce ? 45 : 110, Math.max(28, target));
    }

    function resize() {
      const rect = canvas!.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas!.width = Math.floor(width * dpr);
      canvas!.height = Math.floor(height * dpr);
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = densityFor(width);
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.25,
        vy: (Math.random() - 0.5) * 0.25,
        r: Math.random() * 1.6 + 0.6,
      }));
    }

    const LINK_DIST = 130;
    const MOUSE_DIST = 170;

    function draw() {
      ctx!.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i]!;

        if (!reduce) {
          p.x += p.vx;
          p.y += p.vy;

          // Gentle pull toward the cursor for nearby particles.
          if (mouse.active) {
            const dx = mouse.x - p.x;
            const dy = mouse.y - p.y;
            const dist = Math.hypot(dx, dy);
            if (dist < MOUSE_DIST && dist > 0.01) {
              const force = (1 - dist / MOUSE_DIST) * 0.5;
              p.x += (dx / dist) * force;
              p.y += (dy / dist) * force;
            }
          }

          // Wrap around edges.
          if (p.x < -10) p.x = width + 10;
          if (p.x > width + 10) p.x = -10;
          if (p.y < -10) p.y = height + 10;
          if (p.y > height + 10) p.y = -10;
        }

        // Particle dot.
        ctx!.beginPath();
        ctx!.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx!.fillStyle = `rgba(${i % 5 === 0 ? CYAN : VIOLET},0.55)`;
        ctx!.fill();

        // Links to subsequent particles.
        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j]!;
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const dist = Math.hypot(dx, dy);
          if (dist < LINK_DIST) {
            const base = 1 - dist / LINK_DIST;

            // Brighten links near the cursor.
            let alpha = base * 0.12;
            let color = VIOLET;
            if (mouse.active) {
              const mx = (p.x + q.x) / 2 - mouse.x;
              const my = (p.y + q.y) / 2 - mouse.y;
              const md = Math.hypot(mx, my);
              if (md < MOUSE_DIST) {
                const boost = 1 - md / MOUSE_DIST;
                alpha = base * (0.12 + boost * 0.4);
                if (boost > 0.5) color = CYAN;
              }
            }

            ctx!.beginPath();
            ctx!.moveTo(p.x, p.y);
            ctx!.lineTo(q.x, q.y);
            ctx!.strokeStyle = `rgba(${color},${alpha})`;
            ctx!.lineWidth = 0.6;
            ctx!.stroke();
          }
        }
      }
    }

    function loop() {
      if (!running) return;
      draw();
      raf = requestAnimationFrame(loop);
    }

    // --- events -------------------------------------------------------------
    const onMouseMove = (e: MouseEvent) => {
      const rect = canvas!.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
      mouse.active = true;
    };
    const onMouseLeave = () => {
      mouse.active = false;
      mouse.x = -9999;
      mouse.y = -9999;
    };
    const onVisibility = () => {
      running = !document.hidden;
      if (running && !reduce) loop();
    };

    let resizeTimer: ReturnType<typeof setTimeout>;
    const onResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(resize, 150);
    };

    resize();
    if (reduce) {
      // Static frame — no animation loop.
      draw();
    } else {
      window.addEventListener("mousemove", onMouseMove, { passive: true });
      window.addEventListener("mouseout", onMouseLeave);
      document.addEventListener("visibilitychange", onVisibility);
      loop();
    }
    window.addEventListener("resize", onResize);

    return () => {
      running = false;
      cancelAnimationFrame(raf);
      clearTimeout(resizeTimer);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseout", onMouseLeave);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className="pointer-events-none fixed inset-0 h-full w-full opacity-70 mask-fade-b"
    />
  );
}
