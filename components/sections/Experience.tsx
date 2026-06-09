"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { experience } from "@/lib/data";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Reveal } from "@/components/ui/Reveal";
import { GlassCard } from "@/components/ui/GlassCard";

export function Experience() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);

  // The vertical line "draws" itself as you scroll the timeline into view.
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 75%", "end 60%"],
  });
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="experience" className="relative z-10 px-6 py-28">
      <div className="mx-auto max-w-5xl">
        <SectionLabel
          eyebrow="02 — Experience"
          title="A short, real track record."
          description="Internships and independent builds across AI, data engineering, and finance."
        />

        <div ref={ref} className="relative mt-14 pl-2">
          {/* Rail */}
          <div className="absolute left-[7px] top-2 h-full w-px bg-white/10 sm:left-[11px]" />
          {/* Animated progress overlay on the rail */}
          <motion.div
            style={{ scaleY: reduce ? 1 : lineScale }}
            className="absolute left-[7px] top-2 h-full w-px origin-top bg-gradient-to-b from-violet via-cyan to-transparent sm:left-[11px]"
          />

          <ol className="space-y-8">
            {experience.map((job, i) => (
              <li key={`${job.org}-${i}`} className="relative pl-10 sm:pl-14">
                {/* Node */}
                <span className="absolute left-0 top-1.5 flex h-4 w-4 items-center justify-center sm:h-6 sm:w-6">
                  <span className="absolute h-full w-full rounded-full bg-violet/20" />
                  <span
                    className={
                      "relative h-2.5 w-2.5 rounded-full " +
                      (job.current
                        ? "bg-cyan shadow-[0_0_12px_2px_rgba(34,211,238,0.7)]"
                        : "bg-violet-soft")
                    }
                  />
                </span>

                <Reveal delay={i * 0.05}>
                  <GlassCard interactive glow="violet" className="p-6">
                    <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-1">
                      <div>
                        <h3 className="font-display text-xl font-semibold text-ink">
                          {job.role}
                        </h3>
                        <p className="mt-0.5 text-sm text-violet-soft">{job.org}</p>
                      </div>
                      <div className="text-right">
                        <span
                          className={
                            "inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-xs " +
                            (job.current
                              ? "bg-cyan/10 text-cyan ring-1 ring-cyan/30"
                              : "bg-white/5 text-ink-muted")
                          }
                        >
                          {job.current && (
                            <span className="h-1.5 w-1.5 rounded-full bg-cyan animate-pulse" />
                          )}
                          {job.period}
                        </span>
                        {job.location && (
                          <p className="mt-1 text-xs text-ink-faint">{job.location}</p>
                        )}
                      </div>
                    </div>

                    <p className="mt-3 text-sm leading-relaxed text-ink-muted">{job.summary}</p>

                    <ul className="mt-4 space-y-2">
                      {job.highlights.map((h, j) => (
                        <li key={j} className="flex gap-2.5 text-sm text-ink-muted">
                          <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-gradient-to-r from-violet to-cyan" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-4 flex flex-wrap gap-2">
                      {job.tags.map((t) => (
                        <span
                          key={t}
                          className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-ink-muted"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </GlassCard>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
