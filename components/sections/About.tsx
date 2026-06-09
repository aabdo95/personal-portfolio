import { profile } from "@/lib/data";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Reveal } from "@/components/ui/Reveal";
import { GlassCard } from "@/components/ui/GlassCard";

// Quick-glance facts shown in a side panel.
const facts = [
  { label: "Education", value: "BSc Computer Science" },
  { label: "University", value: "University of Leeds" },
  { label: "Standing", value: "First Class" },
  { label: "Based in", value: "Abu Dhabi, UAE" },
  { label: "Languages", value: "Arabic · English" },
  { label: "Focus", value: "AI/ML · Quant Finance" },
];

export function About() {
  return (
    <section id="about" className="relative z-10 px-6 py-28">
      <div className="mx-auto max-w-5xl">
        <SectionLabel eyebrow="01 — About" title="Where models meet markets." />

        <div className="mt-12 grid gap-8 md:grid-cols-5">
          {/* Bio */}
          <div className="md:col-span-3">
            <div className="space-y-5">
              {profile.bio.map((para, i) => (
                <Reveal key={i} delay={i * 0.08}>
                  <p className="text-lg leading-relaxed text-ink-muted">
                    {/* Emphasise a couple of key phrases */}
                    {para}
                  </p>
                </Reveal>
              ))}
            </div>
          </div>

          {/* Fact panel */}
          <div className="md:col-span-2">
            <Reveal delay={0.1}>
              <GlassCard className="p-6">
                <p className="eyebrow mb-4">At a glance</p>
                <dl className="space-y-3.5">
                  {facts.map((f) => (
                    <div
                      key={f.label}
                      className="flex items-baseline justify-between gap-4 border-b border-white/5 pb-3.5 last:border-0 last:pb-0"
                    >
                      <dt className="font-mono text-xs uppercase tracking-wider text-ink-faint">
                        {f.label}
                      </dt>
                      <dd className="text-right text-sm font-medium text-ink">{f.value}</dd>
                    </div>
                  ))}
                </dl>
              </GlassCard>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
