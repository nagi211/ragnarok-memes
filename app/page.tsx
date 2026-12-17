import Image from "next/image";
import { dayOfYearInManila, memeForDay } from "@/lib/memes";
import { TEMPLATE_LIBRARY } from "@/lib/library";

const QUEUE_LENGTH = 7;

export default function DashboardPage() {
  const today = dayOfYearInManila();
  const queue = Array.from({ length: QUEUE_LENGTH }, (_, i) => {
    const day = today + i;
    return { day, meme: memeForDay(day) };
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
        {queue.map(({ day, meme }, i) => (
          <li
            key={day}
            className={`flex gap-4 rounded-2xl border p-4 ${
              i === 0 ? "border-accent-dim bg-card" : "border-border bg-card/60"
            }`}
          >
            <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-xl bg-input">
              <Image src={meme.image} alt="" fill sizes="96px" className="object-cover" />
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

      <section className="mt-14">
        <h2 className="font-display text-lg font-bold tracking-wide text-accent">Meme Template Library</h2>
        <p className="mt-1 max-w-xl text-sm text-muted">
          {TEMPLATE_LIBRARY.length} blank, caption-ready formats pulled from Imgflip&rsquo;s own public template API —
          these are generic and made for remixing, so they&rsquo;re safe to reuse with Ragnarok-flavored captions.
        </p>

        <div className="mt-4 grid grid-cols-3 gap-3 sm:grid-cols-5">
          {TEMPLATE_LIBRARY.map((template) => (
            <a
              key={template.file}
              href={template.source}
              target="_blank"
              rel="noreferrer"
              className="group flex flex-col gap-1.5"
            >
              <div className="relative aspect-square overflow-hidden rounded-xl border border-border bg-input">
                <Image
                  src={template.file}
                  alt={template.name}
                  fill
                  sizes="(min-width: 640px) 20vw, 33vw"
                  className="object-cover transition group-hover:opacity-80"
                />
              </div>
              <p className="truncate text-xs text-muted group-hover:text-foreground">{template.name}</p>
            </a>
          ))}
        </div>

        <h2 className="mt-10 font-display text-lg font-bold tracking-wide text-accent">
          Ragnarok Online — Existing Memes
        </h2>
        <p className="mt-1 max-w-xl text-sm text-muted">
          None collected yet. The places this kind of content actually lives — Reddit, 9GAG, Pinterest, Facebook
          groups — either block automated fetching, require a login, or render everything client-side with no static
          image link to pull. A couple of old RO community forums that used to host meme threads (Midgard Community,
          a Brazilian RO forum) turned out to have expired and now redirect to ad-parking pages, so those are dead
          ends too. If you come across good ones in groups you&rsquo;re already in, send them over and they can be
          added here as references (kept private, not auto-posted verbatim — they&rsquo;d be someone else&rsquo;s
          work, not ours).
        </p>
      </section>
    </div>
  );
}
