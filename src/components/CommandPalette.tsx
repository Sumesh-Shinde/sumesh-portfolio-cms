import { useEffect, useMemo, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ArrowRight,
  Copy,
  Download,
  ExternalLink,
  FolderGit2,
  Mail,
  Moon,
  Search,
  Sun,
  User,
} from 'lucide-react'
import { usePortfolio } from '../context/PortfolioContext'
import type { Project } from '../types/portfolio'

interface CommandPaletteProps {
  open: boolean
  isDark: boolean
  onClose: () => void
  onToggleTheme: () => void
  onCopyEmail: () => void
  onSelectProject: (project: Project) => void
}

interface CommandItem {
  id: string
  group: string
  label: string
  hint?: string
  icon: React.ReactNode
  action: () => void
}

export function CommandPalette({
  open,
  isDark,
  onClose,
  onToggleTheme,
  onCopyEmail,
  onSelectProject,
}: CommandPaletteProps) {
  const { data } = usePortfolio()
  const { profile, projects, siteSettings } = data
  const publishedProjects = projects.filter((p) => p.isPublished !== false)

  const [query, setQuery] = useState('')
  const [activeIndex, setActiveIndex] = useState(0)
  const inputRef = useRef<HTMLInputElement>(null)

  const commands = useMemo<CommandItem[]>(() => {
    const goTo = (id: string) => {
      onClose()
      const el = document.getElementById(id)
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }

    const vis = siteSettings.sectionVisibility
    return [
      ...(vis.work
        ? [
            {
              id: 'nav-work',
              group: 'Navigation',
              label: 'Jump to Selected Work',
              hint: '#work',
              icon: <ArrowRight className="h-4 w-4" />,
              action: () => goTo('work'),
            },
          ]
        : []),
      ...(vis.about
        ? [
            {
              id: 'nav-about',
              group: 'Navigation',
              label: 'Jump to About & Stack',
              hint: '#about',
              icon: <User className="h-4 w-4" />,
              action: () => goTo('about'),
            },
          ]
        : []),
      ...(vis.experience
        ? [
            {
              id: 'nav-experience',
              group: 'Navigation',
              label: 'Jump to Experience & Education',
              hint: '#experience',
              icon: <ArrowRight className="h-4 w-4" />,
              action: () => goTo('experience'),
            },
          ]
        : []),
      ...(vis.contact
        ? [
            {
              id: 'nav-contact',
              group: 'Navigation',
              label: 'Jump to Contact',
              hint: '#contact',
              icon: <Mail className="h-4 w-4" />,
              action: () => goTo('contact'),
            },
          ]
        : []),
      ...publishedProjects.map((project) => ({
        id: `project-${project.id}`,
        group: 'Case Studies',
        label: project.title,
        hint: project.category,
        icon: <FolderGit2 className="h-4 w-4" />,
        action: () => {
          onClose()
          onSelectProject(project)
        },
      })),
      {
        id: 'act-email',
        group: 'Actions',
        label: 'Copy email address',
        hint: profile.email,
        icon: <Copy className="h-4 w-4" />,
        action: () => {
          onCopyEmail()
          onClose()
        },
      },
      ...(profile.resumeDownloadUrl
        ? [
            {
              id: 'act-resume',
              group: 'Actions',
              label: 'Download resume (PDF)',
              icon: <Download className="h-4 w-4" />,
              action: () => {
                window.open(profile.resumeDownloadUrl, '_blank', 'noopener,noreferrer')
                onClose()
              },
            },
          ]
        : []),
      {
        id: 'act-theme',
        group: 'Actions',
        label: isDark ? 'Switch to light mode' : 'Switch to dark mode',
        icon: isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />,
        action: () => {
          onToggleTheme()
          onClose()
        },
      },
      ...(profile.githubUrl
        ? [
            {
              id: 'ext-github',
              group: 'Links',
              label: 'Open GitHub',
              icon: <ExternalLink className="h-4 w-4" />,
              action: () => {
                window.open(profile.githubUrl, '_blank', 'noopener,noreferrer')
                onClose()
              },
            },
          ]
        : []),
      ...(profile.linkedinUrl
        ? [
            {
              id: 'ext-linkedin',
              group: 'Links',
              label: 'Open LinkedIn',
              icon: <ExternalLink className="h-4 w-4" />,
              action: () => {
                window.open(profile.linkedinUrl, '_blank', 'noopener,noreferrer')
                onClose()
              },
            },
          ]
        : []),
    ]
  }, [isDark, onClose, onCopyEmail, onSelectProject, onToggleTheme, profile, publishedProjects, siteSettings])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return commands
    return commands.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q) ||
        item.hint?.toLowerCase().includes(q)
    )
  }, [commands, query])

  useEffect(() => {
    if (open) {
      setQuery('')
      setActiveIndex(0)
      requestAnimationFrame(() => inputRef.current?.focus())
    }
  }, [open])

  useEffect(() => {
    setActiveIndex(0)
  }, [query])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        onClose()
      } else if (e.key === 'ArrowDown') {
        e.preventDefault()
        setActiveIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0))
      } else if (e.key === 'ArrowUp') {
        e.preventDefault()
        setActiveIndex((prev) =>
          filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
        )
      } else if (e.key === 'Enter' && filtered[activeIndex]) {
        e.preventDefault()
        filtered[activeIndex].action()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, filtered, activeIndex, onClose])

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-start justify-center bg-black/65 px-4 pt-[14vh] backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="Command palette"
        >
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="surface-card w-full max-w-lg overflow-hidden rounded-2xl shadow-2xl"
          >
            <div className="flex items-center gap-3 border-b border-[var(--border)] px-4 py-3.5">
              <Search className="h-4 w-4 text-[var(--text-muted)]" />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Type a command or search projects..."
                className="w-full bg-transparent text-sm text-[var(--text)] placeholder:text-[var(--text-muted)] focus:outline-none"
              />
              <kbd className="font-mono-tech rounded border border-[var(--border)] px-1.5 py-0.5 text-[10px] text-[var(--text-muted)]">
                ESC
              </kbd>
            </div>

            <div className="max-h-80 overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <p className="px-3 py-8 text-center text-sm text-[var(--text-muted)]">
                  No matching commands for “{query}”.
                </p>
              ) : (
                filtered.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    onMouseEnter={() => setActiveIndex(idx)}
                    onClick={item.action}
                    className={`flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left text-sm transition-colors cursor-pointer ${
                      idx === activeIndex
                        ? 'bg-[var(--surface-elevated)] text-[var(--text)]'
                        : 'text-[var(--text-secondary)]'
                    }`}
                  >
                    <span className="flex items-center gap-3">
                      <span
                        className={
                          idx === activeIndex
                            ? 'text-amber-500'
                            : 'text-[var(--text-muted)]'
                        }
                      >
                        {item.icon}
                      </span>
                      <span className="font-medium">{item.label}</span>
                    </span>
                    {item.hint && (
                      <span className="font-mono-tech hidden sm:inline truncate max-w-[160px] text-[10px] text-[var(--text-muted)]">
                        {item.hint}
                      </span>
                    )}
                  </button>
                ))
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
