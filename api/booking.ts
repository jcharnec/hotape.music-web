/**
 * Vercel Serverless Function: POST /api/booking
 * Validates booking form fields, honeypot, optional Cloudflare Turnstile token,
 * and sends email via Resend REST API (zero extra npm dependencies).
 */

interface BookingPayload {
  name?: string;
  promoter?: string;
  location?: string;
  dates?: string;
  capacity?: string;
  eventType?: string;
  setLength?: string;
  budget?: string;
  message?: string;
  website?: string; // honeypot
  turnstileToken?: string;
}

export default async function handler(req: any, res: any) {
  if (req.method !== 'POST') {
    return res.status(405).json({ ok: false, error: 'Method not allowed' });
  }

  const body: BookingPayload = typeof req.body === 'string' ? JSON.parse(req.body) : (req.body ?? {});

  // Honeypot check
  if (body.website && body.website.trim().length > 0) {
    return res.status(200).json({ ok: true });
  }

  if (!body.name?.trim() || !body.promoter?.trim() || !body.location?.trim() || !body.dates?.trim() || !body.message?.trim()) {
    return res.status(400).json({ ok: false, error: 'Missing required fields' });
  }

  // Optional Cloudflare Turnstile verification
  const turnstileSecret = process.env.TURNSTILE_SECRET_KEY;
  if (turnstileSecret) {
    if (!body.turnstileToken) {
      return res.status(400).json({ ok: false, error: 'Verification required' });
    }
    const verifyRes = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        secret: turnstileSecret,
        response: body.turnstileToken,
      }),
    });
    const verifyJson = (await verifyRes.json()) as { success?: boolean };
    if (!verifyJson.success) {
      return res.status(403).json({ ok: false, error: 'Verification failed' });
    }
  }

  const resendKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.BOOKING_TO_EMAIL || 'hotape.music@gmail.com';
  const fromEmail = process.env.BOOKING_FROM_EMAIL || 'website@hotape.com';

  if (!resendKey) {
    return res.status(503).json({
      ok: false,
      error: 'Email service not configured (RESEND_API_KEY missing)',
    });
  }

  const textLines = [
    `Name: ${body.name}`,
    `Promoter / Club: ${body.promoter}`,
    `City & Country: ${body.location}`,
    `Proposed Date(s): ${body.dates}`,
    `Capacity: ${body.capacity || '—'}`,
    `Event Type: ${body.eventType || 'club'}`,
    `Set Duration: ${body.setLength || '—'}`,
    `Budget: ${body.budget || '—'}`,
    '',
    'Message:',
    body.message,
  ].join('\n');

  const emailRes = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${resendKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from: fromEmail,
      to: [toEmail],
      subject: `[BOOKING] ${body.promoter} — ${body.location} (${body.dates})`,
      text: textLines,
    }),
  });

  if (!emailRes.ok) {
    return res.status(502).json({ ok: false, error: 'Failed to send booking request' });
  }

  return res.status(200).json({ ok: true });
}
