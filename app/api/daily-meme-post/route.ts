import { NextResponse, type NextRequest } from "next/server";
import { dayOfYearInManila, memeForDay } from "@/lib/memes";
import { notifySocialAutomation } from "@/lib/social-webhook";

// Hardcoded, not derived from the incoming request's own origin — a Vercel
// Cron-triggered request doesn't necessarily arrive on this stable domain;
// it can hit that specific deployment's own per-deployment URL instead,
// which Facebook (fetching the image URL via Make) has no reason to trust
// or keep working long-term. Same lesson as Koino's daily-bot-post route.
const SITE_URL = "https://ragnarok-memes.vercel.app";

export async function GET(request: NextRequest) {
  const auth = request.headers.get("authorization");
  if (auth !== `Bearer ${process.env.CRON_SECRET}`) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const day = dayOfYearInManila();
  const meme = memeForDay(day);
  const imageUrl = new URL(meme.image, SITE_URL).toString();

  const social = await notifySocialAutomation(imageUrl, meme.caption);

  return NextResponse.json({ ok: true, day, imageUrl, caption: meme.caption, social });
}
