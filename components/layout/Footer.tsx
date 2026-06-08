import { profile } from "@/lib/data";
import { GitHubIcon, LinkedInIcon, MailIcon } from "@/components/ui/icons";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative z-10 border-t border-white/5 px-6 py-10">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-6 sm:flex-row">
        <div className="text-center sm:text-left">
          <p className="font-display text-sm font-semibold text-ink">{profile.name}</p>
          <p className="mt-1 font-mono text-xs text-ink-faint">
            © {year} · Built with Next.js, Tailwind & Framer Motion
          </p>
        </div>

        <div className="flex items-center gap-3">
          <a
            href={profile.links.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            data-cursor="hover"
            className="flex h-10 w-10 items-center justify-center rounded-full glass text-ink-muted transition-colors hover:text-cyan hover:border-cyan/40"
          >
            <GitHubIcon className="h-5 w-5" />
          </a>
          <a
            href={profile.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            data-cursor="hover"
            className="flex h-10 w-10 items-center justify-center rounded-full glass text-ink-muted transition-colors hover:text-cyan hover:border-cyan/40"
          >
            <LinkedInIcon className="h-5 w-5" />
          </a>
          <a
            href={`mailto:${profile.links.email}`}
            aria-label="Email"
            data-cursor="hover"
            className="flex h-10 w-10 items-center justify-center rounded-full glass text-ink-muted transition-colors hover:text-cyan hover:border-cyan/40"
          >
            <MailIcon className="h-5 w-5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
