
import "./FallingLeaves.css";

const leaves = Array.from({ length: 22 }, (_, i) => ({
  id: i,
  left: `${(i * 47 + 13) % 100}%`,
  duration: `${8 + (i % 7) * 2}s`,
  delay: `${-(i % 10) * 2}s`,
  size: `${18 + (i % 5) * 5}px`,
  sway: `${(i % 2 === 0 ? 1 : -1) * (40 + (i % 4) * 20)}px`,
}));

export default function FallingLeaves() {
  return (
    <div className="falling-leaves" aria-hidden="true">
      {leaves.map((leaf) => (
        <svg
          key={leaf.id}
          className="falling-leaf"
          viewBox="0 0 40 40"
          style={{
            left: leaf.left,
            width: leaf.size,
            height: leaf.size,
            animationDuration: leaf.duration,
            animationDelay: leaf.delay,
            "--sway": leaf.sway,
          } as React.CSSProperties}
        >
          <path
            d="M20 2 C27 8 38 12 36 23 C34 33 24 38 16 34 C6 30 3 20 8 12 C11 7 16 4 20 2Z"
            fill="#b51f32"
          />
          <path
            d="M20 3 Q19 20 16 34 M20 17 L10 12 M19 23 L29 17"
            fill="none"
            stroke="#681321"
            strokeWidth="1.3"
          />
        </svg>
      ))}
    </div>
  );
}
