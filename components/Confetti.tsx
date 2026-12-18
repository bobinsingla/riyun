"use client";

import { useEffect, useRef } from "react";

/** Gold-and-rose confetti burst. Increment `trigger` to fire it. */
export default function Confetti({ trigger }: { trigger: number }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!trigger) return;
    const c = ref.current;
    const ctx = c?.getContext("2d");
    if (!c || !ctx) return;
    const w = (c.width = window.innerWidth);
    const h = (c.height = window.innerHeight);
    const colors = ["#b8913f", "#f1d48a", "#c97b84", "#f3d9d4", "#6b1f33", "#ffffff"];
    const ps = Array.from({ length: 180 }, () => {
      const a = -Math.PI / 2 + (Math.random() - 0.5) * 1.4;
      const s = 10 + Math.random() * 14;
      return {
        x: w / 2,
        y: h * 0.75,
        vx: Math.cos(a) * s * (Math.random() + 0.3),
        vy: Math.sin(a) * s,
        w: 6 + Math.random() * 6,
        h: 4 + Math.random() * 8,
        rot: Math.random() * 6,
        vr: (Math.random() - 0.5) * 0.3,
        c: colors[Math.floor(Math.random() * colors.length)],
      };
    });

    let raf = 0;
    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      let alive = 0;
      for (const p of ps) {
        p.vy += 0.35;
        p.vx *= 0.99;
        p.x += p.vx;
        p.y += p.vy;
        p.rot += p.vr;
        if (p.y < h + 20) {
          alive++;
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          ctx.fillStyle = p.c;
          ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
          ctx.restore();
        }
      }
      if (alive > 0) raf = requestAnimationFrame(draw);
      else ctx.clearRect(0, 0, w, h);
    };
    draw();
    return () => cancelAnimationFrame(raf);
  }, [trigger]);

  return <canvas ref={ref} aria-hidden className="pointer-events-none fixed inset-0 z-[140] h-full w-full" />;
}
