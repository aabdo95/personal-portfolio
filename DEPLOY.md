# Deploying to Vercel

This project is structured so `vercel deploy` works out of the box — it's a standard Next.js 14
App Router app with no custom build steps.

## 1. Push to GitHub

```bash
git init
git add .
git commit -m "Initial portfolio"
git branch -M main
git remote add origin https://github.com/aabdo95/<repo>.git
git push -u origin main
```

## 2. Import into Vercel

1. Go to [vercel.com/new](https://vercel.com/new) and import the repository.
2. Framework preset is auto-detected as **Next.js** — keep the defaults.
3. Add the environment variable below before (or right after) the first deploy.

Or from the CLI:

```bash
npm i -g vercel
vercel            # preview deploy
vercel --prod     # production deploy
```

## 3. Set the Anthropic API key

The AI assistant calls the Anthropic API **server-side only**. The key is never sent to the browser.

**Vercel dashboard** → your project → **Settings → Environment Variables**:

| Name                | Value                          | Environments                     |
| ------------------- | ------------------------------ | -------------------------------- |
| `ANTHROPIC_API_KEY` | `sk-ant-...` (from console)     | Production, Preview, Development |

Get a key at <https://console.anthropic.com>. After adding it, **redeploy** so the function picks
it up. Without the key the site still works — the chat widget just reports that it isn't configured.

CLI alternative:

```bash
vercel env add ANTHROPIC_API_KEY
```

## 4. Cost guardrails (important)

The chat endpoint (`app/api/chat/route.ts`) ships with several safeguards so recruiter traffic
can't run up the bill:

- **Max output tokens** capped at `600` per reply (`MAX_OUTPUT_TOKENS`).
- **Per-IP rate limit**: 20 messages / 10 minutes (`lib/rate-limit.ts`).
- **Conversation + input caps**: at most 16 messages sent upstream, 1500 chars per message.
- **Model**: `claude-sonnet-4-6` — strong but cost-efficient. Change `MODEL` in the route to swap.

These are all constants at the top of `app/api/chat/route.ts` / `lib/rate-limit.ts` — tune to taste.

> **Note on rate limiting at scale.** The limiter is in-memory, so on serverless it's per warm
> instance/region rather than a hard global cap. That's intentionally conservative and fine for a
> portfolio. For a strict global limit, back it with **Vercel KV** or **Upstash Redis** (swap the
> Map in `lib/rate-limit.ts` for a Redis `INCR` + `EXPIRE`). You can also cap spend with a usage
> limit in the Anthropic console.

## 5. Custom domain (optional)

When you get a domain, add it in **Vercel → Settings → Domains**, then update the `site.url`
constant in [`lib/data.ts`](./lib/data.ts) so canonical/OG metadata points at it.

## 6. Final checklist

- [ ] `cv.pdf` added to `/public`
- [ ] `ANTHROPIC_API_KEY` set in Vercel, then redeployed
- [ ] (Optional) Formspree ID set in `lib/data.ts` for the contact form
- [ ] (Optional) Custom domain + `site.url` updated
