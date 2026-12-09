// Vercel Function: emails the contact form to hello@loftwire.dev through Resend.
// Set RESEND_API_KEY (type Secret) in the Vercel project. CONTACT_FROM is optional and
// must be an address on a domain verified in Resend.
const TO = 'hello@loftwire.dev';
const FROM = process.env.CONTACT_FROM || 'Loftwire site <site@loftwire.dev>';
const ALLOWED = ['https://loftwire.dev', 'https://www.loftwire.dev'];
const clip = (s, n) => String(s || '').slice(0, n).trim();

export async function POST(request) {
  const origin = request.headers.get('origin') || '';
  if (origin && !ALLOWED.includes(origin) && !origin.endsWith('.vercel.app')) return new Response('Forbidden', { status: 403 });
  let d;
  try { d = await request.json(); } catch { return new Response('Bad request', { status: 400 }); }
  const name = clip(d.name, 200), email = clip(d.email, 200), building = clip(d.building, 4000);
  if (!name || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email) || !building) return new Response('Missing fields', { status: 422 });
  if (!process.env.RESEND_API_KEY) return new Response('Email not configured', { status: 503 });
  const r = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: FROM, to: [TO], reply_to: email,
      subject: `Demo request: ${name.replace(/[\r\n]+/g, ' ')}`,
      text: `Name: ${name}\nEmail: ${email}\n\nWhat they're working on:\n${building}\n`,
    }),
  });
  return new Response(r.ok ? 'ok' : 'Send failed', { status: r.ok ? 200 : 502 });
}
