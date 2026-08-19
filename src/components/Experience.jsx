import { useState } from "react";
import { academicExperience, industryExperience } from "../data/cv";
import Reveal from "./Reveal";

export default function Experience() {
  const [tab, setTab] = useState("academic");

  return (
    <section id="experience" className="border-b border-line">
      <div className="mx-auto max-w-6xl px-6 md:px-10 py-16 md:py-20">
        <div className="grid md:grid-cols-[auto_1fr] gap-10 md:gap-16">
          <p className="font-mono text-xs tracking-[0.2em] text-signal uppercase self-start pt-1">
            Experience
          </p>

          <div>
            <div className="flex items-center gap-1 mb-10 font-display text-sm">
              <TabButton active={tab === "academic"} onClick={() => setTab("academic")}>
                Academic &amp; Leadership
              </TabButton>
              <TabButton active={tab === "industry"} onClick={() => setTab("industry")}>
                Industry &amp; Product
              </TabButton>
            </div>

            {tab === "academic" ? <AcademicTrack /> : <IndustryTrack />}
          </div>
        </div>
      </div>
    </section>
  );
}

function TabButton({ active, onClick, children }) {
  return (
    <button
      onClick={onClick}
      className={`focus-ring px-4 py-2 border transition-colors ${
        active
          ? "border-signal text-signal"
          : "border-transparent text-muted hover:text-paper"
      }`}
      aria-pressed={active}
    >
      {children}
    </button>
  );
}

function AcademicTrack() {
  return (
    <ol className="relative border-l border-line ml-1">
      {academicExperience.map((item, i) => (
        <Reveal as="li" key={i} delay={Math.min(i, 6) * 70} className="relative pl-8 pb-9 last:pb-0">
          <span className="absolute -left-[5px] top-1.5 w-[9px] h-[9px] rounded-full bg-ink border-2 border-signal" />
          <p className="font-mono text-xs text-muted">{item.period}</p>
          <h3 className="mt-1 font-display text-lg text-paper">{item.role}</h3>
          <p className="text-sm text-muted mt-0.5">{item.org}</p>
        </Reveal>
      ))}
    </ol>
  );
}

function IndustryTrack() {
  return (
    <div className="space-y-10">
      {industryExperience.map((item, i) => (
        <article key={i} className="border-l border-line pl-6">
          <p className="font-mono text-xs text-muted">{item.period}</p>
          <h3 className="mt-1 font-display text-lg text-paper">{item.role}</h3>
          <p className="text-sm text-amber mt-0.5">{item.org}</p>
          <ul className="mt-4 space-y-2.5">
            {item.bullets.map((b, j) => (
              <li key={j} className="text-sm text-muted leading-relaxed flex gap-2.5">
                <span className="text-signal mt-1.5 shrink-0">▸</span>
                <span>{b}</span>
              </li>
            ))}
          </ul>
        </article>
      ))}
    </div>
  );
}
