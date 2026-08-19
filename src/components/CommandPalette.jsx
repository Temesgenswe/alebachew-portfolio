import { useEffect, useMemo, useRef, useState } from "react";
import { Search, ArrowRight, Command } from "lucide-react";
import { quickActions, sectionLinks, searchIndex } from "../data/searchIndex";

function scoreMatch(query, text) {
  const q = query.toLowerCase();
  const t = text.toLowerCase();
  if (!q) return 0;
  if (t.includes(q)) return t.startsWith(q) ? 2 : 1;
  return 0;
}

export default function CommandPalette({ open, onClose }) {
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef(null);

  useEffect(() => {
    if (open) {
      setQuery("");
      setActiveIndex(0);
      // focus after the dialog paints
      requestAnimationFrame(() => inputRef.current?.focus());
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const results = useMemo(() => {
    if (!query.trim()) {
      return [...quickActions, ...sectionLinks];
    }
    const pool = [...quickActions, ...sectionLinks, ...searchIndex];
    return pool
      .map((item) => {
        const haystack = `${item.title} ${item.subtitle ?? ""} ${item.keywords ?? ""}`;
        return { item, score: scoreMatch(query, haystack) };
      })
      .filter((r) => r.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 8)
      .map((r) => r.item);
  }, [query]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  const go = (item) => {
    if (!item) return;
    if (item.href?.startsWith("#")) {
      document.querySelector(item.href)?.scrollIntoView({ behavior: "smooth" });
    } else if (item.href) {
      window.open(item.href, item.href.startsWith("mailto") || item.href.startsWith("tel") ? "_self" : "_blank");
    }
    onClose();
  };

  const onKeyDown = (e) => {
    if (e.key === "Escape") {
      onClose();
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((i) => Math.min(i + 1, results.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((i) => Math.max(i - 1, 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      go(results[activeIndex]);
    }
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-start justify-center pt-24 px-4">
      <div
        className="absolute inset-0 bg-ink/80 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Command palette"
        className="relative w-full max-w-lg bg-surface border border-line shadow-2xl"
        onKeyDown={onKeyDown}
      >
        <div className="flex items-center gap-3 px-4 border-b border-line">
          <Search size={16} className="text-muted shrink-0" />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to a section, project, or publication…"
            className="w-full bg-transparent py-4 text-sm text-paper placeholder:text-muted focus:outline-none font-body"
          />
          <kbd className="hidden sm:inline font-mono text-[0.65rem] text-muted border border-line px-1.5 py-0.5">
            ESC
          </kbd>
        </div>

        <ul className="max-h-80 overflow-y-auto py-2">
          {results.length === 0 && (
            <li className="px-4 py-6 text-sm text-muted text-center">No matches. Try “publications”, “HRM”, or “security”.</li>
          )}
          {results.map((item, i) => (
            <li key={item.id ?? item.href}>
              <button
                onClick={() => go(item)}
                onMouseEnter={() => setActiveIndex(i)}
                className={`focus-ring w-full flex items-center justify-between gap-3 px-4 py-2.5 text-left transition-colors ${
                  i === activeIndex ? "bg-line/60" : ""
                }`}
              >
                <span className="min-w-0">
                  <span className="block text-sm text-paper truncate">{item.title}</span>
                  {item.subtitle && (
                    <span className="block text-xs text-muted truncate">{item.subtitle}</span>
                  )}
                </span>
                <span className="flex items-center gap-2 shrink-0">
                  {item.type && (
                    <span className="hidden sm:inline font-mono text-[0.6rem] uppercase tracking-wide text-signal border border-signal/30 px-1.5 py-0.5">
                      {item.type}
                    </span>
                  )}
                  <ArrowRight size={13} className="text-muted" />
                </span>
              </button>
            </li>
          ))}
        </ul>

        <div className="flex items-center justify-between px-4 py-2.5 border-t border-line font-mono text-[0.65rem] text-muted">
          <span className="flex items-center gap-1">
            <Command size={11} /> K to toggle
          </span>
          <span>↑↓ navigate · ↵ select</span>
        </div>
      </div>
    </div>
  );
}
