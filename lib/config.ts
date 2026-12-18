// ✏️ Edit this single file to personalise the whole invitation.
// All names, dates, venues and family details below are PLACEHOLDERS: replace them with the real ones.

export const wedding = {
  bride: "Riya",
  groom: "Tarun",
  event: "Engagement",
  // ISO date-time with timezone offset (IST = +05:30). Drives the countdown.
  date: "2027-01-17T18:00:00+05:30",
  displayDate: "17 January 2027",
  shortDate: "17 · 01 · 2027",
  tagline: "With the blessings of their families",
  city: "Malout, Punjab",
  hashtag: "#Riyun",
  // WhatsApp number (country code, no +) for the RSVP shortcut. "" disables it.
  whatsapp: "",
  invitation:
    "With the blessings of the Almighty and our elders, the families of Tarun and Riya joyfully invite you to grace the occasion of their engagement. Your presence and good wishes will make our celebration truly memorable.",
  // Optional looping hero background video, e.g. "/videos/hero.mp4" (put the file in /public/videos)
  heroVideo: "",
  // Optional music file, e.g. "/music/theme.mp3" (put it in /public/music).
  // Leave "" to use the built-in soft instrumental generated in the browser.
  music: "",
};

export const families = {
  groom: {
    label: "The Groom",
    person: "Tarun",
    relation: "son of",
    parents: ["Shri Tarvinder Garg", "Smt. Alka Garg"],
    blessingsFrom: ["Shri Ruldu Ram", "Smt. Kalawanti"],
    familyName: "The Garg Family",
    place: "Abohar",
  },
  bride: {
    label: "The Bride",
    person: "Riya",
    relation: "daughter of",
    parents: ["Shri Sanjeev Garg", "Smt. Neena Garg"],
    blessingsFrom: [],
    familyName: "The Garg Family",
    place: "Gidderbaha",
  },
};

export const events = [
  {
    name: "Ring Ceremony",
    date: "17 January 2027",
    time: "6:30 PM",
    start: "2027-01-17T18:30:00+05:30",
    end: "2027-01-17T19:30:00+05:30",
    venue: "Wedlock Square, Malout",
    note: "The exchange of rings, blessings from elders and family photographs.",
    icon: "💍",
  },
  // {
  //   name: "Cocktails & Music",
  //   date: "23 January 2027",
  //   time: "7:30 PM",
  //   start: "2027-01-23T19:30:00+05:30",
  //   end: "2027-01-23T20:30:00+05:30",
  //   venue: "Wedlock Square, Malout",
  //   note: "An evening of music, laughter and conversation.",
  //   icon: "🥂",
  // },
  {
    name: "Royal Dinner",
    date: "23 January 2027",
    time: "8:30 PM",
    start: "2027-01-23T20:30:00+05:30",
    end: "2027-01-23T23:30:00+05:30",
    venue: "Wedlock Square, Malout",
    note: "A grand feast to celebrate together.",
    icon: "👑",
  },
];

// Replace with your own photos (put them in /public/gallery and use "/gallery/1.jpg")
export const gallery = [
  "https://images.unsplash.com/photo-1519741497674-611481863552?w=800&q=80",
  "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=800&q=80",
  // "https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=800&q=80",
  // "https://images.unsplash.com/photo-1606800052052-a08af7148866?w=800&q=80",
  // "https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?w=800&q=80",
  // "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=800&q=80",
];

export const venue = {
  name: "Wedlock Square",
  address: "Malout",
  mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d5860.63720208986!2d74.5078685!3d30.179460499999998!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3917112e3409e15f%3A0x9603f57c5dc0671!2sWedlock%20Square!5e1!3m2!1sen!2sin!4v1797590523485!5m2!1sen!2sin",
  mapLink: "https://maps.app.goo.gl/pbjWZiAKpHMNk17H8",
};
