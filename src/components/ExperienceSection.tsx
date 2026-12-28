import { motion } from 'framer-motion'
import { Briefcase, GraduationCap } from 'lucide-react'
import { usePortfolio } from '../context/PortfolioContext'

export function ExperienceSection() {
  const { data } = usePortfolio()
  const experiences = data.experiences.filter((e) => e.isPublished !== false)
  const educations = data.educations.filter((e) => e.isPublished !== false)

  return (
    <section
      id="experience"
      className="scroll-mt-24 px-4 py-14 sm:px-6 sm:py-24"
    >
      <div className="mx-auto max-w-5xl">
        <p className="font-mono-tech text-xs uppercase tracking-widest text-amber-500">
          03 / Experience &amp; Education
        </p>
        <h2 className="mt-2.5 text-3xl font-bold tracking-[-0.03em] text-[var(--text)] sm:text-4xl">
          Where I&apos;ve built &amp; taught.
        </h2>

        <div className="relative mt-10 space-y-6 border-l border-[var(--border)] pl-6 sm:pl-8">
          {experiences.map((item, idx) => (
            <motion.div
              key={item.id || `${item.role}-${item.organization}`}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.05 }}
              transition={{
                duration: 0.45,
                delay: Math.min(idx * 0.06, 0.2),
                ease: [0.22, 1, 0.36, 1],
              }}
              className="surface-card relative rounded-2xl p-6"
            >
              <span
                aria-hidden="true"
                className={`absolute top-7 -left-[31px] sm:-left-[39px] flex h-3.5 w-3.5 items-center justify-center rounded-full border-2 border-[var(--bg)] ${
                  idx === 0 ? 'bg-amber-500' : 'bg-[var(--text-muted)]'
                }`}
              />

              <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-lg font-semibold tracking-tight text-[var(--text)]">
                      {item.role}
                    </h3>
                    <span className="font-mono-tech inline-flex items-center gap-1 rounded-full border border-[var(--border)] bg-[var(--surface-elevated)] px-2.5 py-0.5 text-[10px] text-[var(--text-secondary)]">
                      <Briefcase className="h-2.5 w-2.5 text-amber-500" />
                      {item.type}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-[var(--text-secondary)]">
                    {item.department ? `${item.department} · ` : ''}
                    {item.organization} · {item.location}
                  </p>
                </div>

                <span className="font-mono-tech shrink-0 text-xs text-amber-500">
                  {item.period}
                </span>
              </div>

              <ul className="mt-4 space-y-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                {item.bullets.map((bullet, bIdx) => (
                  <li key={`${bIdx}-${bullet.slice(0, 12)}`} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-500/70"
                    />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        <div className="mt-14">
          <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-[var(--text-muted)]">
            <GraduationCap className="h-4 w-4 text-amber-500" />
            <span>Education</span>
          </div>

          <div className="mt-4 grid gap-4 md:grid-cols-2">
            {educations.map((edu, idx) => (
              <motion.div
                key={edu.id || edu.degree}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.05 }}
                transition={{
                  duration: 0.4,
                  delay: Math.min(idx * 0.05, 0.2),
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="surface-card flex flex-col justify-between rounded-2xl p-6"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono-tech text-[11px] text-[var(--text-muted)]">
                      {edu.period}
                    </span>
                    <span className="font-mono-tech rounded-md border border-[var(--border)] bg-[var(--surface-elevated)] px-2 py-0.5 text-[11px] text-amber-500">
                      {edu.detail}
                    </span>
                  </div>
                  <h3 className="mt-2.5 text-base font-semibold leading-snug text-[var(--text)]">
                    {edu.degree}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-[var(--text-secondary)]">
                    {edu.institution}
                  </p>
                  <p className="mt-3 text-xs leading-relaxed text-[var(--text-muted)]">
                    {edu.note}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
