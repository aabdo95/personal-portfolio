import { Reveal } from "./Reveal";

type SectionLabelProps = {
  eyebrow: string;
  title: string;
  /** Optional short description under the title. */
  description?: string;
  align?: "left" | "center";
};

/** Consistent eyebrow + heading block used at the top of every section. */
export function SectionLabel({
  eyebrow,
  title,
  description,
  align = "left",
}: SectionLabelProps) {
  return (
    <div className={align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      <Reveal>
        <div
          className={
            "flex items-center gap-3 " + (align === "center" ? "justify-center" : "")
          }
        >
          <span className="h-px w-8 bg-gradient-to-r from-violet to-cyan" />
          <span className="eyebrow">{eyebrow}</span>
        </div>
      </Reveal>
      <Reveal delay={0.05}>
        <h2 className="mt-4 font-display text-4xl font-semibold tracking-tightest text-ink sm:text-5xl">
          {title}
        </h2>
      </Reveal>
      {description && (
        <Reveal delay={0.1}>
          <p className="mt-4 text-base leading-relaxed text-ink-muted">{description}</p>
        </Reveal>
      )}
    </div>
  );
}
