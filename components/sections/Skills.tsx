"use client";

import { motion, useReducedMotion } from "framer-motion";
import { skillGroups } from "@/lib/data";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

export function Skills() {
  const reduce = useReducedMotion();

  return (
    <section id="skills" className="relative z-10 px-6 py-28">
      <div className="mx-auto max-w-5xl">
        <SectionLabel
          eyebrow="04 — Skills"
          title="The toolkit."
          description="From research notebooks to production pipelines."
        />

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {skillGroups.map((group, gi) => {
            const accent = group.accent === "cyan" ? "cyan" : "violet";
            return (
              <Reveal key={group.label} delay={gi * 0.08}>
                <div className="group relative h-full overflow-hidden rounded-3xl glass p-6 transition-colors duration-300 hover:border-white/20">
                  {/* Corner glow */}
                  <div
                    className={cn(
                      "pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full blur-2xl transition-opacity duration-300 group-hover:opacity-100",
                      accent === "cyan" ? "bg-cyan/15 opacity-60" : "bg-violet/15 opacity-60",
                    )}
                  />

                  <div className="relative">
                    <div className="flex items-center gap-2.5">
                      <span
                        className={cn(
                          "h-2 w-2 rounded-full",
                          accent === "cyan" ? "bg-cyan" : "bg-violet",
                        )}
                      />
                      <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-ink">
                        {group.label}
                      </h3>
                    </div>

                    <ul className="mt-5 flex flex-wrap gap-2">
                      {group.skills.map((skill, si) => (
                        <motion.li
                          key={skill}
                          initial={reduce ? false : { opacity: 0, scale: 0.9 }}
                          whileInView={{ opacity: 1, scale: 1 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.3, delay: reduce ? 0 : si * 0.04 }}
                          whileHover={reduce ? undefined : { y: -3 }}
                          className={cn(
                            "cursor-default rounded-xl border px-3 py-2 text-sm font-medium transition-colors",
                            accent === "cyan"
                              ? "border-cyan/15 bg-cyan/[0.04] text-ink hover:border-cyan/40 hover:text-cyan"
                              : "border-violet/15 bg-violet/[0.04] text-ink hover:border-violet/40 hover:text-violet-soft",
                          )}
                          data-cursor="hover"
                        >
                          {skill}
                        </motion.li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
