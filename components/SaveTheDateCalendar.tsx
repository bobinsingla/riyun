"use client";

import { useMemo } from "react";
import { motion } from "framer-motion";
import { wedding } from "@/lib/config";

const weekdays = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];

function monthParts() {
  const date = new Date(wedding.date);
  return {
    date,
    year: date.getFullYear(),
    month: date.getMonth(),
    day: date.getDate(),
  };
}

function downloadWeddingCalendar() {
  const date = new Date(wedding.date);
  const end = new Date(date.getTime() + 2 * 60 * 60 * 1000);
  const format = (value: Date) =>
    value.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
  const ics = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Wedding Invite//EN",
    "BEGIN:VEVENT",
    `UID:${Date.now()}@wedding-invite`,
    `DTSTAMP:${format(new Date())}`,
    `DTSTART:${format(date)}`,
    `DTEND:${format(end)}`,
    `SUMMARY:${wedding.groom} & ${wedding.bride} - ${wedding.event}`,
    `LOCATION:${wedding.city}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");

  const url = URL.createObjectURL(new Blob([ics], { type: "text/calendar" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = `${wedding.groom}-${wedding.bride}-engagement.ics`;
  link.click();
  URL.revokeObjectURL(url);
}

export default function SaveTheDateCalendar() {
  const { date, year, month, day } = useMemo(monthParts, []);
  const monthName = date.toLocaleDateString("en-US", { month: "long" });
  const weekdayName = date.toLocaleDateString("en-US", { weekday: "long" });
  const firstWeekday = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const cells = [
    ...Array(firstWeekday).fill(null),
    ...Array.from({ length: daysInMonth }, (_, index) => index + 1),
  ];
  const rows = Math.ceil(cells.length / 7);
  const randomCandidates = Array.from({ length: daysInMonth }, (_, index) => index + 1)
    .filter((candidate) => candidate !== day);
  let seed = (year * 31 + month * 17 + day * 13) % 2147483647;
  const shuffled = [...randomCandidates];
  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    seed = (seed * 48271) % 2147483647;
    const swapIndex = seed % (index + 1);
    [shuffled[index], shuffled[swapIndex]] = [shuffled[swapIndex], shuffled[index]];
  }
  const hopDates = [...shuffled.slice(0, 3), day];
  const heartStops = hopDates.map((hopDay) => {
    const cellIndex = firstWeekday + hopDay - 1;
    return {
      left: `${(((cellIndex % 7) + 0.5) / 7) * 100}%`,
      top: `${(((Math.floor(cellIndex / 7) + 0.5) / rows) * 100).toFixed(4)}%`,
    };
  });

  return (
    <section className="relative overflow-hidden bg-[#fae2cc] px-4 py-24 sm:px-6 sm:py-32">
      <div className="pointer-events-none absolute inset-0 opacity-70">
        <div className="absolute -left-16 top-10 h-52 w-52 rounded-full bg-[#edb799]/35 blur-3xl" />
        <div className="absolute -right-20 bottom-10 h-64 w-64 rounded-full bg-[#582637]/15 blur-3xl" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 70, scale: 0.96 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        className="relative mx-auto max-w-3xl"
      >
        <p className="text-center font-script text-5xl text-[#8a5d4d] sm:text-6xl">
          Save the <span className="italic text-[#c49a58]">date</span>
        </p>

        <div className="relative mt-12 overflow-hidden rounded-[2rem] border border-[#c49a58]/70 bg-[#fffaf3]/90 px-3 pb-8 pt-16 shadow-[0_30px_90px_-35px_rgba(77,64,61,0.55)] sm:px-8 sm:pb-10">
          <motion.div
            initial={{ scaleX: 1 }}
            whileInView={{ scaleX: 0 }}
            viewport={{ once: true, amount: 0.18 }}
            transition={{ delay: 0.12, duration: 1.05, ease: [0.76, 0, 0.24, 1] }}
            className="absolute inset-y-0 left-0 z-30 w-1/2 origin-left bg-[linear-gradient(90deg,#582637,#754454)]"
          >
            <div className="absolute right-0 top-0 h-full w-px bg-[#fae2cc]/70" />
          </motion.div>
          <motion.div
            initial={{ scaleX: 1 }}
            whileInView={{ scaleX: 0 }}
            viewport={{ once: true, amount: 0.18 }}
            transition={{ delay: 0.12, duration: 1.05, ease: [0.76, 0, 0.24, 1] }}
            className="absolute inset-y-0 right-0 z-30 w-1/2 origin-right bg-[linear-gradient(-90deg,#582637,#754454)]"
          >
            <div className="absolute left-0 top-0 h-full w-px bg-[#fae2cc]/70" />
          </motion.div>

          <div className="absolute left-1/2 top-5 -translate-x-1/2">
            <svg width="74" height="42" viewBox="0 0 74 42" fill="none" aria-hidden>
              <path d="M37 35C24 25 24 12 37 3C50 12 50 25 37 35Z" fill="#edb799" fillOpacity=".75" />
              <path d="M37 35C28 30 18 22 16 12C26 13 34 20 37 35Z" fill="#fae2cc" stroke="#c49a58" />
              <path d="M37 35C46 30 56 22 58 12C48 13 40 20 37 35Z" fill="#fae2cc" stroke="#c49a58" />
              <path d="M37 35C31 26 31 17 37 3C43 17 43 26 37 35Z" stroke="#c49a58" />
            </svg>
          </div>

          <h2 className="text-center font-script text-5xl text-[#8a5d4d] sm:text-6xl">
            {monthName} <span className="text-[#582637]">{year}</span>
          </h2>

          <div className="mt-8 grid grid-cols-7 border-b border-[#c49a58]/45 pb-4 text-center">
            {weekdays.map((weekday) => (
              <div key={weekday} className="font-serif text-sm text-[#8a5d4d] sm:text-lg">
                {weekday}
              </div>
            ))}
          </div>

          <div className="relative grid grid-cols-7 text-center">
            {cells.map((cell, index) =>
              cell === null ? (
                <div key={`empty-${index}`} className="aspect-square" />
              ) : (
                <div
                  key={cell}
                  className="relative flex aspect-square items-center justify-center font-serif text-lg text-[#4d403d] sm:text-2xl"
                >
                  <span className={cell === day ? "relative z-10 text-[#8a3b50]" : ""}>{cell}</span>
                </div>
              )
            )}
            {heartStops.length > 0 && (
              <motion.div
                initial={{ left: heartStops[0].left, top: heartStops[0].top }}
                whileInView={{
                  left: heartStops.map((stop) => stop.left),
                  top: heartStops.map((stop) => stop.top),
                }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ delay: 1.15, duration: 3.8, ease: "easeInOut" }}
                className="pointer-events-none absolute z-20 -translate-x-1/2 -translate-y-1/2"
                style={{
                  width: `${100 / 7}%`,
                  height: `${100 / rows}%`,
                }}
              >
                <motion.div
                  initial={{ opacity: 0, y: 0, scale: 0.35, rotate: -12 }}
                  whileInView={{
                    opacity: [0, 1, 1, 1],
                    y: [0, -24, -18, 0],
                    scale: [0.35, 1, 0.92, 1.08],
                    rotate: [-12, 8, -6, 0],
                  }}
                  viewport={{ once: true }}
                  transition={{ delay: 1.15, duration: 3.8, ease: "easeInOut" }}
                  className="h-full w-full"
                >
                  <svg className="h-full w-full" viewBox="0 0 100 90" fill="none" aria-hidden>
                    <path
                      d="M50 81 C39 70 12 59 10 34 C8 12 37 2 50 24 C63 2 92 12 90 34 C88 59 61 70 50 81Z"
                      stroke="#a83f55"
                      strokeWidth="5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </motion.div>
              </motion.div>
            )}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 1.2, duration: 0.7 }}
            className="mt-8 border-t border-[#c49a58]/50 pt-6 text-center"
          >
            <p className="font-script text-4xl text-[#8a5d4d] sm:text-5xl">
              {weekdayName}, {wedding.displayDate}
            </p>
          </motion.div>
        </div>

        <div className="mt-8 text-center">
          <button
            type="button"
            onClick={downloadWeddingCalendar}
            className="rounded-full border border-[#c49a58] px-7 py-3 font-sans text-xs uppercase tracking-[0.25em] text-[#8a5d4d] transition hover:bg-[#c49a58] hover:text-[#fffaf3]"
          >
            Add to calendar
          </button>
        </div>
      </motion.div>
    </section>
  );
}
