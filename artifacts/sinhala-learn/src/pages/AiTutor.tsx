import { useState, useRef, useEffect, useCallback } from "react";
import { PageWrapper } from "@/components/PageWrapper";
import { useLearnState } from "@/hooks/use-learn-state";
import { vowels, consonants, phrases, numbers } from "@/data/sinhala";
import { motion, AnimatePresence } from "framer-motion";
import { Send, Lightbulb, Eye, EyeOff, RotateCcw, Bot } from "lucide-react";
import { transliterateText } from "@/lib/transliterate";
import { PhoneticGuideButton, PhoneticGuideTip } from "@/components/PhoneticGuide";

type TypingMode = "english" | "phonetic";

/* ── Types ─────────────────────────────────────────── */
type Role = "user" | "assistant";
interface Message {
  id: string;
  role: Role;
  content: string;
  pending?: boolean;
}

/* ── Helpers ────────────────────────────────────────── */
function getApiBase(): string {
  // In dev the Replit proxy routes /api/* → API server (port 8080).
  // In production the same path-based routing applies.
  return "/api";
}

function getLearnedSections(state: ReturnType<typeof useLearnState>["state"]): string[] {
  const sections: string[] = [];
  if (state.learnedVowels.length >= vowels.length * 0.5) sections.push("Vowels");
  if (state.learnedConsonants.length >= consonants.length * 0.5) sections.push("Consonants");
  if (state.learnedPhrases.length >= phrases.length * 0.5) sections.push("Phrases");
  if (state.learnedNumbers.length >= numbers.length * 0.5) sections.push("Numbers");
  return sections;
}

const WELCOME: Message = {
  id: "welcome",
  role: "assistant",
  content:
    "ආයුබෝවන්! 😊\n*Hello! I'm your Sinhala tutor. Type anything to start — try saying hello back, or ask me to practice a topic like food, family, or greetings!*",
};

/* ── Markdown-lite renderer ─────────────────────────── */
function renderContent(text: string) {
  // Bold: **text**  Italic: *text*
  const parts = text.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**"))
      return <strong key={i}>{part.slice(2, -2)}</strong>;
    if (part.startsWith("*") && part.endsWith("*"))
      return <em key={i} className="text-foreground/70">{part.slice(1, -1)}</em>;
    return <span key={i}>{part}</span>;
  });
}

/* ── Main component ─────────────────────────────────── */
export function AiTutorPage() {
  const { state } = useLearnState();
  const [messages, setMessages] = useState<Message[]>([WELCOME]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [showTranslation, setShowTranslation] = useState(true);
  const [typingMode, setTypingMode] = useState<TypingMode>("english");
  const bottomRef = useRef<HTMLDivElement>(null);
  // Raw romanized source of the input while in phonetic mode. The textarea
  // displays the converted Sinhala, so we track what the user actually
  // typed to keep converting correctly on every keystroke.
  const rawInputRef = useRef("");
  const inputRef = useRef<HTMLTextAreaElement>(null);

  const learnedSections = getLearnedSections(state);
  const quizScores = state.quizScores.map((s) => ({
    score: s.score,
    total: s.total,
  }));

  // Auto-scroll
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = useCallback(
    async (userText: string) => {
      if (!userText.trim() || loading) return;

      const userMsg: Message = {
        id: crypto.randomUUID(),
        role: "user",
        content: userText.trim(),
      };
      const pendingMsg: Message = {
        id: crypto.randomUUID(),
        role: "assistant",
        content: "",
        pending: true,
      };

      setMessages((prev) => [...prev, userMsg, pendingMsg]);
      setInput("");
      rawInputRef.current = "";
      setLoading(true);

      // Build history (exclude welcome & pending)
      const history = [...messages, userMsg]
        .filter((m) => m.id !== "welcome" && !m.pending)
        .map((m) => ({ role: m.role, content: m.content }));

      try {
        const res = await fetch(`${getApiBase()}/tutor/chat`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            messages: history,
            learnedSections,
            quizScores,
            showTranslation,
          }),
        });

        if (!res.ok || !res.body) throw new Error("Server error");

        const reader = res.body.getReader();
        const decoder = new TextDecoder();
        let accumulated = "";

        while (true) {
          const { done, value } = await reader.read();
          if (done) break;

          const chunk = decoder.decode(value, { stream: true });
          const lines = chunk.split("\n");

          for (const line of lines) {
            if (!line.startsWith("data: ")) continue;
            try {
              const json = JSON.parse(line.slice(6));
              if (json.error) throw new Error(json.error);
              if (json.content) {
                accumulated += json.content;
                setMessages((prev) =>
                  prev.map((m) =>
                    m.pending ? { ...m, content: accumulated } : m,
                  ),
                );
              }
              if (json.done) break;
            } catch {
              // skip malformed SSE lines
            }
          }
        }

        // Finalise
        setMessages((prev) =>
          prev.map((m) => (m.pending ? { ...m, pending: false } : m)),
        );
      } catch {
        setMessages((prev) =>
          prev.map((m) =>
            m.pending
              ? {
                  ...m,
                  content: "Sorry, I couldn't connect. Please try again.",
                  pending: false,
                }
              : m,
          ),
        );
      } finally {
        setLoading(false);
        inputRef.current?.focus();
      }
    },
    [messages, loading, learnedSections, quizScores, showTranslation],
  );

  const sendHint = () =>
    sendMessage("💡 I need a hint — can you give me a sentence frame to help?");

  const resetChat = () => {
    setMessages([WELCOME]);
    setInput("");
    rawInputRef.current = "";
    inputRef.current?.focus();
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  // In phonetic mode, convert the entire text (including the word
  // currently being typed) to Sinhala live as the user types. Since the
  // textarea shows converted text, edits are diffed against the previous
  // display to update the underlying romanized buffer.
  const handleInputChange = (value: string) => {
    if (typingMode !== "phonetic") {
      rawInputRef.current = value;
      setInput(value);
      return;
    }
    const prevDisplay = input;
    let raw: string;
    if (value.startsWith(prevDisplay)) {
      // Text appended at the end (typical typing)
      raw = rawInputRef.current + value.slice(prevDisplay.length);
    } else if (prevDisplay.startsWith(value)) {
      // Deletion at the end (backspace)
      const removed = prevDisplay.length - value.length;
      raw = rawInputRef.current.slice(
        0,
        Math.max(0, rawInputRef.current.length - removed),
      );
    } else {
      // Mid-text edit or paste — treat the displayed text as the new source
      // (already-Sinhala words pass through unchanged)
      raw = value;
    }
    rawInputRef.current = raw;
    setInput(transliterateText(raw, true));
  };

  const switchTypingMode = (mode: TypingMode) => {
    setTypingMode(mode);
    rawInputRef.current = input;
    if (mode === "phonetic") setInput(transliterateText(input, true));
  };

  const handleSend = () => {
    const text =
      typingMode === "phonetic" ? transliterateText(input, true) : input;
    sendMessage(text);
  };

  return (
    <PageWrapper className="!p-0 !max-w-full flex flex-col h-full">
      <div className="flex flex-col h-[calc(100vh-0px)] max-h-screen">

        {/* Header */}
        <div className="flex items-center justify-between px-4 md:px-6 py-3 border-b border-border bg-card shrink-0">
          <div className="flex items-center gap-2">
            <div className="bg-primary/10 p-2 rounded-xl">
              <Bot className="w-5 h-5 text-primary" />
            </div>
            <div>
              <h1 className="font-bold text-foreground text-sm leading-tight">AI Tutor</h1>
              <p className="text-xs text-muted-foreground">
                {learnedSections.length > 0
                  ? `Focusing on: ${learnedSections.join(", ")}`
                  : "Beginner mode"}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowTranslation((v) => !v)}
              className="flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-full border border-border bg-background hover:bg-accent transition-colors text-foreground/70"
              title={showTranslation ? "Hide translations" : "Show translations"}
            >
              {showTranslation ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
              <span className="hidden sm:inline">Translation</span>
            </button>
            <button
              onClick={resetChat}
              className="flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-full border border-border bg-background hover:bg-accent transition-colors text-foreground/70"
              title="Start new conversation"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">New chat</span>
            </button>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto px-4 md:px-6 py-4 space-y-4">
          <AnimatePresence initial={false}>
            {messages.map((msg) => (
              <motion.div
                key={msg.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
              >
                {msg.role === "assistant" && (
                  <div className="w-7 h-7 rounded-full bg-primary/10 flex items-center justify-center shrink-0 mr-2 mt-0.5">
                    <Bot className="w-4 h-4 text-primary" />
                  </div>
                )}
                <div
                  className={`max-w-[80%] md:max-w-[65%] rounded-2xl px-4 py-3 text-sm leading-relaxed whitespace-pre-wrap ${
                    msg.role === "user"
                      ? "bg-primary text-primary-foreground rounded-br-sm"
                      : "bg-card border border-border text-foreground rounded-bl-sm"
                  }`}
                >
                  {msg.pending && !msg.content ? (
                    <span className="flex gap-1 items-center py-0.5">
                      <span className="w-1.5 h-1.5 bg-muted-foreground/50 rounded-full animate-bounce [animation-delay:0ms]" />
                      <span className="w-1.5 h-1.5 bg-muted-foreground/50 rounded-full animate-bounce [animation-delay:150ms]" />
                      <span className="w-1.5 h-1.5 bg-muted-foreground/50 rounded-full animate-bounce [animation-delay:300ms]" />
                    </span>
                  ) : (
                    renderContent(msg.content)
                  )}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
          <div ref={bottomRef} />
        </div>

        {/* Input area */}
        <div className="shrink-0 border-t border-border bg-card px-4 md:px-6 py-3">
          <div className="flex items-center gap-2 max-w-3xl mx-auto mb-2">
            <span className="text-xs text-muted-foreground">Typing:</span>
            <div className="inline-flex rounded-full border border-border bg-background p-0.5">
              <button
                onClick={() => switchTypingMode("english")}
                className={`text-xs px-3 py-1 rounded-full transition-colors ${
                  typingMode === "english"
                    ? "bg-primary text-primary-foreground"
                    : "text-foreground/60 hover:bg-accent"
                }`}
                title="Type in English — no conversion"
              >
                🇺🇸 English
              </button>
              <button
                onClick={() => switchTypingMode("phonetic")}
                className={`text-xs px-3 py-1 rounded-full transition-colors ${
                  typingMode === "phonetic"
                    ? "bg-primary text-primary-foreground"
                    : "text-foreground/60 hover:bg-accent"
                }`}
                title="Type romanized Sinhala — converts to Sinhala script as you type"
              >
                🇱🇰 Phonetic Sinhala
              </button>
            </div>
            {typingMode === "phonetic" && (
              <PhoneticGuideButton className="ml-1" />
            )}
          </div>
          <div className="flex items-end gap-2 max-w-3xl mx-auto">
            <button
              onClick={sendHint}
              disabled={loading}
              className="shrink-0 flex items-center gap-1 text-xs px-3 py-2 rounded-full border border-amber-200 bg-amber-50 text-amber-700 hover:bg-amber-100 transition-colors disabled:opacity-40"
              title="Get a hint"
            >
              <Lightbulb className="w-3.5 h-3.5" />
              <span>Hint</span>
            </button>

            <div className="flex-1 relative">
              <textarea
                ref={inputRef}
                value={input}
                onChange={(e) => handleInputChange(e.target.value)}
                onKeyDown={handleKeyDown}
                disabled={loading}
                placeholder={
                  typingMode === "phonetic"
                    ? "Type phonetically — e.g. mama hondin…"
                    : "Type in English or Sinhala…"
                }
                rows={1}
                className="w-full resize-none rounded-2xl border border-border bg-background px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 disabled:opacity-50 max-h-32 overflow-y-auto"
                style={{ lineHeight: "1.5" }}
                onInput={(e) => {
                  const el = e.currentTarget;
                  el.style.height = "auto";
                  el.style.height = Math.min(el.scrollHeight, 128) + "px";
                }}
              />
            </div>

            <button
              onClick={handleSend}
              disabled={loading || !input.trim()}
              className="shrink-0 w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center hover:bg-primary/90 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
          <div className="mt-2 flex items-center justify-center gap-3">
            <p className="text-xs text-muted-foreground">
              Press Enter to send · Shift+Enter for new line
            </p>
            {typingMode === "phonetic" && (
              <>
                <span className="text-muted-foreground/40 text-xs">·</span>
                <PhoneticGuideTip />
              </>
            )}
          </div>
        </div>
      </div>
    </PageWrapper>
  );
}
