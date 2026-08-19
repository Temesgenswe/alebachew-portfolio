import { skills } from "../data/cv";
import Reveal from "./Reveal";

export default function Skills() {
  return (
    <section id="skills" className="border-b border-line">
      <div className="mx-auto max-w-6xl px-6 md:px-10 py-16 md:py-20">
        <div className="grid md:grid-cols-[auto_1fr] gap-10 md:gap-16">
          <p className="font-mono text-xs tracking-[0.2em] text-signal uppercase self-start pt-1">
            Skills
          </p>

          <div className="grid sm:grid-cols-2 gap-x-10 gap-y-10">
            {skills.map((group, gi) => (
              <Reveal key={group.group} delay={gi * 90}>
                <h3 className="font-display text-base text-paper mb-4">{group.group}</h3>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="font-mono text-xs text-muted border border-line px-2.5 py-1.5 transition-all duration-200 hover:border-signal hover:text-ink hover:bg-signal hover:-translate-y-0.5"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
