import { useState } from 'react'
import {
  Eye,
  EyeOff,
  Loader2,
  Pencil,
  Plus,
  Search,
  Star,
  Trash2,
  Upload,
} from 'lucide-react'
import type { PreviewKind, Project } from '../../types/portfolio'
import { api } from '../../lib/api'
import { generateId } from '../../lib/localStore'
import {
  BTN_DANGER,
  BTN_PRIMARY,
  BTN_SECONDARY,
  BulletListEditor,
  Field,
  INPUT_CLS,
  ModalShell,
  moveItem,
  ReorderButtons,
  TagListEditor,
  ToggleSwitch,
} from './AdminUI'

interface ProjectsEditorProps {
  items: Project[]
  isApiMode: boolean
  onSave: (next: Project[]) => Promise<void>
  onToast: (type: 'success' | 'error', text: string) => void
}

const PREVIEW_OPTIONS: { value: PreviewKind; label: string }[] = [
  { value: 'generic', label: 'Generic Card (default)' },
  { value: 'movie', label: 'Movie Seat Booking mockup' },
  { value: 'restaurant', label: 'Restaurant Ordering mockup' },
  { value: 'myntra', label: 'E-Commerce Grid mockup' },
  { value: 'tech-hub', label: 'Tech-Hub Topics mockup' },
  { value: 'cafe', label: 'Pocket Cafe mockup' },
  { value: 'portfolio', label: 'Portfolio v2 mockup' },
]

const EMPTY_PROJECT = (): Project => ({
  id: generateId('proj'),
  title: '',
  category: 'Full Stack',
  year: String(new Date().getFullYear()),
  summary: '',
  problem: '',
  solution: '',
  highlights: [''],
  stack: [],
  githubUrl: 'https://github.com/Sumesh-Shinde',
  liveUrl: '',
  previewKind: 'generic',
  imageUrl: '',
  featured: false,
  isPublished: true,
})

export function ProjectsEditor({
  items,
  isApiMode,
  onSave,
  onToast,
}: ProjectsEditorProps) {
  const [query, setQuery] = useState('')
  const [editing, setEditing] = useState<Project | null>(null)
  const [isNew, setIsNew] = useState(false)
  const [saving, setSaving] = useState(false)
  const [uploading, setUploading] = useState(false)

  const filtered = query.trim()
    ? items.filter(
        (p) =>
          p.title.toLowerCase().includes(query.toLowerCase()) ||
          p.stack.some((s) => s.toLowerCase().includes(query.toLowerCase()))
      )
    : items

  const handleImageUpload = async (file: File | null) => {
    if (!file || !editing) return
    if (!isApiMode) {
      onToast(
        'error',
        'Image upload requires the live Spring Boot + Cloudinary backend. Paste an image URL instead in Local Preview.'
      )
      return
    }
    setUploading(true)
    try {
      const res = await api.uploadMedia(file, 'projects')
      setEditing({ ...editing, imageUrl: res.url })
      onToast('success', 'Image uploaded! Click Save to keep it.')
    } catch (err) {
      onToast('error', err instanceof Error ? err.message : 'Upload failed.')
    } finally {
      setUploading(false)
    }
  }

  const handleSaveItem = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!editing || !editing.title.trim()) return
    setSaving(true)
    try {
      const clean: Project = {
        ...editing,
        title: editing.title.trim(),
        summary: editing.summary.trim(),
        problem: editing.problem.trim(),
        solution: editing.solution.trim(),
        githubUrl: editing.githubUrl.trim(),
        liveUrl: editing.liveUrl?.trim() || undefined,
        imageUrl: editing.imageUrl?.trim() || undefined,
        highlights: editing.highlights.map((h) => h.trim()).filter(Boolean),
        stack: editing.stack.map((s) => s.trim()).filter(Boolean),
      }
      const next = isNew
        ? [clean, ...items]
        : items.map((x) => (x.id === clean.id ? clean : x))
      await onSave(next)
      setEditing(null)
    } finally {
      setSaving(false)
    }
  }

  const handleDelete = async (id: string) => {
    if (!window.confirm('Delete this project permanently?')) return
    await onSave(items.filter((x) => x.id !== id))
  }

  const handleMove = async (from: number, to: number) => {
    await onSave(moveItem(items, from, to))
  }

  const togglePublish = async (id: string) => {
    await onSave(
      items.map((x) =>
        x.id === id ? { ...x, isPublished: x.isPublished === false } : x
      )
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-[var(--text)]">Projects</h2>
          <p className="mt-1 text-xs text-[var(--text-muted)]">
            Manage case studies, live URLs, GitHub links, tech stacks, cover screenshots, and display order.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setIsNew(true)
            setEditing(EMPTY_PROJECT())
          }}
          className={BTN_PRIMARY}
        >
          <Plus className="h-3.5 w-3.5" />
          Add Project
        </button>
      </div>

      <div className="relative max-w-sm">
        <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search projects or stack..."
          className="h-10 w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] pl-10 pr-3.5 text-sm text-[var(--text)] placeholder:text-[var(--text-muted)] focus:border-amber-500 focus:outline-none"
        />
      </div>

      <div className="space-y-3">
        {filtered.map((project, idx) => (
          <div
            key={project.id}
            className={`surface-card rounded-2xl p-5 transition-opacity ${
              project.isPublished === false ? 'opacity-60' : ''
            }`}
          >
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-base font-semibold text-[var(--text)]">
                    {project.title}
                  </h3>
                  <span className="font-mono-tech rounded-full border border-amber-500/30 bg-amber-500/10 px-2 py-0.5 text-[10px] text-amber-500">
                    {project.category}
                  </span>
                  <span className="font-mono-tech text-[11px] text-[var(--text-muted)]">
                    {project.year}
                  </span>
                  {project.featured && (
                    <Star className="h-3.5 w-3.5 fill-amber-500 text-amber-500" />
                  )}
                  {project.isPublished === false && (
                    <span className="font-mono-tech rounded-full border border-zinc-500/30 bg-zinc-500/10 px-2 py-0.5 text-[10px] text-zinc-400">
                      Draft
                    </span>
                  )}
                </div>
                <p className="mt-1.5 line-clamp-2 text-xs text-[var(--text-secondary)]">
                  {project.summary}
                </p>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="font-mono-tech rounded border border-[var(--border)] bg-[var(--surface-elevated)] px-2 py-0.5 text-[10px] text-[var(--text-secondary)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {!query.trim() && (
                  <ReorderButtons
                    index={idx}
                    total={items.length}
                    onMove={handleMove}
                  />
                )}
                <button
                  type="button"
                  onClick={() => togglePublish(project.id)}
                  title={project.isPublished === false ? 'Publish' : 'Hide as draft'}
                  className="flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border)] text-[var(--text-secondary)] hover:text-[var(--text)] cursor-pointer"
                >
                  {project.isPublished === false ? (
                    <EyeOff className="h-3.5 w-3.5" />
                  ) : (
                    <Eye className="h-3.5 w-3.5" />
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setIsNew(false)
                    setEditing({
                      ...project,
                      highlights: [...project.highlights],
                      stack: [...project.stack],
                    })
                  }}
                  className={BTN_SECONDARY}
                >
                  <Pencil className="h-3.5 w-3.5" />
                  Edit
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(project.id)}
                  className={BTN_DANGER}
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <ModalShell
        open={editing !== null}
        title={isNew ? 'Add Project' : 'Edit Project'}
        subtitle="Fill in the case study details shown on the card and modal."
        onClose={() => setEditing(null)}
        maxWidth="max-w-3xl"
      >
        {editing && (
          <form onSubmit={handleSaveItem} className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-3">
              <div className="sm:col-span-2">
                <Field label="Project Title *">
                  <input
                    required
                    className={INPUT_CLS}
                    value={editing.title}
                    onChange={(e) =>
                      setEditing({ ...editing, title: e.target.value })
                    }
                  />
                </Field>
              </div>
              <Field label="Year">
                <input
                  className={INPUT_CLS}
                  value={editing.year}
                  onChange={(e) =>
                    setEditing({ ...editing, year: e.target.value })
                  }
                />
              </Field>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Category">
                <select
                  className={INPUT_CLS}
                  value={editing.category}
                  onChange={(e) =>
                    setEditing({
                      ...editing,
                      category: e.target.value as 'Full Stack' | 'Frontend & UI',
                    })
                  }
                >
                  <option value="Full Stack">Full Stack</option>
                  <option value="Frontend & UI">Frontend &amp; UI</option>
                </select>
              </Field>
              <Field label="Built-in Preview Style">
                <select
                  className={INPUT_CLS}
                  value={editing.previewKind}
                  onChange={(e) =>
                    setEditing({
                      ...editing,
                      previewKind: e.target.value as PreviewKind,
                    })
                  }
                >
                  {PREVIEW_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </Field>
            </div>

            <Field
              label="Cover Screenshot URL"
              hint="Overrides mockup when set"
            >
              <div className="flex gap-2">
                <input
                  className={`${INPUT_CLS} flex-1`}
                  placeholder="https://... (optional)"
                  value={editing.imageUrl ?? ''}
                  onChange={(e) =>
                    setEditing({ ...editing, imageUrl: e.target.value })
                  }
                />
                <label className={`${BTN_SECONDARY} mt-1.5 shrink-0`}>
                  {uploading ? (
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  ) : (
                    <Upload className="h-3.5 w-3.5 text-amber-500" />
                  )}
                  <span>Upload</span>
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    disabled={uploading}
                    onChange={(e) =>
                      handleImageUpload(e.target.files?.[0] ?? null)
                    }
                  />
                </label>
              </div>
            </Field>

            <Field label="Short Summary *">
              <textarea
                rows={2}
                required
                className={`${INPUT_CLS} resize-none`}
                value={editing.summary}
                onChange={(e) =>
                  setEditing({ ...editing, summary: e.target.value })
                }
              />
            </Field>

            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="The Problem">
                <textarea
                  rows={3}
                  className={`${INPUT_CLS} resize-none`}
                  value={editing.problem}
                  onChange={(e) =>
                    setEditing({ ...editing, problem: e.target.value })
                  }
                />
              </Field>
              <Field label="The Solution / Approach">
                <textarea
                  rows={3}
                  className={`${INPUT_CLS} resize-none`}
                  value={editing.solution}
                  onChange={(e) =>
                    setEditing({ ...editing, solution: e.target.value })
                  }
                />
              </Field>
            </div>

            <Field label="Engineering Highlights">
              <BulletListEditor
                items={editing.highlights}
                onChange={(highlights) => setEditing({ ...editing, highlights })}
              />
            </Field>

            <Field label="Tech Stack">
              <TagListEditor
                items={editing.stack}
                onChange={(stack) => setEditing({ ...editing, stack })}
                placeholder="e.g. Spring Boot"
              />
            </Field>

            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="GitHub Repository URL">
                <input
                  className={INPUT_CLS}
                  value={editing.githubUrl}
                  onChange={(e) =>
                    setEditing({ ...editing, githubUrl: e.target.value })
                  }
                />
              </Field>
              <Field label="Live Demo URL" hint="Optional">
                <input
                  className={INPUT_CLS}
                  placeholder="https://..."
                  value={editing.liveUrl ?? ''}
                  onChange={(e) =>
                    setEditing({ ...editing, liveUrl: e.target.value })
                  }
                />
              </Field>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border)] pt-4">
              <div className="flex flex-wrap items-center gap-5">
                <ToggleSwitch
                  checked={editing.isPublished !== false}
                  onChange={(checked) =>
                    setEditing({ ...editing, isPublished: checked })
                  }
                  label="Published"
                />
                <ToggleSwitch
                  checked={Boolean(editing.featured)}
                  onChange={(checked) =>
                    setEditing({ ...editing, featured: checked })
                  }
                  label="Featured"
                />
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setEditing(null)}
                  className={BTN_SECONDARY}
                >
                  Cancel
                </button>
                <button type="submit" disabled={saving} className={BTN_PRIMARY}>
                  {saving ? 'Saving...' : isNew ? 'Create Project' : 'Save Changes'}
                </button>
              </div>
            </div>
          </form>
        )}
      </ModalShell>
    </div>
  )
}
