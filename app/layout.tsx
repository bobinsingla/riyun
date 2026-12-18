import type { Metadata } from "next";
import { Great_Vibes, Cormorant_Garamond, Cinzel } from "next/font/google";
import "./globals.css";
import { wedding } from "@/lib/config";

const script = Great_Vibes({ weight: "400", subsets: ["latin"], variable: "--font-script" });
const serif = Cormorant_Garamond({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-serif",
});
// Cinzel gives all the small-caps labels a classic, royal engraved look.
const sans = Cinzel({ subsets: ["latin"], variable: "--font-sans" });

export const metadata: Metadata = {
  title: `${wedding.groom} & ${wedding.bride} — Engagement Invitation`,
  description: `The families of ${wedding.groom} & ${wedding.bride} invite you to their engagement on ${wedding.displayDate}.`,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${script.variable} ${serif.variable} ${sans.variable}`}>
      <body className="font-serif antialiased">{children}</body>
    </html>
  );
}
