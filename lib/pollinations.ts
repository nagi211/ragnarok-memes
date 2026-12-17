// Free, keyless image generation — a plain GET that returns the PNG body
// directly, no account, no SDK. Same endpoint already proven working for
// the Gold Sneekis project's scripts/gen_image.py, just called from a URL
// here instead of downloaded: Facebook (via Make) fetches this URL itself,
// so there's nothing for this project to host or store.
export function pollinationsImageUrl(prompt: string, seed: number, size = 1024): string {
  const encoded = encodeURIComponent(prompt);
  const params = new URLSearchParams({
    width: String(size),
    height: String(size),
    model: "flux",
    nologo: "true",
    seed: String(seed),
  });
  return `https://image.pollinations.ai/prompt/${encoded}?${params.toString()}`;
}
