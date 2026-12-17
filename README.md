# Ragnarok Memes

Private, standalone auto-poster: once a day, posts a Ragnarok Online meme
(image + caption) to a Facebook Page, via a Vercel Cron job and a Make.com
scenario. Separate from Koino — own repo, own Vercel project, own Facebook
Page/account, no database.

## How it works

- `lib/memes.ts` holds the content pool — caption + pre-generated image
  pairs, cycled by day of year. Adding content means adding an entry,
  regenerating its image (see below), and redeploying; there's no admin UI
  or database.
- `public/memes/*.jpg` are the actual images, generated once ahead of time
  by `scripts/generate_memes.py` (Pollinations' free, keyless endpoint) and
  served as static files — **not** fetched live at request time.
  Pollinations' free tier is 1 image/45s per IP; calling it live on every
  dashboard load or cron run intermittently returned its own "Free limit
  reached" placeholder graphic instead of a real image, which would have
  shown up as the actual Facebook post too. Images carry Pollinations' own
  small watermark in the corner (unremoved — a patch attempt looked worse
  than the watermark itself on this painterly art style). Re-run the
  script (`python3 scripts/generate_memes.py`, no dependencies beyond the
  standard library) after editing the prompts in that script to match
  `lib/memes.ts`.
- `app/api/daily-meme-post/route.ts` is a Vercel Cron target (see
  `vercel.json`) that picks the day's meme and POSTs `{ imageUrl, caption }`
  (an absolute URL to the static file) to a Make.com webhook.
- Make.com: Custom Webhook trigger -> Facebook Pages "Create a Photo Post"
  module, mapped via Make's own Facebook OAuth connection to this project's
  Page (not Koino's).
- `/` is a password-gated, read-only dashboard previewing the next 7 days'
  queue. See `.env.local.example` for the required env vars.

## Local dev

```
pnpm install
pnpm dev
```
