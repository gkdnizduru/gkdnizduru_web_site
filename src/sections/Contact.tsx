import { Check as CheckIcon, Copy, Download, Loader2, Mail, MapPin, Send } from 'lucide-react'
import { Github, Linkedin, Medium } from '../components/BrandIcons'
import { useState, type FormEvent } from 'react'
import { profile } from '../data/profile'
import { useLang, type L } from '../i18n/LanguageContext'
import { Reveal, Ring } from '../components/primitives'
import { Turnstile } from '../components/Turnstile'

const YEAR = new Date().getFullYear()

/** Public Turnstile site key. Without it the form falls back to opening the visitor's email app. */
const SITE_KEY = (import.meta.env.VITE_TURNSTILE_SITE_KEY as string | undefined) ?? ''
const COOLDOWN_MS = 10 * 60 * 1000
const LAST_SENT = 'gd-contact-last'

function cooldownLeft() {
  try {
    const last = Number(localStorage.getItem(LAST_SENT) ?? 0)
    return Math.max(0, last + COOLDOWN_MS - Date.now())
  } catch {
    return 0
  }
}

type Topic = 'role' | 'project' | 'mentor' | 'other'
const topicKeys = { role: 'topicRole', project: 'topicProject', mentor: 'topicMentor', other: 'topicOther' } as const

export function Contact() {
  const { t, u, lang } = useLang()
  const [copy, setCopy] = useState<'idle' | 'ok' | 'fail'>('idle')
  const [form, setForm] = useState({ name: '', email: '', topic: 'role' as Topic, message: '', website: '' })
  const [error, setError] = useState('')
  const [sent, setSent] = useState(false)
  const [status, setStatus] = useState<'idle' | 'sending' | 'done'>('idle')
  const [token, setToken] = useState('')
  const [resetKey, setResetKey] = useState(0)

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopy('ok')
    } catch {
      setCopy('fail')
    }
    setTimeout(() => setCopy('idle'), 2400)
  }

  const openMailApp = () => {
    const subject = `${u(topicKeys[form.topic])} — ${form.name.trim()}`
    const body = `${form.message.trim()}\n\n— ${form.name.trim()}${form.email ? `\n${form.email.trim()}` : ''}`
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    setSent(true)
  }

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    setSent(false)
    if (status === 'sending') return
    if (!form.name.trim() || !form.message.trim() || (SITE_KEY && !form.email.trim())) return setError(u('formRequired'))
    if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) return setError(u('formEmailInvalid'))
    if (!SITE_KEY) {
      setError('')
      return openMailApp()
    }
    if (cooldownLeft() > 0) return setError(u('formCooldown'))
    if (!token) return setError(u('formCaptcha'))
    setError('')
    setStatus('sending')
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ ...form, token }),
      })
      const data = (await res.json().catch(() => ({}))) as { error?: string }
      if (res.ok) {
        try {
          localStorage.setItem(LAST_SENT, String(Date.now()))
        } catch {
          /* storage unavailable */
        }
        setForm({ name: '', email: '', topic: form.topic, message: '', website: '' })
        setStatus('done')
      } else {
        setStatus('idle')
        setError(
          data.error === 'rate_limited'
            ? u('formRateLimited')
            : data.error === 'captcha'
              ? u('formCaptchaFailed')
              : data.error === 'invalid'
                ? u('formRequired')
                : u('formServerError'),
        )
      }
    } catch {
      setStatus('idle')
      setError(u('formServerError'))
    } finally {
      setResetKey((k) => k + 1)
    }
  }

  const field =
    'w-full rounded-xl border border-white/12 bg-white/[0.04] px-4 py-3 text-[15px] text-white placeholder:text-white/35 transition focus:border-violet focus:bg-white/[0.07] focus:outline-none'

  const channels: { icon: React.ComponentType<{ size?: number }>; k: L | string; v: string; href?: string }[] = [
    { icon: Linkedin, k: 'LinkedIn', v: profile.linkedin.handle, href: profile.linkedin.url },
    { icon: Github, k: 'GitHub', v: profile.github.handle, href: profile.github.url },
    { icon: Medium, k: 'Medium', v: profile.medium.handle, href: profile.medium.url },
    { icon: MapPin, k: u('location'), v: t(profile.location) },
  ]

  return (
    <section id="contact" className="noise relative isolate overflow-hidden bg-[#0f0c1a] pt-[clamp(80px,11vw,150px)] text-white" aria-labelledby="contact-title">
      <div className="beam beam-l opacity-70" aria-hidden="true" />
      <div className="beam beam-r opacity-70" aria-hidden="true" />
      <div className="wrap relative">
        <Reveal className="mx-auto max-w-3xl text-center">
          <span aria-hidden="true" className="grad-line mx-auto block h-[3px] w-10 rounded-full" />
          <h2 id="contact-title" className="mt-5 text-[clamp(32px,4.4vw,52px)] font-medium leading-[1.08]">
            {u('contactEyebrow')}
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-[17px] leading-relaxed text-white/65">{u('contactSub')}</p>
        </Reveal>

        <div className="mt-14 grid gap-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
          <Reveal className="flex flex-col gap-3">
            <div className="rounded-[22px] border border-white/10 bg-white/[0.04] p-6">
              <div className="mono flex items-center gap-2 text-[11px] uppercase tracking-[0.14em] text-white/50">
                <Mail size={13} /> {u('email')}
              </div>
              <a href={`mailto:${profile.email}`} className="mt-2 block break-all text-[clamp(20px,2.4vw,26px)] font-medium tracking-[-0.02em] hover:underline">
                {profile.email}
              </a>
              <div className="mt-4 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={copyEmail}
                  className="inline-flex h-10 items-center gap-2 rounded-xl border border-white/15 px-4 text-[14px] transition hover:bg-white/10"
                  aria-live="polite"
                >
                  {copy === 'ok' ? <CheckIcon size={15} /> : <Copy size={15} />}
                  {copy === 'ok' ? u('copied') : copy === 'fail' ? u('copyFailed') : u('copy')}
                </button>
                <a
                  href={profile.cv}
                  download="Gokdeniz_Duru_CV.pdf"
                  className="inline-flex h-10 items-center gap-2 rounded-xl border border-white/15 px-4 text-[14px] transition hover:bg-white/10"
                >
                  <Download size={15} /> {u('downloadCv')}
                </a>
              </div>
            </div>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
              {channels.map((c) => {
                const I = c.icon
                const inner = (
                  <>
                    <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-white/[0.06]">
                      <I size={18} />
                    </span>
                    <span className="min-w-0">
                      <span lang={typeof c.k === 'string' && c.icon !== MapPin ? 'en' : undefined} className="mono block text-[11px] uppercase tracking-[0.14em] text-white/50">
                        {typeof c.k === 'string' ? c.k : t(c.k)}
                      </span>
                      <span className="block truncate text-[17px]">{c.v}</span>
                    </span>
                  </>
                )
                return c.href ? (
                  <a
                    key={c.v}
                    href={c.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 rounded-[22px] border border-white/10 bg-white/[0.04] p-4 transition hover:border-white/25 hover:bg-white/[0.07]"
                  >
                    {inner}
                  </a>
                ) : (
                  <div key={c.v} className="flex items-center gap-4 rounded-[22px] border border-white/10 bg-white/[0.04] p-4">
                    {inner}
                  </div>
                )
              })}
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <form onSubmit={submit} noValidate className="gradient-border relative h-full rounded-[22px] bg-white/[0.03] p-6 sm:p-8">
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block">
                  <span className="mb-1.5 block text-[13px] text-white/70">{u('formName')} *</span>
                  <input className={field} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} autoComplete="name" required maxLength={100} />
                </label>
                <label className="block">
                  <span className="mb-1.5 block text-[13px] text-white/70">
                    {u('formEmail')}
                    {SITE_KEY && ' *'}
                  </span>
                  <input className={field} type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} autoComplete="email" required={!!SITE_KEY} maxLength={200} />
                </label>
              </div>
              <fieldset className="mt-4">
                <legend className="mb-1.5 text-[13px] text-white/70">{u('formTopic')}</legend>
                <div className="flex flex-wrap gap-2">
                  {(Object.keys(topicKeys) as Topic[]).map((k) => (
                    <label
                      key={k}
                      className={`cursor-pointer rounded-full border px-3.5 py-2 text-[13.5px] transition has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-violet ${
                        form.topic === k ? 'border-transparent bg-white text-navy' : 'border-white/15 text-white/75 hover:border-white/35'
                      }`}
                    >
                      <input type="radio" name="topic" value={k} checked={form.topic === k} onChange={() => setForm({ ...form, topic: k })} className="sr-only" />
                      {u(topicKeys[k])}
                    </label>
                  ))}
                </div>
              </fieldset>
              <label className="mt-4 block">
                <span className="mb-1.5 block text-[13px] text-white/70">{u('formMessage')} *</span>
                <textarea className={`${field} min-h-[150px] resize-y`} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} required maxLength={4000} />
              </label>
              {/* honeypot — hidden from people, tempting for bots */}
              <div aria-hidden="true" className="absolute -left-[9999px] top-auto h-px w-px overflow-hidden">
                <label>
                  Website
                  <input tabIndex={-1} autoComplete="off" value={form.website} onChange={(e) => setForm({ ...form, website: e.target.value })} />
                </label>
              </div>
              {SITE_KEY && (
                <div className="mt-4">
                  <Turnstile key={lang} siteKey={SITE_KEY} lang={lang} resetKey={resetKey} onToken={setToken} onError={() => setError(u('formCaptchaLoad'))} />
                </div>
              )}
              {error && (
                <p role="alert" className="mt-3 text-[14px] text-[#ff9a8a]">
                  {error}
                </p>
              )}
              {status === 'done' && (
                <p role="status" className="mt-3 text-[14px] text-[#8ef0b8]">
                  {u('formSent')}
                </p>
              )}
              {sent && (
                <p role="status" className="mt-3 text-[14px] text-white/75">
                  {u('formOpened')} <a className="underline" href={`mailto:${profile.email}`}>{profile.email}</a>
                </p>
              )}
              <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <p className="max-w-sm text-[12.5px] leading-snug text-white/45">{u(SITE_KEY ? 'formNote' : 'formNoteMailto')}</p>
                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="grad-cta inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-[14px] px-6 text-[15px] font-medium text-white transition hover:brightness-110 disabled:cursor-wait disabled:opacity-70"
                >
                  {status === 'sending' ? <Loader2 size={16} className="animate-spin" /> : <Send size={16} />}
                  {u(status === 'sending' ? 'formSending' : SITE_KEY ? 'formSend' : 'formCompose')}
                </button>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
      <Footer />
    </section>
  )
}

function Footer() {
  const { u } = useLang()
  return (
    <footer className="wrap relative mt-24 pb-10">
      <div className="flex flex-col items-center gap-6 border-t border-white/10 pt-10 sm:flex-row sm:justify-between">
        <a href="#top" className="flex items-center gap-2.5 text-[20px] font-medium" aria-label={u('backToTop')}>
          <Ring size={26} stroke={3.6} /> Gökdeniz Duru
        </a>
        <p className="text-center text-[13px] text-white/50">{u('footerLine')}</p>
        <div className="flex items-center gap-2">
          <a href={profile.linkedin.url} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="grid size-10 place-items-center rounded-xl border border-white/12 transition hover:bg-white/10">
            <Linkedin size={16} />
          </a>
          <a href={profile.github.url} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="grid size-10 place-items-center rounded-xl border border-white/12 transition hover:bg-white/10">
            <Github size={16} />
          </a>
          <a href={profile.medium.url} target="_blank" rel="noopener noreferrer" aria-label="Medium" className="grid size-10 place-items-center rounded-xl border border-white/12 transition hover:bg-white/10">
            <Medium size={16} />
          </a>
          <a href={`mailto:${profile.email}`} aria-label={u('email')} className="grid size-10 place-items-center rounded-xl border border-white/12 transition hover:bg-white/10">
            <Mail size={16} />
          </a>
        </div>
      </div>
      <div className="mono mt-6 flex flex-col items-center justify-between gap-2 text-[11.5px] text-white/35 sm:flex-row">
        <span>© {YEAR} Gökdeniz Duru</span>
        <span>{u('rights')}</span>
      </div>
    </footer>
  )
}
