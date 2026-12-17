import templatesManifest from "@/public/library/templates/manifest.json";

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
