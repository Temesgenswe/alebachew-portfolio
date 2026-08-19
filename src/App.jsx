import { useCallback, useEffect, useState } from "react";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import About from "./components/About";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Research from "./components/Research";
import Skills from "./components/Skills";
import Education from "./components/Education";
import Contact from "./components/Contact";
import CommandPalette from "./components/CommandPalette";
import CvAssistant from "./components/CvAssistant";

export default function App() {
  const [paletteOpen, setPaletteOpen] = useState(false);

  const closePalette = useCallback(() => setPaletteOpen(false), []);

  useEffect(() => {
    const onKeyDown = (e) => {
      const isK = e.key === "k" || e.key === "K";
      if ((e.metaKey || e.ctrlKey) && isK) {
        e.preventDefault();
        setPaletteOpen((v) => !v);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <div className="min-h-screen bg-ink text-paper font-body selection:bg-signal selection:text-ink">
      <Nav onOpenPalette={() => setPaletteOpen(true)} />
      <Hero />
      <About />
      <Experience />
      <Projects />
      <Research />
      <Skills />
      <Education />
      <Contact />

      <CommandPalette open={paletteOpen} onClose={closePalette} />
      <CvAssistant />
    </div>
  );
}
