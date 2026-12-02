/**
 * Contact form endpoint (Vercel Function, Node.js runtime).
 *
 * Flow: honeypot → field validation → per-IP rate limit → Cloudflare Turnstile
 * check (proves a human solved the challenge) → email via Resend.
 *
 * Required environment variables (set in Vercel → Settings → Environment Variables):
 *   TURNSTILE_SECRET_KEY  Cloudflare Turnstile secret key
 *   RESEND_API_KEY        Resend API key
 * Optional:
 *   CONTACT_TO_EMAIL      inbox that receives messages (default below)
 *   CONTACT_FROM_EMAIL    sender, e.g. "Portfolio <hello@yourdomain.com>" once a domain is verified in Resend
 */

const TO_DEFAULT = 'gokdenizduruu@gmail.com'
const FROM_DEFAULT = 'Portfolio <onboarding@resend.dev>'

/** Per-IP limit. Kept in memory per function instance — a best-effort layer on top of Turnstile. */
const LIMIT = 3
const WINDOW_MS = 60 * 60 * 1000
const hits = new Map<string, number[]>()

const TOPICS: Record<string, string> = {
  role: 'Pozisyon / Role',
  project: 'Proje / Project',
  mentor: 'Mentörlük / Mentorship',
  other: 'Diğer / Other',
}

type Body = { name?: unknown; email?: unknown; topic?: unknown; message?: unknown; token?: unknown; website?: unknown }

const json = (status: number, data: Record<string, unknown>) =>
  new Response(JSON.stringify(data), { status, headers: { 'content-type': 'application/json', 'cache-control': 'no-store' } })

const str = (v: unknown, max: number) => (typeof v === 'string' ? v.trim().slice(0, max) : '')

function clientIp(req: Request) {
  return req.headers.get('x-real-ip') ?? req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ?? 'unknown'
}

function rateLimited(ip: string) {
  const now = Date.now()
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS)
  if (recent.length >= LIMIT) {
    hits.set(ip, recent)
    return true
  }
  recent.push(now)
  hits.set(ip, recent)
  // keep the map from growing without bound
  if (hits.size > 5000) for (const [k, v] of hits) if (v.every((t) => now - t >= WINDOW_MS)) hits.delete(k)
  return false
}

async function verifyTurnstile(token: string, ip: string, secret: string) {
  const form = new URLSearchParams({ secret, response: token })
  if (ip !== 'unknown') form.set('remoteip', ip)
  const res = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', { method: 'POST', body: form })
  if (!res.ok) return false
  const data = (await res.json()) as { success?: boolean }
  return data.success === true
}

export async function POST(req: Request): Promise<Response> {
  const secret = process.env.TURNSTILE_SECRET_KEY
  const resendKey = process.env.RESEND_API_KEY
  if (!secret || !resendKey) return json(503, { error: 'not_configured' })

  let body: Body
  try {
    body = (await req.json()) as Body
  } catch {
    return json(400, { error: 'invalid' })
  }

  // Honeypot: real visitors never see or fill this field. Pretend success so bots learn nothing.
  if (str(body.website, 200)) return json(200, { ok: true })

  const name = str(body.name, 100)
  const email = str(body.email, 200)
  const message = str(body.message, 4000)
  const topic = TOPICS[str(body.topic, 20)] ?? TOPICS.other
  const token = str(body.token, 4096)

  if (!name || !message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return json(400, { error: 'invalid' })
  if (!token) return json(400, { error: 'captcha' })

  const ip = clientIp(req)
  if (rateLimited(ip)) return json(429, { error: 'rate_limited' })

  if (!(await verifyTurnstile(token, ip, secret))) return json(403, { error: 'captcha' })

  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { authorization: `Bearer ${resendKey}`, 'content-type': 'application/json' },
    body: JSON.stringify({
      from: process.env.CONTACT_FROM_EMAIL || FROM_DEFAULT,
      to: [process.env.CONTACT_TO_EMAIL || TO_DEFAULT],
      reply_to: email,
      subject: `[Portfolio] ${topic} — ${name}`,
      text: `${message}\n\n— ${name}\n${email}\nKonu / Topic: ${topic}`,
    }),
  })
  if (!res.ok) return json(502, { error: 'send_failed' })

  return json(200, { ok: true })
}
