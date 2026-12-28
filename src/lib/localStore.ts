import { DEFAULT_PORTFOLIO } from '../data/portfolio'
import type { ContactMessage, PortfolioSnapshot } from '../types/portfolio'

const PREVIEW_KEY = 'portfolio_local_preview_v1'
const MESSAGES_KEY = 'portfolio_local_messages_v1'
const PREVIEW_SESSION_KEY = 'portfolio_local_preview_session'

export const IS_LOCAL_PREVIEW_ALLOWED =
  import.meta.env.DEV && !((import.meta.env.VITE_API_BASE_URL as string | undefined) ?? '').trim()

export function loadLocalPreview(): PortfolioSnapshot | null {
  try {
    const raw = localStorage.getItem(PREVIEW_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw) as Partial<PortfolioSnapshot>
    return mergeSnapshot(parsed)
  } catch {
    return null
  }
}

export function saveLocalPreview(snapshot: PortfolioSnapshot) {
  try {
    localStorage.setItem(PREVIEW_KEY, JSON.stringify(snapshot))
  } catch {
    // ignore storage errors
  }
}

export function clearLocalPreview() {
  try {
    localStorage.removeItem(PREVIEW_KEY)
  } catch {
    // ignore
  }
}

export function isLocalPreviewSession(): boolean {
  try {
    return IS_LOCAL_PREVIEW_ALLOWED && localStorage.getItem(PREVIEW_SESSION_KEY) === 'true'
  } catch {
    return false
  }
}

export function setLocalPreviewSession(active: boolean) {
  try {
    if (active) localStorage.setItem(PREVIEW_SESSION_KEY, 'true')
    else localStorage.removeItem(PREVIEW_SESSION_KEY)
  } catch {
    // ignore
  }
}

export function loadLocalMessages(): ContactMessage[] {
  try {
    const raw = localStorage.getItem(MESSAGES_KEY)
    if (!raw) return []
    return JSON.parse(raw) as ContactMessage[]
  } catch {
    return []
  }
}

export function saveLocalMessages(messages: ContactMessage[]) {
  try {
    localStorage.setItem(MESSAGES_KEY, JSON.stringify(messages))
  } catch {
    // ignore
  }
}

export function mergeSnapshot(partial?: Partial<PortfolioSnapshot> | null): PortfolioSnapshot {
  if (!partial) return DEFAULT_PORTFOLIO
  return {
    profile: {
      ...DEFAULT_PORTFOLIO.profile,
      ...(partial.profile ?? {}),
      heroStats:
        partial.profile?.heroStats && partial.profile.heroStats.length > 0
          ? partial.profile.heroStats
          : DEFAULT_PORTFOLIO.profile.heroStats,
      currentFocus: Array.isArray(partial.profile?.currentFocus)
        ? partial.profile.currentFocus
        : DEFAULT_PORTFOLIO.profile.currentFocus,
    },
    projects: Array.isArray(partial.projects)
      ? partial.projects
      : DEFAULT_PORTFOLIO.projects,
    experiences: Array.isArray(partial.experiences)
      ? partial.experiences
      : DEFAULT_PORTFOLIO.experiences,
    educations: Array.isArray(partial.educations)
      ? partial.educations
      : DEFAULT_PORTFOLIO.educations,
    skillGroups: Array.isArray(partial.skillGroups)
      ? partial.skillGroups
      : DEFAULT_PORTFOLIO.skillGroups,
    coreConcepts: Array.isArray(partial.coreConcepts)
      ? partial.coreConcepts
      : DEFAULT_PORTFOLIO.coreConcepts,
    coursesTaught: Array.isArray(partial.coursesTaught)
      ? partial.coursesTaught
      : DEFAULT_PORTFOLIO.coursesTaught,
    teachingSubjects: Array.isArray(partial.teachingSubjects)
      ? partial.teachingSubjects
      : DEFAULT_PORTFOLIO.teachingSubjects,
    certifications: Array.isArray(partial.certifications)
      ? partial.certifications
      : DEFAULT_PORTFOLIO.certifications,
    languages: Array.isArray(partial.languages)
      ? partial.languages
      : DEFAULT_PORTFOLIO.languages,
    siteSettings: {
      defaultTheme:
        partial.siteSettings?.defaultTheme ?? DEFAULT_PORTFOLIO.siteSettings.defaultTheme,
      sectionVisibility: {
        ...DEFAULT_PORTFOLIO.siteSettings.sectionVisibility,
        ...(partial.siteSettings?.sectionVisibility ?? {}),
      },
      updatedAt:
        partial.siteSettings?.updatedAt ?? DEFAULT_PORTFOLIO.siteSettings.updatedAt,
    },
  }
}

export function downloadSnapshotJson(snapshot: PortfolioSnapshot) {
  const blob = new Blob([JSON.stringify(snapshot, null, 2)], {
    type: 'application/json',
  })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = 'portfolio-snapshot.json'
  document.body.appendChild(a)
  a.click()
  a.remove()
  URL.revokeObjectURL(url)
}

export function generateId(prefix: string): string {
  const rand =
    typeof crypto !== 'undefined' && crypto.randomUUID
      ? crypto.randomUUID().slice(0, 8)
      : Math.random().toString(36).slice(2, 10)
  return `${prefix}-${rand}`
}
