/**
 * Minimal event bus so any component (hero CTA, nav, etc.) can open the chat
 * widget without prop-drilling or a context provider.
 */
const OPEN_EVENT = "portfolio:open-chat";

export function openChat(prefill?: string) {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent(OPEN_EVENT, { detail: { prefill } }));
}

export function onOpenChat(handler: (prefill?: string) => void) {
  const listener = (e: Event) => handler((e as CustomEvent).detail?.prefill);
  window.addEventListener(OPEN_EVENT, listener);
  return () => window.removeEventListener(OPEN_EVENT, listener);
}
