import { useEffect, useState } from "react";
import { Menu, X, Search } from "lucide-react";
import { useScrollSpy } from "../hooks/useScrollSpy";

const LINKS = [
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#research", label: "Research" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
];

export default function Nav({ onOpenPalette }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const activeId = useScrollSpy(LINKS.map((l) => l.href.slice(1)));

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-colors ${
        scrolled ? "bg-ink/90 backdrop-blur border-line" : "bg-transparent border-transparent"
      }`}
    >
      <nav className="mx-auto max-w-6xl px-6 md:px-10 h-16 flex items-center justify-between font-display">
        <a href="#top" className="text-paper font-semibold tracking-tight text-sm">
          A. CHICHE<span className="text-signal">.</span>
        </a>

        <ul className="hidden md:flex items-center gap-8 text-sm text-muted">
          {LINKS.map((l) => {
            const active = activeId === l.href.slice(1);
            return (
              <li key={l.href}>
                <a
                  href={l.href}
                  className={`focus-ring relative pb-1 transition-colors ${
                    active ? "text-paper" : "hover:text-paper"
                  }`}
                >
                  {l.label}
                  <span
                    className={`absolute left-0 -bottom-0.5 h-px bg-signal transition-all duration-300 ${
                      active ? "w-full" : "w-0"
                    }`}
                  />
                </a>
              </li>
            );
          })}
        </ul>

        <div className="hidden md:flex items-center gap-3">
          <button
            onClick={onOpenPalette}
            className="focus-ring inline-flex items-center gap-2 text-xs font-mono px-3 py-1.5 border border-line text-muted hover:border-signal hover:text-paper transition-colors"
          >
            <Search size={13} />
            <span>Search</span>
            <kbd className="text-[0.6rem] border border-line px-1 py-0.5 ml-1">⌘K</kbd>
          </button>
          <a
            href="mailto:alebachew.chz@gmail.com"
            className="focus-ring inline-flex items-center gap-2 text-xs font-mono px-3 py-1.5 border border-line text-signal hover:border-signal transition-colors"
          >
            GET IN TOUCH
          </a>
        </div>

        <button
          className="md:hidden text-paper focus-ring"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {open && (
        <div className="md:hidden border-t border-line bg-ink px-6 py-4">
          <button
            onClick={() => {
              setOpen(false);
              onOpenPalette();
            }}
            className="focus-ring w-full flex items-center gap-2 text-sm text-muted border border-line px-3 py-2 mb-4"
          >
            <Search size={14} /> Search the CV
          </button>
          <ul className="flex flex-col gap-4 text-sm text-muted">
            {LINKS.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className={`focus-ring transition-colors ${
                    activeId === l.href.slice(1) ? "text-paper" : "hover:text-paper"
                  }`}
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
