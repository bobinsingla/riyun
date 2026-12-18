"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useSpring } from "framer-motion";
import { wedding } from "@/lib/config";
import Mandala from "./Mandala";
import { CornerFrame } from "./Ornaments";

type Stage = "loading" | "ready" | "lit" | "open";

type Props = {
  guest: string;
  onLight: () => void; // user gesture: start music
  onOpen: () => void; // doors start opening: hero entrance can play
  onDone: () => void; // intro fully gone
};

function Diya({ lit }: { lit: boolean }) {
  return (
    <svg viewBox="0 0 120 90" className="h-28 w-36 overflow-visible">
      <defs>
        <linearGradient id="bowl" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#f1d48a" />
          <stop offset="1" stopColor="#9a7430" />
        </linearGradient>
      </defs>
      {/* warm glow */}
      <motion.ellipse
        cx="60"
        cy="40"
        rx="46"
        ry="30"
        fill="#ffd27a"
        style={{ filter: "blur(14px)" }}
        initial={{ opacity: 0.1 }}
        animate={{ opacity: lit ? 0.6 : 0.1, scale: lit ? 1.5 : 1 }}
        transition={{ duration: 0.8 }}
      />
      {/* bowl */}
      <path d="M10 46 Q60 104 110 46 Q60 60 10 46Z" fill="url(#bowl)" />
      <ellipse cx="60" cy="46" rx="50" ry="8" fill="#c9a24f" />
      <ellipse cx="60" cy="46" rx="42" ry="5" fill="#3a2410" />
      {/* wick */}
      <rect x="58" y="38" width="4" height="9" rx="2" fill="#2b1d20" />
      {/* flame */}
      <motion.g
        style={{ transformOrigin: "50% 100%", transformBox: "fill-box" }}
        initial={{ scale: 0, opacity: 0 }}
        animate={lit ? { scale: [0, 1.2, 1], opacity: 1 } : { scale: 0, opacity: 0 }}
        transition={{ duration: 0.7 }}
      >
        <motion.g
          style={{ transformOrigin: "50% 100%", transformBox: "fill-box" }}
          animate={lit ? { scaleY: [1, 1.12, 0.94, 1.08, 1], scaleX: [1, 0.95, 1.05, 0.97, 1] } : undefined}
          transition={{ repeat: Infinity, duration: 1.2, ease: "easeInOut" }}
        >
          <path d="M60 40 C46 26 54 10 60 -2 C66 10 74 26 60 40Z" fill="#ffb347" />
          <path d="M60 38 C53 30 57 20 60 12 C63 20 67 30 60 38Z" fill="#fff1b8" />
        </motion.g>
      </motion.g>
    </svg>
  );
}

export default function Intro({ guest, onLight, onOpen, onDone }: Props) {
  const [stage, setStage] = useState<Stage>("loading");
  const [progress, setProgress] = useState(0);
  const ringLength = useSpring(0, { stiffness: 120, damping: 24 });

  useEffect(() => {
    ringLength.set(progress / 100);
  }, [progress, ringLength]);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
    window.scrollTo(0, 0);
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  // fake-but-pleasant loading counter
  useEffect(() => {
    if (stage !== "loading") return;
    const id = setInterval(() => setProgress((p) => Math.min(100, p + 1 + Math.random() * 3)), 60);
    return () => clearInterval(id);
  }, [stage]);

  useEffect(() => {
    if (stage === "loading" && progress >= 100) {
      const t = setTimeout(() => setStage("ready"), 300);
      return () => clearTimeout(t);
    }
  }, [progress, stage]);

  const light = () => {
    if (stage !== "ready") return;
    setStage("lit");
    onLight();
    setTimeout(() => {
      setStage("open");
      onOpen();
    }, 1100);
    setTimeout(onDone, 3300);
  };

  const panel = "absolute top-0 h-full w-1/2 overflow-hidden bg-wine";
  const studs = {
    backgroundImage: "radial-gradient(circle, rgba(184,145,63,.35) 1.5px, transparent 2px)",
    backgroundSize: "28px 28px",
  };
  const ease = [0.76, 0, 0.24, 1] as const;

  return (
    <div className={`fixed inset-0 z-[100] overflow-hidden bg-night ${stage === "open" ? "pointer-events-none" : ""}`}>
      {/* the two palace doors */}
      <motion.div
        className={`${panel} left-0 border-r border-gold/60`}
        style={studs}
        animate={{ x: stage === "open" ? "-100%" : 0 }}
        transition={{ duration: 1.8, ease }}
      >
        {/* <Mandala spin={false} className="absolute -right-[45vh] top-1/2 h-[90vh] w-[90vh] -translate-y-1/2 text-gold/50" /> */}
      </motion.div>
      <motion.div
        className={`${panel} right-0 border-l border-gold/60`}
        style={studs}
        animate={{ x: stage === "open" ? "100%" : 0 }}
        transition={{ duration: 1.8, ease }}
      >
        {/* <Mandala spin={false} className="absolute -left-[45vh] top-1/2 h-[90vh] w-[90vh] -translate-y-1/2 text-gold/50" /> */}
      </motion.div>

      <CornerFrame className="z-[5] text-gold/70" />

      {/* centre content */}
      <AnimatePresence>
        {stage !== "open" && (
          <motion.div
            key="center"
            className="absolute inset-0 z-10 flex flex-col items-center justify-center px-6 text-center text-ivory"
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="relative h-44 w-44">
              <svg viewBox="0 0 100 100" className="absolute inset-0 -rotate-90">
                <circle cx="50" cy="50" r="47" fill="none" stroke="#d9b25f" strokeOpacity="0.2" strokeWidth="0.6" />
                <motion.circle
                  cx="50"
                  cy="50"
                  r="47"
                  fill="none"
                  stroke="#d9b25f"
                  strokeWidth="0.9"
                  strokeLinecap="round"
                  style={{ pathLength: ringLength }}
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center font-script text-5xl text-gold">
                {wedding.groom[0]} &amp; {wedding.bride[0]}
              </div>
            </div>

            <AnimatePresence mode="wait">
              {stage === "loading" ? (
                <motion.p
                  key="loading"
                  exit={{ opacity: 0 }}
                  className="mt-8 font-sans text-xs uppercase tracking-[0.4em] text-gold/80"
                >
                  Preparing the celebration · {Math.floor(progress)}%
                </motion.p>
              ) : (
                <motion.div
                  key="ready"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-6 flex flex-col items-center"
                >
                  <p className="mb-3 font-sans text-[11px] uppercase tracking-[0.4em] text-gold">
                    Engagement Invitation
                  </p>
                  {guest && <p className="mb-2 font-serif text-2xl italic text-blush">Dear {guest},</p>}
                  <button onClick={light} data-cursor aria-label="Light the diya to open the invitation">
                    <Diya lit={stage === "lit"} />
                  </button>
                  {stage === "ready" && (
                    <motion.p
                      animate={{ opacity: [0.4, 1, 0.4] }}
                      transition={{ repeat: Infinity, duration: 2 }}
                      className="mt-4 font-sans text-xs uppercase tracking-[0.35em] text-ivory"
                    >
                      Tap the diya to begin
                    </motion.p>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>

      {/* light bloom when the diya is lit */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 z-20 -ml-20 -mt-20 h-40 w-40 rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(255,214,140,.95), rgba(255,170,80,.5) 40%, transparent 70%)",
        }}
        initial={{ scale: 0, opacity: 0 }}
        animate={
          stage === "lit"
            ? { scale: 12, opacity: 1 }
            : stage === "open"
              ? { scale: 30, opacity: 0 }
              : { scale: 0, opacity: 0 }
        }
        transition={{ duration: 1.2 }}
      />
    </div>
  );
}
