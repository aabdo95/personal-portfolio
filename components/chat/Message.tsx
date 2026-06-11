import { profile } from "@/lib/data";
import { SparkleIcon } from "@/components/ui/icons";
import { cn } from "@/lib/utils";

/** A single chat bubble. Assistant messages get an avatar; user messages align right. */
export function ChatMessage({
  role,
  content,
}: {
  role: "user" | "assistant";
  content: string;
}) {
  const isUser = role === "user";
  return (
    <div className={cn("flex gap-2.5", isUser && "flex-row-reverse")}>
      {!isUser && (
        <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-violet-cyan text-base-deep">
          <SparkleIcon className="h-3.5 w-3.5" />
        </span>
      )}
      <div
        className={cn(
          "max-w-[82%] whitespace-pre-wrap rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed",
          isUser
            ? "rounded-br-md bg-violet/15 text-ink ring-1 ring-violet/25"
            : "rounded-bl-md bg-white/[0.04] text-ink-muted ring-1 ring-white/10",
        )}
      >
        {content || "​"}
      </div>
    </div>
  );
}

/** Three-dot typing indicator shown while waiting for the first token. */
export function TypingIndicator() {
  return (
    <div className="flex gap-2.5">
      <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-violet-cyan text-base-deep">
        <SparkleIcon className="h-3.5 w-3.5" />
      </span>
      <div className="flex items-center gap-1 rounded-2xl rounded-bl-md bg-white/[0.04] px-4 py-3 ring-1 ring-white/10">
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className="h-1.5 w-1.5 rounded-full bg-violet-soft animate-pulse-dot"
            style={{ animationDelay: `${i * 0.15}s` }}
          />
        ))}
      </div>
    </div>
  );
}

// Keep profile import referenced for future personalisation without tree-shaking warnings.
export const ASSISTANT_NAME = `${profile.firstName}'s assistant`;
