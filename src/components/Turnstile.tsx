import { useEffect, useRef } from 'react'

type TurnstileApi = {
  render: (el: HTMLElement, opts: Record<string, unknown>) => string
  reset: (id?: string) => void
  remove: (id: string) => void
}
declare global {
  interface Window {
    turnstile?: TurnstileApi
  }
}

const SRC = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit'
let loading: Promise<TurnstileApi> | null = null

function loadTurnstile() {
  if (window.turnstile) return Promise.resolve(window.turnstile)
  loading ??= new Promise<TurnstileApi>((resolve, reject) => {
    const s = document.createElement('script')
    s.src = SRC
    s.async = true
    s.onload = () => (window.turnstile ? resolve(window.turnstile) : reject(new Error('turnstile missing')))
    s.onerror = () => {
      loading = null
      reject(new Error('turnstile failed to load'))
    }
    document.head.appendChild(s)
  })
  return loading
}

/**
 * Cloudflare Turnstile human check. Calls onToken with a fresh token, or '' when it
 * expires / fails. Bump `resetKey` to request a new challenge after a submit.
 */
export function Turnstile({
  siteKey,
  lang,
  resetKey,
  onToken,
  onError,
}: {
  siteKey: string
  lang: string
  resetKey: number
  onToken: (token: string) => void
  onError: () => void
}) {
  const box = useRef<HTMLDivElement>(null)
  const id = useRef<string | null>(null)
  const cb = useRef({ onToken, onError })

  useEffect(() => {
    cb.current = { onToken, onError }
  })

  useEffect(() => {
    let cancelled = false
    loadTurnstile()
      .then((ts) => {
        if (cancelled || !box.current) return
        id.current = ts.render(box.current, {
          sitekey: siteKey,
          theme: 'dark',
          language: lang,
          callback: (t: string) => cb.current.onToken(t),
          'expired-callback': () => cb.current.onToken(''),
          'error-callback': () => {
            cb.current.onToken('')
            cb.current.onError()
          },
        })
      })
      .catch(() => cb.current.onError())
    return () => {
      cancelled = true
      if (id.current && window.turnstile) window.turnstile.remove(id.current)
      id.current = null
    }
  }, [siteKey, lang])

  useEffect(() => {
    if (resetKey && id.current && window.turnstile) {
      window.turnstile.reset(id.current)
      cb.current.onToken('')
    }
  }, [resetKey])

  return <div ref={box} className="min-h-[65px]" />
}
