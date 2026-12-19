"use client";

import { useEffect, useState } from "react";
import { startMusic } from "@/lib/audio";
import SmoothScroll from "./SmoothScroll";
import Cursor from "./Cursor";
import ScrollProgress from "./ScrollProgress";
import Intro from "./Intro";
import Sparkles from "./Sparkles";
import Petals from "./Petals";
import MusicToggle from "./MusicToggle";
import Hero from "./Hero";
import Message from "./Message";
import Families from "./Families";
import Marquee from "./Marquee";
import Events from "./Events";
import CountdownSection from "./Countdown";
import SaveTheDateCalendar from "./SaveTheDateCalendar";
import Gallery from "./Gallery";
import Venue from "./Venue";
import Rsvp from "./Rsvp";
import Footer from "./Footer";

export default function Invitation() {
  const [started, setStarted] = useState(false); // doors begin to open
  const [done, setDone] = useState(false); // intro removed
  const [guest, setGuest] = useState("");

  // Personalised links: /?guest=Sharma+Family
  useEffect(() => {
    const g = new URLSearchParams(window.location.search).get("guest");
    if (g) setGuest(g.slice(0, 60));
  }, []);

  return (
    <main className="relative">
      <ScrollProgress />
      <Cursor />
      {!done && <Intro guest={guest} onLight={() => startMusic()} onOpen={() => setStarted(true)} onDone={() => setDone(true)} />}
      {done && <SmoothScroll />}

      <Sparkles />
      <Petals />
      <MusicToggle visible={started} />

      <Hero started={started} />
      <Message />
      <Families />
      <Marquee />
      <Events />
      <Gallery />
      <CountdownSection />
      <SaveTheDateCalendar />
      <Venue />
      {/* <Rsvp guest={guest} /> */}
      <Footer />
    </main>
  );
}
