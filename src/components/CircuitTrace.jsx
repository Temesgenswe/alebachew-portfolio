// A vertical PCB-style trace that runs behind the section rail on desktop.
// Right-angle bends + node pads reference the subject's networking/
// intrusion-detection background rather than a decorative flourish.
export default function CircuitTrace({ className = "" }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      width="2"
      height="100%"
      viewBox="0 0 2 100"
      preserveAspectRatio="none"
    >
      <line x1="1" y1="0" x2="1" y2="100" stroke="var(--color-line)" strokeWidth="1" />
    </svg>
  );
}
