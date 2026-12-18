"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { wedding } from "@/lib/config";
import Mandala from "./Mandala";
import { CornerFrame } from "./Ornaments";

// Deterministic "random" so server and client render identical stars.
const rnd = (n: number) => {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};
const STARS = Array.from({ length: 90 }, (_, i) => ({
  left: (rnd(i) * 100).toFixed(2),
  top: (rnd(i + 200) * 70).toFixed(2),
  size: (1 + rnd(i + 400) * 2).toFixed(1),
  delay: (rnd(i + 600) * 4).toFixed(2),
}));

const letters = (s: string) => s.split("");

/**
 * A pinned, scroll-driven scene: as you scroll, night turns to dawn,
 * the sun rises behind the palace and the text changes.
 */
export default function Hero({ started }: { started: boolean }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end end"] });

  const bg = useTransform(p, [0, 0.5, 1], ["#12081a", "#6e2442", "#f6d9bf"]);
  const starsO = useTransform(p, [0, 0.5], [1, 0]);
  const sunY = useTransform(p, [0, 1], ["34vh", "-22vh"]);
  const mScale = useTransform(p, [0, 1], [0.8, 1.5]);
  const mOp = useTransform(p, [0, 0.6, 1], [0.25, 0.3, 0.1]);

  const farY = useTransform(p, [0, 1], [0, 40]);
  const palaceY = useTransform(p, [0, 1], [0, 90]);
  const frontY = useTransform(p, [0, 1], [0, 160]);
  const farFill = useTransform(p, [0, 1], ["#2a1236", "#e0a08f"]);
  const palaceFill = useTransform(p, [0, 1], ["#1a0b22", "#8a3a52"]);
  const frontFill = useTransform(p, [0, 1], ["#0b050f", "#5a1d33"]);

  const aO = useTransform(p, [0, 0.3, 0.45], [1, 1, 0]);
  const aY = useTransform(p, [0, 0.45], [0, -140]);
  const aS = useTransform(p, [0, 0.45], [1, 0.85]);
  const bO = useTransform(p, [0.42, 0.58, 0.88, 0.98], [0, 1, 1, 0]);
  const bY = useTransform(p, [0.42, 0.58], [70, 0]);
  const bColor = useTransform(p, [0.5, 0.85], ["#fbf6ee", "#4b1226"]);
  const hintO = useTransform(p, [0, 0.08], [1, 0]);

  return (
    <section ref={ref} className="relative h-[320vh]">
      <motion.div style={{ backgroundColor: bg }} className="sticky top-0 h-screen overflow-hidden">
        {wedding.heroVideo && (
          <video
            className="absolute inset-0 h-full w-full object-cover opacity-40"
            src={wedding.heroVideo}
            autoPlay
            muted
            loop
            playsInline
          />
        )}

        {/* stars */}
        <motion.div style={{ opacity: starsO }} className="absolute inset-0" aria-hidden>
          {STARS.map((s, i) => (
            <span
              key={i}
              className="star absolute rounded-full bg-white"
              style={{
                left: `${s.left}%`,
                top: `${s.top}%`,
                width: `${s.size}px`,
                height: `${s.size}px`,
                animationDelay: `${s.delay}s`,
              }}
            />
          ))}
        </motion.div>

        {/* rising sun */}
        <motion.div
          style={{ y: sunY }}
          className="absolute bottom-[18vh] left-1/2 -ml-[13vh] h-[26vh] w-[26vh]"
          aria-hidden
        >
          <div className="absolute -inset-[12vh] rounded-full bg-[#ffcf8a]/40 blur-3xl" />
          <div className="absolute inset-0 rounded-full bg-gradient-to-b from-[#fff1c1] to-[#ffb86b]" />
        </motion.div>

        {/* big mandala */}
        <motion.div
          style={{ scale: mScale, opacity: mOp }}
          className="absolute left-1/2 top-[40%] -ml-[45vh] -mt-[45vh] h-[90vh] w-[90vh] text-gold"
          aria-hidden
        >
          <Mandala className="h-full w-full" />
        </motion.div>

        {/* parallax landscape */}
        <motion.svg
          style={{ y: farY }}
          viewBox="0 0 1440 320"
          preserveAspectRatio="none"
          className="absolute bottom-0 h-[38vh] w-full"
          aria-hidden
        >
          <motion.path
            style={{ fill: farFill }}
            d="M0 320 V190 Q180 110 380 180 T760 160 T1100 175 T1440 140 V320Z"
          />
        </motion.svg>

        <motion.svg
          style={{ y: palaceY }}
          viewBox="0 0 1440 400"
          preserveAspectRatio="xMidYMax slice"
          className="absolute bottom-0 h-[52vh] w-full"
          aria-hidden
        >
          <motion.g style={{ fill: palaceFill }}>
            <rect x="360" y="300" width="720" height="100" />
            <path d="M600 300 V210 Q600 120 720 110 Q840 120 840 210 V300Z" />
            <rect x="716" y="70" width="8" height="45" />
            <circle cx="720" cy="66" r="6" />
            <path d="M470 300 V230 Q470 190 505 190 Q540 190 540 230 V300Z" />
            <path d="M900 300 V230 Q900 190 935 190 Q970 190 970 230 V300Z" />
            <path d="M380 300 V260 Q380 235 405 235 Q430 235 430 260 V300Z" />
            <path d="M1010 300 V260 Q1010 235 1035 235 Q1060 235 1060 260 V300Z" />
            <rect x="560" y="150" width="14" height="150" />
            <path d="M557 150 Q567 122 577 150Z" />
            <rect x="866" y="150" width="14" height="150" />
            <path d="M863 150 Q873 122 883 150Z" />
          </motion.g>
          <path className="win" d="M700 300 V262 Q700 244 720 244 Q740 244 740 262 V300Z" fill="#ffd27a" />
          <rect className="win" x="640" y="232" width="14" height="26" rx="7" fill="#ffd27a" />
          <rect className="win" x="786" y="232" width="14" height="26" rx="7" fill="#ffd27a" />
          <rect className="win" x="496" y="212" width="10" height="20" rx="5" fill="#ffd27a" />
          <rect className="win" x="926" y="212" width="10" height="20" rx="5" fill="#ffd27a" />
        </motion.svg>

        <motion.svg
          style={{ y: frontY }}
          viewBox="0 0 1440 200"
          preserveAspectRatio="none"
          className="absolute -bottom-10 h-[26vh] w-full"
          aria-hidden
        >
          <motion.path style={{ fill: frontFill }} d="M0 200 V90 Q200 20 460 80 T980 70 T1440 60 V200Z" />
        </motion.svg>

        {/* TEXT A: names */}
        <motion.div
          style={{ opacity: aO, y: aY, scale: aS }}
          className="absolute inset-0 z-20 flex flex-col items-center justify-center px-6 pb-16 text-center text-ivory"
        >
          <motion.p
            initial={{ opacity: 0, letterSpacing: "0.1em" }}
            animate={started ? { opacity: 1, letterSpacing: "0.45em" } : {}}
            transition={{ duration: 1.8, delay: 0.3 }}
            className="font-sans text-[11px] uppercase text-blush sm:text-xs"
          >
            {wedding.tagline}
          </motion.p>

          <h1 className="mt-6 font-script text-6xl leading-[1.05] drop-shadow-[0_0_30px_rgba(241,212,138,0.35)] sm:text-8xl md:text-9xl">
            <span className="block">
              {letters(wedding.groom).map((c, i) => (
                <motion.span
                  key={i}
                  className="inline-block"
                  initial={{ opacity: 0, y: 50, rotate: -10, filter: "blur(8px)" }}
                  animate={started ? { opacity: 1, y: 0, rotate: 0, filter: "blur(0px)" } : {}}
                  transition={{ delay: 0.6 + i * 0.08, duration: 0.8 }}
                >
                  {c}
                </motion.span>
              ))}
            </span>
            <motion.span
              initial={{ scale: 0, opacity: 0 }}
              animate={started ? { scale: 1, opacity: 1 } : {}}
              transition={{ delay: 1.3, type: "spring", stiffness: 110 }}
              className="gold-text block text-5xl sm:text-6xl"
            >
              &amp;
            </motion.span>
            <span className="block">
              {letters(wedding.bride).map((c, i) => (
                <motion.span
                  key={i}
                  className="inline-block"
                  initial={{ opacity: 0, y: 50, rotate: 10, filter: "blur(8px)" }}
                  animate={started ? { opacity: 1, y: 0, rotate: 0, filter: "blur(0px)" } : {}}
                  transition={{ delay: 1.5 + i * 0.08, duration: 0.8 }}
                >
                  {c}
                </motion.span>
              ))}
            </span>
          </h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={started ? { opacity: 1 } : {}}
            transition={{ delay: 2.4, duration: 1.2 }}
            className="mt-6 font-serif text-xl italic text-ivory/80"
          >
            cordially invite you to their engagement
          </motion.p>
        </motion.div>

        {/* TEXT B: the date */}
        <motion.div
          style={{ opacity: bO, y: bY, color: bColor }}
          className="absolute inset-0 z-20 flex flex-col items-center justify-center px-6 pb-16 text-center"
        >
          <p className="font-sans text-xs uppercase tracking-[0.5em]">Save the date</p>
          <p className="mt-4 font-serif text-5xl font-semibold sm:text-8xl md:text-9xl">{wedding.shortDate}</p>
          <p className="mt-4 font-script text-4xl sm:text-6xl">{wedding.city}</p>
        </motion.div>

        <CornerFrame className="z-30 text-gold/70" />

        {/* scroll cue */}
        <motion.div
          style={{ opacity: hintO }}
          className="absolute bottom-8 left-1/2 z-30 flex -translate-x-1/2 flex-col items-center gap-2 text-ivory/80"
        >
          <span className="font-sans text-[10px] uppercase tracking-[0.4em]">Scroll</span>
          <motion.span
            className="block h-10 w-px bg-gradient-to-b from-gold to-transparent"
            animate={{ scaleY: [0.3, 1, 0.3], originY: 0 }}
            transition={{ repeat: Infinity, duration: 1.8 }}
          />
        </motion.div>
      </motion.div>
    </section>
  );
}
