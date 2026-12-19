"use client";

import { motion } from "framer-motion";
import { families } from "@/lib/config";
import Mandala from "./Mandala";
import { CornerFrame, Flourish } from "./Ornaments";

type Fam = (typeof families)["groom"];

function FamilyCard({ f, side }: { f: Fam; side: "left" | "right" }) {
  return (
    <motion.article
      initial={{ opacity: 0, x: side === "left" ? -90 : 90 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
      className="relative overflow-hidden rounded-[2rem] border border-gold/60 bg-gradient-to-b from-[#fae2cc] to-[#edb799] p-8 text-center shadow-[0_30px_80px_-30px_rgba(85,120,122,0.28)] sm:p-10"
    >
      <div className="pointer-events-none absolute inset-2 rounded-[1.6rem] border border-gold/25" />
      <Mandala className="absolute -top-24 left-1/2 -ml-40 h-80 w-80 text-gold/15" duration={140} />

      <div className="relative">
        <p className="font-sans text-[11px] uppercase tracking-[0.4em] text-antique">{f.label}</p>
        <h3 className="gold-text-dark mt-3 font-script text-6xl sm:text-7xl">{f.person}</h3>
        <Flourish className="mx-auto mt-2 h-5 w-48 text-antique" />
        <p className="mt-5 font-serif text-lg italic text-ink/70">{f.relation}</p>
        <div className="mt-2 space-y-1 font-serif text-2xl text-ink sm:text-3xl">
          {f.parents.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>

        <div className="mx-auto my-6 h-px w-24 bg-gradient-to-r from-transparent via-gold to-transparent" />

        <p className="font-sans text-[10px] uppercase tracking-[0.35em] text-antique/90">With the blessings of</p>
        <div className="mt-2 space-y-0.5 font-serif text-lg text-ink/80">
          {f.blessingsFrom.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>

        <p className="mt-6 font-sans text-xs uppercase tracking-[0.3em] text-wine">{f.familyName}</p>
        <p className="mt-1 font-serif text-sm italic text-ink/60">{f.place}</p>
      </div>
    </motion.article>
  );
}

/** Both families, flanking a rotating medallion. */
export default function Families() {
  return (
    <section className="relative overflow-hidden bg-[#fffaf3] px-6 py-32 text-ink">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(250,226,204,0.8),transparent_65%)]" />
      <CornerFrame className="text-gold/60" />

      <div className="relative mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9 }}
          className="mb-16 text-center"
        >
          <p className="font-sans text-xs uppercase tracking-[0.5em] text-antique">With the blessings of our elders</p>
          <h2 className="gold-text-dark mt-3 font-script text-5xl sm:text-7xl">Two Families, One Celebration</h2>
          <Flourish className="mx-auto mt-4 h-6 w-56 text-antique" />
        </motion.div>

        <div className="grid items-center gap-8 md:grid-cols-[1fr_auto_1fr]">
          <FamilyCard f={families.groom} side="left" />

          <motion.div
            className="relative mx-auto flex h-28 w-28 items-center justify-center md:h-36 md:w-36"
            initial={{ scale: 0, rotate: -90 }}
            whileInView={{ scale: 1, rotate: 0 }}
            viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 80, delay: 0.4 }}
          >
            <Mandala className="absolute inset-0 h-full w-full text-gold" duration={40} />
            <span className="relative flex h-16 w-16 items-center justify-center rounded-full border border-gold bg-night font-script text-4xl text-gold md:h-20 md:w-20">
              &amp;
            </span>
          </motion.div>

          <FamilyCard f={families.bride} side="right" />
        </div>
      </div>
    </section>
  );
}
