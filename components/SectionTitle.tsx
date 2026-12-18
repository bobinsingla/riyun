"use client";

import { motion } from "framer-motion";
import Reveal from "./Reveal";

export function SectionTitle({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <Reveal className="mb-14 text-center">
      <p className="font-sans text-xs uppercase tracking-[0.4em] text-rose">{eyebrow}</p>
      <h2 className="mt-3 font-script text-5xl text-wine sm:text-6xl">{title}</h2>
      <div className="ornament mt-4">
        <motion.span
          initial={{ rotate: 0, scale: 0 }}
          whileInView={{ rotate: 45, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="block h-2 w-2 bg-gold"
        />
      </div>
    </Reveal>
  );
}
