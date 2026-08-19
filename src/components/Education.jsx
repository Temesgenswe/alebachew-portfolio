import { education, certifications } from "../data/cv";
import { GraduationCap, BadgeCheck } from "lucide-react";
import Reveal from "./Reveal";

export default function Education() {
  return (
    <section id="education" className="border-b border-line">
      <div className="mx-auto max-w-6xl px-6 md:px-10 py-16 md:py-20">
        <div className="grid md:grid-cols-[auto_1fr] gap-10 md:gap-16">
          <p className="font-mono text-xs tracking-[0.2em] text-signal uppercase self-start pt-1">
            Education
          </p>

          <div className="grid sm:grid-cols-2 gap-12">
            <Reveal>
              <h3 className="font-display text-base text-paper mb-5 flex items-center gap-2">
                <GraduationCap size={18} className="text-signal" />
                Degrees
              </h3>
              <ul className="space-y-6">
                {education.map((e) => (
                  <li key={e.degree}>
                    <p className="font-mono text-xs text-muted">{e.year}</p>
                    <p className="font-display text-paper mt-1">{e.degree}</p>
                    <p className="text-sm text-muted mt-0.5">{e.school}</p>
                    <p className="text-sm text-muted mt-1.5 italic">{e.note}</p>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={100}>
              <h3 className="font-display text-base text-paper mb-5 flex items-center gap-2">
                <BadgeCheck size={18} className="text-signal" />
                Certifications
              </h3>
              <ul className="space-y-2.5">
                {certifications.map((c) => (
                  <li key={c} className="text-sm text-muted flex gap-2.5">
                    <span className="text-signal">▸</span>
                    {c}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
