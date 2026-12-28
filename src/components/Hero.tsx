import { motion } from 'framer-motion'
import {
  ArrowDownRight,
  Check,
  Copy,
  Download,
  FileText,
  Github,
  Linkedin,
  MessageCircle,
} from 'lucide-react'
import { usePortfolio } from '../context/PortfolioContext'

interface HeroProps {
  copied: boolean
  onCopyEmail: () => void
}

const EASE = [0.22, 1, 0.36, 1] as const

export function Hero({ copied, onCopyEmail }: HeroProps) {
  const { data } = usePortfolio()
  const { profile, siteSettings } = data

  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] items-center justify-center px-4 pt-24 pb-16 sm:px-6"
    >
      <div className="mx-auto w-full max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: EASE }}
          className="mb-7 inline-flex items-center gap-2.5 rounded-full border border-[var(--border)] bg-[var(--surface)]/80 px-3.5 py-1.5 text-xs font-medium text-[var(--text-secondary)]"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber-400 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-amber-500" />
          </span>
          <span>{profile.availability}</span>
          <span className="text-[var(--text-muted)]">·</span>
          <span className="font-mono-tech text-[11px] text-[var(--text-muted)]">
            {profile.location}
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.52, delay: 0.06, ease: EASE }}
          className="max-w-4xl text-4xl font-bold leading-[1.06] tracking-[-0.035em] text-[var(--text)] sm:text-6xl lg:text-[4.25rem]"
        >
          {profile.heroHeadlinePrefix}{' '}
          <span className="text-amber-500">{profile.heroHeadlineHighlight}</span>
          {profile.heroHeadlineSuffix}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.14, ease: EASE }}
          className="mt-6 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg"
        >
          {profile.heroSubtitle}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.22, ease: EASE }}
          className="mt-9 flex flex-wrap items-center gap-3"
        >
          {siteSettings.sectionVisibility.work && (
            <a
              href="#work"
              className="inline-flex h-11 items-center gap-2 rounded-full bg-[var(--text)] px-6 text-sm font-semibold text-[var(--bg)] transition-transform duration-200 hover:-translate-y-0.5 active:translate-y-0"
            >
              View Selected Work
              <ArrowDownRight className="h-4 w-4" />
            </a>
          )}

          {profile.resumeDownloadUrl && (
            <a
              href={profile.resumeDownloadUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-11 items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-5 text-sm font-medium text-[var(--text)] transition-colors hover:border-[var(--border-hover)]"
            >
              <Download className="h-4 w-4 text-amber-500" />
              <span>Download Resume</span>
            </a>
          )}

          <button
            type="button"
            onClick={onCopyEmail}
            className="inline-flex h-11 items-center gap-2 rounded-full border border-transparent px-4 text-sm font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--border)] hover:bg-[var(--surface)] hover:text-[var(--text)] cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="h-4 w-4 text-amber-500" />
                <span className="text-amber-500">Email copied</span>
              </>
            ) : (
              <>
                <Copy className="h-4 w-4" />
                <span>Copy email</span>
              </>
            )}
          </button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3, ease: EASE }}
          className="mt-14 flex flex-col gap-6 border-t border-[var(--border)] pt-7 sm:flex-row sm:items-center sm:justify-between"
        >
          <div className="grid grid-cols-3 gap-3 sm:gap-10">
            {profile.heroStats.slice(0, 3).map((stat, idx) => (
              <div key={`${stat.label}-${idx}`}>
                <p className="text-base font-bold tracking-tight text-[var(--text)] sm:text-xl whitespace-nowrap">
                  {stat.value}
                </p>
                <p className="font-mono-tech mt-0.5 text-[10px] uppercase tracking-wider text-[var(--text-muted)] sm:text-[11px]">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>

          <div className="flex items-center gap-2">
            {[
              { href: profile.githubUrl, label: 'GitHub profile', icon: Github },
              { href: profile.linkedinUrl, label: 'LinkedIn profile', icon: Linkedin },
              { href: profile.resumeUrl, label: 'View online resume', icon: FileText },
              { href: profile.whatsappUrl, label: 'Message on WhatsApp', icon: MessageCircle },
            ]
              .filter((item) => Boolean(item.href))
              .map(({ href, label, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--text-secondary)] transition-colors hover:border-amber-500/50 hover:text-[var(--text)]"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
