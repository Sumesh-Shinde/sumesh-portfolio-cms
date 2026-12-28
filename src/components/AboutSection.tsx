import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Award, BookOpen, Clock, Globe, Layers, MapPin, Sparkles } from 'lucide-react'
import { usePortfolio } from '../context/PortfolioContext'

function useLocalTime() {
  const format = () =>
    new Intl.DateTimeFormat('en-IN', {
      timeZone: 'Asia/Kolkata',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: true,
    }).format(new Date())

  const [time, setTime] = useState(format)
  useEffect(() => {
    const id = setInterval(() => setTime(format()), 1000)
    return () => clearInterval(id)
  }, [])
  return time
}

export function AboutSection() {
  const localTime = useLocalTime()
  const { data } = usePortfolio()
  const {
    profile,
    skillGroups,
    coreConcepts,
    coursesTaught,
    teachingSubjects,
    certifications,
    languages,
  } = data

  return (
    <section id="about" className="scroll-mt-24 px-4 py-14 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-5xl">
        <p className="font-mono-tech text-xs uppercase tracking-widest text-amber-500">
          02 / About &amp; Stack
        </p>
        <h2 className="mt-2.5 text-3xl font-bold tracking-[-0.03em] text-[var(--text)] sm:text-4xl">
          Engineer by craft. Educator by instinct.
        </h2>

        {/* Bento Grid */}
        <div className="mt-10 grid gap-4 md:grid-cols-6">
          {/* Bio Card */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="surface-card rounded-2xl p-6 sm:p-7 md:col-span-4"
          >
            <div className="flex items-center gap-2 text-xs font-medium text-[var(--text-muted)]">
              <Sparkles className="h-3.5 w-3.5 text-amber-500" />
              <span>Profile</span>
            </div>
            <p className="mt-4 text-base leading-relaxed text-[var(--text)] sm:text-[17px]">
              {profile.bio}
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {profile.currentFocus.map((focus) => (
                <span
                  key={focus}
                  className="inline-flex items-center rounded-full border border-[var(--border)] bg-[var(--surface-elevated)]/70 px-3 py-1 text-xs text-[var(--text-secondary)]"
                >
                  {focus}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Live Location / Time Card */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.45, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
            className="surface-card flex flex-col justify-between rounded-2xl p-6 md:col-span-2"
          >
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--text-muted)]">
                <MapPin className="h-3.5 w-3.5 text-amber-500" />
                Based in
              </span>
              <Clock className="h-3.5 w-3.5 text-[var(--text-muted)]" />
            </div>

            <div className="mt-8">
              <p className="text-xl font-bold tracking-tight text-[var(--text)]">
                {profile.location}
              </p>
              <p className="font-mono-tech mt-1 text-lg text-amber-500 tabular-nums">
                {localTime}
              </p>
              <p className="font-mono-tech mt-0.5 text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                IST · UTC+5:30
              </p>
            </div>
          </motion.div>

          {/* Tech Stack Card */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="surface-card rounded-2xl p-6 sm:p-7 md:col-span-6"
          >
            <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-2 text-xs font-medium text-[var(--text-muted)]">
                <Layers className="h-3.5 w-3.5 text-amber-500" />
                <span>Technical Stack</span>
              </div>
              <span className="font-mono-tech text-[11px] text-[var(--text-muted)]">
                Java Full-Stack + MERN · no fake percentage bars
              </span>
            </div>

            <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {skillGroups.map((group) => (
                <div key={group.id || group.label} className="space-y-3">
                  <div>
                    <h3 className="text-sm font-semibold text-[var(--text)]">
                      {group.label}
                    </h3>
                    <p className="text-xs text-[var(--text-muted)]">
                      {group.description}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {group.skills.map((skill) => (
                      <span
                        key={skill}
                        className="font-mono-tech rounded-md border border-[var(--border)] bg-[var(--surface-elevated)]/70 px-2.5 py-1 text-[11px] text-[var(--text-secondary)] transition-colors hover:border-amber-500/40 hover:text-[var(--text)]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Core CS Concepts strip */}
            <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-[var(--border)] pt-5">
              <span className="font-mono-tech mr-1 text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                Core CS:
              </span>
              {coreConcepts.map((concept) => (
                <span
                  key={concept}
                  className="rounded-full border border-amber-500/25 bg-amber-500/[0.07] px-2.5 py-0.5 text-[11px] text-amber-500"
                >
                  {concept}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Courses Taught */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.45, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="surface-card rounded-2xl p-6 sm:p-7 md:col-span-4"
          >
            <div className="flex items-center gap-2 text-xs font-medium text-[var(--text-muted)]">
              <BookOpen className="h-3.5 w-3.5 text-amber-500" />
              <span>Courses Taught</span>
            </div>

            <div className="mt-5 grid gap-3.5 sm:grid-cols-3">
              {coursesTaught.map((course) => (
                <div
                  key={course.id || course.code}
                  className="rounded-xl border border-[var(--border)] bg-[var(--surface-elevated)]/40 p-4"
                >
                  <span className="font-mono-tech inline-block rounded bg-amber-500/15 px-2 py-0.5 text-[10px] font-medium text-amber-500">
                    {course.code}
                  </span>
                  <h3 className="mt-2.5 text-sm font-semibold text-[var(--text)]">
                    {course.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                    {course.summary}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Compact Teachable Subjects Pill Cloud */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.45, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="surface-card rounded-2xl p-6 md:col-span-2"
          >
            <h3 className="text-xs font-medium text-[var(--text-muted)]">
              Core CS &amp; Subjects
            </h3>
            <div className="mt-4 flex flex-wrap gap-1.5">
              {teachingSubjects.map((subject) => (
                <span
                  key={subject}
                  className="rounded-full border border-[var(--border)] bg-[var(--surface-elevated)]/60 px-2.5 py-1 text-[11px] text-[var(--text-secondary)]"
                >
                  {subject}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Certifications */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.45, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="surface-card rounded-2xl p-6 md:col-span-3"
          >
            <div className="flex items-center gap-2 text-xs font-medium text-[var(--text-muted)]">
              <Award className="h-3.5 w-3.5 text-amber-500" />
              <span>Certifications</span>
            </div>
            <ul className="mt-4 space-y-2.5">
              {certifications.map((cert) => (
                <li
                  key={cert}
                  className="flex items-start gap-2.5 text-sm text-[var(--text-secondary)]"
                >
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-500"
                  />
                  <span>{cert}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Languages */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.45, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="surface-card rounded-2xl p-6 md:col-span-3"
          >
            <div className="flex items-center gap-2 text-xs font-medium text-[var(--text-muted)]">
              <Globe className="h-3.5 w-3.5 text-amber-500" />
              <span>Languages</span>
            </div>
            <div className="mt-4 grid grid-cols-3 gap-2.5">
              {languages.map((lang) => (
                <div
                  key={lang.id || lang.name}
                  className="rounded-xl border border-[var(--border)] bg-[var(--surface-elevated)]/40 p-3"
                >
                  <p className="text-sm font-semibold text-[var(--text)]">
                    {lang.name}
                  </p>
                  <p className="mt-0.5 text-[11px] text-[var(--text-muted)]">
                    {lang.level}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
