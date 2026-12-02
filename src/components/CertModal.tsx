import { useReducedMotion } from 'framer-motion'
import { ArrowLeft, ArrowRight, Download, ExternalLink } from 'lucide-react'
import { useEffect, useState } from 'react'
import { certCategories, certificates } from '../data/certificates'
import { useLang } from '../i18n/LanguageContext'
import { useOverlay } from '../lib/overlay'
import { Modal } from './Modal'

export function CertModal() {
  const { overlay, close, openCert } = useOverlay()
  const { t, u, lang } = useLang()
  const reduce = useReducedMotion()
  const open = overlay?.kind === 'cert'
  const list = open && overlay.list?.length ? overlay.list : certificates.map((c) => c.id)
  const idx = open ? list.indexOf(overlay.id) : -1
  const c = open ? certificates.find((x) => x.id === overlay.id) : undefined
  // Track load state per image source, so a cached image that loads instantly is never missed.
  const [loadedSrc, setLoadedSrc] = useState('')
  const [failedSrc, setFailedSrc] = useState('')
  const loaded = !!c && loadedSrc === c.image
  const failed = !!c && failedSrc === c.image

  const go = (d: number) => {
    if (idx < 0) return
    const id = list[(idx + d + list.length) % list.length]
    openCert(id, list)
  }

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement)?.closest('input,textarea')) return
      if (e.key === 'ArrowRight') go(1)
      if (e.key === 'ArrowLeft') go(-1)
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  })

  const catLabel = c ? certCategories.find((x) => x.id === c.category)?.label : undefined

  return (
    <Modal open={!!c} onClose={close} label={c ? t(c.title) : ''} wide contentKey={c?.id}>
      {c && (
        <div className="grid lg:grid-cols-[minmax(0,1fr)_340px]">
          <div className="relative grid min-h-[300px] place-items-center bg-[#0c0918] p-4 pt-16 sm:p-8 sm:pt-16">
            {!loaded && !failed && <div className="absolute inset-0 m-auto size-10 animate-spin rounded-full border-2 border-white/15 border-t-violet" aria-hidden="true" />}
            {failed ? (
              <p className="max-w-sm text-center text-[15px] text-white/70">{u('imageLoadError')}</p>
            ) : (
              <img
                key={c.id}
                src={c.image}
                alt={t(c.title)}
                ref={(el) => {
                  if (el?.complete && el.naturalWidth) setLoadedSrc(c.image)
                }}
                onLoad={() => setLoadedSrc(c.image)}
                onError={() => setFailedSrc(c.image)}
                className={`max-h-[72dvh] w-auto max-w-full rounded-lg object-contain shadow-2xl transition duration-300 ${
                  loaded ? 'scale-100 opacity-100' : reduce ? 'opacity-0' : 'scale-[0.98] opacity-0'
                }`}
              />
            )}
          </div>
          <aside className="flex flex-col p-6 sm:p-8 lg:pt-16">
            <div className="mono text-[11px] text-soft">
              {idx + 1} / {list.length}
            </div>
            <h2 className="mt-3 text-[24px] font-medium leading-tight">{t(c.title)}</h2>
            <dl className="mt-6 space-y-4 text-[15px]">
              <div>
                <dt className="mono text-[11px] uppercase tracking-[0.12em] text-soft">{u('issuedBy')}</dt>
                <dd className="mt-1">{t(c.issuer)}</dd>
              </div>
              <div>
                <dt className="mono text-[11px] uppercase tracking-[0.12em] text-soft">{u('date')}</dt>
                <dd className="mt-1">{t(c.date)}</dd>
              </div>
              {catLabel && (
                <div>
                  <dt className="mono text-[11px] uppercase tracking-[0.12em] text-soft">{u('category')}</dt>
                  <dd className="mt-1">{t(catLabel)}</dd>
                </div>
              )}
              {c.note && <dd className="text-mute">{t(c.note)}</dd>}
            </dl>
            <div className="mt-8 flex flex-col gap-2">
              {c.pdf ? (
                <>
                  <a
                    href={c.pdf}
                    target="_blank"
                    rel="noopener"
                    className="grad-cta inline-flex h-11 items-center justify-center gap-2 rounded-xl text-[14px] font-medium text-white"
                  >
                    <ExternalLink size={15} /> {u('openPdf')}
                  </a>
                  <a href={c.pdf} download className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-line text-[14px] transition hover:bg-surface">
                    <Download size={15} /> {u('download')} PDF
                  </a>
                </>
              ) : (
                <a href={c.image} download className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-line text-[14px] transition hover:bg-surface">
                  <Download size={15} /> {u('download')}
                </a>
              )}
            </div>
            <div className="mt-auto flex gap-2 pt-8" key={lang}>
              <button type="button" onClick={() => go(-1)} className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-xl border border-line text-[14px] transition hover:bg-surface">
                <ArrowLeft size={15} /> {u('previous')}
              </button>
              <button type="button" onClick={() => go(1)} className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-xl border border-line text-[14px] transition hover:bg-surface">
                {u('next')} <ArrowRight size={15} />
              </button>
            </div>
          </aside>
        </div>
      )}
    </Modal>
  )
}
