#!/usr/bin/env python3
"""
One-off / maintenance script: pre-generates the meme image library into
public/memes/, so the deployed app never calls Pollinations at request
time. Live generation on every dashboard load or cron run kept tripping
Pollinations' free-tier limit (1 image/45s per IP), which returns its own
"Free limit reached" placeholder graphic instead of an error status --
that graphic was what actually showed up both in the dashboard preview
and would have shown up as the real Facebook post image too.

Run this again (after adding entries to MEMES below, matching
lib/memes.ts) whenever the meme pool changes. No dependencies beyond the
standard library.

Usage: python3 scripts/generate_memes.py
"""

import time
import urllib.parse
import urllib.request
import urllib.error
from pathlib import Path

OUT_DIR = Path(__file__).resolve().parent.parent / "public" / "memes"

# Must mirror lib/memes.ts MEMES order exactly -- index here is the
# filename, and memeForDay() in lib/memes.ts picks by the same index.
MEMES = [
    "digital painting, a Poring monster from Ragnarok Online crying tears of joy next to an exploding piggy bank full of zeny coins, whimsical game art style, soft lighting",
    "digital painting, a tired Swordsman character from Ragnarok Online sitting on the ground in Prontera leveling grinding, exhausted expression, warm fantasy RPG art style",
    "a single confused Novice adventurer in simple white robes from Ragnarok Online, standing between two NPC job-change guildmasters in a Prontera guild hall, scratching head, one clear game-art illustration, no text, no logos",
    "digital painting, a Ragnarok Online Merchant character overflowing with a giant backpack of loot items, barely able to walk, comedic fantasy art style",
    "digital painting, a Ragnarok Online Acolyte healing a party member mid-boss-fight while everyone else runs away, dramatic lighting, game art style",
    "digital painting, a Ragnarok Online character staring in horror at a Mysterious Card drop that turns out to be useless, dramatic game art lighting",
    "digital painting, a Ragnarok Online Wizard casting a giant spell that accidentally hits their own party members, chaotic comedic fantasy scene",
    "digital painting, a nostalgic Ragnarok Online scene of Prontera fountain plaza full of players trading and chatting, warm golden-hour fantasy art style",
    "digital painting, a Ragnarok Online character desperately clicking to avoid a Stone Curse status while a Mobile Orc throws rocks, panicked expression, game art style",
    "digital painting, a Ragnarok Online Alchemist surrounded by potion bottles creating one single useless item after hours of brewing, comedic fantasy art style",
    "digital painting, a Ragnarok Online Sniper falcon companion proudly delivering a tiny useless item back, cozy whimsical game art style",
    "digital painting, a Ragnarok Online player character frozen in shock reading a guild chat argument over War of Emperium strategy, comedic dramatic lighting",
    # Original art inspired by real community jokes the user found as
    # screenshots of other people's Reddit posts -- generated fresh rather
    # than reproducing those specific images. The first version of this
    # prompt asked for a 2-panel comic layout and came back garbled with
    # unreadable fake text; the model handles a single clean scene far
    # better than multi-panel layouts, same lesson as index 2 above.
    "digital painting, a huge muscular green monster hero looking surprised and confused after accidentally punching a tiny harmless pink slime creature that barely reacts, standing in a forest clearing, comedic scale contrast, dramatic lighting, no text, no logos",
    "cinematic photo, a person sitting at a computer late at night playing an MMORPG, the monitor glowing with a fantasy game interface, warm desk lamp light, focused expression, no text, no logos",
    "digital painting, a white-robed Acolyte from Ragnarok Online casting a glowing detection spell, surrounded by a bright magical halo of light, standing in a misty desert area, game art style",
    "digital painting, a lean wiry bald Monk character from Ragnarok Online in flowing orange robes, flexing surprisingly powerful muscular arms, confident pose, comedic fantasy game art style",
]
# Must mirror lib/memes.ts seeds exactly -- index 2 is 7777, not
# 1003, because the original prompt there produced an off-theme result
# (generic anime women, unrelated to the prompt) and was replaced.
SEEDS = [1001, 1002, 7777, 1004, 1005, 1006, 1007, 1008, 1009, 1010, 1011, 1012, 2005, 2002, 2003, 2004]

SIZE = 1024


def fetch_image(prompt: str, seed: int) -> bytes:
    encoded = urllib.parse.quote(prompt, safe="")
    params = urllib.parse.urlencode(
        {"width": SIZE, "height": SIZE, "model": "flux", "nologo": "true", "seed": seed}
    )
    url = f"https://image.pollinations.ai/prompt/{encoded}?{params}"

    for attempt in range(6):
        try:
            with urllib.request.urlopen(url, timeout=90) as res:
                return res.read()
        except urllib.error.HTTPError as err:
            if err.code == 402:
                print(f"    rate limited, waiting 48s (attempt {attempt + 1}/6)")
                time.sleep(48)
            elif err.code in (502, 503, 504):
                print(f"    server hiccup ({err.code}), waiting 15s (attempt {attempt + 1}/6)")
                time.sleep(15)
            else:
                raise
    raise RuntimeError(f"Gave up after 6 attempts: {prompt[:50]}...")


def main():
    # No watermark removal: the actual `nologo=true` output is just a
    # small, unobtrusive "pollinations.ai" logo in the bottom-right corner
    # -- a flat-color patch over it looked far worse (a visible solid
    # rectangle, since this painterly art style has no clean plain
    # background to sample for the patch color). Matches the originally
    # agreed plan: ship as-is, revisit only if the logo actually bothers you
    # once it's live.
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    for i, (prompt, seed) in enumerate(zip(MEMES, SEEDS)):
        out_path = OUT_DIR / f"{i:02d}.jpg"
        print(f"[{i + 1}/{len(MEMES)}] {prompt[:60]}...")
        raw = fetch_image(prompt, seed)
        out_path.write_bytes(raw)
        print(f"    saved {out_path}")
        if i < len(MEMES) - 1:
            print("    waiting 46s (free-tier rate limit)...")
            time.sleep(46)


if __name__ == "__main__":
    main()
