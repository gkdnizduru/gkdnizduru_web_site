import { ArrowLeft, ArrowRight, Mail } from 'lucide-react'
import { Github } from './BrandIcons'
import { projects } from '../data/projects'
import { profile } from '../data/profile'
import { useLang } from '../i18n/LanguageContext'
import { useOverlay } from '../lib/overlay'
import { ProjectVisual } from '../visuals/ProjectVisuals'
import { Modal } from './Modal'
import { Pipeline } from './Pipeline'
import { Check } from './primitives'
import { term } from '../i18n/glossary'

export function ProjectModal() {
  const { overlay, close, openProject } = useOverlay()
  const { t, u, lang } = useLang()
  const open = overlay?.kind === 'project'
  const idx = open ? projects.findIndex((p) => p.id === overlay.id) : -1
  const p = idx >= 0 ? projects[idx] : null
  const prev = projects[(idx - 1 + projects.length) % projects.length]
  const next = projects[(idx + 1) % projects.length]

  const blocks = p
    ? [
        { k: u('overview'), v: t(p.overview) },
        { k: u('problem'), v: t(p.problem) },
        { k: u('solution'), v: t(p.solution) },
        { k: u('myRole'), v: t(p.role) },
      ]
    : []

  return (
    <Modal open={!!p} onClose={close} label={p ? t(p.title) : ''} wide contentKey={p?.id}>
      {p && (
        <article key={p.id}>
          <header className="relative overflow-hidden bg-panel p-5 pt-16 text-panel-ink sm:p-10">
            <div aria-hidden="true" className="pointer-events-none absolute -right-40 -top-40 size-[520px] rounded-full bg-[radial-gradient(closest-side,rgba(123,61,255,.35),transparent)]" />
            <div className="relative grid items-end gap-8 lg:grid-cols-[1.1fr_0.9fr]">
              <div>
                <div className="mono text-[12px] text-[#c8b6ff]">
                  {t(p.kicker)} · {t(p.period)}
                </div>
                <h2 className="mt-3 text-[clamp(28px,4vw,48px)] font-medium leading-[1.04]">{t(p.title)}</h2>
                <p className="mt-4 max-w-xl text-[16.5px] leading-relaxed text-panel-mute">{t(p.summary)}</p>
                {p.badges.length > 0 && (
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {p.badges.map((b) => (
                      <li key={b.en} className="rounded-full border border-white/12 bg-white/[0.05] px-3 py-1.5 text-[13px]">
                        {t(b)}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
              <ProjectVisual kind={p.visual} className={p.visual === 'face' ? 'aspect-[4/3]' : 'aspect-[16/10]'} />
            </div>
          </header>

          <div className="grid gap-10 p-5 sm:p-10 lg:grid-cols-[1fr_300px]">
            <div className="space-y-8">
              {blocks.map((b, i) => (
                <section key={b.k}>
                  <h3 className="mono flex items-center gap-3 text-[12px] uppercase tracking-[0.14em] text-soft">
                    <span className="text-violet">0{i + 1}</span> {b.k}
                  </h3>
                  <p className="mt-2 text-[17px] leading-relaxed">{b.v}</p>
                </section>
              ))}

              {p.architecture && (
                <section>
                  <h3 className="mono mb-4 text-[12px] uppercase tracking-[0.14em] text-soft">{u('architecture')}</h3>
                  <Pipeline stages={p.architecture} tone="surface" idPrefix={`m-${p.id}`} />
                </section>
              )}
            </div>

            <aside className="space-y-6">
              <section className="card p-5">
                <h3 className="mono text-[11px] uppercase tracking-[0.14em] text-soft">{u('stack')}</h3>
                <ul className="mt-3 flex flex-wrap gap-1.5">
                  {p.stack.map((s) => (
                    <li key={s} className="mono rounded-full border border-line bg-surface-2 px-2.5 py-1 text-[12px]">
                      {term(s, lang)}
                    </li>
                  ))}
                </ul>
              </section>
              <section className="card p-5">
                <h3 className="mono text-[11px] uppercase tracking-[0.14em] text-soft">{u('highlights')}</h3>
                <ul className="mt-3 space-y-3">
                  {p.highlights.map((h) => (
                    <li key={h.en} className="flex gap-2.5 text-[14.5px] leading-snug">
                      <Check className="mt-0.5" />
                      {t(h)}
                    </li>
                  ))}
                </ul>
              </section>
              <section className="card p-5">
                <h3 className="mono text-[11px] uppercase tracking-[0.14em] text-soft">{u('links')}</h3>
                {p.links.length > 0 ? (
                  <ul className="mt-3 space-y-2">
                    {p.links.map((l) => (
                      <li key={l.url}>
                        <a href={l.url} target="_blank" rel="noopener noreferrer" className="underline decoration-violet underline-offset-4">
                          {t(l.label)}
                        </a>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="mt-3 text-[14px] leading-snug text-mute">{u('noPublicRepo')}</p>
                )}
                <div className="mt-4 flex flex-col gap-2">
                  <a
                    href={`mailto:${profile.email}?subject=${encodeURIComponent(t(p.title))}`}
                    className="grad-cta inline-flex h-11 items-center justify-center gap-2 rounded-xl text-[14px] font-medium text-white"
                  >
                    <Mail size={15} /> {u('askWalkthrough')}
                  </a>
                  <a
                    href={profile.github.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-line text-[14px] transition hover:bg-surface-2"
                  >
                    <Github size={15} /> {u('githubProfile')}
                  </a>
                </div>
              </section>
            </aside>
          </div>

          <nav className="flex border-t border-line" aria-label={u('workEyebrow')}>
            <button type="button" onClick={() => openProject(prev.id)} className="flex min-w-0 flex-1 basis-0 items-center gap-3 p-4 text-left transition hover:bg-surface sm:p-7">
              <ArrowLeft size={18} className="shrink-0 text-violet" />
              <span className="min-w-0">
                <span className="mono block text-[11px] text-soft">{u('previous')}</span>
                <span className="block truncate text-[15px]">{t(prev.title)}</span>
              </span>
            </button>
            <button type="button" onClick={() => openProject(next.id)} className="flex min-w-0 flex-1 basis-0 items-center justify-end gap-3 border-l border-line p-4 text-right transition hover:bg-surface sm:p-7">
              <span className="min-w-0">
                <span className="mono block text-[11px] text-soft">{u('next')}</span>
                <span className="block truncate text-[15px]">{t(next.title)}</span>
              </span>
              <ArrowRight size={18} className="shrink-0 text-violet" />
            </button>
          </nav>
        </article>
      )}
    </Modal>
  )
}
