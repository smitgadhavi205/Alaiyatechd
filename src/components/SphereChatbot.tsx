import { useEffect, useRef, useState, type FormEvent } from "react";
import { createPortal } from "react-dom";
import { Bot, ChevronRight, MessageSquare, RotateCcw, Send, Sparkles, X } from "lucide-react";

import {
  createInitialContext,
  generateBotResponse,
  getMatchingSuggestions,
  INITIAL_QUICK_REPLIES,
  type ChatContext,
  type ChatMessage,
} from "@/lib/chatbot-engine";

const STORAGE_KEY = "alaiya_rani_chat_v1";

const INITIAL_MESSAGE: ChatMessage = {
  id: 1,
  sender: "bot",
  text: "Hi! I'm Rani. How can we help grow your business today?",
};

interface SphereChatbotProps {
  open?: boolean;
  onToggle?: () => void;
  onClose?: () => void;
  onOpenMenu?: () => void;
}

export function SphereChatbot({ open: controlledOpen, onToggle, onClose, onOpenMenu }: SphereChatbotProps) {
  const [internalOpen, setInternalOpen] = useState(false);
  const open = controlledOpen ?? internalOpen;
  const handleToggle = () => {
    if (onToggle) {
      onToggle();
    } else {
      setInternalOpen((v) => !v);
    }
  };
  const handleClose = () => {
    if (onClose) {
      onClose();
    } else {
      setInternalOpen(false);
    }
  };
  const [messages, setMessages] = useState<ChatMessage[]>([INITIAL_MESSAGE]);
  const [chatContext, setChatContext] = useState<ChatContext>(createInitialContext);
  const [followUps, setFollowUps] = useState<string[]>(INITIAL_QUICK_REPLIES);
  const [input, setInput] = useState("");
  const [mounted, setMounted] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const [showPrompt, setShowPrompt] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const quickRepliesRef = useRef<HTMLDivElement>(null);
  const dragStateRef = useRef({ isDown: false, startX: 0, scrollLeft: 0, moved: false });
  const [canScrollRight, setCanScrollRight] = useState(false);

  const updateScrollRight = () => {
    const el = quickRepliesRef.current;
    if (!el) return;
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 2);
  };

  useEffect(() => {
    updateScrollRight();
  }, [followUps, open, isTyping, input]);

  useEffect(() => {
    setMounted(true);
    try {
      const saved = sessionStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as {
          messages?: ChatMessage[];
          chatContext?: ChatContext;
          followUps?: string[];
        };
        if (Array.isArray(parsed.messages) && parsed.messages.length > 0) {
          setMessages(parsed.messages);
        }
        if (parsed.chatContext) {
          setChatContext(parsed.chatContext);
        }
        if (Array.isArray(parsed.followUps) && parsed.followUps.length > 0) {
          setFollowUps(parsed.followUps);
        }
      }
    } catch {
      // Ignore storage errors in restricted environments
    }
  }, []);

  useEffect(() => {
    if (!mounted) return;
    try {
      sessionStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ messages, chatContext, followUps })
      );
    } catch {
      // Ignore storage errors
    }
  }, [messages, chatContext, followUps, mounted]);

  useEffect(() => {
    if (open) {
      setShowPrompt(false);
      return;
    }
    const showTimer = setTimeout(() => setShowPrompt(true), 2000);
    const hideTimer = setTimeout(() => setShowPrompt(false), 7000);
    return () => {
      clearTimeout(showTimer);
      clearTimeout(hideTimer);
    };
  }, [open]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping, open]);

  function resetChat() {
    setMessages([INITIAL_MESSAGE]);
    setChatContext(createInitialContext());
    setFollowUps(INITIAL_QUICK_REPLIES);
    setIsTyping(false);
    try {
      sessionStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  }

  function sendMessage(raw: string) {
    const trimmed = raw.trim();
    if (!trimmed) return;
    const userMsg: ChatMessage = { id: Date.now(), sender: "user", text: trimmed };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsTyping(true);
    const { reply, nextContext, followUps: nextFollowUps } = generateBotResponse(trimmed, chatContext);
    setTimeout(() => {
      const botMsg: ChatMessage = { id: Date.now() + 1, sender: "bot", text: reply };
      setMessages((prev) => [...prev, botMsg]);
      setChatContext(nextContext);
      setFollowUps(nextFollowUps);
      setIsTyping(false);
    }, 350);
  }

  if (!mounted || typeof document === "undefined") {
    return null;
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    sendMessage(input);
  }

  return createPortal(
    <div
      className="fixed bottom-4 right-4 z-[9999] inline-flex items-center justify-end sm:bottom-6 sm:right-6"
      style={{ position: "fixed", bottom: "1.25rem", right: "1.25rem", zIndex: 9999 }}
    >
      {!open && showPrompt && (
        <button
          type="button"
          onClick={handleToggle}
          style={{
            backgroundColor: "#000000",
            color: "#ffffff",
            border: "1.5px solid #ffffff",
            marginRight: "0.625rem",
          }}
          className="animate-bounce rounded-full bg-black px-3.5 py-1.5 text-xs font-medium text-white shadow-lg shadow-black/30 transition hover:scale-105"
        >
          Can I help you?
        </button>
      )}
      <button
        type="button"
        aria-label={open ? "Close Rani" : "Open Rani"}
        onClick={handleToggle}
        style={{
          width: "3rem",
          height: "3rem",
          backgroundColor: "#000000",
          color: "#ffffff",
          border: "2px solid #ffffff",
        }}
        className="relative z-40 flex h-12 w-12 items-center justify-center rounded-full bg-black text-white border-2 border-white shadow-xl shadow-black/30 transition-all duration-300 hover:scale-105 active:scale-95"
      >
        {!open && showPrompt && (
          <span
            className="pointer-events-none absolute inset-0 animate-ping rounded-full bg-slate-900/25 opacity-50 dark:bg-white/25"
            aria-hidden="true"
          />
        )}
        {open ? (
          <X className="relative h-5 w-5" />
        ) : (
          <MessageSquare className="relative h-5 w-5" />
        )}
      </button>

      {open && (
        <div
          className="absolute bottom-16 right-0 z-[9999] flex max-h-[calc(100dvh-6rem)] w-80 max-w-[calc(100vw-2rem)] flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white text-slate-900 shadow-2xl shadow-black/15 sm:w-96 sm:max-w-[calc(100vw-3rem)]"
          style={{
            position: "absolute",
            bottom: "4rem",
            right: 0,
            width: "min(24rem, calc(100vw - 2rem))",
            maxHeight: "calc(100dvh - 6rem)",
            backgroundColor: "#ffffff",
            color: "#0f172a",
            border: "1px solid #e2e8f0",
          }}
          role="dialog"
          aria-label="Rani Chatbot"
        >
      <div
        className="flex items-center justify-between bg-black px-4 py-3.5 text-white"
        style={{ backgroundColor: "#000000", color: "#ffffff" }}
      >
        <div className="flex items-center gap-3">
          <div className="relative flex h-9 w-9 items-center justify-center rounded-full bg-zinc-800 text-white" style={{ backgroundColor: "#27272a", color: "#ffffff" }}>
            <Bot className="h-5 w-5" />
            <span
              className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full border-2 border-black bg-emerald-500"
              style={{ backgroundColor: "#22c55e", border: "2px solid #000000" }}
              aria-hidden="true"
            />
          </div>
          <div>
            <p className="text-sm font-semibold leading-tight text-white">Rani</p>
            {chatContext.userName && (
              <p className="text-xs text-zinc-400" style={{ color: "#a1a1aa" }}>
                {`Chatting with ${chatContext.userName}`}
              </p>
            )}
          </div>
        </div>
        <div className="flex items-center gap-1.5">
          {onOpenMenu && (
            <button
              type="button"
              onClick={() => {
                handleClose();
                onOpenMenu();
              }}
              className="rounded-lg bg-white/15 px-2 py-1 text-xs font-medium text-white transition hover:bg-white/25"
            >
              Menu
            </button>
          )}
          <button
            type="button"
            aria-label="Reset chat"
            title="Reset chat"
            onClick={resetChat}
            className="rounded-lg p-1.5 text-white transition hover:bg-white/15"
          >
            <RotateCcw className="h-4 w-4" />
          </button>
          <button
            type="button"
            aria-label="Close chatbot"
            title="Close chat"
            onClick={handleClose}
            className="rounded-lg p-1.5 text-white transition hover:bg-white/15"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div
        className="flex max-h-64 flex-col gap-3 overflow-y-auto bg-white p-4 text-sm"
        style={{ maxHeight: "24rem", overflowY: "auto", backgroundColor: "#ffffff" }}
      >
        {messages.map((msg) =>
          msg.sender === "user" ? (
            <div
              key={msg.id}
              style={{ backgroundColor: "#000000", color: "#ffffff" }}
              className="max-w-[82%] self-end rounded-full bg-black px-4 py-2.5 leading-relaxed text-white shadow-sm"
            >
              {msg.text}
            </div>
          ) : (
            <div key={msg.id} className="flex items-end gap-2 self-start max-w-[88%]">
              <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-slate-100 text-slate-700">
                <Bot className="h-3.5 w-3.5" aria-hidden="true" />
              </div>
              <div
                style={{ backgroundColor: "#f1f5f9", color: "#0f172a" }}
                className="rounded-2xl rounded-bl-sm bg-slate-100 px-4 py-2.5 leading-relaxed text-slate-900"
              >
                {msg.text}
              </div>
            </div>
          )
        )}
        {isTyping && (
          <div className="flex items-end gap-2 self-start">
            <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-slate-100 text-slate-700">
              <Bot className="h-3.5 w-3.5" aria-hidden="true" />
            </div>
            <div
              className="flex items-center gap-1 rounded-2xl rounded-bl-sm bg-slate-100 px-4 py-3 text-slate-500"
              style={{ backgroundColor: "#f1f5f9", color: "#64748b" }}
            >
              <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-slate-400 [animation-delay:-0.3s]" />
              <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-slate-400 [animation-delay:-0.15s]" />
              <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-slate-400" />
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {!isTyping && !input.trim() && followUps.length > 0 && (
        <div
          className="flex w-full items-center gap-2 border-t border-slate-100 bg-white px-4 py-2.5"
          style={{ backgroundColor: "#ffffff", borderTop: "1px solid #f1f5f9" }}
        >
          <div
            ref={quickRepliesRef}
            onScroll={updateScrollRight}
            onMouseDown={(e) => {
              const el = quickRepliesRef.current;
              if (!el) return;
              dragStateRef.current = {
                isDown: true,
                startX: e.pageX - el.offsetLeft,
                scrollLeft: el.scrollLeft,
                moved: false,
              };
            }}
            onMouseLeave={() => {
              dragStateRef.current.isDown = false;
            }}
            onMouseUp={() => {
              dragStateRef.current.isDown = false;
            }}
            onMouseMove={(e) => {
              const el = quickRepliesRef.current;
              if (!el || !dragStateRef.current.isDown) return;
              e.preventDefault();
              const x = e.pageX - el.offsetLeft;
              const walk = (x - dragStateRef.current.startX) * 1.2;
              if (Math.abs(walk) > 4) dragStateRef.current.moved = true;
              el.scrollLeft = dragStateRef.current.scrollLeft - walk;
            }}
            className="flex min-w-0 flex-1 cursor-grab flex-nowrap gap-2 overflow-x-auto active:cursor-grabbing [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {followUps.map((label) => (
              <button
                key={label}
                type="button"
                onClick={() => {
                  if (!dragStateRef.current.moved) sendMessage(label);
                }}
                style={{ backgroundColor: "#ffffff", color: "#0f172a", border: "1px solid #e2e8f0" }}
                className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-slate-200 bg-white px-3 py-1.5 text-left text-xs font-medium text-slate-900 transition hover:bg-slate-50"
              >
                <Sparkles className="h-3.5 w-3.5 shrink-0 text-slate-700" />
                <span>{label}</span>
              </button>
            ))}
          </div>
          {canScrollRight && (
            <button
              type="button"
              aria-label="Scroll options right"
              onClick={() => quickRepliesRef.current?.scrollBy({ left: 160, behavior: "smooth" })}
              style={{ color: "#334155", backgroundColor: "#ffffff", border: "1px solid #e2e8f0" }}
              className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-sm transition hover:bg-slate-100"
            >
              <ChevronRight className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      )}

      {input.trim() && getMatchingSuggestions(input).length > 0 && (
        <div
          className="flex flex-wrap gap-1.5 border-t border-slate-100 bg-white px-4 py-2"
          style={{ backgroundColor: "#ffffff", borderTop: "1px solid #f1f5f9" }}
        >
          {getMatchingSuggestions(input).map((label) => (
            <button
              key={label}
              type="button"
              onClick={() => sendMessage(label)}
              style={{ backgroundColor: "#f8fafc", color: "#0f172a", border: "1px solid #cbd5e1" }}
              className="inline-flex items-center gap-1.5 rounded-full border border-slate-300 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-900 transition hover:bg-slate-100"
            >
              <Sparkles className="h-3 w-3 shrink-0 text-slate-700" />
              <span>{label}</span>
            </button>
          ))}
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        className="shrink-0 bg-white px-4 pb-2.5 pt-2"
        style={{ backgroundColor: "#ffffff" }}
      >
        <div
          className="flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 focus-within:border-slate-400"
          style={{ border: "1px solid #e2e8f0", backgroundColor: "#ffffff" }}
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask anything..."
            style={{ backgroundColor: "transparent", color: "#0f172a" }}
            className="min-w-0 flex-1 bg-transparent text-sm text-slate-900 placeholder:text-slate-400 outline-none"
          />
          <button
            type="submit"
            aria-label="Send message"
            style={{ color: "#334155" }}
            className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-slate-700 transition hover:bg-slate-100"
          >
            <Send className="h-4 w-4" />
          </button>
        </div>
        <p className="mt-1.5 text-center text-[11px] text-slate-400">
          AI can make mistakes.{" "}
          <a href="/terms" className="underline hover:text-slate-600">
            Terms
          </a>{" "}
          &middot;{" "}
          <a href="/privacy" className="underline hover:text-slate-600">
            Privacy
          </a>
        </p>
      </form>
        </div>
      )}
    </div>,
    document.body
  );
}
