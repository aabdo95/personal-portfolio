"use client";

import { motion, useReducedMotion } from "framer-motion";
import { profile } from "@/lib/data";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { openChat } from "@/components/chat/chat-events";
import {
  ArrowDown,
  GitHubIcon,
  LinkedInIcon,
  MailIcon,
  PinIcon,
  SparkleIcon,
} from "@/components/ui/icons";

// Orchestrated entrance: children fade up in sequence on load.
const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.15 } },
};
const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
};

export function Hero() {
  const reduce = useReducedMotion();
  const variants = reduce ? undefined : item;

  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] items-center justify-center px-6 pt-28 pb-20"
    >
      <motion.div
        variants={reduce ? undefined : container}
        initial={reduce ? false : "hidden"}
        animate="show"
        className="relative z-10 mx-auto flex max-w-4xl flex-col items-center text-center"
      >
        {/* Availability badge */}
        <motion.div variants={variants}>
          <div className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400/70" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            <span className="font-mono text-ink-muted">
              Open to AI/ML & Quant internships · 2026
            </span>
          </div>
        </motion.div>

        {/* Location */}
        <motion.div
          variants={variants}
          className="mt-6 flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.2em] text-ink-faint"
        >
          <PinIcon className="h-3.5 w-3.5 text-violet-soft" />
          {profile.location}
        </motion.div>

        {/* Name */}
        <motion.h1
          variants={variants}
          className="mt-4 font-display text-5xl font-semibold leading-[0.95] tracking-tightest text-ink sm:text-7xl md:text-8xl"
        >
          Abdelrahman
          <br />
          <span className="text-shimmer">Ahmed</span>
        </motion.h1>

        {/* Positioning */}
        <motion.p
          variants={variants}
          className="mt-7 max-w-xl text-balance text-lg leading-relaxed text-ink-muted sm:text-xl"
        >
          <span className="text-ink">AI/ML Engineer</span> &amp;{" "}
          <span className="text-ink">Quant-in-training</span>. Computer Science at the
          University of Leeds — turning messy data into systems that decide.
        </motion.p>

        {/* CTAs */}
        <motion.div
          variants={variants}
          className="mt-10 flex flex-col items-center gap-3 sm:flex-row"
        >
          <MagneticButton onClick={() => openChat()} variant="primary" ariaLabel="Open the AI assistant">
            <SparkleIcon className="h-4 w-4" />
            Ask my AI about me
          </MagneticButton>
          <MagneticButton href="#projects" variant="outline">
            View projects
          </MagneticButton>
        </motion.div>

        {/* Socials */}
        <motion.div variants={variants} className="mt-10 flex items-center gap-4">
          {[
            { href: profile.links.github, label: "GitHub", Icon: GitHubIcon },
            { href: profile.links.linkedin, label: "LinkedIn", Icon: LinkedInIcon },
            { href: `mailto:${profile.links.email}`, label: "Email", Icon: MailIcon },
          ].map(({ href, label, Icon }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith("http") ? "_blank" : undefined}
              rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
              aria-label={label}
              data-cursor="hover"
              className="text-ink-faint transition-colors hover:text-cyan"
            >
              <Icon className="h-5 w-5" />
            </a>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll cue */}
      {!reduce && (
        <motion.a
          href="#about"
          aria-label="Scroll to about"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 text-ink-faint"
          data-cursor="hover"
        >
          <motion.span
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            className="block"
          >
            <ArrowDown className="h-5 w-5" />
          </motion.span>
        </motion.a>
      )}
    </section>
  );
}
