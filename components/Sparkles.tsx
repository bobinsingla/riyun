"use client";

import { useEffect, useRef } from "react";

type P = { x: number; y: number; vx: number; vy: number; r: number; life: number; max: number; tw: number };

/** Floating gold dust everywhere, plus a sparkle trail that follows the mouse. */
export default function Sparkles() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const c = ref.current;
    if (!c) return;
    const ctx = c.getContext("2d");
    if (!ctx) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let w = 0;
    let h = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const resize = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      c.width = w * dpr;
      c.height = h * dpr;
      c.style.width = `${w}px`;
      c.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    const dust = (): P => ({
      x: Math.random() * w,
      y: h + 10,
      vx: (Math.random() - 0.5) * 0.2,
      vy: -(0.2 + Math.random() * 0.5),
      r: 0.6 + Math.random() * 1.8,
      life: 0,
      max: 400 + Math.random() * 400,
      tw: Math.random() * 6,
    });
    const ps: P[] = [];
    for (let i = 0; i < 45; i++) {
      const p = dust();
      p.y = Math.random() * h;
      p.life = Math.random() * p.max;
      ps.push(p);
    }
    const trail: P[] = [];

    const onMove = (e: MouseEvent) => {
      if (Math.random() < 0.5)
        trail.push({
          x: e.clientX,
          y: e.clientY,
          vx: (Math.random() - 0.5) * 1.2,
          vy: (Math.random() - 0.5) * 1.2 + 0.3,
          r: 1 + Math.random() * 2.2,
          life: 0,
          max: 40 + Math.random() * 30,
          tw: Math.random() * 6,
        });
    };
    window.addEventListener("mousemove", onMove);

    const star = (x: number, y: number, r: number, a: number) => {
      ctx.globalAlpha = Math.max(a, 0);
      ctx.fillStyle = "#d9b25f";
      ctx.shadowColor = "#f1d48a";
      ctx.shadowBlur = 8;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    };

    let raf = 0;
    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      for (const p of ps) {
        p.life++;
        p.x += p.vx + Math.sin((p.life + p.tw * 50) / 60) * 0.15;
        p.y += p.vy;
        if (p.life > p.max || p.y < -10) Object.assign(p, dust());
        const a = Math.sin((Math.PI * p.life) / p.max) * (0.45 + 0.35 * Math.sin(p.life / 8 + p.tw));
        star(p.x, p.y, p.r, a);
      }
      for (let i = trail.length - 1; i >= 0; i--) {
        const p = trail[i];
        p.life++;
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.03;
        if (p.life > p.max) {
          trail.splice(i, 1);
          continue;
        }
        const k = 1 - p.life / p.max;
        star(p.x, p.y, p.r * k + 0.3, k);
      }
      raf = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMove);
    };
  }, []);

  return <canvas ref={ref} aria-hidden className="pointer-events-none fixed inset-0 z-[25]" />;
}
