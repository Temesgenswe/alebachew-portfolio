import { useRef } from "react";
import { ArrowDown } from "lucide-react";
import NetworkMesh from "./NetworkMesh";
import profile from "../assets/profile.png";
import { profile as info } from "../data/cv";

export default function Hero() {
  const glowRef = useRef(null);

  const onMouseMove = (e) => {
    const el = glowRef.current;
    if (!el) return;
    const rect = e.currentTarget.getBoundingClientRect();
    el.style.setProperty("--x", `${e.clientX - rect.left}px`);
    el.style.setProperty("--y", `${e.clientY - rect.top}px`);
    el.style.opacity = "1";
  };

  const onMouseLeave = () => {
    if (glowRef.current) glowRef.current.style.opacity = "0";
  };

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-line"
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
    >
      <div
        ref={glowRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hidden md:block opacity-0 transition-opacity duration-300"
        style={{
          background:
            "radial-gradient(320px circle at var(--x, 50%) var(--y, 50%), rgba(53,214,196,0.08), transparent 70%)",
        }}
      />

      <div className="pointer-events-none absolute -right-16 top-0 hidden lg:block w-[460px] h-[380px] opacity-70">
        <NetworkMesh className="w-full h-full" />
      </div>

      <div className="relative mx-auto max-w-6xl px-6 md:px-10 pt-16 pb-20 md:pt-24 md:pb-28 grid md:grid-cols-[1.1fr_0.9fr] gap-14 items-center">
        <div>
          <p className="animate-fade-up font-mono text-xs tracking-[0.2em] text-signal uppercase mb-6" style={{ animationDelay: "0ms" }}>
            Dean · Assistant Professor · Project Manager
          </p>
          <h1 className="animate-fade-up font-display text-4xl sm:text-5xl lg:text-[3.4rem] leading-[1.05] tracking-tight text-paper" style={{ animationDelay: "80ms" }}>
            {info.name}
          </h1>
          <p className="animate-fade-up mt-6 max-w-xl text-lg leading-relaxed text-muted font-body" style={{ animationDelay: "160ms" }}>
            {info.thesis}
          </p>

          <div className="animate-fade-up mt-9 flex flex-wrap items-center gap-4" style={{ animationDelay: "240ms" }}>
            <a
              href="#contact"
              className="focus-ring inline-flex items-center gap-2 bg-signal text-ink font-display font-medium text-sm px-5 py-3 transition-all duration-200 hover:bg-[#4EE8D6] hover:-translate-y-0.5"
            >
              Start a conversation
            </a>
            <a
              href="#experience"
              className="focus-ring inline-flex items-center gap-2 border border-line text-paper font-display text-sm px-5 py-3 transition-all duration-200 hover:border-signal hover:-translate-y-0.5"
            >
              View experience
              <ArrowDown size={15} />
            </a>
          </div>

          <div className="animate-fade-up mt-12 flex flex-wrap gap-x-10 gap-y-3 font-mono text-xs text-muted" style={{ animationDelay: "320ms" }}>
            <span>{info.org}</span>
            <span className="hidden sm:inline text-line">/</span>
            <span>{info.location}</span>
          </div>
        </div>

        <div className="animate-fade-up relative mx-auto md:mx-0 md:justify-self-end" style={{ animationDelay: "200ms" }}>
          <div className="relative w-56 sm:w-64 md:w-72 aspect-square">
            <div className="absolute -inset-3 border border-line" />
            <span className="absolute -top-3 -left-3 w-8 h-8 border-t-2 border-l-2 border-signal" />
            <span className="absolute -bottom-3 -right-3 w-8 h-8 border-b-2 border-r-2 border-signal" />
            <img
              src={profile}
              alt={`Portrait of ${info.name}`}
              className="relative w-full h-full object-cover grayscale-[15%] contrast-[1.05]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
