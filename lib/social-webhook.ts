export type SocialWebhookResult = { ok: true } | { ok: false; error: string };

export async function notifySocialAutomation(
  imageUrl: string,
  caption: string
): Promise<SocialWebhookResult> {
  const webhookUrl = process.env.MAKE_WEBHOOK_URL;
  if (!webhookUrl) {
    return { ok: false, error: "Social automation isn't configured (missing MAKE_WEBHOOK_URL)" };
  }
  try {
    const res = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ imageUrl, caption }),
    });
    if (!res.ok) return { ok: false, error: `Webhook returned ${res.status}` };
    return { ok: true };
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : "Couldn't reach the automation webhook" };
  }
}
