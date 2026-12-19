"use client";

import { useEffect, useState } from "react";

const PETALS = 18;

type Petal = { left: number; size: number; delay: number; duration: number; drift: number; hue: string };

export default function Petals() {
  const [petals, setPetals] = useState<Petal[]>([]);

  // Generated on the client only, so server/client markup never mismatches.
  useEffect(() => {
    const hues = ["#fae2cc", "#edb799", "#d99b83", "#582637"];
    setPetals(
      Array.from({ length: PETALS }, () => ({
        left: Math.random() * 100,
        size: 10 + Math.random() * 14,
        delay: Math.random() * 12,
        duration: 12 + Math.random() * 10,
        drift: (Math.random() - 0.5) * 200,
        hue: hues[Math.floor(Math.random() * hues.length)],
      }))
    );
  }, []);

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-30 overflow-hidden">
      {petals.map((p, i) => (
        <span
          key={i}
          className="petal absolute -top-10 block"
          style={
            {
              left: `${p.left}%`,
              width: p.size,
              height: p.size * 1.3,
              background: p.hue,
              borderRadius: "80% 0 80% 0",
              opacity: 0.75,
              animation: `petal-fall ${p.duration}s linear ${p.delay}s infinite`,
              ["--drift" as string]: `${p.drift}px`,
            } as React.CSSProperties
          }
        />
      ))}
      <style>{`
        @keyframes petal-fall {
          0%   { transform: translate3d(0,-10vh,0) rotate(0deg); opacity: 0; }
          10%  { opacity: .8; }
          100% { transform: translate3d(var(--drift),110vh,0) rotate(540deg); opacity: 0; }
        }
      `}</style>
    </div>
  );
}
