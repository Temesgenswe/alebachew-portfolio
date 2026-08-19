import { stats } from "../data/cv";
import Reveal from "./Reveal";
import Counter from "./Counter";

export default function About() {
  return (
    <section id="about" className="border-b border-line">
      <div className="mx-auto max-w-6xl px-6 md:px-10 py-16 md:py-20">
        <div className="grid md:grid-cols-[auto_1fr] gap-10 md:gap-16">
          <p className="font-mono text-xs tracking-[0.2em] text-signal uppercase self-start pt-1">
            About
          </p>
          <div>
            <Reveal as="p" className="text-xl md:text-2xl font-body leading-relaxed text-paper max-w-3xl">
              Alebachew works both sides of the whiteboard: as{" "}
              <span className="text-signal">Dean</span> and{" "}
              <span className="text-signal">Assistant Professor</span> he sets
              curriculum and research direction for a computing college; as a{" "}
              <span className="text-signal">Business Analyst and Product
              Owner</span> he turns government and enterprise requirements
              into shipped software — HR systems, justice-sector platforms,
              and digital-marketing tooling for dozens of small businesses.
              His graduate research on intelligent intrusion detection still
              shapes how he approaches both: model the system, find where it
              breaks, and design for the failure case.
            </Reveal>

            <dl className="mt-14 grid grid-cols-2 lg:grid-cols-4 gap-8">
              {stats.map((s, i) => (
                <Reveal key={s.label} as="div" delay={i * 80} className="border-l border-line pl-4">
                  <dt className="sr-only">{s.label}</dt>
                  <dd className="font-display text-3xl md:text-4xl text-paper">
                    <Counter value={s.value} />
                  </dd>
                  <dd className="mt-1 font-mono text-[0.7rem] uppercase tracking-wide text-muted">
                    {s.label}
                  </dd>
                </Reveal>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
