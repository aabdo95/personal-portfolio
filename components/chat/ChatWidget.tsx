"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";
import { profile, starterQuestions } from "@/lib/data";
import { onOpenChat } from "./chat-events";
import { ChatMessage, TypingIndicator } from "./Message";
import { CloseIcon, SendIcon, SparkleIcon } from "@/components/ui/icons";

export type Msg = { role: "user" | "assistant"; content: string };

const GREETING: Msg = {
  role: "assistant",
  content: `Hi! I'm ${profile.firstName}'s AI assistant — ask me anything about his background, projects, or fit for AI/ML and quant roles.`,
};

export function ChatWidget() {
  const reduce = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Msg[]>([GREETING]);
  const [input, setInput] = useState("");
  const [streaming, setStreaming] = useState(false);
  const [pending, setPending] = useState(false); // waiting for first token

  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const abortRef = useRef<AbortController | null>(null);

  // Allow any component (hero CTA, etc.) to open the widget.
  useEffect(() => onOpenChat(() => setOpen(true)), []);

  // Auto-scroll to the latest message.
  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, pending]);

  // Focus input when opening; close on Escape.
  useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 250);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const send = useCallback(
    async (text: string) => {
      const trimmed = text.trim();
      if (!trimmed || streaming) return;

      const next: Msg[] = [...messages, { role: "user", content: trimmed }];
      setMessages(next);
      setInput("");
      setStreaming(true);
      setPending(true);

      const controller = new AbortController();
      abortRef.current = controller;

      try {
        const res = await fetch("/api/chat", {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ messages: next }),
          signal: controller.signal,
        });

        // Friendly handling for not-configured / rate-limited / errors.
        if (!res.ok || !res.body) {
          let msg = "Sorry — I couldn't reach the assistant right now.";
          try {
            const data = await res.json();
            if (data?.error) msg = data.error;
          } catch {
            /* keep default */
          }
          setMessages((m) => [...m, { role: "assistant", content: msg }]);
          return;
        }

        // Stream tokens into the last assistant message.
        const reader = res.body.getReader();
        const decoder = new TextDecoder();
        setMessages((m) => [...m, { role: "assistant", content: "" }]);
        setPending(false);

        let acc = "";
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          acc += decoder.decode(value, { stream: true });
          setMessages((m) => {
            const copy = [...m];
            copy[copy.length - 1] = { role: "assistant", content: acc };
            return copy;
          });
        }
      } catch (err) {
        if ((err as Error).name !== "AbortError") {
          setMessages((m) => [
            ...m,
            { role: "assistant", content: "Sorry — something went wrong. Please try again." },
          ]);
        }
      } finally {
        setStreaming(false);
        setPending(false);
        abortRef.current = null;
      }
    },
    [messages, streaming],
  );

  return (
    <>
      {/* Floating launcher */}
      <AnimatePresence>
        {!open && (
          <motion.button
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Open AI assistant"
            initial={reduce ? false : { scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={reduce ? undefined : { scale: 0, opacity: 0 }}
            whileHover={reduce ? undefined : { scale: 1.05 }}
            whileTap={reduce ? undefined : { scale: 0.95 }}
            data-cursor="hover"
            className="group fixed bottom-5 right-5 z-[60] flex items-center gap-2.5 rounded-full glass-strong py-3 pl-3 pr-5 shadow-glow sm:bottom-7 sm:right-7"
          >
            <span className="relative flex h-9 w-9 items-center justify-center rounded-full bg-violet-cyan text-base-deep">
              <SparkleIcon className="h-5 w-5" />
              <span className="absolute -right-0.5 -top-0.5 flex h-3 w-3">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan" />
                <span className="relative inline-flex h-3 w-3 rounded-full bg-cyan" />
              </span>
            </span>
            <span className="text-left">
              <span className="block text-sm font-semibold text-ink">Ask my AI</span>
              <span className="block font-mono text-[10px] text-ink-faint">
                trained on my CV
              </span>
            </span>
          </motion.button>
        )}
      </AnimatePresence>

      {/* Chat panel */}
      <AnimatePresence>
        {open && (
          <motion.div
            role="dialog"
            aria-label="AI assistant chat"
            aria-modal="false"
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: 24, scale: 0.96 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="glass-strong fixed inset-x-3 bottom-3 z-[60] flex h-[min(78svh,620px)] flex-col overflow-hidden rounded-3xl sm:inset-x-auto sm:bottom-7 sm:right-7 sm:w-[400px]"
          >
            {/* Header */}
            <header className="flex items-center justify-between border-b border-white/10 px-4 py-3.5">
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-violet-cyan text-base-deep">
                  <SparkleIcon className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-ink">Ask about {profile.firstName}</p>
                  <p className="flex items-center gap-1.5 font-mono text-[10px] text-ink-faint">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                    AI · grounded in his CV
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close chat"
                data-cursor="hover"
                className="flex h-8 w-8 items-center justify-center rounded-full text-ink-muted transition-colors hover:bg-white/5 hover:text-ink"
              >
                <CloseIcon className="h-4 w-4" />
              </button>
            </header>

            {/* Messages */}
            <div ref={scrollRef} className="flex-1 space-y-4 overflow-y-auto px-4 py-4">
              {messages.map((m, i) => (
                <ChatMessage key={i} role={m.role} content={m.content} />
              ))}
              {pending && <TypingIndicator />}

              {/* Starter chips (only before the first user message) */}
              {messages.length === 1 && (
                <div className="flex flex-wrap gap-2 pt-1">
                  {starterQuestions.map((q) => (
                    <button
                      key={q}
                      type="button"
                      onClick={() => send(q)}
                      data-cursor="hover"
                      className="rounded-full border border-violet/25 bg-violet/[0.06] px-3 py-1.5 text-left text-xs text-ink-muted transition-colors hover:border-violet/50 hover:text-ink"
                    >
                      {q}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Composer */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                send(input);
              }}
              className="border-t border-white/10 p-3"
            >
              <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-2 py-1.5 focus-within:border-violet/50">
                <input
                  ref={inputRef}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask anything…"
                  aria-label="Type your question"
                  maxLength={1500}
                  className="flex-1 bg-transparent px-2.5 text-sm text-ink placeholder:text-ink-faint focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={!input.trim() || streaming}
                  aria-label="Send message"
                  data-cursor="hover"
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-violet-cyan text-base-deep transition-opacity disabled:opacity-40"
                >
                  <SendIcon className="h-4 w-4" />
                </button>
              </div>
              <p className="mt-2 px-2 text-center font-mono text-[10px] text-ink-faint">
                AI may be imperfect · verify details with {profile.firstName}
              </p>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
