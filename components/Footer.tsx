"use client";

import { motion } from "framer-motion";
import { wedding, families } from "@/lib/config";
import Mandala from "./Mandala";
import Magnetic from "./Magnetic";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#582637] px-6 py-28 text-center text-ivory">
      <Mandala className="absolute left-1/2 top-1/2 -ml-[35vh] -mt-[35vh] h-[70vh] w-[70vh] text-gold/20" duration={180} />
      <div className="relative">
        <motion.p
          initial={{ opacity: 0, scale: 0.8, filter: "blur(10px)" }}
          whileInView={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
          viewport={{ once: true }}
          transition={{ duration: 1.4 }}
          className="gold-text font-script text-6xl sm:text-8xl"
        >
          {wedding.groom} &amp; {wedding.bride}
        </motion.p>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6, duration: 1 }}
          className="mt-5 font-sans text-xs uppercase tracking-[0.4em] text-[#fae2cc]"
        >
          {wedding.hashtag}
        </motion.p>
        <p className="mt-8 font-sans text-xs uppercase tracking-[0.3em] text-gold">With love and regards</p>
        <p className="mt-2 font-serif text-2xl text-ivory/85">
          {families.groom.familyName}
        </p>
        <p className="mt-4 text-lg text-ivory/65">See you on {wedding.displayDate}.</p>
        <div className="mt-10">
          <Magnetic>
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="rounded-full border border-gold/60 px-6 py-3 font-sans text-xs uppercase tracking-[0.3em] text-[#fae2cc] transition hover:bg-gold hover:text-ink"
            >
              ↑ Back to top
            </button>
          </Magnetic>
        </div>
      </div>
    </footer>
  );
}
