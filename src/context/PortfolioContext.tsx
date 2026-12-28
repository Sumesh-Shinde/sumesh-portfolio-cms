import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react'
import { DEFAULT_PORTFOLIO } from '../data/portfolio'
import {
  clearLocalPreview,
  IS_LOCAL_PREVIEW_ALLOWED,
  loadLocalPreview,
  mergeSnapshot,
  saveLocalPreview,
} from '../lib/localStore'
import type { PortfolioSnapshot } from '../types/portfolio'

interface PortfolioContextValue {
  data: PortfolioSnapshot
  source: 'default' | 'snapshot' | 'local-preview'
  setData: (next: PortfolioSnapshot, persistLocal?: boolean) => void
  reloadSnapshot: () => Promise<void>
  resetLocalPreview: () => void
}

const PortfolioContext = createContext<PortfolioContextValue | null>(null)

export function PortfolioProvider({ children }: { children: ReactNode }) {
  const [data, setDataState] = useState<PortfolioSnapshot>(() => {
    if (IS_LOCAL_PREVIEW_ALLOWED) {
      const local = loadLocalPreview()
      if (local) return local
    }
    return DEFAULT_PORTFOLIO
  })

  const [source, setSource] = useState<'default' | 'snapshot' | 'local-preview'>(() => {
    if (IS_LOCAL_PREVIEW_ALLOWED && loadLocalPreview()) return 'local-preview'
    return 'default'
  })

  // Public site loads ONLY static /portfolio-snapshot.json from the CDN — ZERO Spring Boot requests!
  const reloadSnapshot = useCallback(async () => {
    if (IS_LOCAL_PREVIEW_ALLOWED) {
      const local = loadLocalPreview()
      if (local) {
        setDataState(local)
        setSource('local-preview')
        return
      }
    }

    try {
      const res = await fetch('/portfolio-snapshot.json', {
        cache: 'no-cache',
      })
      if (!res.ok) return
      const json = (await res.json()) as Partial<PortfolioSnapshot>
      setDataState(mergeSnapshot(json))
      setSource('snapshot')
    } catch {
      // Keep bundled DEFAULT_PORTFOLIO cleanly
    }
  }, [])

  useEffect(() => {
    reloadSnapshot()
  }, [reloadSnapshot])

  // Keep <title> and meta description synced with profile data
  useEffect(() => {
    if (data.profile.siteTitle) {
      document.title = data.profile.siteTitle
    }
    const metaDesc = document.querySelector('meta[name="description"]')
    if (metaDesc && data.profile.siteDescription) {
      metaDesc.setAttribute('content', data.profile.siteDescription)
    }
  }, [data.profile.siteTitle, data.profile.siteDescription])

  const setData = useCallback((next: PortfolioSnapshot, persistLocal = false) => {
    const stamped: PortfolioSnapshot = {
      ...next,
      siteSettings: {
        ...next.siteSettings,
        updatedAt: new Date().toISOString(),
      },
    }
    setDataState(stamped)
    if (persistLocal && IS_LOCAL_PREVIEW_ALLOWED) {
      saveLocalPreview(stamped)
      setSource('local-preview')
    }
  }, [])

  const resetLocalPreview = useCallback(() => {
    clearLocalPreview()
    setDataState(DEFAULT_PORTFOLIO)
    setSource('default')
    reloadSnapshot()
  }, [reloadSnapshot])

  return (
    <PortfolioContext.Provider
      value={{
        data,
        source,
        setData,
        reloadSnapshot,
        resetLocalPreview,
      }}
    >
      {children}
    </PortfolioContext.Provider>
  )
}

export function usePortfolio() {
  const ctx = useContext(PortfolioContext)
  if (!ctx) throw new Error('usePortfolio must be used inside PortfolioProvider')
  return ctx
}
