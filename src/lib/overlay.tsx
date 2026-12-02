import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react'

/**
 * One overlay at a time: a project case study or a certificate viewer.
 * The state is mirrored in the URL hash (#work/<id>, #cert/<id>) so a case study can be shared.
 */
export type Overlay = { kind: 'project'; id: string } | { kind: 'cert'; id: string; list?: string[] } | null

type Ctx = {
  overlay: Overlay
  openProject: (id: string) => void
  openCert: (id: string, list?: string[]) => void
  close: () => void
}

const OverlayContext = createContext<Ctx | null>(null)

function fromHash(): Overlay {
  const h = decodeURIComponent(window.location.hash.slice(1))
  const [kind, id] = h.split('/')
  if (kind === 'work' && id) return { kind: 'project', id }
  if (kind === 'cert' && id) return { kind: 'cert', id }
  return null
}

export function OverlayProvider({ children }: { children: ReactNode }) {
  const [overlay, setOverlay] = useState<Overlay>(fromHash)

  useEffect(() => {
    const onHash = () => setOverlay(fromHash())
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  const push = (hash: string) => {
    history.pushState(null, '', hash)
  }

  const openProject = useCallback((id: string) => {
    push(`#work/${id}`)
    setOverlay({ kind: 'project', id })
  }, [])

  const openCert = useCallback((id: string, list?: string[]) => {
    const isOpen = window.location.hash.startsWith('#cert/')
    if (isOpen) history.replaceState(null, '', `#cert/${id}`)
    else push(`#cert/${id}`)
    setOverlay({ kind: 'cert', id, list })
  }, [])

  const close = useCallback(() => {
    // drop the hash without scrolling the page
    history.replaceState(null, '', window.location.pathname + window.location.search)
    setOverlay(null)
  }, [])

  return <OverlayContext.Provider value={{ overlay, openProject, openCert, close }}>{children}</OverlayContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export function useOverlay() {
  const c = useContext(OverlayContext)
  if (!c) throw new Error('useOverlay outside provider')
  return c
}
