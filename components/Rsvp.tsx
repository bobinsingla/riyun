"use client";

import { FormEvent, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { wedding } from "@/lib/config";
import { SectionTitle } from "./SectionTitle";
import Confetti from "./Confetti";
import Magnetic from "./Magnetic";

type Data = { name: string; attending: "yes" | "no"; guests: number; message: string };

const variants = {
  enter: (d: number) => ({ x: d * 60, opacity: 0 }),
  center: { x: 0, opacity: 1 },
  exit: (d: number) => ({ x: -d * 60, opacity: 0 }),
};

/** One question at a time, with slide transitions and a confetti finish. */
export default function Rsvp({ guest }: { guest: string }) {
  const [data, setData] = useState<Data>({ name: "", attending: "yes", guests: 1, message: "" });
  const [step, setStep] = useState(0);
  const [dir, setDir] = useState(1);
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [fire, setFire] = useState(0);

  useEffect(() => {
    if (guest) setData((d) => (d.name ? d : { ...d, name: guest }));
  }, [guest]);

  const steps = data.attending === "no" ? ["name", "attending", "message"] : ["name", "attending", "guests", "message"];
  const cur = steps[Math.min(step, steps.length - 1)];
  const last = step >= steps.length - 1;
  const go = (d: number) => {
    setDir(d);
    setStep((s) => Math.max(0, Math.min(steps.length - 1, s + d)));
  };

  async function send() {
    setStatus("sending");
    try {
      const res = await fetch("/api/rsvp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error();
      setStatus("done");
      setFire((n) => n + 1);
    } catch {
      setStatus("error");
    }
  }

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (cur === "name" && data.name.trim().length < 2) return;
    if (last) send();
    else go(1);
  }

  const field =
    "w-full border-0 border-b-2 border-gold/50 bg-transparent px-1 py-3 text-center font-serif text-3xl text-wine outline-none transition placeholder:text-wine/30 focus:border-wine";

  return (
    <section id="rsvp" className="relative px-6 py-28">
      <Confetti trigger={fire} />
      <div className="mx-auto max-w-xl">
        <SectionTitle eyebrow="Kindly reply" title="RSVP" />

        <div className="overflow-hidden rounded-3xl border border-gold/40 bg-ivory/80 p-8 shadow-2xl backdrop-blur sm:p-12">
          <AnimatePresence mode="wait">
            {status === "done" ? (
              <motion.div
                key="thanks"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="py-6 text-center"
              >
                <motion.div
                  initial={{ scale: 0, rotate: -30 }}
                  animate={{ scale: [0, 1.3, 1], rotate: 0 }}
                  transition={{ duration: 0.8 }}
                  className="text-6xl"
                >
                  💌
                </motion.div>
                <h3 className="mt-4 font-script text-5xl text-wine">Thank you, {data.name.split(" ")[0]}!</h3>
                <p className="mt-3 text-xl text-ink/70">
                  {data.attending === "yes"
                    ? "We can't wait to celebrate with you."
                    : "We'll miss you, and thank you for letting us know."}
                </p>
              </motion.div>
            ) : (
              <motion.form key="form" onSubmit={onSubmit} exit={{ opacity: 0 }}>
                {/* progress dots */}
                <div className="mb-8 flex justify-center gap-2">
                  {steps.map((_, i) => (
                    <motion.span
                      key={i}
                      className="h-1.5 rounded-full bg-gold"
                      animate={{ width: i === step ? 28 : 8, opacity: i <= step ? 1 : 0.3 }}
                    />
                  ))}
                </div>

                <div className="min-h-[13rem]">
                  <AnimatePresence mode="wait" custom={dir} initial={false}>
                    <motion.div
                      key={cur}
                      custom={dir}
                      variants={variants}
                      initial="enter"
                      animate="center"
                      exit="exit"
                      transition={{ duration: 0.35 }}
                      className="text-center"
                    >
                      {cur === "name" && (
                        <>
                          <p className="mb-4 font-script text-4xl text-rose">What&apos;s your name?</p>
                          <input
                            autoFocus={false}
                            value={data.name}
                            onChange={(e) => setData({ ...data, name: e.target.value })}
                            placeholder="Your full name"
                            className={field}
                            maxLength={100}
                          />
                        </>
                      )}

                      {cur === "attending" && (
                        <>
                          <p className="mb-6 font-script text-4xl text-rose">Will you join us?</p>
                          <div className="grid gap-3 sm:grid-cols-2">
                            {(["yes", "no"] as const).map((v) => (
                              <motion.button
                                type="button"
                                key={v}
                                whileHover={{ scale: 1.03 }}
                                whileTap={{ scale: 0.96 }}
                                onClick={() => setData({ ...data, attending: v })}
                                className={`rounded-2xl border px-4 py-6 font-serif text-xl transition ${
                                  data.attending === v
                                    ? "border-wine bg-wine text-ivory shadow-lg"
                                    : "border-gold/40 text-wine hover:bg-blush/40"
                                }`}
                              >
                                <span className="block text-3xl">{v === "yes" ? "🎉" : "💐"}</span>
                                {v === "yes" ? "Joyfully accept" : "Regretfully decline"}
                              </motion.button>
                            ))}
                          </div>
                        </>
                      )}

                      {cur === "guests" && (
                        <>
                          <p className="mb-6 font-script text-4xl text-rose">How many of you?</p>
                          <div className="flex items-center justify-center gap-8">
                            <motion.button
                              type="button"
                              whileTap={{ scale: 0.85 }}
                              onClick={() => setData({ ...data, guests: Math.max(1, data.guests - 1) })}
                              className="h-14 w-14 rounded-full border border-wine text-3xl text-wine"
                              aria-label="Fewer guests"
                            >
                              −
                            </motion.button>
                            <AnimatePresence mode="popLayout" initial={false}>
                              <motion.span
                                key={data.guests}
                                initial={{ y: -20, opacity: 0 }}
                                animate={{ y: 0, opacity: 1 }}
                                exit={{ y: 20, opacity: 0 }}
                                className="w-16 font-serif text-6xl text-wine"
                              >
                                {data.guests}
                              </motion.span>
                            </AnimatePresence>
                            <motion.button
                              type="button"
                              whileTap={{ scale: 0.85 }}
                              onClick={() => setData({ ...data, guests: Math.min(10, data.guests + 1) })}
                              className="h-14 w-14 rounded-full border border-wine text-3xl text-wine"
                              aria-label="More guests"
                            >
                              +
                            </motion.button>
                          </div>
                        </>
                      )}

                      {cur === "message" && (
                        <>
                          <p className="mb-4 font-script text-4xl text-rose">A note for the couple?</p>
                          <textarea
                            rows={3}
                            value={data.message}
                            onChange={(e) => setData({ ...data, message: e.target.value })}
                            placeholder="Wishes, song requests, dietary needs… (optional)"
                            className={`${field} resize-none text-xl`}
                            maxLength={500}
                          />
                        </>
                      )}
                    </motion.div>
                  </AnimatePresence>
                </div>

                <div className="mt-8 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => go(-1)}
                    className={`font-sans text-xs uppercase tracking-widest text-wine/70 ${step === 0 ? "invisible" : ""}`}
                  >
                    ← Back
                  </button>
                  <Magnetic>
                    <button
                      type="submit"
                      disabled={status === "sending"}
                      className="rounded-full bg-wine px-8 py-3 font-sans text-xs uppercase tracking-[0.3em] text-ivory disabled:opacity-60"
                    >
                      {status === "sending" ? "Sending…" : last ? "Send RSVP" : "Next →"}
                    </button>
                  </Magnetic>
                </div>

                {status === "error" && (
                  <p className="mt-4 text-center text-sm text-rose">Something went wrong. Please try again.</p>
                )}
              </motion.form>
            )}
          </AnimatePresence>
        </div>

        {wedding.whatsapp && (
          <p className="mt-6 text-center text-ink/60">
            Prefer WhatsApp?{" "}
            <a
              className="text-wine underline"
              target="_blank"
              rel="noreferrer"
              href={`https://wa.me/${wedding.whatsapp}?text=${encodeURIComponent(
                `Hi! RSVP for ${wedding.groom} & ${wedding.bride}'s engagement.`
              )}`}
            >
              Message us
            </a>
          </p>
        )}
      </div>
    </section>
  );
}
