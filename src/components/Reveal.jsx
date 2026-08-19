import { useReveal } from "../hooks/useReveal";

/**
 * Wraps children in a fade/slide-up reveal that triggers once when
 * scrolled into view. `as` lets you pick the wrapper element.
 */
export default function Reveal({ children, as: Tag = "div", className = "", delay = 0 }) {
  const [ref, visible] = useReveal();
  return (
    <Tag
      ref={ref}
      className={`transition-all duration-700 ease-out ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
      } ${className}`}
      style={{ transitionDelay: visible ? `${delay}ms` : "0ms" }}
    >
      {children}
    </Tag>
  );
}
