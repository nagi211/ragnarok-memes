import Image from "next/image";
import Link from "next/link";
import { dayOfYearInManila, MEMES, memeForDay } from "@/lib/memes";
import { RAGNAROK_LIBRARY, TEMPLATE_LIBRARY } from "@/lib/library";

const KIND_LABEL: Record<(typeof RAGNAROK_LIBRARY)[number]["kind"], string> = {
  meme: "Meme",
  sticker: "Sticker",
  clip: "Gameplay clip",
};

const PAGE_SIZE = 7;

export default async function DashboardPage({ searchParams }: { searchParams: Promise<{ page?: string }> }) {
  const { page: pageParam } = await searchParams;
  const totalPages = Math.max(1, Math.ceil(MEMES.length / PAGE_SIZE));
  const page = Math.min(totalPages, Math.max(1, Number(pageParam) || 1));

  const today = dayOfYearInManila();
  // The full pool, in actual posting order starting from today -- not
  // just a short lookahead, so the whole queue can be paginated through
  // rather than only previewing the next few days.
  const fullQueue = Array.from({ length: MEMES.length }, (_, i) => {
    const day = today + i;
    return { day, offset: i, meme: memeForDay(day) };
  });
  const queue = fullQueue.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  return (
    <div className="mx-auto min-h-screen max-w-3xl px-4 py-10 sm:px-8">
      <header className="mb-8 flex items-end justify-between">
        <div>
          <h1 className="font-display text-2xl font-bold tracking-wide text-accent">Ragnarok Memes</h1>
          <p className="mt-1 text-sm text-muted">
            {MEMES.length}-post queue — posts automatically, once a day, to the Facebook Page. Page {page} of{" "}
            {totalPages}.
          </p>
        </div>
        <form action="/api/logout" method="post">
          <button type="submit" className="text-sm text-muted hover:text-foreground">
            Log out
          </button>
        </form>
      </header>

      <ul className="flex flex-col gap-4">
        {queue.map(({ day, offset, meme }) => (
          <li
            key={day}
            className={`flex gap-4 rounded-2xl border p-4 ${
              offset === 0 ? "border-accent-dim bg-card" : "border-border bg-card/60"
            }`}
          >
            <a
              href={meme.image}
              target="_blank"
              rel="noreferrer"
              className="relative h-24 w-24 shrink-0 overflow-hidden rounded-xl bg-input transition hover:opacity-80"
            >
              <Image src={meme.image} alt="" fill sizes="96px" className="object-cover" />
            </a>
            <div className="min-w-0 flex-1">
              <p className="text-xs font-medium uppercase tracking-wide text-accent-dim">
                {offset === 0 ? "Posting today" : `In ${offset} day${offset > 1 ? "s" : ""}`}
              </p>
              <p className="mt-1 whitespace-pre-line text-sm text-foreground">{meme.caption}</p>
            </div>
          </li>
        ))}
      </ul>

      <nav className="mt-6 flex items-center justify-center gap-4 text-sm">
        <Link
          href={`/?page=${Math.max(1, page - 1)}`}
          aria-disabled={page === 1}
          className={page === 1 ? "pointer-events-none text-muted/40" : "text-accent-dim hover:text-accent"}
        >
          ← Prev
        </Link>
        <span className="text-muted">
          {page} / {totalPages}
        </span>
        <Link
          href={`/?page=${Math.min(totalPages, page + 1)}`}
          aria-disabled={page === totalPages}
          className={page === totalPages ? "pointer-events-none text-muted/40" : "text-accent-dim hover:text-accent"}
        >
          Next →
        </Link>
      </nav>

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
          {RAGNAROK_LIBRARY.length} hand-checked finds from Tenor&rsquo;s public GIF search, verified one by one to
          actually be about the MMORPG — not Thor or God of War, which is what plain &ldquo;ragnarok&rdquo; searches
          mostly return. Reference only: these are someone else&rsquo;s work (community-made jokes and game art), not
          auto-posted verbatim by the daily cron.
        </p>

        <div className="mt-4 grid grid-cols-3 gap-3 sm:grid-cols-5">
          {RAGNAROK_LIBRARY.map((item) => (
            <a
              key={item.file}
              href={item.source}
              target="_blank"
              rel="noreferrer"
              className="group flex flex-col gap-1.5"
            >
              <div className="relative aspect-square overflow-hidden rounded-xl border border-border bg-input">
                {/* eslint-disable-next-line @next/next/no-img-element -- next/image's
                    optimizer rasterizes animated GIFs to a static frame; a plain
                    <img> keeps them actually animated. */}
                <img src={item.file} alt={item.name} className="h-full w-full object-cover transition group-hover:opacity-80" />
                <span className="absolute left-1 top-1 rounded bg-background/80 px-1.5 py-0.5 text-[10px] font-medium uppercase tracking-wide text-accent">
                  {KIND_LABEL[item.kind]}
                </span>
              </div>
              <p className="truncate text-xs text-muted group-hover:text-foreground">{item.name}</p>
            </a>
          ))}
        </div>

        <p className="mt-4 max-w-xl text-sm text-muted">
          Still worth checking yourself:{" "}
          <a href="https://www.reddit.com/r/RagnarokOnline/top/?t=all" target="_blank" rel="noreferrer" className="text-accent-dim hover:text-accent">
            r/RagnarokOnline
          </a>{" "}
          and Facebook groups you&rsquo;re already in — both are places I can&rsquo;t fetch from at all, not just
          places that mix in unrelated &ldquo;Ragnarok&rdquo; results.
        </p>
      </section>
    </div>
  );
}
