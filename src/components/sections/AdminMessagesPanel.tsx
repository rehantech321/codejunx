"use client";

import { useEffect, useRef, useState } from "react";
import { Send, MessagesSquare } from "lucide-react";
import type { Chat, ChatMessage } from "@/types";
import { useAuth } from "@/lib/auth-context";
import { markChatRead, sendMessage, subscribeToMessages } from "@/lib/chat";
import { cn } from "@/lib/utils";

function timeAgo(ms: number): string {
  if (!ms) return "";
  const diff = Date.now() - ms;
  const mins = Math.round(diff / 60000);
  if (mins < 1) return "just now";
  if (mins < 60) return `${mins}m ago`;
  const hours = Math.round(mins / 60);
  if (hours < 24) return `${hours}h ago`;
  return `${Math.round(hours / 24)}d ago`;
}

export function AdminMessagesPanel({ chats }: { chats: Chat[] }) {
  const { user } = useAuth();
  const [activeId, setActiveId] = useState<string | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [draft, setDraft] = useState("");
  const [sending, setSending] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!activeId) return;
    const unsub = subscribeToMessages(activeId, setMessages);
    markChatRead(activeId, "admin").catch(() => {});
    return unsub;
  }, [activeId]);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages]);

  const activeChat = chats.find((c) => c.id === activeId) ?? null;

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    const text = draft.trim();
    if (!text || !activeId || !user || sending) return;
    setSending(true);
    setDraft("");
    try {
      await sendMessage(activeId, user.uid, "admin", text);
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="flex h-[calc(100vh-11rem)] min-h-[420px] overflow-hidden rounded-2xl border border-white/8 bg-surface">
      <div className="w-full max-w-xs shrink-0 overflow-y-auto border-r border-white/8">
        {chats.length === 0 && (
          <p className="p-6 text-center text-sm text-muted-light">No conversations yet.</p>
        )}
        {chats.map((chat) => (
          <button
            key={chat.id}
            onClick={() => setActiveId(chat.id)}
            className={cn(
              "flex w-full flex-col items-start gap-1 border-b border-white/8 px-4 py-3 text-left transition-colors",
              activeId === chat.id ? "bg-teal/10" : "hover:bg-white/5"
            )}
          >
            <div className="flex w-full items-center justify-between gap-2">
              <span className="truncate text-sm font-medium text-white">{chat.userName || chat.userEmail}</span>
              {chat.unreadByAdmin && <span className="h-2 w-2 shrink-0 rounded-full bg-teal" />}
            </div>
            <p className="line-clamp-1 text-xs text-muted-light">{chat.lastMessage || "No messages yet"}</p>
            <span className="text-[10px] text-muted">{timeAgo(chat.lastMessageAt)}</span>
          </button>
        ))}
      </div>

      <div className="flex flex-1 flex-col">
        {!activeChat ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-2 text-center text-muted-light">
            <MessagesSquare className="h-8 w-8" />
            <p className="text-sm">Select a conversation to view messages</p>
          </div>
        ) : (
          <>
            <div className="border-b border-white/8 px-5 py-3">
              <p className="text-sm font-semibold text-white">{activeChat.userName || "User"}</p>
              <p className="text-xs text-muted-light">{activeChat.userEmail}</p>
            </div>
            <div ref={scrollRef} className="flex-1 space-y-3 overflow-y-auto p-5">
              {messages.map((m) => (
                <div key={m.id} className={cn("flex", m.senderRole === "admin" ? "justify-end" : "justify-start")}>
                  <div
                    className={cn(
                      "max-w-[70%] rounded-2xl px-3.5 py-2 text-sm",
                      m.senderRole === "admin" ? "bg-teal-gradient text-navy-dark" : "bg-navy-dark/70 text-white/90"
                    )}
                  >
                    {m.text}
                  </div>
                </div>
              ))}
            </div>
            <form onSubmit={handleSend} className="flex items-center gap-2 border-t border-white/8 p-4">
              <input
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                placeholder="Reply..."
                aria-label="Reply"
                className="w-full rounded-full border border-white/10 bg-navy-dark/60 px-4 py-2.5 text-sm text-white placeholder:text-muted focus:border-teal focus:outline-none focus:ring-2 focus:ring-teal/40"
              />
              <button
                type="submit"
                disabled={!draft.trim() || sending}
                aria-label="Send reply"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-teal-gradient text-navy-dark disabled:opacity-50"
              >
                <Send className="h-4 w-4" />
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
