import { useEffect, useRef, useState } from "react";
import { MessageCircle, X, Send, Sparkles } from "lucide-react";
import { answerQuestion, suggestedQuestions } from "../data/assistant";

const GREETING = {
  role: "assistant",
  text: "Ask me anything about Alebachew's experience, research, or projects — I'll pull it straight from his CV.",
};

export default function CvAssistant() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([GREETING]);
  const [input, setInput] = useState("");
  const scrollRef = useRef(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, open]);

  const send = (text) => {
    const question = text.trim();
    if (!question) return;

    setMessages((m) => [...m, { role: "user", text: question }]);
    setInput("");

    // Simulate a brief "thinking" beat so the reply doesn't feel instant/canned.
    setTimeout(() => {
      const result = answerQuestion(question);
      setMessages((m) => [
        ...m,
        { role: "assistant", text: result.text, href: result.href },
      ]);
    }, 350);
  };

  const jump = (href) => {
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
    setOpen(false);
  };

  return (
    <>
      <button
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? "Close CV assistant" : "Open CV assistant"}
        className="focus-ring fixed bottom-6 right-6 z-40 flex items-center gap-2 bg-signal text-ink font-display text-sm font-medium px-4 py-3 shadow-lg shadow-signal/20 hover:bg-[#4EE8D6] transition-all hover:-translate-y-0.5"
      >
        {open ? <X size={18} /> : <MessageCircle size={18} />}
        <span className="hidden sm:inline">{open ? "Close" : "Ask about this CV"}</span>
      </button>

      {open && (
        <div className="fixed bottom-24 right-6 z-40 w-[calc(100vw-3rem)] max-w-sm bg-surface border border-line shadow-2xl flex flex-col max-h-[70vh]">
          <div className="flex items-center gap-2 px-4 py-3 border-b border-line">
            <Sparkles size={15} className="text-signal" />
            <p className="font-display text-sm text-paper">CV Assistant</p>
            <span className="ml-auto font-mono text-[0.6rem] uppercase tracking-wide text-muted border border-line px-1.5 py-0.5">
              Local · No API
            </span>
          </div>

          <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 py-4 space-y-4">
            {messages.map((m, i) => (
              <div key={i} className={m.role === "user" ? "flex justify-end" : "flex justify-start"}>
                <div
                  className={`max-w-[85%] text-sm leading-relaxed px-3 py-2 ${
                    m.role === "user"
                      ? "bg-signal text-ink"
                      : "bg-ink border border-line text-paper"
                  }`}
                >
                  {m.text}
                  {m.href && (
                    <button
                      onClick={() => jump(m.href)}
                      className="focus-ring block mt-2 font-mono text-[0.7rem] text-signal hover:underline"
                    >
                      Jump to section →
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>

          {messages.length <= 1 && (
            <div className="px-4 pb-3 flex flex-wrap gap-2">
              {suggestedQuestions.map((q) => (
                <button
                  key={q}
                  onClick={() => send(q)}
                  className="focus-ring font-mono text-[0.65rem] text-muted border border-line px-2 py-1 hover:border-signal hover:text-paper transition-colors"
                >
                  {q}
                </button>
              ))}
            </div>
          )}

          <form
            onSubmit={(e) => {
              e.preventDefault();
              send(input);
            }}
            className="flex items-center gap-2 border-t border-line px-3 py-3"
          >
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask a question…"
              className="w-full bg-transparent text-sm text-paper placeholder:text-muted focus:outline-none font-body"
            />
            <button
              type="submit"
              aria-label="Send"
              className="focus-ring text-signal hover:text-paper transition-colors shrink-0"
            >
              <Send size={16} />
            </button>
          </form>
        </div>
      )}
    </>
  );
}
