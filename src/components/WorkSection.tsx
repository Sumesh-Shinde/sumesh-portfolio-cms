import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowUpRight, Github } from 'lucide-react'
import { usePortfolio } from '../context/PortfolioContext'
import type { Project, ProjectCategory } from '../types/portfolio'
import { ProjectPreview } from './ProjectPreview'

interface WorkSectionProps {
  onSelectProject: (project: Project) => void
}

const CATEGORIES: ProjectCategory[] = ['All', 'Full Stack', 'Frontend & UI']

export function WorkSection({ onSelectProject }: WorkSectionProps) {
  const { data } = usePortfolio()
  const [filter, setFilter] = useState<ProjectCategory>('All')

  const publishedProjects = data.projects.filter((p) => p.isPublished !== false)

  const filtered =
    filter === 'All'
      ? publishedProjects
      : publishedProjects.filter((project) => project.category === filter)

  return (
    <section id="work" className="scroll-mt-24 px-4 py-14 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-5xl">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono-tech text-xs uppercase tracking-widest text-amber-500">
              01 / Selected Work
            </p>
            <h2 className="mt-2.5 text-3xl font-bold tracking-[-0.03em] text-[var(--text)] sm:text-4xl">
              Projects built for clarity &amp; scale.
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
              Click any card to inspect the problem, architectural approach, and
              engineering highlights behind each build.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="inline-flex w-fit items-center gap-1 rounded-full border border-[var(--border)] bg-[var(--surface)] p-1"
          >
            {CATEGORIES.map((category) => {
              const active = filter === category
              return (
                <button
                  key={category}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => setFilter(category)}
                  className={`relative rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                    active
                      ? 'text-[var(--text)]'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text)]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="work-filter-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-[var(--surface-elevated)] border border-[var(--border)]"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              )
            })}
          </div>
        </div>

        <motion.div layout className="mt-10 grid gap-6 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, index) => (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{
                  duration: 0.35,
                  delay: Math.min(index * 0.05, 0.2),
                  ease: [0.22, 1, 0.36, 1],
                }}
                onClick={() => onSelectProject(project)}
                className="surface-card group flex flex-col rounded-2xl p-4 sm:p-5 cursor-pointer hover:-translate-y-1"
              >
                <div className="transition-transform duration-300 group-hover:scale-[1.015]">
                  <ProjectPreview
                    kind={project.previewKind}
                    imageUrl={project.imageUrl}
                    title={project.title}
                  />
                </div>

                <div className="mt-5 flex items-center justify-between gap-3">
                  <span className="font-mono-tech text-[11px] uppercase tracking-wider text-amber-500">
                    {project.category}
                  </span>
                  <span className="font-mono-tech text-[11px] text-[var(--text-muted)]">
                    {project.year}
                  </span>
                </div>

                <h3 className="mt-1.5 text-lg font-semibold tracking-tight text-[var(--text)] transition-colors group-hover:text-amber-500 sm:text-xl">
                  {project.title}
                </h3>

                <p className="mt-2 flex-1 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {project.summary}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="font-mono-tech rounded-md border border-[var(--border)] bg-[var(--surface-elevated)]/70 px-2 py-0.5 text-[11px] text-[var(--text-secondary)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border)] pt-4">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--text)]">
                    Read Case Study
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>

                  <div className="flex items-center gap-2">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        aria-label={`Open live demo for ${project.title}`}
                        className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/35 bg-amber-500/10 px-3 py-1 text-xs font-medium text-amber-500 transition-colors hover:bg-amber-500/20"
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
                        Live
                      </a>
                    )}

                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        aria-label={`${project.title} GitHub repository`}
                        className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] px-3 py-1 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--border-hover)] hover:text-[var(--text)]"
                      >
                        <Github className="h-3.5 w-3.5" />
                        Source
                      </a>
                    )}
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}
