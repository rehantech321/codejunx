"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { MessageCircle, Send, X } from "lucide-react";
import type { ChatMessage } from "@/types";
import { useAuth } from "@/lib/auth-context";
import { ensureChat, markChatRead, sendMessage, subscribeToChat, subscribeToMessages } from "@/lib/chat";
import { cn } from "@/lib/utils";

export function ChatWidget() {
  const { user, isAdmin, isAnonymous, loading } = useAuth();
  const pathname = usePathname();
  const signedIn = !loading && !!user && !isAnonymous;

  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [unread, setUnread] = useState(false);
  const [draft, setDraft] = useState("");
  const [sending, setSending] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  const enabled = signedIn && !isAdmin && !pathname?.startsWith("/admin");

  useEffect(() => {
    if (!enabled || !user) return;
    ensureChat(user.uid, user.displayName ?? "", user.email ?? "");
    const unsubChat = subscribeToChat(user.uid, (chat) => setUnread(!!chat?.unreadByUser));
    const unsubMessages = subscribeToMessages(user.uid, setMessages);
    return () => {
      unsubChat();
      unsubMessages();
    };
  }, [enabled, user]);

  useEffect(() => {
    if (open && enabled && user) markChatRead(user.uid, "user").catch(() => {});
  }, [open, enabled, user, messages.length]);

  useEffect(() => {
    if (open) scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, open]);

  if (loading || isAdmin || pathname?.startsWith("/admin")) return null;

  if (!signedIn || !user) {
    return (
      <div className="fixed bottom-[4.75rem] right-4 z-40 sm:right-6">
        {/* Icon-only below `sm`: the full "Chat with us" pill is wide enough
            to sit on top of real content on a phone-width viewport. */}
        <Link
          href="/login"
          aria-label="Chat with us"
          className="flex h-11 w-11 items-center justify-center gap-2 rounded-full bg-teal-gradient font-semibold text-navy-dark shadow-teal-glow transition-all duration-200 hover:shadow-teal-glow-lg hover:brightness-110 sm:h-auto sm:w-auto sm:px-4 sm:py-2 sm:text-sm"
        >
          <MessageCircle className="h-5 w-5 shrink-0 sm:h-4 sm:w-4" />
          <span className="hidden whitespace-nowrap sm:inline">Chat with us</span>
        </Link>
      </div>
    );
  }

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    const text = draft.trim();
    if (!text || sending) return;
    setSending(true);
    setDraft("");
    try {
      await sendMessage(user.uid, user.uid, "user", text);
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="fixed bottom-[4.75rem] right-4 z-40 sm:right-6">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            className="absolute bottom-16 right-0 flex h-[28rem] w-80 flex-col overflow-hidden rounded-2xl border border-white/10 bg-surface shadow-teal-glow-lg sm:w-96"
          >
            <div className="flex items-center justify-between border-b border-white/8 bg-navy-dark/60 px-4 py-3">
              <div>
                <p className="text-sm font-semibold text-white">CodeJunx Support</p>
                <p className="text-xs text-muted-light">We usually reply within 24h</p>
              </div>
              <button
                onClick={() => setOpen(false)}
                aria-label="Close chat"
                className="rounded-full p-1.5 text-muted-light hover:bg-white/5 hover:text-teal"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div ref={scrollRef} className="flex-1 space-y-3 overflow-y-auto p-4">
              {messages.length === 0 && (
                <p className="mt-8 text-center text-sm text-muted-light">
                  Say hello — our team is here to help with anything on CodeJunx.
                </p>
              )}
              {messages.map((m) => (
                <div key={m.id} className={cn("flex", m.senderRole === "user" ? "justify-end" : "justify-start")}>
                  <div
                    className={cn(
                      "max-w-[80%] rounded-2xl px-3.5 py-2 text-sm",
                      m.senderRole === "user"
                        ? "bg-teal-gradient text-navy-dark"
                        : "bg-navy-dark/70 text-white/90"
                    )}
                  >
                    {m.text}
                  </div>
                </div>
              ))}
            </div>

            <form onSubmit={handleSend} className="flex items-center gap-2 border-t border-white/8 p-3">
              <input
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                placeholder="Type a message..."
                aria-label="Message"
                className="w-full rounded-full border border-white/10 bg-navy-dark/60 px-4 py-2.5 text-sm text-white placeholder:text-muted focus:border-teal focus:outline-none focus:ring-2 focus:ring-teal/40"
              />
              <button
                type="submit"
                disabled={!draft.trim() || sending}
                aria-label="Send message"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-teal-gradient text-navy-dark disabled:opacity-50"
              >
                <Send className="h-4 w-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? "Close chat" : "Open chat"}
        className="relative flex h-14 w-14 items-center justify-center rounded-full bg-teal-gradient text-navy-dark shadow-teal-glow transition-transform hover:scale-105"
      >
        {open ? <X className="h-6 w-6" /> : <MessageCircle className="h-6 w-6" />}
        {!open && unread && (
          <span className="absolute -right-0.5 -top-0.5 h-3.5 w-3.5 rounded-full border-2 border-navy bg-red-500" />
        )}
      </button>
    </div>
  );
}
