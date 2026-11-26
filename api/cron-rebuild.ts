export default async function handler(req: any, res: any) {
  const hookUrl = process.env.VERCEL_DEPLOY_HOOK_URL;
  if (!hookUrl) {
    return res.status(200).json({ ok: true, skipped: 'VERCEL_DEPLOY_HOOK_URL not set' });
  }

  const response = await fetch(hookUrl, { method: 'POST' });
  return res.status(response.ok ? 200 : 502).json({ ok: response.ok });
}
