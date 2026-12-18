import templatesManifest from "@/public/library/templates/manifest.json";
import ragnarokManifest from "@/public/library/ragnarok/manifest.json";

// Blank, caption-ready meme formats — Imgflip's own public template API
// (api.imgflip.com/get_memes), which exists specifically so these get
// reused. Low-risk: these are generic formats, not anyone's finished work.
export type TemplateMeme = {
  name: string;
  file: string;
  source: string;
};

export const TEMPLATE_LIBRARY: TemplateMeme[] = templatesManifest.map((t) => ({
  ...t,
  file: `/library/templates/${t.file}`,
}));

// Verified Ragnarok Online (the MMORPG) -specific content, sourced from
// Tenor's public GIF search -- hand-checked one by one to exclude the
// unrelated "Ragnarok" content (Thor, God of War) that keyword search
// alone kept pulling in. "meme" = an actual joke/caption format someone
// made; "sticker"/"clip" = mob art or gameplay footage, included for
// reference/flavor, not jokes. Third-party work either way, so these are
// reference-only, not auto-posted by the daily cron.
export type RagnarokMedia = {
  name: string;
  file: string;
  source: string;
  kind: "meme" | "sticker" | "clip";
};

export const RAGNAROK_LIBRARY: RagnarokMedia[] = ragnarokManifest.map((r) => ({
  ...r,
  kind: r.kind as RagnarokMedia["kind"],
  file: `/library/ragnarok/${r.file}`,
}));
