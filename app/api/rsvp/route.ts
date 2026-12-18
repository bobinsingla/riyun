import { NextResponse } from "next/server";
import { promises as fs } from "fs";
import path from "path";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const name = String(body.name ?? "").trim().slice(0, 100);
    if (!name) {
      return NextResponse.json({ ok: false, error: "Name is required" }, { status: 400 });
    }
    const entry = {
      name,
      attending: body.attending === "no" ? "no" : "yes",
      guests: Math.min(Math.max(Number(body.guests) || 1, 1), 10),
      message: String(body.message ?? "").slice(0, 500),
      at: new Date().toISOString(),
    };

    // Local dev storage. On serverless hosts (Vercel) the filesystem is read-only,
    // so swap this for a database / Google Sheet / email service when you deploy.
    try {
      const file = path.join(process.cwd(), "rsvp-responses.json");
      let list: unknown[] = [];
      try {
        list = JSON.parse(await fs.readFile(file, "utf8"));
      } catch {}
      list.push(entry);
      await fs.writeFile(file, JSON.stringify(list, null, 2));
    } catch {
      console.log("RSVP", entry);
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false, error: "Bad request" }, { status: 400 });
  }
}
