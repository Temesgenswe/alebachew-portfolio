import { projects } from "../data/cv";
import Reveal from "./Reveal";

const statusStyle = (status) =>
  status.toLowerCase().includes("progress")
    ? "text-amber border-amber/40"
    : "text-signal border-signal/40";

export default function Projects() {
  return (
    <section id="projects" className="border-b border-line">
      <div className="mx-auto max-w-6xl px-6 md:px-10 py-16 md:py-20">
        <div className="grid md:grid-cols-[auto_1fr] gap-10 md:gap-16">
          <p className="font-mono text-xs tracking-[0.2em] text-signal uppercase self-start pt-1">
            Projects
          </p>

          <div className="grid sm:grid-cols-2 gap-px bg-line border border-line">
            {projects.map((p, i) => (
              <Reveal
                key={p.name}
                delay={Math.min(i, 6) * 70}
                className="bg-ink p-6 flex flex-col transition-transform duration-300 hover:-translate-y-1 hover:bg-surface"
              >
                <span
                  className={`self-start font-mono text-[0.65rem] uppercase tracking-wide border px-2 py-1 ${statusStyle(
                    p.status
                  )}`}
                >
                  {p.status}
                </span>
                <h3 className="mt-4 font-display text-base text-paper leading-snug">
                  {p.name}
                </h3>
                <p className="mt-2 text-sm text-muted">{p.client}</p>
                {p.note && (
                  <p className="mt-1 text-xs font-mono text-muted">{p.note}</p>
                )}
                <p className="mt-auto pt-4 text-xs font-mono text-signal">{p.role}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
