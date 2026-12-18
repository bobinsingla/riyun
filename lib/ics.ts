import { wedding } from "./config";

const fmt = (d: string) => new Date(d).toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
const esc = (s: string) => s.replace(/([,;])/g, "\\$1");

type EventInfo = { name: string; start: string; end: string; venue: string; note: string };

/** Downloads an .ics file so guests can add the event to their calendar. */
export function downloadIcs(e: EventInfo) {
  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Wedding Invite//EN",
    "BEGIN:VEVENT",
    `UID:${Date.now()}@wedding-invite`,
    `DTSTAMP:${fmt(new Date().toISOString())}`,
    `DTSTART:${fmt(e.start)}`,
    `DTEND:${fmt(e.end)}`,
    `SUMMARY:${esc(`${wedding.groom} & ${wedding.bride} - ${e.name}`)}`,
    `LOCATION:${esc(e.venue)}`,
    `DESCRIPTION:${esc(e.note)}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ];
  const blob = new Blob([lines.join("\r\n")], { type: "text/calendar" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `${e.name.replace(/\s+/g, "-")}.ics`;
  a.click();
  URL.revokeObjectURL(url);
}
