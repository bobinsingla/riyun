"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { venue } from "@/lib/config";
import Reveal from "./Reveal";
import Magnetic from "./Magnetic";
import { SectionTitle } from "./SectionTitle";

export default function Venue() {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(`${venue.name}, ${venue.address}`);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {}
  };

  return (
    <section className="bg-wine/[0.05] px-6 py-28">
      <div className="mx-auto max-w-4xl">
        <SectionTitle eyebrow="Find us" title="The Venue" />
        <Reveal>
          {/* <motion.div
            className="overflow-hidden rounded-3xl border border-gold/40 shadow-2xl"
            initial={{ clipPath: "inset(0 50% 0 50% round 24px)" }}
            whileInView={{ clipPath: "inset(0 0% 0 0% round 24px)" }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: [0.76, 0, 0.24, 1] }}
          >
            <iframe
              title="Venue map"
              src={venue.mapEmbed}
              className="h-72 w-full sm:h-[26rem]"
              width="100%"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </motion.div> */}

          <div className="mt-8 text-center">
            <h3 className="font-script text-4xl text-wine">{venue.name}</h3>
            <p className="mt-1 text-lg text-ink/70">{venue.address}</p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
              <Magnetic>
                <a
                  href={venue.mapLink}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-block rounded-full bg-wine px-7 py-3 font-sans text-xs uppercase tracking-widest text-ivory"
                >
                  Get Directions
                </a>
              </Magnetic>
              <Magnetic>
                <button
                  onClick={copy}
                  className="relative inline-block rounded-full border border-wine px-7 py-3 font-sans text-xs uppercase tracking-widest text-wine transition hover:bg-wine hover:text-ivory"
                >
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.span
                      key={copied ? "c" : "n"}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      className="block"
                    >
                      {copied ? "Copied ✓" : "Copy Address"}
                    </motion.span>
                  </AnimatePresence>
                </button>
              </Magnetic>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
