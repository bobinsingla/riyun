"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { gallery } from "@/lib/config";
import { SectionTitle } from "./SectionTitle";

const ratios = ["aspect-[3/4]", "aspect-[4/5]", "aspect-square", "aspect-[4/5]", "aspect-[3/4]", "aspect-[4/5]"];

/** Three columns that drift at different speeds as you scroll (parallax). */
export default function Gallery() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y0 = useTransform(scrollYProgress, [0, 1], [90, -90]);
  const y1 = useTransform(scrollYProgress, [0, 1], [-50, 110]);
  const y2 = useTransform(scrollYProgress, [0, 1], [140, -140]);
  const ys = [y0, y1, y2];

  const [active, setActive] = useState<number | null>(null);

  useEffect(() => {
    if (active === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActive(null);
      if (e.key === "ArrowRight") setActive((a) => (a === null ? a : (a + 1) % gallery.length));
      if (e.key === "ArrowLeft") setActive((a) => (a === null ? a : (a - 1 + gallery.length) % gallery.length));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active]);

  return (
    <section ref={ref} className="overflow-hidden bg-[#fffaf3] px-4 py-28 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <SectionTitle eyebrow="Little moments" title="Gallery" />

        <div className="grid grid-cols-3 gap-3 pb-24 sm:gap-5">
          {[0, 1, 2].map((col) => (
            <motion.div key={col} style={{ y: ys[col] }} className="flex flex-col gap-3 sm:gap-5">
              {gallery
                .map((src, idx) => ({ src, idx }))
                .filter(({ idx }) => idx % 3 === col)
                .map(({ src, idx }) => (
                  <motion.button
                    key={src}
                    onClick={() => setActive(idx)}
                    data-cursor
                    className={`group relative block w-full overflow-hidden rounded-xl sm:rounded-2xl ${ratios[idx % ratios.length]}`}
                    initial={{ clipPath: "inset(100% 0 0 0)" }}
                    whileInView={{ clipPath: "inset(0% 0 0 0)" }}
                    viewport={{ once: true, margin: "-40px" }}
                    transition={{ duration: 1, ease: [0.76, 0, 0.24, 1] }}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={src}
                      alt={`Gallery photo ${idx + 1}`}
                      loading="lazy"
                      className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1200ms] group-hover:scale-110"
                    />
                    <span className="absolute inset-0 bg-wine/0 transition group-hover:bg-wine/25" />
                  </motion.button>
                ))}
            </motion.div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {active !== null && (
          <motion.div
            className="fixed inset-0 z-[130] flex items-center justify-center bg-night/90 p-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActive(null)}
          >
            <AnimatePresence mode="wait">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <motion.img
                key={active}
                src={gallery[active]}
                alt={`Gallery photo ${active + 1}`}
                className="max-h-[82vh] max-w-full rounded-lg shadow-2xl"
                initial={{ scale: 0.85, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                onClick={(e) => e.stopPropagation()}
              />
            </AnimatePresence>
            {(["‹", "›"] as const).map((ch, k) => (
              <button
                key={ch}
                aria-label={k === 0 ? "Previous photo" : "Next photo"}
                onClick={(e) => {
                  e.stopPropagation();
                  setActive((a) => (a === null ? a : (a + (k === 0 ? -1 : 1) + gallery.length) % gallery.length));
                }}
                className={`absolute top-1/2 -translate-y-1/2 px-4 text-5xl text-gold ${k === 0 ? "left-2" : "right-2"}`}
              >
                {ch}
              </button>
            ))}
            <button
              aria-label="Close"
              onClick={() => setActive(null)}
              className="absolute right-5 top-5 text-3xl text-ivory/80"
            >
              ×
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
