import { Command } from 'lucide-react'
import { usePortfolio } from '../context/PortfolioContext'

interface FooterProps {
  onOpenCommand: () => void
}

function getShortcutLabel(): string {
  if (typeof navigator === 'undefined') return 'Ctrl+K'
  return /Mac|iPhone|iPad|iPod/i.test(navigator.platform) ? '⌘K' : 'Ctrl+K'
}

export function Footer({ onOpenCommand }: FooterProps) {
  const { data } = usePortfolio()
  const shortcutLabel = getShortcutLabel()

  return (
    <footer className="border-t border-[var(--border)] px-4 py-10 sm:px-6">
      <div className="mx-auto flex max-w-5xl flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-sm font-semibold text-[var(--text)]">
            {data.profile.name}
          </p>
          <p className="mt-0.5 text-xs text-[var(--text-muted)]">
            © {new Date().getFullYear()} · Built with React, TypeScript,
            Tailwind CSS &amp; Framer Motion
          </p>
        </div>

        <button
          type="button"
          onClick={onOpenCommand}
          className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3.5 py-1.5 text-xs text-[var(--text-secondary)] transition-colors hover:border-[var(--border-hover)] hover:text-[var(--text)] cursor-pointer"
        >
          <Command className="h-3.5 w-3.5 text-amber-500" />
          <span>Press</span>
          <kbd className="font-mono-tech rounded border border-[var(--border)] px-1.5 py-0.5 text-[10px]">
            {shortcutLabel}
          </kbd>
          <span>for commands</span>
        </button>
      </div>
    </footer>
  )
}
