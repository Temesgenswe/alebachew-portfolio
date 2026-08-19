import { useEffect, useRef, useState } from "react";
import { useReveal } from "../hooks/useReveal";

// Parses "14+", "21", "6" into a numeric target plus a suffix to re-append.
function parseValue(raw) {
  const match = String(raw).match(/^(\d+(?:\.\d+)?)(.*)$/);
  if (!match) return { target: 0, suffix: String(raw) };
  return { target: parseFloat(match[1]), suffix: match[2] };
}

export default function Counter({ value, duration = 1400, className = "" }) {
  const [ref, visible] = useReveal();
  const [display, setDisplay] = useState("0");
  const started = useRef(false);

  useEffect(() => {
    if (!visible || started.current) return;
    started.current = true;

    const { target, suffix } = parseValue(value);
    const isInt = Number.isInteger(target);
    const start = performance.now();

    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      // ease-out-cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = target * eased;
      setDisplay((isInt ? Math.round(current) : current.toFixed(1)) + suffix);
      if (progress < 1) requestAnimationFrame(tick);
    };

    requestAnimationFrame(tick);
  }, [visible, value, duration]);

  return (
    <span ref={ref} className={className}>
      {display}
    </span>
  );
}
