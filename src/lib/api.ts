import type {
  AuthUser,
  ContactMessage,
  CourseItem,
  EducationItem,
  ExperienceItem,
  LanguageItem,
  PortfolioSnapshot,
  ProfileData,
  Project,
  PublishResult,
  SiteSettings,
  SkillGroup,
} from '../types/portfolio'

const RAW_BASE = (import.meta.env.VITE_API_BASE_URL as string | undefined) ?? ''
export const API_BASE_URL = RAW_BASE.trim().replace(/\/+$/, '')
export const IS_API_CONFIGURED = API_BASE_URL.length > 0
export const TOKEN_KEY = 'portfolio_admin_jwt'

export function getStoredToken(): string | null {
  try {
    return localStorage.getItem(TOKEN_KEY)
  } catch {
    return null
  }
}

export function setStoredToken(token: string | null) {
  try {
    if (token) localStorage.setItem(TOKEN_KEY, token)
    else localStorage.removeItem(TOKEN_KEY)
  } catch {
    // ignore storage errors
  }
}

export class ApiError extends Error {
  status: number
  constructor(message: string, status: number) {
    super(message)
    this.name = 'ApiError'
    this.status = status
  }
}

async function request<T>(
  path: string,
  options: RequestInit & { auth?: boolean } = {}
): Promise<T> {
  if (!IS_API_CONFIGURED) {
    throw new ApiError('Backend API URL (VITE_API_BASE_URL) is not configured.', 0)
  }

  const { auth = false, headers: customHeaders, ...rest } = options
  const headers = new Headers(customHeaders)

  if (!headers.has('Content-Type') && !(rest.body instanceof FormData)) {
    headers.set('Content-Type', 'application/json')
  }
  if (auth) {
    const token = getStoredToken()
    if (token) headers.set('Authorization', `Bearer ${token}`)
  }

  const res = await fetch(`${API_BASE_URL}${path}`, {
    ...rest,
    headers,
  })

  if (!res.ok) {
    let message = `Request failed (${res.status})`
    try {
      const data = (await res.json()) as { message?: string; error?: string }
      if (data.message) message = data.message
      else if (data.error) message = data.error
    } catch {
      const text = await res.text().catch(() => '')
      if (text) message = text.slice(0, 200)
    }
    throw new ApiError(message, res.status)
  }

  if (res.status === 204) return undefined as T
  return (await res.json()) as T
}

export const api = {
  // Public / Health
  health: () => request<{ status: string; timestamp: string }>('/api/health'),
  getPublicPortfolio: () => request<PortfolioSnapshot>('/api/public/portfolio'),
  submitContactMessage: (payload: { name: string; email: string; message: string }) =>
    request<{ success: boolean }>('/api/public/messages', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),

  // Auth
  login: (email: string, password: string) =>
    request<{ token: string; user: AuthUser }>('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    }),
  me: () => request<AuthUser>('/api/auth/me', { auth: true }),
  changePassword: (currentPassword: string, newPassword: string) =>
    request<{ message: string }>('/api/auth/change-password', {
      method: 'POST',
      auth: true,
      body: JSON.stringify({ currentPassword, newPassword }),
    }),

  // Admin: Full snapshot & publish
  getAdminPortfolio: () =>
    request<PortfolioSnapshot>('/api/admin/portfolio', { auth: true }),
  publishSnapshot: () =>
    request<PublishResult>('/api/admin/publish', { method: 'POST', auth: true }),
  uploadMedia: (file: File, folder: 'projects' | 'resume') => {
    const form = new FormData()
    form.append('file', file)
    form.append('folder', folder)
    return request<{ url: string; publicId: string; resourceType: string }>(
      '/api/admin/upload',
      { method: 'POST', auth: true, body: form }
    )
  },

  // Admin: Profile & Settings
  updateProfile: (profile: ProfileData) =>
    request<ProfileData>('/api/admin/profile', {
      method: 'PUT',
      auth: true,
      body: JSON.stringify(profile),
    }),
  updateSettings: (settings: SiteSettings) =>
    request<SiteSettings>('/api/admin/settings', {
      method: 'PUT',
      auth: true,
      body: JSON.stringify(settings),
    }),

  // Admin: Projects
  saveProjects: (projects: Project[]) =>
    request<Project[]>('/api/admin/projects', {
      method: 'PUT',
      auth: true,
      body: JSON.stringify(projects),
    }),
  createProject: (project: Project) =>
    request<Project>('/api/admin/projects', {
      method: 'POST',
      auth: true,
      body: JSON.stringify(project),
    }),
  updateProject: (id: string, project: Project) =>
    request<Project>(`/api/admin/projects/${encodeURIComponent(id)}`, {
      method: 'PUT',
      auth: true,
      body: JSON.stringify(project),
    }),
  deleteProject: (id: string) =>
    request<void>(`/api/admin/projects/${encodeURIComponent(id)}`, {
      method: 'DELETE',
      auth: true,
    }),

  // Admin: Experiences
  saveExperiences: (experiences: ExperienceItem[]) =>
    request<ExperienceItem[]>('/api/admin/experiences', {
      method: 'PUT',
      auth: true,
      body: JSON.stringify(experiences),
    }),
  deleteExperience: (id: string) =>
    request<void>(`/api/admin/experiences/${encodeURIComponent(id)}`, {
      method: 'DELETE',
      auth: true,
    }),

  // Admin: Educations
  saveEducations: (educations: EducationItem[]) =>
    request<EducationItem[]>('/api/admin/educations', {
      method: 'PUT',
      auth: true,
      body: JSON.stringify(educations),
    }),

  // Admin: Skills & Lists
  saveSkillGroups: (groups: SkillGroup[]) =>
    request<SkillGroup[]>('/api/admin/skill-groups', {
      method: 'PUT',
      auth: true,
      body: JSON.stringify(groups),
    }),
  saveCourses: (courses: CourseItem[]) =>
    request<CourseItem[]>('/api/admin/courses', {
      method: 'PUT',
      auth: true,
      body: JSON.stringify(courses),
    }),
  saveLanguages: (languages: LanguageItem[]) =>
    request<LanguageItem[]>('/api/admin/languages', {
      method: 'PUT',
      auth: true,
      body: JSON.stringify(languages),
    }),
  saveTagList: (key: 'coreConcepts' | 'teachingSubjects' | 'certifications', items: string[]) =>
    request<string[]>(`/api/admin/lists/${key}`, {
      method: 'PUT',
      auth: true,
      body: JSON.stringify(items),
    }),

  // Admin: Messages
  getMessages: () =>
    request<ContactMessage[]>('/api/admin/messages', { auth: true }),
  markMessageRead: (id: string, isRead: boolean) =>
    request<ContactMessage>(`/api/admin/messages/${encodeURIComponent(id)}`, {
      method: 'PATCH',
      auth: true,
      body: JSON.stringify({ isRead }),
    }),
  deleteMessage: (id: string) =>
    request<void>(`/api/admin/messages/${encodeURIComponent(id)}`, {
      method: 'DELETE',
      auth: true,
    }),
}
