"use client";

import { useRef } from "react";
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "framer-motion";
import { wedding } from "@/lib/config";

const wrap = (min: number, max: number, v: number) => {
  const r = max - min;
  return ((((v - min) % r) + r) % r) + min;
};

/** Giant scrolling text band that speeds up (and reverses) with your scroll. */
export default function Marquee() {
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const velocity = useVelocity(scrollY);
  const smooth = useSpring(velocity, { damping: 50, stiffness: 400 });
  const factor = useTransform(smooth, [0, 1000], [0, 5], { clamp: false });
  const x = useTransform(baseX, (v) => `${wrap(-25, 0, v)}%`);
  const dir = useRef(1);

  useAnimationFrame((_, delta) => {
    let move = dir.current * -2.2 * (delta / 1000);
    const f = factor.get();
    if (f < 0) dir.current = -1;
    else if (f > 0) dir.current = 1;
    move += dir.current * move * f;
    baseX.set(baseX.get() + move);
  });

  const group = (
    <>
      <span className="text-outline px-8">
        {wedding.groom} ♥ {wedding.bride}
      </span>
      <span className="gold-text px-8">{wedding.shortDate}</span>
      <span className="text-outline px-8">{wedding.city}</span>
      <span className="gold-text px-8">{wedding.hashtag}</span>
    </>
  );

  return (
    <div className="overflow-hidden border-y border-gold/30 bg-wine py-6 text-ivory" aria-hidden>
      <motion.div style={{ x }} className="flex w-max whitespace-nowrap font-serif text-6xl font-semibold sm:text-8xl">
        {[0, 1, 2, 3].map((k) => (
          <span key={k} className="flex">
            {group}
          </span>
        ))}
      </motion.div>
    </div>
  );
}
