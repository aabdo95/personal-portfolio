"use client";

import { useState } from "react";
import { projects, type Project } from "@/lib/data";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Reveal } from "@/components/ui/Reveal";
import { ArrowUpRight } from "@/components/ui/icons";
import { cn } from "@/lib/utils";

export function Projects() {
  return (
    <section id="projects" className="relative z-10 px-6 py-28">
      <div className="mx-auto max-w-5xl">
        <SectionLabel
          eyebrow="03 — Projects"
          title="Things I've built."
          description="Selected work — from a tournament-forecasting engine to full-stack systems."
        />

        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {projects.map((p, i) => (
            <Reveal
              key={p.name}
              delay={i * 0.06}
              className={p.featured ? "md:col-span-2" : ""}
            >
              <ProjectCard project={p} featured={p.featured} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectCard({ project, featured }: { project: Project; featured?: boolean }) {
  const [pos, setPos] = useState({ x: 50, y: 50 });
  const isWip = project.status === "wip";

  // Track the cursor to position a soft spotlight glow.
  function handleMove(e: React.MouseEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    setPos({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
    });
  }

  return (
    <article
      onMouseMove={handleMove}
      data-cursor="hover"
      className={cn(
        "group relative h-full overflow-hidden rounded-3xl glass p-6 transition-[transform,border-color,box-shadow] duration-300 sm:p-8",
        !isWip && "hover:-translate-y-1.5 hover:border-violet/40 hover:shadow-glow",
        isWip && "border-dashed opacity-80",
        featured && "sm:p-10",
      )}
    >
      {/* Cursor-following spotlight */}
      {!isWip && (
        <div
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            background: `radial-gradient(420px circle at ${pos.x}% ${pos.y}%, rgba(139,92,246,0.14), transparent 45%)`,
          }}
        />
      )}

      <div className="relative flex h-full flex-col">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <h3
              className={cn(
                "font-display font-semibold text-ink",
                featured ? "text-2xl sm:text-3xl" : "text-xl",
              )}
            >
              {project.name}
            </h3>
            {project.status === "live" && (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-400/10 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-emerald-300 ring-1 ring-emerald-400/20">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                Live
              </span>
            )}
            {isWip && (
              <span className="rounded-full bg-white/5 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-ink-faint ring-1 ring-white/10">
                Soon
              </span>
            )}
          </div>
        </div>

        <p
          className={cn(
            "mt-3 text-ink-muted",
            featured ? "max-w-2xl text-base leading-relaxed" : "text-sm leading-relaxed",
          )}
        >
          {featured ? project.description : project.blurb}
        </p>

        {/* Metric chips (featured) */}
        {project.metrics && (
          <div className="mt-6 flex flex-wrap gap-3">
            {project.metrics.map((m) => (
              <div
                key={m.label}
                className="rounded-2xl border border-white/10 bg-white/[0.02] px-4 py-2.5"
              >
                <div className="font-display text-xl font-semibold text-gradient">
                  {m.value}
                </div>
                <div className="font-mono text-[10px] uppercase tracking-wider text-ink-faint">
                  {m.label}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Tags */}
        <div className="mt-6 flex flex-wrap gap-2">
          {project.tags.map((t) => (
            <span
              key={t}
              className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-ink-muted"
            >
              {t}
            </span>
          ))}
        </div>

        {/* Links */}
        {project.links.length > 0 && (
          <div className="mt-6 flex flex-wrap items-center gap-4 border-t border-white/5 pt-5">
            {project.links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="hover"
                className="group/link inline-flex items-center gap-1.5 text-sm font-medium text-ink transition-colors hover:text-cyan"
              >
                {l.label}
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
              </a>
            ))}
          </div>
        )}
      </div>
    </article>
  );
}
