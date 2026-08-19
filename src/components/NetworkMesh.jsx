const nodes = [
  { id: "a", x: 40, y: 60 },
  { id: "b", x: 160, y: 30 },
  { id: "c", x: 300, y: 90 },
  { id: "d", x: 120, y: 170 },
  { id: "e", x: 260, y: 200 },
  { id: "f", x: 380, y: 150 },
  { id: "g", x: 60, y: 260 },
  { id: "h", x: 340, y: 280 },
  { id: "i", x: 200, y: 320 },
];

const edges = [
  ["a", "b"],
  ["b", "c"],
  ["a", "d"],
  ["d", "b"],
  ["d", "e"],
  ["c", "f"],
  ["e", "f"],
  ["d", "g"],
  ["e", "i"],
  ["g", "i"],
  ["i", "h"],
  ["h", "f"],
];

const pulsing = new Set(["a-b", "d-e", "e-i", "c-f"]);

function find(id) {
  return nodes.find((n) => n.id === id);
}

export default function NetworkMesh({ className = "" }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      viewBox="0 0 420 340"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {edges.map(([from, to]) => {
        const a = find(from);
        const b = find(to);
        const key = `${from}-${to}`;
        const isPulsing = pulsing.has(key);
        return (
          <line
            key={key}
            x1={a.x}
            y1={a.y}
            x2={b.x}
            y2={b.y}
            stroke="var(--color-line)"
            strokeWidth="1"
            className={isPulsing ? "mesh-edge-pulse" : ""}
          />
        );
      })}
      {nodes.map((n, i) => (
        <circle
          key={n.id}
          cx={n.x}
          cy={n.y}
          r={i % 4 === 0 ? 4 : 2.5}
          fill={i % 4 === 0 ? "var(--color-signal)" : "var(--color-muted)"}
          opacity={i % 4 === 0 ? 0.9 : 0.5}
        />
      ))}
      <style>{`
        .mesh-edge-pulse {
          stroke: var(--color-signal);
          stroke-dasharray: 6 10;
          animation: dash 3.2s linear infinite;
          opacity: 0.55;
        }
        @keyframes dash {
          to { stroke-dashoffset: -160; }
        }
        @media (prefers-reduced-motion: reduce) {
          .mesh-edge-pulse { animation: none; }
        }
      `}</style>
    </svg>
  );
}
