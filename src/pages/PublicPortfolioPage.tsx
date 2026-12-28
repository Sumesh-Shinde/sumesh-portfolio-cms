import { useCallback, useEffect, useState } from 'react'
import { usePortfolio } from '../context/PortfolioContext'
import type { Project } from '../types/portfolio'
import { Navbar } from '../components/Navbar'
import { Hero } from '../components/Hero'
import { WorkSection } from '../components/WorkSection'
import { AboutSection } from '../components/AboutSection'
import { ExperienceSection } from '../components/ExperienceSection'
import { ContactSection } from '../components/ContactSection'
import { Footer } from '../components/Footer'
import { ProjectModal } from '../components/ProjectModal'
import { CommandPalette } from '../components/CommandPalette'

interface PublicPortfolioPageProps {
  isDark: boolean
  onToggleTheme: () => void
}

export function PublicPortfolioPage({
  isDark,
  onToggleTheme,
}: PublicPortfolioPageProps) {
  const { data } = usePortfolio()
  const vis = data.siteSettings.sectionVisibility

  const [activeSection, setActiveSection] = useState('')
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)
  const [commandOpen, setCommandOpen] = useState(false)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setCommandOpen((prev) => !prev)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  useEffect(() => {
    const sectionIds = [
      vis.work ? 'work' : null,
      vis.about ? 'about' : null,
      vis.experience ? 'experience' : null,
      vis.contact ? 'contact' : null,
    ].filter(Boolean) as string[]

    const updateActive = () => {
      const scrollY = window.scrollY
      if (scrollY < 260 || sectionIds.length === 0) {
        setActiveSection('')
        return
      }
      if (
        vis.contact &&
        window.innerHeight + scrollY >=
          document.documentElement.scrollHeight - 64
      ) {
        setActiveSection('contact')
        return
      }

      const probe = scrollY + window.innerHeight * 0.35
      let current = sectionIds[0]
      for (const id of sectionIds) {
        const el = document.getElementById(id)
        if (el && el.offsetTop <= probe) {
          current = id
        }
      }
      setActiveSection(current)
    }

    updateActive()
    window.addEventListener('scroll', updateActive, { passive: true })
    window.addEventListener('resize', updateActive, { passive: true })
    return () => {
      window.removeEventListener('scroll', updateActive)
      window.removeEventListener('resize', updateActive)
    }
  }, [vis.work, vis.about, vis.experience, vis.contact])

  const handleCopyEmail = useCallback(() => {
    navigator.clipboard?.writeText(data.profile.email).catch(() => {})
    setCopied(true)
    window.setTimeout(() => setCopied(false), 2200)
  }, [data.profile.email])

  return (
    <div className="relative min-h-screen overflow-x-clip">
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-20 bg-dot-grid [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_80%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-1/2 -z-10 h-[560px] w-[960px] -translate-x-1/2 rounded-full blur-3xl"
        style={{
          background:
            'radial-gradient(ellipse at center, var(--spotlight), transparent 68%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10 grain-overlay"
      />

      <Navbar
        activeSection={activeSection}
        isDark={isDark}
        onToggleTheme={onToggleTheme}
        onOpenCommand={() => setCommandOpen(true)}
      />

      <main>
        <Hero copied={copied} onCopyEmail={handleCopyEmail} />
        {vis.work && <WorkSection onSelectProject={setSelectedProject} />}
        {vis.about && <AboutSection />}
        {vis.experience && <ExperienceSection />}
        {vis.contact && (
          <ContactSection copied={copied} onCopyEmail={handleCopyEmail} />
        )}
      </main>

      <Footer onOpenCommand={() => setCommandOpen(true)} />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      <CommandPalette
        open={commandOpen}
        isDark={isDark}
        onClose={() => setCommandOpen(false)}
        onToggleTheme={onToggleTheme}
        onCopyEmail={handleCopyEmail}
        onSelectProject={setSelectedProject}
      />
    </div>
  )
}
