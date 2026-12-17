import Image from "next/image";
import { dayOfYearInManila, memeForDay } from "@/lib/memes";
import { pollinationsImageUrl } from "@/lib/pollinations";

const QUEUE_LENGTH = 7;

export default function DashboardPage() {
  const today = dayOfYearInManila();
  const queue = Array.from({ length: QUEUE_LENGTH }, (_, i) => {
    const day = today + i;
    const meme = memeForDay(day);
    return { day, meme, imageUrl: pollinationsImageUrl(meme.prompt, meme.seed, 512) };
  });

  return (
    <div className="mx-auto min-h-screen max-w-3xl px-4 py-10 sm:px-8">
      <header className="mb-8 flex items-end justify-between">
        <div>
          <h1 className="font-display text-2xl font-bold tracking-wide text-accent">Ragnarok Memes</h1>
          <p className="mt-1 text-sm text-muted">
            Upcoming queue — posts automatically, once a day, to the Facebook Page.
          </p>
        </div>
        <form action="/api/logout" method="post">
          <button type="submit" className="text-sm text-muted hover:text-foreground">
            Log out
          </button>
        </form>
      </header>

      <ul className="flex flex-col gap-4">
        {queue.map(({ day, meme, imageUrl }, i) => (
          <li
            key={day}
            className={`flex gap-4 rounded-2xl border p-4 ${
              i === 0 ? "border-accent-dim bg-card" : "border-border bg-card/60"
            }`}
          >
            <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-xl bg-input">
              {/* Pollinations' free tier is 1 image/45s per IP — loading all
                  7 days' images at once would blow through that and get back
                  its own rate-limit placeholder graphic instead of a real
                  image, so only "today" (the one actually about to post)
                  fetches a live preview. The rest just show the caption,
                  which is what the queue preview is actually for. */}
              {i === 0 ? (
                <Image src={imageUrl} alt="" fill sizes="96px" className="object-cover" unoptimized />
              ) : (
                <div className="flex h-full w-full items-center justify-center text-2xl text-muted">🗡️</div>
              )}
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-xs font-medium uppercase tracking-wide text-accent-dim">
                {i === 0 ? "Posting today" : `In ${i} day${i > 1 ? "s" : ""}`}
              </p>
              <p className="mt-1 whitespace-pre-line text-sm text-foreground">{meme.caption}</p>
            </div>
          </li>
        ))}
      </ul>

      <p className="mt-8 text-xs text-muted">
        Read-only — the queue is defined in code (lib/memes.ts). Adding or changing memes means editing that file and
        redeploying.
      </p>
    </div>
  );
}
