import { useState, type FormEvent } from 'react'
import { motion } from 'framer-motion'
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Linkedin,
  Loader2,
  Mail,
  MessageCircle,
  Send,
} from 'lucide-react'
import { usePortfolio } from '../context/PortfolioContext'
import {
  generateId,
  IS_LOCAL_PREVIEW_ALLOWED,
  loadLocalMessages,
  saveLocalMessages,
} from '../lib/localStore'

interface ContactSectionProps {
  copied: boolean
  onCopyEmail: () => void
}

const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit'
const WEB3FORMS_ACCESS_KEY = '36f3426c-797b-4322-b660-9fc30b6a8c47'

export function ContactSection({ copied, onCopyEmail }: ContactSectionProps) {
  const { data } = usePortfolio()
  const profile = data.profile

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [botcheck, setBotcheck] = useState(false)
  const [error, setError] = useState('')
  const [sending, setSending] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setError('')

    // Silently ignore bots checking hidden honeypot
    if (botcheck) {
      setSubmitted(true)
      return
    }

    if (!name.trim() || !email.trim() || !message.trim()) {
      setError('Please fill out all fields before sending.')
      return
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.')
      return
    }

    setSending(true)
    try {
      const response = await fetch(WEB3FORMS_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          subject: `New Portfolio Message from ${name.trim()}`,
          from_name: 'Sumesh Portfolio',
          name: name.trim(),
          email: email.trim(),
          message: message.trim(),
          botcheck: '',
        }),
      })

      const result = (await response.json()) as {
        success?: boolean
        message?: string
      }

      if (response.ok && result.success) {
        if (IS_LOCAL_PREVIEW_ALLOWED) {
          const existing = loadLocalMessages()
          saveLocalMessages([
            {
              id: generateId('msg'),
              name: name.trim(),
              email: email.trim(),
              message: message.trim(),
              isRead: false,
              createdAt: new Date().toISOString(),
            },
            ...existing,
          ])
        }
        setSubmitted(true)
        setName('')
        setEmail('')
        setMessage('')
        return
      }

      setError(result.message || 'Could not send your message right now.')
    } catch {
      setError(
        `Network error — please try again or email me directly at ${profile.email}.`
      )
    } finally {
      setSending(false)
    }
  }

  return (
    <section
      id="contact"
      className="scroll-mt-24 px-4 py-14 sm:px-6 sm:py-24"
    >
      <div className="mx-auto max-w-5xl">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Direct contact */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <p className="font-mono-tech text-xs uppercase tracking-widest text-amber-500">
              04 / Contact
            </p>
            <h2 className="mt-2.5 text-3xl font-bold tracking-[-0.03em] text-[var(--text)] sm:text-4xl">
              {profile.contactHeading}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
              {profile.contactDescription}
            </p>

            <p className="mt-3 font-mono-tech text-xs text-[var(--text-muted)]">
              Phone: {profile.phone} · {profile.location}
            </p>

            {/* One-click Copy Email card */}
            <button
              type="button"
              onClick={onCopyEmail}
              className="surface-card mt-5 flex w-full items-center justify-between gap-3 rounded-2xl p-4 text-left cursor-pointer group"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-500/10 text-amber-500">
                  <Mail className="h-4 w-4" />
                </div>
                <div className="min-w-0">
                  <p className="font-mono-tech text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                    Direct Email
                  </p>
                  <p className="truncate text-sm font-medium text-[var(--text)]">
                    {profile.email}
                  </p>
                </div>
              </div>
              <span className="shrink-0 rounded-full border border-[var(--border)] px-3 py-1 text-xs font-medium text-[var(--text-secondary)] group-hover:border-amber-500/40 group-hover:text-[var(--text)]">
                {copied ? (
                  <span className="inline-flex items-center gap-1 text-amber-500">
                    <Check className="h-3 w-3" /> Copied
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1">
                    <Copy className="h-3 w-3" /> Copy
                  </span>
                )}
              </span>
            </button>

            <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
              {[
                { label: 'GitHub', href: profile.githubUrl, icon: Github },
                { label: 'LinkedIn', href: profile.linkedinUrl, icon: Linkedin },
                { label: 'WhatsApp', href: profile.whatsappUrl, icon: MessageCircle },
              ]
                .filter((item) => Boolean(item.href))
                .map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  className="surface-card flex items-center justify-between gap-2 rounded-xl px-4 py-3 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text)]"
                >
                  <span className="flex items-center gap-1.5 whitespace-nowrap">
                    <Icon className="h-3.5 w-3.5 shrink-0 text-amber-500" />
                    {label}
                  </span>
                  <ArrowUpRight className="h-3 w-3 shrink-0 opacity-60" />
                </a>
              ))}
            </div>
          </motion.div>

          {/* Contact Form (Web3Forms live) */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="surface-card rounded-2xl p-6 sm:p-8 lg:col-span-7"
          >
            {submitted ? (
              <div className="flex h-full min-h-[280px] flex-col items-center justify-center text-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-amber-500/15 text-amber-500">
                  <Check className="h-6 w-6" />
                </div>
                <h3 className="mt-4 text-xl font-semibold text-[var(--text)]">
                  Message sent successfully
                </h3>
                <p className="mt-2 max-w-sm text-sm text-[var(--text-secondary)]">
                  Thanks for reaching out! Your message has been sent to{' '}
                  <span className="font-medium text-[var(--text)]">
                    {profile.email}
                  </span>
                  . I typically reply within 24 hours.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-6 rounded-full border border-[var(--border)] px-5 py-2 text-xs font-medium text-[var(--text)] transition-colors hover:border-[var(--border-hover)] cursor-pointer"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                {/* Web3Forms hidden spam honeypot */}
                <input
                  type="checkbox"
                  name="botcheck"
                  tabIndex={-1}
                  checked={botcheck}
                  onChange={(e) => setBotcheck(e.target.checked)}
                  className="hidden"
                  aria-hidden="true"
                />

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-medium text-[var(--text-secondary)]"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      disabled={sending}
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Alex Sharma"
                      autoComplete="name"
                      className="mt-2 h-11 w-full rounded-xl border border-[var(--border)] bg-[var(--surface-elevated)]/60 px-3.5 text-sm text-[var(--text)] placeholder:text-[var(--text-muted)] transition-colors focus:border-amber-500 focus:outline-none disabled:opacity-60"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-medium text-[var(--text-secondary)]"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      disabled={sending}
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@company.com"
                      autoComplete="email"
                      className="mt-2 h-11 w-full rounded-xl border border-[var(--border)] bg-[var(--surface-elevated)]/60 px-3.5 text-sm text-[var(--text)] placeholder:text-[var(--text-muted)] transition-colors focus:border-amber-500 focus:outline-none disabled:opacity-60"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-medium text-[var(--text-secondary)]"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    required
                    disabled={sending}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell me about the role, project, or collaboration..."
                    className="mt-2 w-full resize-none rounded-xl border border-[var(--border)] bg-[var(--surface-elevated)]/60 px-3.5 py-3 text-sm text-[var(--text)] placeholder:text-[var(--text-muted)] transition-colors focus:border-amber-500 focus:outline-none disabled:opacity-60"
                  />
                </div>

                {error && (
                  <div
                    role="alert"
                    className="flex items-start gap-2 rounded-xl border border-amber-500/30 bg-amber-500/10 px-3.5 py-2.5 text-xs text-amber-500"
                  >
                    <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                    <span>{error}</span>
                  </div>
                )}

                <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                  <button
                    type="submit"
                    disabled={sending}
                    className="inline-flex h-11 items-center gap-2 rounded-full bg-[var(--text)] px-6 text-sm font-semibold text-[var(--bg)] transition-transform duration-200 hover:-translate-y-0.5 disabled:opacity-65 disabled:hover:translate-y-0 cursor-pointer"
                  >
                    {sending ? (
                      <>
                        <Loader2 className="h-3.5 w-3.5 animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send className="h-3.5 w-3.5" />
                        Send Message
                      </>
                    )}
                  </button>
                  <span className="font-mono-tech text-[11px] text-[var(--text-muted)]">
                    {profile.contactResponseNote}
                  </span>
                </div>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
