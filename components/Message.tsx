"use client";

import { useRef } from "react";
import { motion, MotionValue, useScroll, useTransform } from "framer-motion";
import { wedding } from "@/lib/config";
import Mandala from "./Mandala";
import { CornerFrame, Flourish } from "./Ornaments";

function Word({ children, p, range }: { children: string; p: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(p, range, [0.12, 1]);
  return (
    <motion.span style={{ opacity }} className="mr-[0.28em] inline-block">
      {children}
    </motion.span>
  );
}

/** Invitation text whose words light up one by one as you scroll. */
export default function Message() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.55"] });
  const words = wedding.invitation.split(" ");

  return (
    <section ref={ref} className="relative overflow-hidden bg-[#edb799] px-6 py-40">
      <Mandala className="absolute left-1/2 top-1/2 -ml-[40vh] -mt-[40vh] h-[80vh] w-[80vh] text-gold/20" duration={160} />
      <CornerFrame className="text-gold/60" />
      <div className="relative mx-auto max-w-4xl text-center">
        <Flourish className="mx-auto mb-8 h-6 w-56 text-antique" />
        <p className="font-sans text-xs uppercase tracking-[0.5em] text-rose">॥ Shri Ganeshaya Namah ॥</p>
        <p className="mt-10 font-serif text-3xl leading-snug text-wine sm:text-5xl sm:leading-tight">
          {words.map((w, i) => (
            <Word key={i} p={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>
              {w}
            </Word>
          ))}
        </p>
        <div className="ornament mt-14">
          <span className="font-script text-3xl text-antique">
            {wedding.groom} &amp; {wedding.bride}
          </span>
        </div>
      </div>
    </section>
  );
}
