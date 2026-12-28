import { useState, type FormEvent } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import {
  AlertCircle,
  ArrowLeft,
  Loader2,
  Lock,
  Moon,
  Server,
  Sparkles,
  Sun,
} from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { usePortfolio } from '../context/PortfolioContext'
import { BTN_PRIMARY, BTN_SECONDARY, Field, INPUT_CLS } from '../components/admin/AdminUI'

interface AdminLoginPageProps {
  isDark: boolean
  onToggleTheme: () => void
}

export function AdminLoginPage({ isDark, onToggleTheme }: AdminLoginPageProps) {
  const {
    isAuthenticated,
    loading,
    apiConfigured,
    canUseLocalPreview,
    login,
    enterLocalPreview,
  } = useAuth()
  const { data } = usePortfolio()
  const navigate = useNavigate()

  const [email, setEmail] = useState(data.profile.email)
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  if (!loading && isAuthenticated) {
    return <Navigate to="/admin" replace />
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setError('')
    setSubmitting(true)
    try {
      await login(email.trim(), password)
      navigate('/admin', { replace: true })
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Could not connect to Spring Boot backend. If Render is waking up, wait 20–40 seconds and try again.'
      )
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center px-4 py-12">
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-20 bg-dot-grid [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_80%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-1/2 -z-10 h-[420px] w-[720px] -translate-x-1/2 rounded-full blur-3xl"
        style={{
          background:
            'radial-gradient(ellipse at center, var(--spotlight), transparent 68%)',
        }}
      />

      <div className="mb-6 flex w-full max-w-md items-center justify-between">
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--text)]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Portfolio
        </Link>
        <button
          type="button"
          onClick={onToggleTheme}
          aria-label="Toggle theme"
          className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--text-secondary)] hover:text-[var(--text)] cursor-pointer"
        >
          {isDark ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
        </button>
      </div>

      <div className="surface-card w-full max-w-md rounded-2xl p-7 sm:p-8 shadow-2xl">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500/15 text-amber-500">
            <Lock className="h-5 w-5" />
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight text-[var(--text)]">
              Admin Sign In
            </h1>
            <p className="font-mono-tech text-[11px] text-[var(--text-muted)]">
              {data.profile.name} · Portfolio CMS
            </p>
          </div>
        </div>

        <div className="mt-5 flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface-elevated)]/60 px-3 py-2 text-[11px] text-[var(--text-secondary)]">
          <Server className="h-3.5 w-3.5 shrink-0 text-amber-500" />
          <span>
            {apiConfigured
              ? 'Connected to Spring Boot API (wakes backend only on login).'
              : 'No VITE_API_BASE_URL set yet — configure backend/.env or preview locally in dev.'}
          </span>
        </div>

        {apiConfigured ? (
          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <Field label="Admin Email">
              <input
                type="email"
                required
                autoComplete="email"
                className={INPUT_CLS}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </Field>
            <Field label="Password">
              <input
                type="password"
                required
                autoComplete="current-password"
                className={INPUT_CLS}
                placeholder="Enter admin password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </Field>

            {error && (
              <div
                role="alert"
                className="flex items-start gap-2 rounded-xl border border-red-500/30 bg-red-500/10 px-3.5 py-2.5 text-xs text-red-400"
              >
                <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={submitting}
              className={`${BTN_PRIMARY} w-full h-11 text-sm`}
            >
              {submitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Signing in (waking backend if asleep)...
                </>
              ) : (
                'Sign In to Admin'
              )}
            </button>
          </form>
        ) : (
          <div className="mt-6 space-y-4">
            <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
              The Spring Boot 3 + TiDB backend is scaffolded inside{' '}
              <code className="font-mono-tech rounded bg-[var(--surface-elevated)] px-1.5 py-0.5 text-[11px] text-amber-500">
                backend/
              </code>
              . Once deployed on Render or Oracle Cloud, set{' '}
              <code className="font-mono-tech rounded bg-[var(--surface-elevated)] px-1.5 py-0.5 text-[11px]">
                VITE_API_BASE_URL
              </code>{' '}
              in Vercel / <code className="font-mono-tech">.env.local</code>.
            </p>

            {canUseLocalPreview && (
              <button
                type="button"
                onClick={() => {
                  enterLocalPreview()
                  navigate('/admin', { replace: true })
                }}
                className={`${BTN_PRIMARY} w-full h-11 text-sm`}
              >
                <Sparkles className="h-4 w-4" />
                Open Local Preview Mode (Dev Only)
              </button>
            )}

            <Link to="/" className={`${BTN_SECONDARY} w-full`}>
              Return to Public Portfolio
            </Link>
          </div>
        )}
      </div>
    </div>
  )
}
