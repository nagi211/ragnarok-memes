// The meme pool — each entry pairs a caption with a pre-made image in
// public/memes/. Cycles by day of year, same pattern as Koino's own
// daily-bot-post VERSES/PHOTO_SEEDS pool. `file` is explicit per entry
// (not derived from array position) so adding, removing, or reordering
// entries can never mismatch against what's actually on disk.
//
// This pool only ever grows by addition — an entry is removed only when
// explicitly asked for, never as a side effect of adding more.
//
// Three kinds of source, all regenerable from what's recorded here:
// - `prompt`/`seed` entries were AI-generated -- re-run
//   scripts/generate_memes.py after editing them.
// - `template` entries are classic meme-template formats with Impact text
//   composited on via scripts/compose_template_memes.py (that script's
//   own TEMPLATE_MEMES list is the actual source of truth for the text/
//   template choice -- the `template` field here is just a label).
// - `source` entries are real cropped photos/screenshots
//   (public/library/sources/ or public/library/found/, Impact text
//   composited the same way, or used as-is). Some started as screenshots
//   of other people's Reddit posts, cropped down to just the underlying
//   photo with Reddit's own title/tag UI removed. The jokes/captions
//   layered on are original, not a copy of anyone's specific finished
//   meme post.
//
// Adding content means adding an entry here, generating its image with
// whichever script fits, and redeploying — there's no database and no
// editing UI, by design (see the dashboard at app/page.tsx, which is
// read-only).
type MemeSource = { prompt: string; seed: number } | { template: string } | { source: string };
export type Meme = MemeSource & { caption: string; file: string; image: string };

const MEME_SOURCE: (MemeSource & { caption: string; file: string })[] = [
  {
    prompt:
      "digital painting, a Poring monster from Ragnarok Online crying tears of joy next to an exploding piggy bank full of zeny coins, whimsical game art style, soft lighting",
    caption: "Me after selling my last Poring card for 500k zeny 💰😭\n\n#RagnarokOnline #RO #PoringGang",
    seed: 1001,
    file: "00.jpg",
  },
  {
    prompt:
      "digital painting, a tired Swordsman character from Ragnarok Online sitting on the ground in Prontera leveling grinding, exhausted expression, warm fantasy RPG art style",
    caption: "Day 47 of grinding Geographers for that one card.\n\nStill nothing. Still here. 🗡️😮‍💨\n\n#RagnarokOnline #ROPrivateServer",
    seed: 1002,
    file: "01.jpg",
  },
  {
    prompt:
      "a single confused Novice adventurer in simple white robes from Ragnarok Online, standing between two NPC job-change guildmasters in a Prontera guild hall, scratching head, one clear game-art illustration, no text, no logos",
    caption: "Picking your first job class be like 🤔\n\n'Swordsman or Mage? No wait, Archer. Actually—'\n\n#RagnarokOnline #RO",
    seed: 7777,
    file: "02.jpg",
  },
  {
    prompt:
      "digital painting, a Ragnarok Online Merchant character overflowing with a giant backpack of loot items, barely able to walk, comedic fantasy art style",
    caption: "My inventory at 99/100 slots, refusing to sell a single Jellopy. 🎒😤\n\n#RagnarokOnline #RO #PackRat",
    seed: 1004,
    file: "03.jpg",
  },
  {
    prompt:
      "digital painting, a Ragnarok Online Acolyte healing a party member mid-boss-fight while everyone else runs away, dramatic lighting, game art style",
    caption: "The Priest who stayed. The Priest who always stays. 🙏✨\n\n#RagnarokOnline #RO #PriestLife",
    seed: 1005,
    file: "04.jpg",
  },
  {
    prompt:
      "digital painting, a Ragnarok Online character staring in horror at a Mysterious Card drop that turns out to be useless, dramatic game art lighting",
    caption: "3 hours farming MVP. Drop: a card nobody wants. 💀\n\n#RagnarokOnline #RO #RNGesus",
    seed: 1006,
    file: "05.jpg",
  },
  {
    prompt:
      "digital painting, a Ragnarok Online Wizard casting a giant spell that accidentally hits their own party members, chaotic comedic fantasy scene",
    caption: "Friendly fire in RO parties: a love story. ⚡😅\n\n#RagnarokOnline #RO #WizardProblems",
    seed: 1007,
    file: "06.jpg",
  },
  {
    prompt:
      "digital painting, a nostalgic Ragnarok Online scene of Prontera fountain plaza full of players trading and chatting, warm golden-hour fantasy art style",
    caption: "Prontera fountain at peak hours. The real endgame content. 🏰💬\n\n#RagnarokOnline #RO #Nostalgia",
    seed: 1008,
    file: "07.jpg",
  },
  {
    prompt:
      "digital painting, a Ragnarok Online character desperately clicking to avoid a Stone Curse status while a Mobile Orc throws rocks, panicked expression, game art style",
    caption: "Stone Curse at 1% HP. My heart rate at 200bpm. 🪨💔\n\n#RagnarokOnline #RO #PvMStruggles",
    seed: 1009,
    file: "08.jpg",
  },
  {
    prompt:
      "digital painting, a Ragnarok Online Alchemist surrounded by potion bottles creating one single useless item after hours of brewing, comedic fantasy art style",
    caption: "Potion crafting: 2 hours of effort, 1 Blue Potion to show for it. 🧪😮‍💨\n\n#RagnarokOnline #RO #AlchemistLife",
    seed: 1010,
    file: "09.jpg",
  },
  {
    prompt:
      "digital painting, a Ragnarok Online Sniper falcon companion proudly delivering a tiny useless item back, cozy whimsical game art style",
    caption: "My Falcon fetching items like a loyal intern who's not quite ready for promotion. 🦅📦\n\n#RagnarokOnline #RO",
    seed: 1011,
    file: "10.jpg",
  },
  {
    prompt:
      "digital painting, a Ragnarok Online player character frozen in shock reading a guild chat argument over War of Emperium strategy, comedic dramatic lighting",
    caption: "Guild chat during WoE scheduling: more chaotic than the siege itself. 🏯💥\n\n#RagnarokOnline #RO #WoE",
    seed: 1012,
    file: "11.jpg",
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
    file: "12.jpg",
    caption:
      "When you queue up expecting giants and gods, and end up grinding Porings instead 😅\n\nWrong Ragnarok, my friend.\n\n#RagnarokOnline #RO #WrongRagnarok",
  },
  {
    template: "waiting-skeleton.jpg",
    file: "13.jpg",
    caption: "Me in 2010: 'I'll just play this for a few months.'\n\nMe now: still logging in every day. 😭\n\n#RagnarokOnline #RO #14YearsLater",
  },
  // These two use the user's own found photos instead of a generic
  // template (cropped down to just the real photo, Reddit's title/tag UI
  // removed) -- a better fit than a template for jokes this specific.
  {
    source: "ruwach-slang.jpg",
    file: "14.jpg",
    caption: "'Ruwach mo nga diyan' is still part of our everyday vocabulary and nobody can convince us otherwise 💬✨\n\n#RagnarokOnline #RO #RuwachMoNga",
  },
  {
    source: "monk-99str.jpg",
    file: "15.jpg",
    caption: "99 STR Monks after skipping every meal but never skipping a single training session 💪\n\n#RagnarokOnline #RO #MonkGains",
  },
  // Pure nostalgia, not jokes -- the user's own found photos, used mostly
  // as-is (cropped out of Reddit's UI chrome) since they already carry
  // their own story.
  {
    source: "crt-nostalgia.jpg",
    file: "16.jpg",
    caption: "Some of us peaked in 2005 and we're at peace with it. 🖥️💚\n\n#RagnarokOnline #RO #Nostalgia #CRTGaming",
  },
  {
    source: "strategy-guide.jpg",
    file: "17.jpg",
    caption: "Dog-eared, coffee-stained, and somehow still more reliable than half the wikis today. 📖✨\n\n#RagnarokOnline #RO #Nostalgia #StrategyGuide",
  },
  // Real gameplay screenshots found via Tenor's public GIF search
  // (public/library/found/ holds the extracted static frame), hand-checked
  // one by one against the actual MMORPG -- a plain "ragnarok" search
  // mostly returns Thor/God of War instead. Used as-is, no text overlay:
  // the caption carries the joke/context, the screenshot speaks for
  // itself. One candidate from this batch was dropped entirely after
  // review: a GIF that looked like a siege scene turned out to splice in
  // unrelated Japanese TV broadcast footage partway through.
  {
    source: "town-event.jpg",
    file: "18.jpg",
    caption: "When the whole server shows up for one event. Absolute chaos, 10/10. 🎉🏘️\n\n#RagnarokOnline #RO #ServerEvent",
  },
  {
    source: "assassin-desert.jpg",
    file: "19.jpg",
    caption: "Dagger out, ready to one-shot something that didn't do anything to you. 🗡️😤\n\n#RagnarokOnline #RO #AssassinLife",
  },
  {
    source: "champion-asura.jpg",
    file: "20.jpg",
    caption: "Asura Strike loading... 👊💥 still the most iconic 'oh no' in the entire game.\n\n#RagnarokOnline #RO #AsuraStrike",
  },
  {
    source: "ifrit-costume.jpg",
    file: "21.jpg",
    caption: "Cosmetic over comfort, always. 🔥👑\n\n#RagnarokOnline #RO #IfritSet",
  },
  {
    source: "hunter-chibi.jpg",
    file: "22.jpg",
    caption: "Hunter era: bow bigger than the character, confidence bigger than the bow. 🏹✨\n\n#RagnarokOnline #RO #HunterClass",
  },
  {
    source: "highpriest-pets.jpg",
    file: "23.jpg",
    caption: "High Priest flex: a glowing buff circle and two of the cutest companions in the game. 😇🦄\n\n#RagnarokOnline #RO #HighPriest",
  },
  {
    source: "alpaca-mount.jpg",
    file: "24.jpg",
    caption: "Still the comfiest mount in the entire game, don't @ me. 🦙💛\n\n#RagnarokOnline #RO #AlpacaMount",
  },
  {
    source: "knight-portrait.jpg",
    file: "25.jpg",
    caption: "Knight lore: shiny armor, family crest, main character energy. ⚔️🛡️\n\n#RagnarokOnline #RO #KnightClass",
  },
  {
    source: "babypriest-cat.jpg",
    file: "26.jpg",
    caption: "Baby classes: all the firepower, none of the height. 👶✨\n\n#RagnarokOnline #RO #BabyClass",
  },
];

export const MEMES: Meme[] = MEME_SOURCE.map((meme) => ({
  ...meme,
  image: `/memes/${meme.file}`,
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
