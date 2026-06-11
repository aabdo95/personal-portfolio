import Anthropic from "@anthropic-ai/sdk";
import { buildSystemPrompt } from "@/lib/persona";
import { getClientIp, rateLimit } from "@/lib/rate-limit";

// Node runtime (Anthropic SDK + streaming). Never edge-cache this.
export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// ---- Cost & abuse guardrails -------------------------------------------------
const MODEL = "claude-sonnet-4-6";
const MAX_OUTPUT_TOKENS = 600; // cap response length -> caps cost per message
const MAX_MESSAGES = 16; // cap conversation length sent upstream
const MAX_CHARS_PER_MESSAGE = 1500; // reject oversized inputs
// -----------------------------------------------------------------------------

type ClientMessage = { role: "user" | "assistant"; content: string };

function jsonError(message: string, status: number) {
  return new Response(JSON.stringify({ error: message }), {
    status,
    headers: { "content-type": "application/json" },
  });
}

export async function POST(req: Request) {
  // 1. Key present? If not, the chatbot is "dormant" — fail gracefully.
  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) {
    return jsonError(
      "The AI assistant isn't configured yet. Please reach out via the contact section.",
      503,
    );
  }

  // 2. Rate limit per IP.
  const ip = getClientIp(req.headers);
  const limit = rateLimit(ip);
  if (!limit.ok) {
    return jsonError(
      "You've sent a lot of messages — please give it a minute and try again.",
      429,
    );
  }

  // 3. Validate payload.
  let messages: ClientMessage[];
  try {
    const body = await req.json();
    messages = body?.messages;
    if (!Array.isArray(messages) || messages.length === 0) {
      return jsonError("No messages provided.", 400);
    }
  } catch {
    return jsonError("Invalid request body.", 400);
  }

  // Sanitise: trim count, enforce shape and length, drop empties.
  const cleaned = messages
    .slice(-MAX_MESSAGES)
    .filter(
      (m) =>
        m &&
        (m.role === "user" || m.role === "assistant") &&
        typeof m.content === "string" &&
        m.content.trim().length > 0,
    )
    .map((m) => ({ role: m.role, content: m.content.slice(0, MAX_CHARS_PER_MESSAGE) }));

  if (cleaned.length === 0) return jsonError("No valid messages provided.", 400);
  if (cleaned[cleaned.length - 1]!.role !== "user") {
    return jsonError("The last message must be from the user.", 400);
  }

  const anthropic = new Anthropic({ apiKey });

  // 4. Stream the model response back to the client as plain text chunks.
  const encoder = new TextEncoder();
  const stream = new ReadableStream({
    async start(controller) {
      try {
        const modelStream = anthropic.messages.stream({
          model: MODEL,
          max_tokens: MAX_OUTPUT_TOKENS,
          system: buildSystemPrompt(),
          messages: cleaned,
        });

        modelStream.on("text", (text) => {
          controller.enqueue(encoder.encode(text));
        });

        await modelStream.finalMessage();
        controller.close();
      } catch (err) {
        console.error("[chat] stream error:", err);
        // If nothing has streamed yet the client will surface this text.
        controller.enqueue(
          encoder.encode(
            "\n\n⚠️ Sorry — I hit an error reaching the model. Please try again in a moment.",
          ),
        );
        controller.close();
      }
    },
  });

  return new Response(stream, {
    headers: {
      "content-type": "text/plain; charset=utf-8",
      "cache-control": "no-store, no-transform",
      "x-ratelimit-remaining": String(limit.remaining),
    },
  });
}
