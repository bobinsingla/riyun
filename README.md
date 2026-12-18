# Royal Engagement Invitation: Tarun & Riya

A cinematic, scroll-driven engagement invitation built with **Next.js 14 (App Router)**, **TypeScript**, **Tailwind CSS**, **Framer Motion** and **Lenis** smooth scrolling.

## The experience
1. **Intro**: a loading ring fills, you tap a diya to light it, golden light blooms and the palace doors swing open.
2. **Hero (pinned, scroll-driven)**: night turns to dawn as you scroll; the sun rises behind a parallax palace.
3. **Invitation text**: words light up one by one as you scroll.
4. **Two Families**: both families slide in from either side of a rotating medallion.
5. **Marquee**: giant text band that reacts to scroll speed.
6. **Ceremonies (horizontal scroll)**: 3D tilt cards with "Add to calendar" (.ics).
7. **Countdown**, **Gallery** (parallax + lightbox), **Venue**, **RSVP** (step by step, confetti) and **Footer**.
8. Custom cursor with sparkle trail, gold dust, petals, scroll progress bar, music toggle, respects `prefers-reduced-motion`.

## Run it
```bash
npm install
npm run dev     # http://localhost:3000
```
Needs Node 18.17+ and an internet connection (Google Fonts are fetched on first run/build).

## Customise
Everything personal is in **`lib/config.ts`**: names, date, invitation text, **family names and parents**, ceremonies, gallery, venue, WhatsApp number. Everything in there is a placeholder until you replace it.

- **Hero video**: put a file in `public/videos/` and set `heroVideo`.
- **Music**: put an mp3 in `public/music/` and set `music` (otherwise a soft instrumental is generated in the browser).
- **Photos**: put images in `public/gallery/` and use `"/gallery/1.jpg"`.
- **Personalised links**: `https://yoursite.com/?guest=Gupta+Family` greets that guest by name and pre-fills RSVP.
- Colours: `tailwind.config.ts`. Fonts: `app/layout.tsx`.

## Deploy
Works on Vercel. Serverless hosts have a read-only filesystem, so replace the file storage in `app/api/rsvp/route.ts` with a database, Google Sheet, or email service before going live.
