import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      // The meme pool's images are generated on-demand by Pollinations'
      // free, keyless Flux endpoint (see lib/memes.ts) — no local storage.
      { protocol: "https", hostname: "image.pollinations.ai" },
    ],
  },
};

export default nextConfig;
