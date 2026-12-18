// The meme pool — each entry pairs a caption with a pre-generated image in
// public/memes/. Cycles by day of year, same pattern as Koino's own
// daily-bot-post VERSES/PHOTO_SEEDS pool.
//
// Images are pre-generated, not fetched/composited live at request time:
// Pollinations' free tier is 1 image/45s per IP, which the dashboard and
// (worse) the actual Facebook post would both intermittently hit, getting
// back Pollinations' own "Free limit reached" placeholder graphic instead
// of the real meme.
//
// Three kinds of source, all regenerable from what's recorded here:
// - `prompt`/`seed` entries were AI-generated -- re-run
//   scripts/generate_memes.py after editing them, matching this array's
//   order (it maps straight to the generated filename's index).
// - `template` entries are classic meme-template formats with Impact text
//   composited on via scripts/compose_template_memes.py (that script's
//   own TEMPLATE_MEMES list is the actual source of truth for the text/
//   template choice -- the `template` field here is just a label).
// - `source` entries are real cropped photos (public/library/sources/,
//   Impact text composited the same way) -- started as screenshots of
//   other people's Reddit posts, cropped down to just the underlying
//   photo with Reddit's own title/tag UI removed. The jokes/captions
//   layered on are original, not a copy of anyone's specific finished
//   meme post.
//
// Adding content means adding an entry here, generating its image with
// whichever script fits, and redeploying — there's no database and no
// editing UI, by design (see the dashboard at app/page.tsx, which is
// read-only).
type MemeSource = { prompt: string; seed: number } | { template: string } | { source: string };
export type Meme = MemeSource & { caption: string; image: string };

const MEME_SOURCE: (MemeSource & { caption: string })[] = [
  {
    prompt:
      "digital painting, a Poring monster from Ragnarok Online crying tears of joy next to an exploding piggy bank full of zeny coins, whimsical game art style, soft lighting",
    caption: "Me after selling my last Poring card for 500k zeny 💰😭\n\n#RagnarokOnline #RO #PoringGang",
    seed: 1001,
  },
  {
    prompt:
      "digital painting, a tired Swordsman character from Ragnarok Online sitting on the ground in Prontera leveling grinding, exhausted expression, warm fantasy RPG art style",
    caption: "Day 47 of grinding Geographers for that one card.\n\nStill nothing. Still here. 🗡️😮‍💨\n\n#RagnarokOnline #ROPrivateServer",
    seed: 1002,
  },
  {
    prompt:
      "a single confused Novice adventurer in simple white robes from Ragnarok Online, standing between two NPC job-change guildmasters in a Prontera guild hall, scratching head, one clear game-art illustration, no text, no logos",
    caption: "Picking your first job class be like 🤔\n\n'Swordsman or Mage? No wait, Archer. Actually—'\n\n#RagnarokOnline #RO",
    seed: 7777,
  },
  {
    prompt:
      "digital painting, a Ragnarok Online Merchant character overflowing with a giant backpack of loot items, barely able to walk, comedic fantasy art style",
    caption: "My inventory at 99/100 slots, refusing to sell a single Jellopy. 🎒😤\n\n#RagnarokOnline #RO #PackRat",
    seed: 1004,
  },
  {
    prompt:
      "digital painting, a Ragnarok Online Acolyte healing a party member mid-boss-fight while everyone else runs away, dramatic lighting, game art style",
    caption: "The Priest who stayed. The Priest who always stays. 🙏✨\n\n#RagnarokOnline #RO #PriestLife",
    seed: 1005,
  },
  {
    prompt:
      "digital painting, a Ragnarok Online character staring in horror at a Mysterious Card drop that turns out to be useless, dramatic game art lighting",
    caption: "3 hours farming MVP. Drop: a card nobody wants. 💀\n\n#RagnarokOnline #RO #RNGesus",
    seed: 1006,
  },
  {
    prompt:
      "digital painting, a Ragnarok Online Wizard casting a giant spell that accidentally hits their own party members, chaotic comedic fantasy scene",
    caption: "Friendly fire in RO parties: a love story. ⚡😅\n\n#RagnarokOnline #RO #WizardProblems",
    seed: 1007,
  },
  {
    prompt:
      "digital painting, a nostalgic Ragnarok Online scene of Prontera fountain plaza full of players trading and chatting, warm golden-hour fantasy art style",
    caption: "Prontera fountain at peak hours. The real endgame content. 🏰💬\n\n#RagnarokOnline #RO #Nostalgia",
    seed: 1008,
  },
  {
    prompt:
      "digital painting, a Ragnarok Online character desperately clicking to avoid a Stone Curse status while a Mobile Orc throws rocks, panicked expression, game art style",
    caption: "Stone Curse at 1% HP. My heart rate at 200bpm. 🪨💔\n\n#RagnarokOnline #RO #PvMStruggles",
    seed: 1009,
  },
  {
    prompt:
      "digital painting, a Ragnarok Online Alchemist surrounded by potion bottles creating one single useless item after hours of brewing, comedic fantasy art style",
    caption: "Potion crafting: 2 hours of effort, 1 Blue Potion to show for it. 🧪😮‍💨\n\n#RagnarokOnline #RO #AlchemistLife",
    seed: 1010,
  },
  {
    prompt:
      "digital painting, a Ragnarok Online Sniper falcon companion proudly delivering a tiny useless item back, cozy whimsical game art style",
    caption: "My Falcon fetching items like a loyal intern who's not quite ready for promotion. 🦅📦\n\n#RagnarokOnline #RO",
    seed: 1011,
  },
  {
    prompt:
      "digital painting, a Ragnarok Online player character frozen in shock reading a guild chat argument over War of Emperium strategy, comedic dramatic lighting",
    caption: "Guild chat during WoE scheduling: more chaotic than the siege itself. 🏯💥\n\n#RagnarokOnline #RO #WoE",
    seed: 1012,
  },
  // Inspired by real, well-loved community jokes the user found as
  // screenshots of other people's Reddit posts. The jokes themselves
  // aren't anyone's copyrighted expression, only the specific art/photos
  // in those screenshots were — an AI-generated first attempt at these
  // didn't land well (too generic, didn't read as the joke), so these use
  // recognizable template formats instead, same ones in the Meme Template
  // Library.
  {
    template: "is-this-a-pigeon.jpg",
    caption:
      "When you queue up expecting giants and gods, and end up grinding Porings instead 😅\n\nWrong Ragnarok, my friend.\n\n#RagnarokOnline #RO #WrongRagnarok",
  },
  {
    template: "waiting-skeleton.jpg",
    caption: "Me in 2010: 'I'll just play this for a few months.'\n\nMe now: still logging in every day. 😭\n\n#RagnarokOnline #RO #14YearsLater",
  },
  // These two use the user's own found photos instead of a generic
  // template (cropped down to just the real photo, Reddit's title/tag UI
  // removed) -- a better fit than a template for jokes this specific.
  {
    source: "ruwach-slang.jpg",
    caption: "'Ruwach mo nga diyan' is still part of our everyday vocabulary and nobody can convince us otherwise 💬✨\n\n#RagnarokOnline #RO #RuwachMoNga",
  },
  {
    source: "monk-99str.jpg",
    caption: "99 STR Monks after skipping every meal but never skipping a single training session 💪\n\n#RagnarokOnline #RO #MonkGains",
  },
  // Pure nostalgia, not jokes -- the user's own found photos, used mostly
  // as-is (cropped out of Reddit's UI chrome) since they already carry
  // their own story.
  {
    source: "crt-nostalgia.jpg",
    caption: "Some of us peaked in 2005 and we're at peace with it. 🖥️💚\n\n#RagnarokOnline #RO #Nostalgia #CRTGaming",
  },
  {
    source: "strategy-guide.jpg",
    caption: "Dog-eared, coffee-stained, and somehow still more reliable than half the wikis today. 📖✨\n\n#RagnarokOnline #RO #Nostalgia #StrategyGuide",
  },
];

export const MEMES: Meme[] = MEME_SOURCE.map((meme, i) => ({
  ...meme,
  image: `/memes/${String(i).padStart(2, "0")}.jpg`,
}));

// The bot's own day boundary is Manila time (UTC+8, no DST) — same
// convention as Koino's daily-bot-post, so a cron firing right at the
// boundary doesn't pick "yesterday's" index.
export function dayOfYearInManila(): number {
  const manila = new Date(Date.now() + 8 * 60 * 60 * 1000);
  const start = Date.UTC(manila.getUTCFullYear(), 0, 1);
  return Math.floor((manila.getTime() - start) / 86400000);
}

export function memeForDay(day: number): Meme {
  return MEMES[day % MEMES.length];
}
