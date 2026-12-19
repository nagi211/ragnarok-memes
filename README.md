# Ragnarok Memes

Private, standalone auto-poster: once a day, posts a Ragnarok Online meme
(image + caption) to a Facebook Page, via a Vercel Cron job and a Make.com
scenario. Separate from Koino — own repo, own Vercel project, own Facebook
Page/account, no database.

## How it works

- `lib/memes.ts` holds the content pool — caption + pre-made image pairs
  (an explicit `file` per entry, not derived from array position), cycled
  by day of year. Adding content means adding an entry, generating its
  image (see below), and redeploying; there's no admin UI or database.
  **No AI-generated images, by explicit, repeated policy** — tried
  Pollinations/Flux twice and both times it was dropped. Content is always
  either a classic meme template or a real downloaded photo/screenshot.
- `public/memes/*.jpg` are the actual images, served as static files —
  **not** fetched/composited live at request time. All of them are either
  a classic meme template or a real cropped photo/screenshot with Impact
  text composited on via `scripts/compose_template_memes.py` (blanks come
  from `public/library/templates/`, real photos from
  `public/library/sources/` or `public/library/found/`).
- `app/api/daily-meme-post/route.ts` is a Vercel Cron target (see
  `vercel.json`) that picks the day's meme and POSTs `{ imageUrl, caption }`
  (an absolute URL to the static file) to a Make.com webhook.
- Make.com: Custom Webhook trigger -> Facebook Pages "Create a Photo Post"
  module, mapped via Make's own Facebook OAuth connection to this project's
  Page (not Koino's).
- `/` is a password-gated, read-only dashboard, paginated through the
  entire queue (`?page=N`), not just a short lookahead. See
  `.env.local.example` for the required env vars.

## Local dev

```
pnpm install
pnpm dev
```
