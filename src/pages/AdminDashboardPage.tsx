import { useCallback, useEffect, useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import {
  BookOpen,
  Briefcase,
  ExternalLink,
  FolderGit2,
  GraduationCap,
  Inbox,
  Layers,
  LayoutDashboard,
  Loader2,
  LogOut,
  Menu,
  Moon,
  Plus,
  Rocket,
  Settings,
  Sun,
  User,
  X,
} from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { usePortfolio } from '../context/PortfolioContext'
import { api } from '../lib/api'
import {
  downloadSnapshotJson,
  loadLocalMessages,
  saveLocalMessages,
} from '../lib/localStore'
import type {
  ContactMessage,
  CourseItem,
  EducationItem,
  ExperienceItem,
  LanguageItem,
  PortfolioSnapshot,
  ProfileData,
  Project,
  SiteSettings,
  SkillGroup,
} from '../types/portfolio'
import { BTN_PRIMARY, BTN_SECONDARY, ToastBanner } from '../components/admin/AdminUI'
import { ProfileEditor } from '../components/admin/ProfileEditor'
import { ExperienceEditor } from '../components/admin/ExperienceEditor'
import { ProjectsEditor } from '../components/admin/ProjectsEditor'
import { EducationEditor } from '../components/admin/EducationEditor'
import { SkillsEditor } from '../components/admin/SkillsEditor'
import { TeachingEditor } from '../components/admin/TeachingEditor'
import { MessagesInbox } from '../components/admin/MessagesInbox'
import { SettingsEditor } from '../components/admin/SettingsEditor'

type AdminTab =
  | 'overview'
  | 'profile'
  | 'projects'
  | 'experience'
  | 'education'
  | 'skills'
  | 'teaching'
  | 'messages'
  | 'settings'

const NAV_TABS: { id: AdminTab; label: string; icon: typeof LayoutDashboard }[] = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'profile', label: 'Profile & Hero', icon: User },
  { id: 'projects', label: 'Projects', icon: FolderGit2 },
  { id: 'experience', label: 'Experience', icon: Briefcase },
  { id: 'education', label: 'Education', icon: GraduationCap },
  { id: 'skills', label: 'Skills & CS', icon: Layers },
  { id: 'teaching', label: 'Teaching & Certs', icon: BookOpen },
  { id: 'messages', label: 'Messages', icon: Inbox },
  { id: 'settings', label: 'Settings & Publish', icon: Settings },
]

interface AdminDashboardPageProps {
  isDark: boolean
  onToggleTheme: () => void
}

export function AdminDashboardPage({
  isDark,
  onToggleTheme,
}: AdminDashboardPageProps) {
  const { user, mode, loading, isAuthenticated, logout } = useAuth()
  const { data, setData, resetLocalPreview } = usePortfolio()
  const navigate = useNavigate()

  const isApiMode = mode === 'api'

  const [tab, setTab] = useState<AdminTab>('overview')
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [fetching, setFetching] = useState(false)
  const [publishing, setPublishing] = useState(false)
  const [messages, setMessages] = useState<ContactMessage[]>([])
  const [toast, setToast] = useState<{ type: 'success' | 'error'; text: string } | null>(null)

  const showToast = useCallback((type: 'success' | 'error', text: string) => {
    setToast({ type, text })
    window.setTimeout(() => setToast(null), 4000)
  }, [])

  // Only when YOU open /admin in API mode does the browser talk to Spring Boot!
  useEffect(() => {
    if (!isAuthenticated) return
    let active = true

    async function loadAdminData() {
      if (isApiMode) {
        setFetching(true)
        try {
          const [snapshot, inbox] = await Promise.all([
            api.getAdminPortfolio(),
            api.getMessages(),
          ])
          if (!active) return
          setData(snapshot, false)
          setMessages(inbox)
        } catch (err) {
          if (active) {
            showToast(
              'error',
              err instanceof Error ? err.message : 'Failed to load backend data.'
            )
          }
        } finally {
          if (active) setFetching(false)
        }
      } else {
        setMessages(loadLocalMessages())
      }
    }

    loadAdminData()
    return () => {
      active = false
    }
  }, [isAuthenticated, isApiMode, setData, showToast])

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <Loader2 className="h-6 w-6 animate-spin text-amber-500" />
      </div>
    )
  }

  if (!isAuthenticated) {
    return <Navigate to="/admin/login" replace />
  }

  // Persistence helpers
  const saveProfile = async (profile: ProfileData) => {
    if (isApiMode) {
      const saved = await api.updateProfile(profile)
      setData({ ...data, profile: saved }, false)
    } else {
      setData({ ...data, profile }, true)
    }
    showToast('success', 'Profile & Hero saved!')
  }

  const saveProjects = async (projects: Project[]) => {
    if (isApiMode) {
      const saved = await api.saveProjects(projects)
      setData({ ...data, projects: saved }, false)
    } else {
      setData({ ...data, projects }, true)
    }
    showToast('success', 'Projects updated!')
  }

  const saveExperiences = async (experiences: ExperienceItem[]) => {
    if (isApiMode) {
      const saved = await api.saveExperiences(experiences)
      setData({ ...data, experiences: saved }, false)
    } else {
      setData({ ...data, experiences }, true)
    }
    showToast('success', 'Experience timeline updated!')
  }

  const saveEducations = async (educations: EducationItem[]) => {
    if (isApiMode) {
      const saved = await api.saveEducations(educations)
      setData({ ...data, educations: saved }, false)
    } else {
      setData({ ...data, educations }, true)
    }
    showToast('success', 'Education updated!')
  }

  const saveSkillGroups = async (skillGroups: SkillGroup[]) => {
    if (isApiMode) {
      const saved = await api.saveSkillGroups(skillGroups)
      setData({ ...data, skillGroups: saved }, false)
    } else {
      setData({ ...data, skillGroups }, true)
    }
  }

  const saveCoreConcepts = async (coreConcepts: string[]) => {
    if (isApiMode) {
      const saved = await api.saveTagList('coreConcepts', coreConcepts)
      setData({ ...data, coreConcepts: saved }, false)
    } else {
      setData({ ...data, coreConcepts }, true)
    }
    showToast('success', 'Skills & Core CS saved!')
  }

  const saveTeachingAll = async (payload: {
    coursesTaught: CourseItem[]
    teachingSubjects: string[]
    certifications: string[]
    languages: LanguageItem[]
  }) => {
    if (isApiMode) {
      const [courses, subjects, certs, langs] = await Promise.all([
        api.saveCourses(payload.coursesTaught),
        api.saveTagList('teachingSubjects', payload.teachingSubjects),
        api.saveTagList('certifications', payload.certifications),
        api.saveLanguages(payload.languages),
      ])
      setData(
        {
          ...data,
          coursesTaught: courses,
          teachingSubjects: subjects,
          certifications: certs,
          languages: langs,
        },
        false
      )
    } else {
      setData({ ...data, ...payload }, true)
    }
    showToast('success', 'Teaching, certifications & languages saved!')
  }

  const saveSettings = async (siteSettings: SiteSettings) => {
    if (isApiMode) {
      const saved = await api.updateSettings(siteSettings)
      setData({ ...data, siteSettings: saved }, false)
    } else {
      setData({ ...data, siteSettings }, true)
    }
    showToast('success', 'Site settings saved!')
  }

  const handleImportSnapshot = async (snapshot: PortfolioSnapshot) => {
    if (isApiMode) {
      await Promise.all([
        api.updateProfile(snapshot.profile),
        api.saveProjects(snapshot.projects),
        api.saveExperiences(snapshot.experiences),
        api.saveEducations(snapshot.educations),
        api.saveSkillGroups(snapshot.skillGroups),
        api.saveCourses(snapshot.coursesTaught),
        api.saveLanguages(snapshot.languages),
        api.saveTagList('coreConcepts', snapshot.coreConcepts),
        api.saveTagList('teachingSubjects', snapshot.teachingSubjects),
        api.saveTagList('certifications', snapshot.certifications),
        api.updateSettings(snapshot.siteSettings),
      ])
      setData(snapshot, false)
    } else {
      setData(snapshot, true)
    }
  }

  const handlePublish = async () => {
    if (!isApiMode) {
      downloadSnapshotJson(data)
      showToast(
        'success',
        'Downloaded portfolio-snapshot.json! Your changes are already live in Local Preview on /.'
      )
      return
    }
    setPublishing(true)
    try {
      const res = await api.publishSnapshot()
      showToast('success', res.message)
    } catch (err) {
      showToast('error', err instanceof Error ? err.message : 'Publish failed.')
    } finally {
      setPublishing(false)
    }
  }

  const handleToggleMessageRead = async (id: string, isRead: boolean) => {
    if (isApiMode) {
      await api.markMessageRead(id, isRead)
      setMessages((prev) =>
        prev.map((m) => (m.id === id ? { ...m, isRead } : m))
      )
    } else {
      const next = messages.map((m) => (m.id === id ? { ...m, isRead } : m))
      setMessages(next)
      saveLocalMessages(next)
    }
  }

  const handleDeleteMessage = async (id: string) => {
    if (!window.confirm('Delete this message?')) return
    if (isApiMode) {
      await api.deleteMessage(id)
    }
    const next = messages.filter((m) => m.id !== id)
    setMessages(next)
    if (!isApiMode) saveLocalMessages(next)
    showToast('success', 'Message deleted.')
  }

  const unreadCount = messages.filter((m) => !m.isRead).length

  const selectTab = (next: AdminTab) => {
    setTab(next)
    setSidebarOpen(false)
  }

  const sidebarContent = (
    <div className="flex h-full flex-col justify-between p-4">
      <div className="space-y-6">
        {/* Brand */}
        <div className="flex items-center justify-between px-2">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--surface-elevated)] text-xs font-bold">
              {data.profile.initials}
              <span className="ml-[1px] h-1.5 w-1.5 rounded-full bg-amber-500" />
            </span>
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-[var(--text)]">
                Portfolio CMS
              </p>
              <p className="font-mono-tech text-[10px] text-amber-500">
                {isApiMode ? 'Spring Boot Live' : 'Local Preview'}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            className="flex h-7 w-7 items-center justify-center rounded-lg text-[var(--text-secondary)] lg:hidden"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Navigation */}
        <nav className="space-y-1">
          {NAV_TABS.map(({ id, label, icon: Icon }) => {
            const active = tab === id
            return (
              <button
                key={id}
                type="button"
                onClick={() => selectTab(id)}
                className={`flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-xs font-medium transition-colors cursor-pointer ${
                  active
                    ? 'bg-amber-500/15 text-amber-500 border border-amber-500/25'
                    : 'border border-transparent text-[var(--text-secondary)] hover:bg-[var(--surface-elevated)] hover:text-[var(--text)]'
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <Icon className="h-4 w-4" />
                  {label}
                </span>
                {id === 'messages' && unreadCount > 0 && (
                  <span className="rounded-full bg-amber-500 px-1.5 py-0.5 text-[10px] font-bold text-zinc-950">
                    {unreadCount}
                  </span>
                )}
              </button>
            )
          })}
        </nav>
      </div>

      <div className="space-y-2 border-t border-[var(--border)] pt-4">
        <div className="px-2 pb-1">
          <p className="truncate text-xs font-medium text-[var(--text)]">
            {user?.name}
          </p>
          <p className="truncate font-mono-tech text-[10px] text-[var(--text-muted)]">
            {user?.email}
          </p>
        </div>
        <Link
          to="/"
          className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-xs font-medium text-[var(--text-secondary)] hover:bg-[var(--surface-elevated)] hover:text-[var(--text)]"
        >
          <ExternalLink className="h-3.5 w-3.5" />
          View Live Portfolio
        </Link>
        <button
          type="button"
          onClick={() => {
            logout()
            navigate('/admin/login', { replace: true })
          }}
          className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-xs font-medium text-red-400 hover:bg-red-500/10 cursor-pointer"
        >
          <LogOut className="h-3.5 w-3.5" />
          Sign Out
        </button>
      </div>
    </div>
  )

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text)]">
      {/* Mobile Sidebar Backdrop */}
      {sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 bottom-0 z-50 w-64 border-r border-[var(--border)] bg-[var(--surface)] transition-transform duration-200 lg:translate-x-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {sidebarContent}
      </aside>

      {/* Main Content */}
      <div className="lg:pl-64">
        {/* Topbar */}
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-[var(--border)] bg-[var(--glass)] px-4 backdrop-blur-md sm:px-6">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open sidebar"
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--surface)] lg:hidden cursor-pointer"
            >
              <Menu className="h-4 w-4" />
            </button>
            <span className="font-mono-tech text-xs uppercase tracking-wider text-[var(--text-muted)]">
              Admin / {NAV_TABS.find((t) => t.id === tab)?.label}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label="Toggle theme"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--text-secondary)] hover:text-[var(--text)] cursor-pointer"
            >
              {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
            <button
              type="button"
              disabled={publishing}
              onClick={handlePublish}
              className={BTN_PRIMARY}
            >
              {publishing ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : (
                <Rocket className="h-3.5 w-3.5" />
              )}
              <span className="hidden sm:inline">
                {isApiMode ? 'Publish Live' : 'Export Snapshot'}
              </span>
            </button>
          </div>
        </header>

        <main className="mx-auto max-w-5xl p-4 sm:p-8">
          {!isApiMode && (
            <div className="mb-6 rounded-2xl border border-amber-500/30 bg-amber-500/[0.07] px-4 py-3 text-xs leading-relaxed text-[var(--text-secondary)]">
              <strong className="text-amber-500">Local Preview Mode:</strong>{' '}
              Changes save instantly to your browser and reflect live on{' '}
              <Link to="/" className="underline text-[var(--text)]">
                /
              </Link>
              . Connect your Spring Boot + TiDB backend via{' '}
              <code className="font-mono-tech text-[11px]">VITE_API_BASE_URL</code>{' '}
              for cloud persistence.
            </div>
          )}

          {fetching ? (
            <div className="flex items-center justify-center py-24">
              <Loader2 className="h-6 w-6 animate-spin text-amber-500" />
            </div>
          ) : (
            <>
              {tab === 'overview' && (
                <div className="space-y-6">
                  <div>
                    <h1 className="text-2xl font-bold tracking-tight text-[var(--text)]">
                      Welcome back, {data.profile.name.split(' ')[0]}
                    </h1>
                    <p className="mt-1 text-sm text-[var(--text-secondary)]">
                      Full access to every section of your portfolio. Public visitors load the static CDN snapshot with zero backend lag.
                    </p>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    {[
                      { label: 'Projects', value: data.projects.length, target: 'projects' as AdminTab, icon: FolderGit2 },
                      { label: 'Experiences', value: data.experiences.length, target: 'experience' as AdminTab, icon: Briefcase },
                      { label: 'Skill Groups', value: data.skillGroups.length, target: 'skills' as AdminTab, icon: Layers },
                      { label: 'Unread Messages', value: unreadCount, target: 'messages' as AdminTab, icon: Inbox },
                    ].map(({ label, value, target, icon: Icon }) => (
                      <button
                        key={label}
                        type="button"
                        onClick={() => selectTab(target)}
                        className="surface-card rounded-2xl p-5 text-left cursor-pointer hover:-translate-y-0.5"
                      >
                        <div className="flex items-center justify-between text-[var(--text-muted)]">
                          <span className="text-xs font-medium">{label}</span>
                          <Icon className="h-4 w-4 text-amber-500" />
                        </div>
                        <p className="mt-3 text-3xl font-bold tracking-tight text-[var(--text)]">
                          {value}
                        </p>
                      </button>
                    ))}
                  </div>

                  <div className="surface-card rounded-2xl p-6 space-y-4">
                    <h2 className="font-mono-tech text-xs uppercase tracking-wider text-amber-500">
                      Quick Actions
                    </h2>
                    <div className="flex flex-wrap gap-3">
                      <button
                        type="button"
                        onClick={() => selectTab('experience')}
                        className={BTN_PRIMARY}
                      >
                        <Plus className="h-3.5 w-3.5" />
                        Add / Edit Experience
                      </button>
                      <button
                        type="button"
                        onClick={() => selectTab('projects')}
                        className={BTN_SECONDARY}
                      >
                        <Plus className="h-3.5 w-3.5 text-amber-500" />
                        Add / Edit Project
                      </button>
                      <button
                        type="button"
                        onClick={() => selectTab('profile')}
                        className={BTN_SECONDARY}
                      >
                        Edit Hero &amp; Resume
                      </button>
                      <button
                        type="button"
                        onClick={() => selectTab('settings')}
                        className={BTN_SECONDARY}
                      >
                        Publish &amp; Backup
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {tab === 'profile' && (
                <ProfileEditor
                  profile={data.profile}
                  isApiMode={isApiMode}
                  onSave={saveProfile}
                  onToast={showToast}
                />
              )}

              {tab === 'projects' && (
                <ProjectsEditor
                  items={data.projects}
                  isApiMode={isApiMode}
                  onSave={saveProjects}
                  onToast={showToast}
                />
              )}

              {tab === 'experience' && (
                <ExperienceEditor
                  items={data.experiences}
                  onSave={saveExperiences}
                />
              )}

              {tab === 'education' && (
                <EducationEditor
                  items={data.educations}
                  onSave={saveEducations}
                />
              )}

              {tab === 'skills' && (
                <SkillsEditor
                  skillGroups={data.skillGroups}
                  coreConcepts={data.coreConcepts}
                  onSaveSkillGroups={saveSkillGroups}
                  onSaveCoreConcepts={saveCoreConcepts}
                />
              )}

              {tab === 'teaching' && (
                <TeachingEditor
                  coursesTaught={data.coursesTaught}
                  teachingSubjects={data.teachingSubjects}
                  certifications={data.certifications}
                  languages={data.languages}
                  onSaveAll={saveTeachingAll}
                />
              )}

              {tab === 'messages' && (
                <MessagesInbox
                  messages={messages}
                  onToggleRead={handleToggleMessageRead}
                  onDelete={handleDeleteMessage}
                />
              )}

              {tab === 'settings' && (
                <SettingsEditor
                  data={data}
                  isApiMode={isApiMode}
                  publishing={publishing}
                  onSaveSettings={saveSettings}
                  onPublish={handlePublish}
                  onImportSnapshot={handleImportSnapshot}
                  onResetPreview={() => {
                    resetLocalPreview()
                    showToast('success', 'Local Preview reset to default data.')
                  }}
                  onToast={showToast}
                />
              )}
            </>
          )}
        </main>
      </div>

      <ToastBanner toast={toast} onDismiss={() => setToast(null)} />
    </div>
  )
}
