"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { isPlaying, startMusic, stopMusic, subscribe } from "@/lib/audio";

export default function MusicToggle({ visible }: { visible: boolean }) {
  const [on, setOn] = useState(false);
  useEffect(() => {
    setOn(isPlaying());
    return subscribe(() => setOn(isPlaying()));
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ delay: 0.8 }}
          onClick={() => (on ? stopMusic() : startMusic())}
          aria-label={on ? "Mute music" : "Play music"}
          className="fixed bottom-5 right-5 z-[120] flex h-12 w-12 items-center justify-center rounded-full border border-gold/60 bg-night/80 backdrop-blur"
        >
          <span className="flex h-5 items-end gap-[3px]">
            {[0, 1, 2, 3].map((i) => (
              <motion.span
                key={i}
                className="w-[3px] rounded-full bg-gold"
                animate={on ? { height: ["20%", "100%", "35%", "80%", "20%"] } : { height: "20%" }}
                transition={on ? { repeat: Infinity, duration: 1.1, delay: i * 0.15 } : { duration: 0.3 }}
              />
            ))}
          </span>
        </motion.button>
      )}
    </AnimatePresence>
  );
}
