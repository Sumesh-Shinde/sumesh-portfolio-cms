import { useEffect, useState } from 'react'
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion'
import { Command, Menu, Moon, Sun, X } from 'lucide-react'
import { usePortfolio } from '../context/PortfolioContext'

interface NavbarProps {
  activeSection: string
  isDark: boolean
  onToggleTheme: () => void
  onOpenCommand: () => void
}

function getShortcutLabel(): string {
  if (typeof navigator === 'undefined') return 'Ctrl+K'
  return /Mac|iPhone|iPad|iPod/i.test(navigator.platform) ? '⌘K' : 'Ctrl+K'
}

export function Navbar({
  activeSection,
  isDark,
  onToggleTheme,
  onOpenCommand,
}: NavbarProps) {
  const { data } = usePortfolio()
  const { profile, siteSettings } = data
  const vis = siteSettings.sectionVisibility

  const navItems = [
    vis.work ? { id: 'work', label: 'Work' } : null,
    vis.about ? { id: 'about', label: 'About' } : null,
    vis.experience ? { id: 'experience', label: 'Experience' } : null,
    vis.contact ? { id: 'contact', label: 'Contact' } : null,
  ].filter(Boolean) as { id: string; label: string }[]

  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const shortcutLabel = getShortcutLabel()

  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 34,
    restDelta: 0.001,
  })

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollTo = (id: string) => {
    setMobileOpen(false)
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <>
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 z-50 h-[2px] origin-left bg-amber-500/90 pointer-events-none"
      />

      <header className="fixed top-0 left-0 right-0 z-40 px-4 pt-4 sm:px-6">
        <div
          className={`mx-auto flex h-14 max-w-5xl items-center justify-between rounded-full px-4 sm:px-5 transition-all duration-300 ${
            scrolled ? 'glass-nav shadow-lg shadow-black/10' : 'border border-transparent'
          }`}
        >
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault()
              window.scrollTo({ top: 0, behavior: 'smooth' })
            }}
            aria-label={`${profile.name} — Back to top`}
            className="flex items-center gap-2.5 group"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--surface)] text-xs font-bold tracking-tight transition-colors group-hover:border-amber-500/50">
              {profile.initials}
              <span className="ml-[1px] h-1.5 w-1.5 rounded-full bg-amber-500" />
            </span>
            <span className="text-sm font-semibold tracking-tight text-[var(--text)]">
              {profile.name}
            </span>
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-1 rounded-full border border-[var(--border)] bg-[var(--surface)]/70 p-1"
          >
            {navItems.map((item) => {
              const active = activeSection === item.id
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollTo(item.id)}
                  className={`relative rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                    active
                      ? 'text-[var(--text)]'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text)]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      className="absolute inset-0 rounded-full bg-[var(--surface-elevated)] border border-[var(--border)]"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </button>
              )
            })}
          </nav>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={onOpenCommand}
              aria-label="Open command palette"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--surface)]/80 px-3 py-1.5 text-xs text-[var(--text-secondary)] transition-colors hover:border-[var(--border-hover)] hover:text-[var(--text)] cursor-pointer"
            >
              <Command className="h-3.5 w-3.5" />
              <span className="font-mono-tech text-[11px]">{shortcutLabel}</span>
            </button>

            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
              className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)]/80 text-[var(--text-secondary)] transition-colors hover:border-[var(--border-hover)] hover:text-[var(--text)] cursor-pointer"
            >
              {isDark ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
              className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)]/80 text-[var(--text)] md:hidden cursor-pointer"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {mobileOpen && (
            <motion.nav
              initial={{ opacity: 0, y: -8, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
              aria-label="Mobile navigation"
              className="glass-nav mx-auto mt-2 max-w-5xl rounded-2xl p-3 md:hidden shadow-xl"
            >
              <div className="flex flex-col gap-1">
                {navItems.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => scrollTo(item.id)}
                    className={`flex items-center justify-between rounded-xl px-4 py-2.5 text-left text-sm font-medium transition-colors ${
                      activeSection === item.id
                        ? 'bg-[var(--surface-elevated)] text-[var(--text)]'
                        : 'text-[var(--text-secondary)] hover:bg-[var(--surface-elevated)]/60 hover:text-[var(--text)]'
                    }`}
                  >
                    {item.label}
                    {activeSection === item.id && (
                      <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
                    )}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false)
                    onOpenCommand()
                  }}
                  className="mt-1 flex items-center justify-between rounded-xl border border-[var(--border)] px-4 py-2.5 text-sm text-[var(--text-secondary)]"
                >
                  <span>Command Palette</span>
                  <span className="font-mono-tech text-[11px]">{shortcutLabel}</span>
                </button>
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>
    </>
  )
}
