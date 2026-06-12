"use client";

import { useState, type FormEvent } from "react";
import { profile, site } from "@/lib/data";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Reveal } from "@/components/ui/Reveal";
import { GlassCard } from "@/components/ui/GlassCard";
import { GitHubIcon, LinkedInIcon, MailIcon, SendIcon } from "@/components/ui/icons";

type Status = "idle" | "submitting" | "success" | "error";

export function Contact() {
  const [status, setStatus] = useState<Status>("idle");
  const formConfigured = Boolean(site.formspreeId);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!formConfigured) return;
    setStatus("submitting");

    const form = e.currentTarget;
    const data = new FormData(form);
    try {
      const res = await fetch(`https://formspree.io/f/${site.formspreeId}`, {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      });
      if (res.ok) {
        setStatus("success");
        form.reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  return (
    <section id="contact" className="relative z-10 px-6 py-28">
      <div className="mx-auto max-w-5xl">
        <SectionLabel
          eyebrow="05 — Contact"
          title="Let's talk."
          description="Recruiting for an AI/ML or quant role, or just curious? Reach out — I reply quickly."
        />

        <div className="mt-12 grid gap-6 md:grid-cols-5">
          {/* Direct links */}
          <div className="md:col-span-2">
            <Reveal>
              <div className="flex h-full flex-col gap-3">
                <ContactLink
                  href={`mailto:${profile.links.email}`}
                  Icon={MailIcon}
                  label="Email"
                  value={profile.links.email}
                />
                <ContactLink
                  href={profile.links.linkedin}
                  Icon={LinkedInIcon}
                  label="LinkedIn"
                  value="/in/abdelaahmed"
                  external
                />
                <ContactLink
                  href={profile.links.github}
                  Icon={GitHubIcon}
                  label="GitHub"
                  value="/aabdo95"
                  external
                />
              </div>
            </Reveal>
          </div>

          {/* Form */}
          <div className="md:col-span-3">
            <Reveal delay={0.1}>
              <GlassCard className="p-6 sm:p-8">
                {status === "success" ? (
                  <div className="flex min-h-[18rem] flex-col items-center justify-center text-center">
                    <div className="flex h-14 w-14 items-center justify-center rounded-full bg-cyan/10 ring-1 ring-cyan/30">
                      <SendIcon className="h-6 w-6 text-cyan" />
                    </div>
                    <h3 className="mt-4 font-display text-xl font-semibold text-ink">
                      Message sent
                    </h3>
                    <p className="mt-2 text-sm text-ink-muted">
                      Thanks for reaching out — I&apos;ll get back to you soon.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid gap-4 sm:grid-cols-2">
                      <Field label="Name" name="name" type="text" placeholder="Jane Recruiter" />
                      <Field
                        label="Email"
                        name="email"
                        type="email"
                        placeholder="jane@company.com"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="message"
                        className="mb-1.5 block font-mono text-xs uppercase tracking-wider text-ink-faint"
                      >
                        Message
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        required
                        rows={5}
                        placeholder="Tell me about the role or what you'd like to know…"
                        className="w-full resize-none rounded-2xl border border-white/10 bg-white/[0.02] px-4 py-3 text-sm text-ink placeholder:text-ink-faint transition-colors focus:border-violet/50 focus:outline-none focus:ring-1 focus:ring-violet/40"
                      />
                    </div>

                    {!formConfigured && (
                      <p className="rounded-xl border border-amber-400/20 bg-amber-400/[0.06] px-3 py-2 font-mono text-xs text-amber-200/90">
                        Form not yet connected. Set a Formspree ID in{" "}
                        <code>lib/data.ts</code>, or email me directly.
                      </p>
                    )}
                    {status === "error" && (
                      <p className="font-mono text-xs text-red-400">
                        Something went wrong — please email me directly.
                      </p>
                    )}

                    <button
                      type="submit"
                      disabled={!formConfigured || status === "submitting"}
                      data-cursor="hover"
                      className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-violet-cyan px-6 py-3 text-sm font-semibold text-base-deep shadow-glow transition-all hover:shadow-[0_0_45px_-8px_rgba(139,92,246,0.75)] disabled:cursor-not-allowed disabled:opacity-50 disabled:shadow-none"
                    >
                      {status === "submitting" ? "Sending…" : "Send message"}
                      <SendIcon className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                    </button>
                  </form>
                )}
              </GlassCard>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  name,
  type,
  placeholder,
}: {
  label: string;
  name: string;
  type: string;
  placeholder: string;
}) {
  return (
    <div>
      <label
        htmlFor={name}
        className="mb-1.5 block font-mono text-xs uppercase tracking-wider text-ink-faint"
      >
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required
        placeholder={placeholder}
        className="w-full rounded-2xl border border-white/10 bg-white/[0.02] px-4 py-3 text-sm text-ink placeholder:text-ink-faint transition-colors focus:border-violet/50 focus:outline-none focus:ring-1 focus:ring-violet/40"
      />
    </div>
  );
}

function ContactLink({
  href,
  Icon,
  label,
  value,
  external,
}: {
  href: string;
  Icon: (props: { className?: string }) => JSX.Element;
  label: string;
  value: string;
  external?: boolean;
}) {
  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      data-cursor="hover"
      className="group flex flex-1 items-center gap-4 rounded-3xl glass px-5 py-4 transition-[border-color,transform] duration-300 hover:-translate-y-0.5 hover:border-cyan/40"
    >
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white/[0.04] text-ink-muted transition-colors group-hover:text-cyan">
        <Icon className="h-5 w-5" />
      </span>
      <span className="min-w-0">
        <span className="block font-mono text-xs uppercase tracking-wider text-ink-faint">
          {label}
        </span>
        <span className="block truncate text-sm font-medium text-ink">{value}</span>
      </span>
    </a>
  );
}
