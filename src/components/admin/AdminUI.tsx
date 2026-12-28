import { useState, type ReactNode } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  AlertCircle,
  ArrowDown,
  ArrowUp,
  CheckCircle2,
  Plus,
  Trash2,
  X,
} from 'lucide-react'

export const INPUT_CLS =
  'mt-1.5 w-full rounded-xl border border-[var(--border)] bg-[var(--surface-elevated)]/60 px-3.5 py-2.5 text-sm text-[var(--text)] placeholder:text-[var(--text-muted)] transition-colors focus:border-amber-500 focus:outline-none disabled:opacity-60'

export const BTN_PRIMARY =
  'inline-flex h-10 items-center justify-center gap-2 rounded-full bg-amber-500 px-5 text-xs font-semibold text-zinc-950 transition-all hover:bg-amber-400 disabled:opacity-60 cursor-pointer'

export const BTN_SECONDARY =
  'inline-flex h-10 items-center justify-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 text-xs font-medium text-[var(--text)] transition-colors hover:border-[var(--border-hover)] disabled:opacity-60 cursor-pointer'

export const BTN_DANGER =
  'inline-flex h-9 items-center justify-center gap-1.5 rounded-full border border-red-500/30 bg-red-500/10 px-3.5 text-xs font-medium text-red-400 transition-colors hover:bg-red-500/20 disabled:opacity-60 cursor-pointer'

export function Field({
  label,
  hint,
  children,
}: {
  label: string
  hint?: string
  children: ReactNode
}) {
  return (
    <label className="block">
      <div className="flex items-baseline justify-between gap-2">
        <span className="text-xs font-medium text-[var(--text-secondary)]">
          {label}
        </span>
        {hint && (
          <span className="font-mono-tech text-[10px] text-[var(--text-muted)]">
            {hint}
          </span>
        )}
      </div>
      {children}
    </label>
  )
}

export function ToggleSwitch({
  checked,
  onChange,
  label,
}: {
  checked: boolean
  onChange: (next: boolean) => void
  label: string
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className="inline-flex items-center gap-2.5 cursor-pointer"
    >
      <span
        className={`relative inline-flex h-5 w-9 shrink-0 items-center rounded-full border transition-colors ${
          checked
            ? 'border-amber-500 bg-amber-500'
            : 'border-[var(--border-hover)] bg-[var(--surface-elevated)]'
        }`}
      >
        <span
          className={`h-3.5 w-3.5 rounded-full bg-white shadow transition-transform ${
            checked ? 'translate-x-4' : 'translate-x-0.5'
          }`}
        />
      </span>
      <span className="text-xs font-medium text-[var(--text-secondary)]">
        {label}
      </span>
    </button>
  )
}

export function ReorderButtons({
  index,
  total,
  onMove,
}: {
  index: number
  total: number
  onMove: (from: number, to: number) => void
}) {
  return (
    <div className="flex items-center gap-1">
      <button
        type="button"
        disabled={index === 0}
        onClick={() => onMove(index, index - 1)}
        aria-label="Move up"
        title="Move up"
        className="flex h-7 w-7 items-center justify-center rounded-lg border border-[var(--border)] text-[var(--text-secondary)] transition-colors hover:border-[var(--border-hover)] hover:text-[var(--text)] disabled:opacity-30 cursor-pointer disabled:cursor-not-allowed"
      >
        <ArrowUp className="h-3.5 w-3.5" />
      </button>
      <button
        type="button"
        disabled={index === total - 1}
        onClick={() => onMove(index, index + 1)}
        aria-label="Move down"
        title="Move down"
        className="flex h-7 w-7 items-center justify-center rounded-lg border border-[var(--border)] text-[var(--text-secondary)] transition-colors hover:border-[var(--border-hover)] hover:text-[var(--text)] disabled:opacity-30 cursor-pointer disabled:cursor-not-allowed"
      >
        <ArrowDown className="h-3.5 w-3.5" />
      </button>
    </div>
  )
}

export function TagListEditor({
  items,
  onChange,
  placeholder = 'Add item and press Enter...',
}: {
  items: string[]
  onChange: (next: string[]) => void
  placeholder?: string
}) {
  const [draft, setDraft] = useState('')

  const add = () => {
    const val = draft.trim()
    if (!val) return
    if (items.includes(val)) {
      setDraft('')
      return
    }
    onChange([...items, val])
    setDraft('')
  }

  return (
    <div className="mt-1.5 space-y-2.5">
      <div className="flex gap-2">
        <input
          type="text"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              e.preventDefault()
              add()
            }
          }}
          placeholder={placeholder}
          className="flex-1 rounded-xl border border-[var(--border)] bg-[var(--surface-elevated)]/60 px-3.5 py-2 text-sm text-[var(--text)] placeholder:text-[var(--text-muted)] focus:border-amber-500 focus:outline-none"
        />
        <button
          type="button"
          onClick={add}
          className={BTN_SECONDARY}
        >
          <Plus className="h-3.5 w-3.5" />
          Add
        </button>
      </div>
      {items.length > 0 && (
        <div className="flex flex-wrap gap-1.5">
          {items.map((item, idx) => (
            <span
              key={`${item}-${idx}`}
              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--surface-elevated)] px-2.5 py-1 text-xs text-[var(--text)]"
            >
              <span>{item}</span>
              <button
                type="button"
                onClick={() => onChange(items.filter((_, i) => i !== idx))}
                aria-label={`Remove ${item}`}
                className="text-[var(--text-muted)] hover:text-red-400 cursor-pointer"
              >
                <X className="h-3 w-3" />
              </button>
            </span>
          ))}
        </div>
      )}
    </div>
  )
}

export function BulletListEditor({
  items,
  onChange,
  placeholder = 'Write a highlight or achievement...',
}: {
  items: string[]
  onChange: (next: string[]) => void
  placeholder?: string
}) {
  const updateAt = (idx: number, val: string) => {
    const next = [...items]
    next[idx] = val
    onChange(next)
  }

  return (
    <div className="mt-1.5 space-y-2">
      {items.map((item, idx) => (
        <div key={idx} className="flex items-start gap-2">
          <textarea
            rows={2}
            value={item}
            onChange={(e) => updateAt(idx, e.target.value)}
            placeholder={placeholder}
            className="flex-1 resize-none rounded-xl border border-[var(--border)] bg-[var(--surface-elevated)]/60 px-3 py-2 text-sm text-[var(--text)] placeholder:text-[var(--text-muted)] focus:border-amber-500 focus:outline-none"
          />
          <button
            type="button"
            onClick={() => onChange(items.filter((_, i) => i !== idx))}
            aria-label="Remove bullet"
            className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[var(--border)] text-[var(--text-muted)] hover:border-red-500/40 hover:text-red-400 cursor-pointer"
          >
            <Trash2 className="h-3.5 w-3.5" />
          </button>
        </div>
      ))}
      <button
        type="button"
        onClick={() => onChange([...items, ''])}
        className="inline-flex items-center gap-1.5 rounded-lg border border-dashed border-[var(--border-hover)] px-3 py-1.5 text-xs font-medium text-[var(--text-secondary)] hover:border-amber-500/50 hover:text-[var(--text)] cursor-pointer"
      >
        <Plus className="h-3.5 w-3.5" />
        Add bullet point
      </button>
    </div>
  )
}

export function ModalShell({
  open,
  title,
  subtitle,
  onClose,
  children,
  maxWidth = 'max-w-2xl',
}: {
  open: boolean
  title: string
  subtitle?: string
  onClose: () => void
  children: ReactNode
  maxWidth?: string
}) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
        >
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.98 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className={`surface-card relative max-h-[90vh] w-full ${maxWidth} overflow-y-auto rounded-2xl p-6 shadow-2xl`}
          >
            <div className="mb-5 flex items-start justify-between gap-4 border-b border-[var(--border)] pb-4">
              <div>
                <h3 className="text-lg font-semibold text-[var(--text)]">
                  {title}
                </h3>
                {subtitle && (
                  <p className="mt-0.5 text-xs text-[var(--text-muted)]">
                    {subtitle}
                  </p>
                )}
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close modal"
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface-elevated)] text-[var(--text-secondary)] hover:text-[var(--text)] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            {children}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export function ToastBanner({
  toast,
  onDismiss,
}: {
  toast: { type: 'success' | 'error'; text: string } | null
  onDismiss: () => void
}) {
  return (
    <AnimatePresence>
      {toast && (
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 12 }}
          className={`fixed right-5 bottom-5 z-50 flex max-w-sm items-start gap-2.5 rounded-2xl border px-4 py-3 text-xs font-medium shadow-xl backdrop-blur-md ${
            toast.type === 'success'
              ? 'border-amber-500/40 bg-[var(--surface)] text-[var(--text)]'
              : 'border-red-500/40 bg-[var(--surface)] text-red-400'
          }`}
        >
          {toast.type === 'success' ? (
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-amber-500" />
          ) : (
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-400" />
          )}
          <span className="flex-1 leading-relaxed">{toast.text}</span>
          <button
            type="button"
            onClick={onDismiss}
            className="text-[var(--text-muted)] hover:text-[var(--text)] cursor-pointer"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export function moveItem<T>(list: T[], from: number, to: number): T[] {
  const next = [...list]
  const [item] = next.splice(from, 1)
  next.splice(to, 0, item)
  return next
}
