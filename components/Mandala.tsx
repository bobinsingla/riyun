"use client";

import { motion } from "framer-motion";

/** Decorative rotating mandala. Colour comes from the parent's text colour (currentColor). */
export default function Mandala({
  className = "",
  spin = true,
  reverse = false,
  duration = 120,
}: {
  className?: string;
  spin?: boolean;
  reverse?: boolean;
  duration?: number;
}) {
  return (
    <motion.svg
      aria-hidden
      viewBox="-120 -120 240 240"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="0.45"
      animate={spin ? { rotate: reverse ? -360 : 360 } : undefined}
      transition={spin ? { repeat: Infinity, ease: "linear", duration } : undefined}
    >
      <circle r="114" />
      <circle r="108" />
      <circle r="52" />
      <circle r="46" />
      <circle r="16" />
      {Array.from({ length: 24 }).map((_, i) => (
        <path key={`a${i}`} d="M0,-108 C14,-90 14,-70 0,-52 C-14,-70 -14,-90 0,-108Z" transform={`rotate(${i * 15})`} />
      ))}
      {Array.from({ length: 12 }).map((_, i) => (
        <path key={`b${i}`} d="M0,-46 C10,-38 10,-28 0,-16 C-10,-28 -10,-38 0,-46Z" transform={`rotate(${i * 30})`} />
      ))}
      {Array.from({ length: 36 }).map((_, i) => (
        <circle key={`c${i}`} r="1" cx="0" cy="-111" transform={`rotate(${i * 10})`} fill="currentColor" />
      ))}
    </motion.svg>
  );
}
