import { useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowUpRight, CheckCircle2, Github, X } from 'lucide-react'
import type { Project } from '../types/portfolio'
import { ProjectPreview } from './ProjectPreview'

interface ProjectModalProps {
  project: Project | null
  onClose: () => void
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKey)
    }
  }, [project, onClose])

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
        >
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="surface-card relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-2xl p-6 sm:p-8 shadow-2xl"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close case study"
              className="absolute top-5 right-5 flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface-elevated)] text-[var(--text-secondary)] transition-colors hover:text-[var(--text)] cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="mb-5 flex flex-wrap items-center gap-2 pr-10">
              <span className="font-mono-tech rounded-full border border-amber-500/30 bg-amber-500/10 px-2.5 py-0.5 text-[11px] font-medium text-amber-500">
                {project.category}
              </span>
              <span className="font-mono-tech text-xs text-[var(--text-muted)]">
                {project.year}
              </span>
            </div>

            <h3
              id="case-study-title"
              className="text-2xl sm:text-3xl font-bold tracking-tight text-[var(--text)]"
            >
              {project.title}
            </h3>
            <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-[var(--text-secondary)]">
              {project.summary}
            </p>

            <div className="mt-5 mx-auto max-w-md">
              <ProjectPreview
                kind={project.previewKind}
                imageUrl={project.imageUrl}
                title={project.title}
              />
            </div>

            <div className="mt-7 grid gap-5 sm:grid-cols-2">
              <div className="rounded-xl border border-[var(--border)] bg-[var(--surface-elevated)]/50 p-4">
                <h4 className="font-mono-tech text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                  The Problem
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {project.problem}
                </p>
              </div>
              <div className="rounded-xl border border-[var(--border)] bg-[var(--surface-elevated)]/50 p-4">
                <h4 className="font-mono-tech text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                  The Approach
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {project.solution}
                </p>
              </div>
            </div>

            <div className="mt-6">
              <h4 className="font-mono-tech text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                Engineering Highlights
              </h4>
              <ul className="mt-3 space-y-2.5">
                {project.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-[var(--text-secondary)]"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-amber-500" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="font-mono-tech rounded-md border border-[var(--border)] bg-[var(--surface-elevated)] px-2.5 py-1 text-[11px] text-[var(--text-secondary)]"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border)] pt-5">
              <div className="flex flex-wrap gap-2.5">
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[var(--text)] px-4 py-2 text-xs font-semibold text-[var(--bg)] transition-opacity hover:opacity-90"
                >
                  <Github className="h-3.5 w-3.5" />
                  View Source
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] px-4 py-2 text-xs font-medium text-[var(--text)] transition-colors hover:border-[var(--border-hover)]"
                  >
                    Live Demo
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
              <span className="font-mono-tech text-[11px] text-[var(--text-muted)]">
                {project.liveUrl ? 'Deployed live on Vercel' : 'Live demo link coming soon'}
              </span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
