# Ragnarok Memes

Private, standalone auto-poster: once a day, posts a Ragnarok Online meme
(Pollinations/Flux-generated image + caption) to a Facebook Page, via a
Vercel Cron job and a Make.com scenario. Separate from Koino — own repo, own
Vercel project, own Facebook Page/account, no database.

## How it works

- `lib/memes.ts` holds the content pool — image prompt + caption pairs,
  cycled by day of year. Adding content means editing this file and
  redeploying; there's no admin UI or database.
- `lib/pollinations.ts` builds a plain, keyless `image.pollinations.ai` URL
  (Flux model) from a prompt — no image is downloaded or stored by this
  project; Facebook fetches the URL itself.
- `app/api/daily-meme-post/route.ts` is a Vercel Cron target (see
  `vercel.json`) that picks the day's meme and POSTs `{ imageUrl, caption }`
  to a Make.com webhook.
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
