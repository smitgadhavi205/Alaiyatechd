import { useEffect, useRef, useState, type FormEvent } from "react";
import { createPortal } from "react-dom";
import { Bot, MessageSquare, RotateCcw, Send, Sparkles, X } from "lucide-react";

interface ChatMessage {
  id: number;
  sender: "bot" | "user";
  text: string;
}

const QUICK_REPLIES = [
  "Pricing & Packages",
  "Web & App Development",
  "AI Reels & Ads",
  "Start a Project",
];

const KEYWORD_SUGGESTIONS: Array<{ keywords: string[]; label: string }> = [
  { keywords: ["price", "pricing", "cost", "package", "quote", "budget"], label: "Pricing & Packages" },
  { keywords: ["web", "website", "app", "mobile", "crm", "software", "dev"], label: "Web & App Development" },
  { keywords: ["reel", "reels", "ad", "ads", "marketing", "meta", "google", "ai"], label: "AI Reels & Ads" },
  { keywords: ["start", "project", "contact", "book", "call", "hire"], label: "Start a Project" },
];

function getMatchingSuggestions(query: string): string[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  return KEYWORD_SUGGESTIONS.filter(
    (item) =>
      item.label.toLowerCase().includes(q) ||
      item.keywords.some((kw) => kw.includes(q) || q.includes(kw))
  ).map((item) => item.label);
}

function getBotReply(input: string): string {
  const q = input.toLowerCase();
  if (q.includes("price") || q.includes("cost") || q.includes("package")) {
    return "Our packages are tailored to your scope—whether it's a high-converting website, custom CRM, or full-stack growth (Web + Ads + AI Reels). Share your goals in the Contact section and we'll send a clear quote within 24 hours!";
  }
  if (q.includes("web") || q.includes("app") || q.includes("crm")) {
    return "We build responsive websites, mobile apps, and custom CRM & automation systems designed around your business workflows.";
  }
  if (q.includes("reel") || q.includes("ad") || q.includes("marketing")) {
    return "Our AI Reels & performance ads combine direct-response copywriting, 3-second visual hooks, and Meta/Google campaign management.";
  }
  if (q.includes("start") || q.includes("contact") || q.includes("project")) {
    return "Awesome! Click 'Start a Project' or scroll to the Contact form below to tell us about your project, and we'll get right back to you.";
  }
  return "Thanks for reaching out to Alaiya Technologies! Ask me about our Web & App Development, Custom CRM, AI Reels & Ads, or Pricing.";
}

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
    if (open) {
      resetChat();
    }
    if (onToggle) {
      onToggle();
    } else {
      setInternalOpen((v) => !v);
    }
  };
  const handleClose = () => {
    resetChat();
    if (onClose) {
      onClose();
    } else {
      setInternalOpen(false);
    }
  };
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 1,
      sender: "bot",
      text: "Hi! I'm Alaiya Assistant. How can we help grow your business today?",
    },
  ]);
  const [input, setInput] = useState("");
  const [mounted, setMounted] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const [showPrompt, setShowPrompt] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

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
    setMessages([
      {
        id: 1,
        sender: "bot",
        text: "Hi! I'm Alaiya Assistant. How can we help grow your business today?",
      },
    ]);
    setIsTyping(false);
  }

  function sendMessage(raw: string) {
    const trimmed = raw.trim();
    if (!trimmed) return;
    const userMsg: ChatMessage = { id: Date.now(), sender: "user", text: trimmed };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsTyping(true);
    setTimeout(() => {
      const botMsg: ChatMessage = { id: Date.now() + 1, sender: "bot", text: getBotReply(trimmed) };
      setMessages((prev) => [...prev, botMsg]);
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
        aria-label={open ? "Close Alaiya Assistant" : "Open Alaiya Assistant"}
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
            width: "min(36rem, calc(100vw - 2rem))",
            maxHeight: "calc(100dvh - 6rem)",
            backgroundColor: "#ffffff",
            color: "#0f172a",
            border: "1px solid #e2e8f0",
          }}
          role="dialog"
          aria-label="Alaiya Assistant Chatbot"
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
            <p className="text-sm font-semibold leading-tight text-white">Alaiya Assistant</p>
            <p className="text-xs text-zinc-400" style={{ color: "#a1a1aa" }}>Typically replies instantly</p>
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
        className="flex max-h-64 flex-col gap-2.5 overflow-y-auto bg-white p-4 text-sm"
        style={{ maxHeight: "24rem", overflowY: "auto", backgroundColor: "#ffffff" }}
      >
        {messages.map((msg) => (
          <div
            key={msg.id}
            style={
              msg.sender === "user"
                ? { backgroundColor: "#000000", color: "#ffffff" }
                : { backgroundColor: "#f1f5f9", color: "#0f172a" }
            }
            className={`max-w-[85%] rounded-2xl px-4 py-2.5 leading-relaxed ${
              msg.sender === "user"
                ? "self-end bg-black text-white"
                : "self-start bg-slate-100 text-slate-900"
            }`}
          >
            {msg.text}
          </div>
        ))}
        {isTyping && (
          <div
            className="self-start rounded-2xl bg-slate-100 px-4 py-2 text-xs text-slate-500"
            style={{ backgroundColor: "#f1f5f9", color: "#64748b" }}
          >
            Typing...
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {messages.length === 1 && !input.trim() && (
        <div
          className="flex flex-col gap-2 border-t border-slate-100 bg-white px-4 py-3"
          style={{ backgroundColor: "#ffffff", borderTop: "1px solid #f1f5f9" }}
        >
          {QUICK_REPLIES.map((label) => (
            <button
              key={label}
              type="button"
              onClick={() => sendMessage(label)}
              style={{ backgroundColor: "#ffffff", color: "#0f172a", border: "1px solid #e2e8f0" }}
              className="flex w-full items-center gap-2.5 rounded-full border border-slate-200 bg-white px-4 py-2 text-left text-sm font-medium text-slate-900 transition hover:bg-slate-50"
            >
              <Sparkles className="h-4 w-4 shrink-0 text-slate-700" />
              <span>{label}</span>
            </button>
          ))}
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
        className="bg-white px-4 pb-3.5 pt-1"
        style={{ backgroundColor: "#ffffff" }}
      >
        <div
          className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 focus-within:border-slate-400"
          style={{ border: "1px solid #e2e8f0", backgroundColor: "#ffffff" }}
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask anything..."
            style={{ backgroundColor: "transparent", color: "#0f172a" }}
            className="flex-1 bg-transparent text-sm text-slate-900 placeholder:text-slate-400 outline-none"
          />
          <button
            type="submit"
            aria-label="Send message"
            style={{ color: "#334155" }}
            className="flex h-7 w-7 items-center justify-center rounded-lg text-slate-700 transition hover:bg-slate-100"
          >
            <Send className="h-4 w-4" />
          </button>
        </div>
      </form>
        </div>
      )}
    </div>,
    document.body
  );
}
