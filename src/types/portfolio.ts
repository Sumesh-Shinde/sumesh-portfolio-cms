export type ProjectCategory = 'All' | 'Full Stack' | 'Frontend & UI'

export type PreviewKind =
  | 'tech-hub'
  | 'restaurant'
  | 'movie'
  | 'cafe'
  | 'myntra'
  | 'portfolio'
  | 'generic'

export interface HeroStat {
  value: string
  label: string
}

export interface ProfileData {
  name: string
  initials: string
  role: string
  location: string
  availability: string
  email: string
  phone: string
  whatsappUrl: string
  githubUrl: string
  linkedinUrl: string
  resumeUrl: string
  resumeDownloadUrl: string
  bio: string
  currentFocus: string[]
  heroHeadlinePrefix: string
  heroHeadlineHighlight: string
  heroHeadlineSuffix: string
  heroSubtitle: string
  heroStats: HeroStat[]
  contactHeading: string
  contactDescription: string
  contactResponseNote: string
  siteTitle: string
  siteDescription: string
}

export interface Project {
  id: string
  title: string
  category: Exclude<ProjectCategory, 'All'>
  year: string
  summary: string
  problem: string
  solution: string
  highlights: string[]
  stack: string[]
  githubUrl: string
  liveUrl?: string
  previewKind: PreviewKind
  imageUrl?: string
  featured?: boolean
  isPublished?: boolean
  sortOrder?: number
}

export interface ExperienceItem {
  id: string
  role: string
  department?: string
  organization: string
  location: string
  period: string
  type: 'Academic' | 'Engineering'
  bullets: string[]
  isPublished?: boolean
  sortOrder?: number
}

export interface EducationItem {
  id: string
  degree: string
  institution: string
  period: string
  detail: string
  note: string
  isPublished?: boolean
  sortOrder?: number
}

export interface SkillGroup {
  id: string
  label: string
  description: string
  skills: string[]
  sortOrder?: number
}

export interface CourseItem {
  id: string
  code: string
  title: string
  summary: string
  sortOrder?: number
}

export interface LanguageItem {
  id: string
  name: string
  level: string
  sortOrder?: number
}

export interface SectionVisibility {
  work: boolean
  about: boolean
  experience: boolean
  contact: boolean
}

export interface SiteSettings {
  defaultTheme: 'dark' | 'light'
  sectionVisibility: SectionVisibility
  updatedAt?: string
}

export interface ContactMessage {
  id: string
  name: string
  email: string
  message: string
  isRead: boolean
  createdAt: string
}

export interface PortfolioSnapshot {
  profile: ProfileData
  projects: Project[]
  experiences: ExperienceItem[]
  educations: EducationItem[]
  skillGroups: SkillGroup[]
  coreConcepts: string[]
  coursesTaught: CourseItem[]
  teachingSubjects: string[]
  certifications: string[]
  languages: LanguageItem[]
  siteSettings: SiteSettings
}

export interface AuthUser {
  email: string
  name: string
  role: string
}

export interface PublishResult {
  success: boolean
  message: string
  githubCommitted: boolean
  deployHookTriggered: boolean
  publishedAt: string
}
