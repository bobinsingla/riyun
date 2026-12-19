"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { wedding } from "@/lib/config";
import Mandala from "./Mandala";

function diff(target: number) {
  const ms = Math.max(target - Date.now(), 0);
  return {
    ms,
    days: Math.floor(ms / 86400000),
    hours: Math.floor((ms / 3600000) % 24),
    minutes: Math.floor((ms / 60000) % 60),
    seconds: Math.floor((ms / 1000) % 60),
  };
}

function Digit({ v }: { v: string }) {
  return (
    <span className="relative inline-block h-[1.15em] w-[0.62em] overflow-hidden align-top">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={v}
          initial={{ y: "-100%", opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: "100%", opacity: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0 text-center"
        >
          {v}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

/** Dark "counting the days" section with rolling digits. */
export default function CountdownSection() {
  const target = new Date(wedding.date).getTime();
  const [t, setT] = useState<ReturnType<typeof diff> | null>(null);

  useEffect(() => {
    setT(diff(target));
    const id = setInterval(() => setT(diff(target)), 1000);
    return () => clearInterval(id);
  }, [target]);

  const items: [string, number | undefined][] = [
    ["Days", t?.days],
    ["Hours", t?.hours],
    ["Minutes", t?.minutes],
    ["Seconds", t?.seconds],
  ];

  return (
    <section className="relative overflow-hidden bg-[#582637] px-6 py-32 text-ivory">
      <Mandala className="absolute left-1/2 top-1/2 -ml-[50vh] -mt-[50vh] h-[100vh] w-[100vh] text-gold/15" duration={150} />
      <div className="relative mx-auto max-w-5xl text-center">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="font-sans text-xs uppercase tracking-[0.5em] text-gold"
        >
          Counting the days
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9 }}
          className="mt-3 font-script text-5xl sm:text-7xl"
        >
          Until we celebrate together
        </motion.h2>

        <div className="mt-14 grid grid-cols-2 gap-5 sm:grid-cols-4">
          {items.map(([label, value], i) => {
            const str = value === undefined ? "--" : String(value).padStart(2, "0");
            return (
              <motion.div
                key={label}
                initial={{ opacity: 0, y: 50, scale: 0.9 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12, duration: 0.8 }}
                className="rounded-2xl border border-gold/30 bg-ivory/70 py-8 shadow-sm backdrop-blur"
              >
                <div className="font-serif text-6xl font-semibold text-wine sm:text-7xl">
                  {str.split("").map((c, k) => (
                    <Digit key={k} v={c} />
                  ))}
                </div>
                <p className="mt-2 font-sans text-[11px] uppercase tracking-[0.35em] text-gold">{label}</p>
              </motion.div>
            );
          })}
        </div>

        {t && t.ms === 0 && <p className="mt-10 font-script text-4xl text-gold">Today is the day! 🎉</p>}
      </div>
    </section>
  );
}
