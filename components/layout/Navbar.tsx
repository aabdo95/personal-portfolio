"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { useEffect, useState } from "react";
import { navItems, profile } from "@/lib/data";
import { cn } from "@/lib/utils";
import { DownloadIcon } from "@/components/ui/icons";

/**
 * Fixed glass navbar with anchored links, scroll-spy active state, a
 * "Download CV" action, and an accessible mobile drawer.
 */
export function Navbar() {
  const reduce = useReducedMotion();
  const [active, setActive] = useState("home");
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  // Scroll-spy: highlight the section currently in view.
  useEffect(() => {
    const sections = navItems
      .map((n) => document.getElementById(n.href.slice(1)))
      .filter(Boolean) as HTMLElement[];

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 },
    );
    sections.forEach((s) => observer.observe(s));

    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  // Lock body scroll while the mobile drawer is open.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-4">
      <motion.nav
        initial={reduce ? false : { y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className={cn(
          "flex w-full max-w-5xl items-center justify-between rounded-full px-4 py-2.5 transition-all duration-300 sm:px-5",
          scrolled ? "glass-strong" : "glass",
        )}
      >
        {/* Wordmark */}
        <Link
          href="#home"
          className="group flex items-center gap-2 pl-1 pr-3"
          aria-label="Back to top"
          data-cursor="hover"
        >
          <span className="relative flex h-2.5 w-2.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan/60 [animation-duration:2.5s]" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-violet-cyan" />
          </span>
          <span className="font-display text-sm font-semibold tracking-tight text-ink">
            AA<span className="text-violet-soft">.</span>
          </span>
        </Link>

        {/* Desktop links */}
        <ul className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => {
            const id = item.href.slice(1);
            const isActive = active === id;
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  data-cursor="hover"
                  className={cn(
                    "relative rounded-full px-3.5 py-1.5 text-sm transition-colors duration-200",
                    isActive ? "text-white" : "text-ink-muted hover:text-ink",
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 -z-10 rounded-full bg-white/[0.06] ring-1 ring-white/10"
                      transition={{ type: "spring", stiffness: 350, damping: 30 }}
                    />
                  )}
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-2">
          {/* Download CV */}
          <a
            href={profile.links.cv}
            download
            data-cursor="hover"
            className="hidden items-center gap-2 rounded-full bg-violet-cyan px-4 py-2 text-sm font-semibold text-base-deep shadow-glow transition-shadow hover:shadow-[0_0_45px_-8px_rgba(139,92,246,0.75)] sm:inline-flex"
          >
            <DownloadIcon className="h-4 w-4" />
            CV
          </a>

          {/* Mobile toggle */}
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            className="flex h-9 w-9 items-center justify-center rounded-full glass md:hidden"
          >
            <div className="relative h-3.5 w-5">
              <span
                className={cn(
                  "absolute left-0 h-0.5 w-4 rounded bg-ink transition-all duration-300",
                  open ? "top-1.5 rotate-45" : "top-0.5",
                )}
              />
              <span
                className={cn(
                  "absolute left-0 top-1.5 h-0.5 w-4 rounded bg-ink transition-all duration-300",
                  open ? "opacity-0" : "opacity-100",
                )}
              />
              <span
                className={cn(
                  "absolute left-0 h-0.5 w-4 rounded bg-ink transition-all duration-300",
                  open ? "top-1.5 -rotate-45" : "top-2.5",
                )}
              />
            </div>
          </button>
        </div>
      </motion.nav>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 top-0 z-40 md:hidden"
            onClick={() => setOpen(false)}
          >
            <div className="absolute inset-0 bg-base-deep/80 backdrop-blur-sm" />
            <motion.div
              initial={{ y: -16, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -16, opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="glass-strong absolute inset-x-4 top-20 rounded-3xl p-3"
              onClick={(e) => e.stopPropagation()}
            >
              <ul className="flex flex-col">
                {navItems.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className={cn(
                        "block rounded-2xl px-4 py-3 text-base transition-colors",
                        active === item.href.slice(1)
                          ? "bg-white/[0.06] text-white"
                          : "text-ink-muted hover:bg-white/[0.04] hover:text-ink",
                      )}
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
              <a
                href={profile.links.cv}
                download
                className="mt-2 flex items-center justify-center gap-2 rounded-2xl bg-violet-cyan px-4 py-3 font-semibold text-base-deep"
              >
                <DownloadIcon className="h-4 w-4" />
                Download CV
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
