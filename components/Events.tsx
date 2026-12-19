"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useScroll, useSpring, useTransform } from "framer-motion";
import { events } from "@/lib/config";
import { downloadIcs } from "@/lib/ics";
import Mandala from "./Mandala";

type EventItem = (typeof events)[number];

function Card({ e, i }: { e: EventItem; i: number }) {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [10, -10]), { stiffness: 200, damping: 20 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-10, 10]), { stiffness: 200, damping: 20 });

  return (
    <div style={{ perspective: 1000 }} className="w-[78vw] shrink-0 md:w-[34vw]">
      <motion.div
        onMouseMove={(ev) => {
          const r = ev.currentTarget.getBoundingClientRect();
          mx.set((ev.clientX - r.left) / r.width - 0.5);
          my.set((ev.clientY - r.top) / r.height - 0.5);
        }}
        onMouseLeave={() => {
          mx.set(0);
          my.set(0);
        }}
        style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }}
        className="relative flex h-[60vh] flex-col overflow-hidden rounded-3xl border border-gold/50 bg-gradient-to-br from-[#582637] to-[#44202e] p-7 text-ivory shadow-2xl md:p-9"
      >
        <Mandala className="absolute -right-24 -top-24 h-80 w-80 text-gold/25" duration={90} />
        <div className="relative flex items-start justify-between">
          <span className="text-outline font-serif text-7xl font-semibold md:text-8xl">0{i + 1}</span>
          <motion.span
            className="text-5xl"
            animate={{ y: [0, -8, 0], rotate: [0, 6, -6, 0] }}
            transition={{ repeat: Infinity, duration: 4, delay: i * 0.5 }}
          >
            {e.icon}
          </motion.span>
        </div>

        <div className="relative mt-auto" style={{ transform: "translateZ(40px)" }}>
          <h3 className="font-script text-5xl text-[#fae2cc] md:text-6xl">{e.name}</h3>
          <div className="my-4 h-px bg-gradient-to-r from-gold via-gold/40 to-transparent" />
          <p className="font-sans text-xs uppercase tracking-[0.3em] text-gold">{e.date}</p>
          <p className="mt-1 font-serif text-3xl font-semibold">{e.time}</p>
          <p className="mt-3 text-lg text-ivory/85">{e.venue}</p>
          <p className="mt-1 text-sm italic text-ivory/65">{e.note}</p>
          <button
            onClick={() => downloadIcs(e)}
            className="mt-5 rounded-full border border-gold/60 px-5 py-2 font-sans text-[11px] uppercase tracking-[0.25em] text-[#fae2cc] transition hover:bg-gold hover:text-ink"
          >
            + Add to calendar
          </button>
        </div>
      </motion.div>
    </div>
  );
}

/** Pinned section: vertical scroll drives a horizontal slide of event cards. */
export default function Events() {
  const ref = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [dist, setDist] = useState(0);

  useEffect(() => {
    const measure = () => {
      if (track.current) setDist(Math.max(0, track.current.scrollWidth - window.innerWidth));
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, [0, 1], [0, -dist]);
  const bar = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section ref={ref} style={{ height: `${events.length * 90 + 20}vh` }} className="relative bg-[#fae2cc]">
      <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden">
        <div className="mb-8 px-[8vw]">
          <p className="font-sans text-xs uppercase tracking-[0.5em] text-antique">Join the celebrations</p>
          <h2 className="gold-text-dark mt-2 font-script text-5xl sm:text-7xl">The Ceremonies</h2>
        </div>

        <motion.div ref={track} style={{ x }} className="flex w-max gap-[4vw] px-[8vw]">
          {events.map((e, i) => (
            <Card key={e.name} e={e} i={i} />
          ))}
        </motion.div>

        <div className="mx-[8vw] mt-8 h-px bg-ivory/15">
          <motion.div className="h-px bg-gold" style={{ width: bar }} />
        </div>
      </div>
    </section>
  );
}
