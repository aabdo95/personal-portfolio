/**
 * Tiny in-memory IP rate limiter (fixed window).
 *
 * Good enough to stop a single recruiter session — or a casual abuser — from
 * running up the Anthropic bill. For serverless this lives per warm instance,
 * which is intentionally conservative. For a hard global cap across regions,
 * swap this for Upstash Redis / Vercel KV (see DEPLOY.md).
 */

type Bucket = { count: number; resetAt: number };

const buckets = new Map<string, Bucket>();

// Defaults: 20 messages per 10 minutes per IP.
const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS = 20;

export type RateLimitResult = {
  ok: boolean;
  remaining: number;
  resetAt: number;
};

export function rateLimit(
  ip: string,
  { windowMs = WINDOW_MS, max = MAX_REQUESTS } = {},
): RateLimitResult {
  const now = Date.now();
  const existing = buckets.get(ip);

  if (!existing || now > existing.resetAt) {
    const bucket = { count: 1, resetAt: now + windowMs };
    buckets.set(ip, bucket);
    return { ok: true, remaining: max - 1, resetAt: bucket.resetAt };
  }

  existing.count += 1;
  const ok = existing.count <= max;
  return { ok, remaining: Math.max(0, max - existing.count), resetAt: existing.resetAt };
}

/** Best-effort client IP extraction from common proxy headers. */
export function getClientIp(headers: Headers): string {
  const forwarded = headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0]!.trim();
  return headers.get("x-real-ip") ?? "unknown";
}

// Opportunistically evict stale buckets so the map can't grow unbounded.
if (typeof setInterval !== "undefined") {
  const timer = setInterval(
    () => {
      const now = Date.now();
      for (const [ip, b] of buckets) if (now > b.resetAt) buckets.delete(ip);
    },
    5 * 60 * 1000,
  );
  // Don't keep the process alive just for cleanup.
  if (typeof timer === "object" && "unref" in timer) (timer as { unref: () => void }).unref();
}
