import { NextResponse, type NextRequest } from "next/server";
import { dayOfYearInManila, memeForDay } from "@/lib/memes";
import { pollinationsImageUrl } from "@/lib/pollinations";
import { notifySocialAutomation } from "@/lib/social-webhook";

export async function GET(request: NextRequest) {
  const auth = request.headers.get("authorization");
  if (auth !== `Bearer ${process.env.CRON_SECRET}`) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const day = dayOfYearInManila();
  const meme = memeForDay(day);
  const imageUrl = pollinationsImageUrl(meme.prompt, meme.seed);

  const social = await notifySocialAutomation(imageUrl, meme.caption);

  return NextResponse.json({ ok: true, day, imageUrl, caption: meme.caption, social });
}
