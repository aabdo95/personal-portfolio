# Abdelrahman Ahmed — Portfolio

A dark, futuristic personal portfolio for AI/ML engineering & quantitative finance roles.
Single-page scroll experience with an **AI assistant trained on my CV** as the centerpiece.

> AI/ML Engineer & Quant-in-training · BSc Computer Science, University of Leeds · Abu Dhabi

![Built with Next.js](https://img.shields.io/badge/Next.js-14-000) ![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6) ![Tailwind](https://img.shields.io/badge/Tailwind-3-38bdf8)

## Features

- **AI chat assistant** — ask about my background; answers stream token-by-token from the
  Anthropic API (Claude Sonnet), grounded in my real CV, rate-limited to control cost.
- **Hand-rolled particle constellation** background that reacts to the cursor (no heavy library).
- **Glassmorphism** UI, violet/cyan neon accents, grain + layered glows for depth.
- **Motion**: custom cursor, magnetic buttons, scroll-reveals, animated timeline — all gated
  behind `prefers-reduced-motion`.
- **Responsive**, **accessible** (keyboard nav, focus states, alt text), and **SEO-ready**
  (metadata, dynamic Open Graph image, sitemap, robots).

## Tech stack

Next.js 14 (App Router) · TypeScript · Tailwind CSS · Framer Motion · Anthropic SDK · Vercel.

## Getting started

```bash
# 1. Install dependencies
npm install

# 2. Configure environment
cp .env.example .env.local
#   then add your ANTHROPIC_API_KEY (optional — the site runs without it,
#   the chatbot just reports it's not configured)

# 3. Run the dev server
npm run dev
# → http://localhost:3000
```

### Scripts

| Command         | Description                       |
| --------------- | --------------------------------- |
| `npm run dev`   | Start the dev server              |
| `npm run build` | Production build                  |
| `npm run start` | Serve the production build        |
| `npm run lint`  | Lint with `eslint-config-next`    |

## Environment variables

| Variable             | Required | Purpose                                                        |
| -------------------- | -------- | -------------------------------------------------------------- |
| `ANTHROPIC_API_KEY`  | For chat | Server-side key for the Claude API. Never exposed to clients.  |
| `NEXT_PUBLIC_SITE_URL` | No     | Override the canonical/OG base URL (defaults to `lib/data.ts`).|

## Make it yours

Almost everything is driven from **one file**: [`lib/data.ts`](./lib/data.ts).

- **CV**: drop `cv.pdf` into [`/public`](./public) — the download buttons are pre-wired.
- **Projects / experience / skills / bio / links**: edit `lib/data.ts`. The AI assistant's
  knowledge ([`lib/persona.ts`](./lib/persona.ts)) is generated from the same file, so it stays
  in sync automatically.
- **Contact form**: set `formspreeId` in `lib/data.ts` to wire up the form (otherwise it shows a
  graceful "not connected" state — it never fakes a submit).
- **Domain**: update the `site.url` constant in `lib/data.ts`.

## Project structure

```
app/            routes, layout, SEO, API (chat) route, OG image
components/
  background/   particle field + grain/glow overlay
  ui/           glass card, magnetic button, custom cursor, reveal, icons
  layout/       navbar, footer
  sections/     hero, about, experience, projects, skills, contact
  chat/         AI assistant widget (launcher, panel, messages)
lib/            data (source of truth), persona, rate-limit, utils
```

## Deployment

See [DEPLOY.md](./DEPLOY.md) for Vercel setup, the Anthropic key, and cost guardrails.
