import { useMemo, useState } from "react";
import { Search, X } from "lucide-react";
import {
  journalArticles,
  booksAndChapters,
  grants,
  reviewerFor,
} from "../data/cv";
import Reveal from "./Reveal";

const ALL_PUBLICATIONS = [
  ...journalArticles.map((a) => ({ ...a, kind: "Journal" })),
  ...booksAndChapters.map((a) => ({ ...a, kind: "Book / Chapter" })),
];

const YEARS = [...new Set(ALL_PUBLICATIONS.map((a) => a.year))].sort((a, b) => b - a);
const KINDS = ["Journal", "Book / Chapter"];

export default function Research() {
  const [query, setQuery] = useState("");
  const [kindFilter, setKindFilter] = useState("All");
  const [yearFilter, setYearFilter] = useState("All");
  const [expanded, setExpanded] = useState(false);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ALL_PUBLICATIONS.filter((a) => {
      if (kindFilter !== "All" && a.kind !== kindFilter) return false;
      if (yearFilter !== "All" && a.year !== yearFilter) return false;
      if (q) {
        const haystack = `${a.title} ${a.authors} ${a.venue} ${a.year}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    }).sort((a, b) => b.year - a.year);
  }, [query, kindFilter, yearFilter]);

  const isFiltering = query.trim() !== "" || kindFilter !== "All" || yearFilter !== "All";
  const visible = expanded || isFiltering ? filtered : filtered.slice(0, 4);

  return (
    <section id="research" className="border-b border-line">
      <div className="mx-auto max-w-6xl px-6 md:px-10 py-16 md:py-20">
        <div className="grid md:grid-cols-[auto_1fr] gap-10 md:gap-16">
          <p className="font-mono text-xs tracking-[0.2em] text-signal uppercase self-start pt-1">
            Research
          </p>

          <div>
            <div className="flex flex-col sm:flex-row sm:items-center gap-3 mb-6">
              <h3 className="font-display text-lg text-paper">
                Publications
                <span className="ml-2 font-mono text-xs text-muted">
                  {filtered.length} of {ALL_PUBLICATIONS.length}
                </span>
              </h3>

              <div className="sm:ml-auto flex items-center gap-2 border border-line px-3 py-2 max-w-xs w-full">
                <Search size={14} className="text-muted shrink-0" />
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search publications…"
                  className="w-full bg-transparent text-sm text-paper placeholder:text-muted focus:outline-none font-body"
                />
                {query && (
                  <button onClick={() => setQuery("")} aria-label="Clear search" className="focus-ring text-muted hover:text-paper">
                    <X size={14} />
                  </button>
                )}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 mb-8">
              <FilterPill active={kindFilter === "All"} onClick={() => setKindFilter("All")}>
                All types
              </FilterPill>
              {KINDS.map((k) => (
                <FilterPill key={k} active={kindFilter === k} onClick={() => setKindFilter(k)}>
                  {k}
                </FilterPill>
              ))}
              <span className="w-px h-4 bg-line mx-1" />
              <FilterPill active={yearFilter === "All"} onClick={() => setYearFilter("All")}>
                All years
              </FilterPill>
              {YEARS.map((y) => (
                <FilterPill key={y} active={yearFilter === y} onClick={() => setYearFilter(y)}>
                  {y}
                </FilterPill>
              ))}
            </div>

            {visible.length === 0 ? (
              <p className="text-sm text-muted py-8 text-center border border-dashed border-line">
                No publications match “{query}”.
              </p>
            ) : (
              <ol className="space-y-5">
                {visible.map((a, i) => (
                  <Reveal as="li" key={`${a.kind}-${i}`} delay={Math.min(i, 6) * 50} className="text-sm leading-relaxed">
                    <span className="font-mono text-[0.6rem] uppercase tracking-wide text-signal border border-signal/30 px-1.5 py-0.5 mr-2 align-middle">
                      {a.kind}
                    </span>
                    <span className="text-paper">{a.authors}</span>{" "}
                    <span className="text-muted">({a.year}). {a.title}. </span>
                    <span className="text-muted italic">{a.venue}.</span>{" "}
                    {a.link && (
                      <a
                        href={a.link}
                        target="_blank"
                        rel="noreferrer"
                        className="focus-ring text-signal font-mono text-xs whitespace-nowrap hover:underline"
                      >
                        DOI ↗
                      </a>
                    )}
                  </Reveal>
                ))}
              </ol>
            )}

            {!isFiltering && filtered.length > 4 && (
              <button
                onClick={() => setExpanded((v) => !v)}
                className="focus-ring mt-6 font-mono text-xs text-signal border border-line px-3 py-1.5 hover:border-signal transition-colors"
              >
                {expanded ? "Show fewer" : `Show all ${filtered.length} publications`}
              </button>
            )}

            <div className="grid sm:grid-cols-2 gap-10 mt-14">
              <div>
                <h3 className="font-display text-lg text-paper mb-5">Grants &amp; Investigations</h3>
                <ul className="space-y-4">
                  {grants.map((g, i) => (
                    <li key={i} className="text-sm">
                      <p className="text-paper leading-snug">{g.title}</p>
                      <p className="mt-1 font-mono text-xs text-muted">
                        {g.role} · {g.org} · <span className={g.status === "Ongoing" ? "text-amber" : "text-signal"}>{g.status}</span>
                      </p>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="font-display text-lg text-paper mb-5">Peer Reviewer</h3>
                <ul className="grid grid-cols-1 gap-2">
                  {reviewerFor.map((j) => (
                    <li key={j} className="text-sm text-muted flex gap-2.5">
                      <span className="text-signal">▸</span>
                      {j}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function FilterPill({ active, onClick, children }) {
  return (
    <button
      onClick={onClick}
      className={`focus-ring font-mono text-[0.65rem] uppercase tracking-wide px-2.5 py-1.5 border transition-colors ${
        active
          ? "border-signal text-signal"
          : "border-line text-muted hover:text-paper hover:border-paper/40"
      }`}
      aria-pressed={active}
    >
      {children}
    </button>
  );
}
