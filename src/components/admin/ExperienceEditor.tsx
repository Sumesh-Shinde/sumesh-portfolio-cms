import { useState } from 'react'
import { Briefcase, Eye, EyeOff, Pencil, Plus, Trash2 } from 'lucide-react'
import type { ExperienceItem } from '../../types/portfolio'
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
  ToggleSwitch,
} from './AdminUI'

interface ExperienceEditorProps {
  items: ExperienceItem[]
  onSave: (next: ExperienceItem[]) => Promise<void>
}

const EMPTY_EXP = (): ExperienceItem => ({
  id: generateId('exp'),
  role: '',
  department: '',
  organization: '',
  location: '',
  period: '',
  type: 'Engineering',
  bullets: [''],
  isPublished: true,
})

export function ExperienceEditor({ items, onSave }: ExperienceEditorProps) {
  const [editing, setEditing] = useState<ExperienceItem | null>(null)
  const [isNew, setIsNew] = useState(false)
  const [saving, setSaving] = useState(false)

  const openAdd = () => {
    setIsNew(true)
    setEditing(EMPTY_EXP())
  }

  const openEdit = (item: ExperienceItem) => {
    setIsNew(false)
    setEditing({ ...item, bullets: [...item.bullets] })
  }

  const handleSaveItem = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!editing || !editing.role.trim() || !editing.organization.trim()) return
    setSaving(true)
    try {
      const clean: ExperienceItem = {
        ...editing,
        role: editing.role.trim(),
        department: editing.department?.trim() || undefined,
        organization: editing.organization.trim(),
        location: editing.location.trim(),
        period: editing.period.trim(),
        bullets: editing.bullets.map((b) => b.trim()).filter(Boolean),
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
    if (!window.confirm('Delete this experience entry?')) return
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
          <h2 className="text-xl font-bold text-[var(--text)]">Experience</h2>
          <p className="mt-1 text-xs text-[var(--text-muted)]">
            Add new roles, update bullet points, reorder timeline entries, or hide drafts.
          </p>
        </div>
        <button type="button" onClick={openAdd} className={BTN_PRIMARY}>
          <Plus className="h-3.5 w-3.5" />
          Add Experience
        </button>
      </div>

      <div className="space-y-3">
        {items.length === 0 ? (
          <div className="surface-card rounded-2xl p-10 text-center text-sm text-[var(--text-muted)]">
            No experience entries yet. Click &ldquo;Add Experience&rdquo; to add your first role.
          </div>
        ) : (
          items.map((item, idx) => (
            <div
              key={item.id}
              className={`surface-card rounded-2xl p-5 transition-opacity ${
                item.isPublished === false ? 'opacity-60' : ''
              }`}
            >
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-base font-semibold text-[var(--text)]">
                      {item.role}
                    </h3>
                    <span className="font-mono-tech inline-flex items-center gap-1 rounded-full border border-[var(--border)] bg-[var(--surface-elevated)] px-2 py-0.5 text-[10px] text-[var(--text-secondary)]">
                      <Briefcase className="h-2.5 w-2.5 text-amber-500" />
                      {item.type}
                    </span>
                    {item.isPublished === false && (
                      <span className="font-mono-tech rounded-full border border-zinc-500/30 bg-zinc-500/10 px-2 py-0.5 text-[10px] text-zinc-400">
                        Draft
                      </span>
                    )}
                  </div>
                  <p className="mt-1 text-xs text-[var(--text-secondary)]">
                    {item.department ? `${item.department} · ` : ''}
                    {item.organization} · {item.location}
                  </p>
                  <p className="font-mono-tech mt-1 text-[11px] text-amber-500">
                    {item.period} · {item.bullets.length}{' '}
                    {item.bullets.length === 1 ? 'bullet' : 'bullets'}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <ReorderButtons index={idx} total={items.length} onMove={handleMove} />
                  <button
                    type="button"
                    onClick={() => togglePublish(item.id)}
                    title={item.isPublished === false ? 'Publish' : 'Hide as draft'}
                    className="flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border)] text-[var(--text-secondary)] hover:text-[var(--text)] cursor-pointer"
                  >
                    {item.isPublished === false ? (
                      <EyeOff className="h-3.5 w-3.5" />
                    ) : (
                      <Eye className="h-3.5 w-3.5" />
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => openEdit(item)}
                    className={BTN_SECONDARY}
                  >
                    <Pencil className="h-3.5 w-3.5" />
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(item.id)}
                    className={BTN_DANGER}
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      <ModalShell
        open={editing !== null}
        title={isNew ? 'Add Experience' : 'Edit Experience'}
        subtitle="Changes appear at the top of your Experience timeline (you can reorder anytime)."
        onClose={() => setEditing(null)}
      >
        {editing && (
          <form onSubmit={handleSaveItem} className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Role Title *">
                <input
                  required
                  className={INPUT_CLS}
                  placeholder="e.g. Software Engineer"
                  value={editing.role}
                  onChange={(e) => setEditing({ ...editing, role: e.target.value })}
                />
              </Field>
              <Field label="Type">
                <select
                  className={INPUT_CLS}
                  value={editing.type}
                  onChange={(e) =>
                    setEditing({
                      ...editing,
                      type: e.target.value as 'Academic' | 'Engineering',
                    })
                  }
                >
                  <option value="Engineering">Engineering</option>
                  <option value="Academic">Academic</option>
                </select>
              </Field>
              <Field label="Organization / Company *">
                <input
                  required
                  className={INPUT_CLS}
                  placeholder="e.g. TCS / PVPIT"
                  value={editing.organization}
                  onChange={(e) =>
                    setEditing({ ...editing, organization: e.target.value })
                  }
                />
              </Field>
              <Field label="Department" hint="Optional">
                <input
                  className={INPUT_CLS}
                  placeholder="e.g. Department of CS"
                  value={editing.department ?? ''}
                  onChange={(e) =>
                    setEditing({ ...editing, department: e.target.value })
                  }
                />
              </Field>
              <Field label="Location *">
                <input
                  required
                  className={INPUT_CLS}
                  placeholder="e.g. Pune, Maharashtra"
                  value={editing.location}
                  onChange={(e) =>
                    setEditing({ ...editing, location: e.target.value })
                  }
                />
              </Field>
              <Field label="Period *">
                <input
                  required
                  className={INPUT_CLS}
                  placeholder="e.g. Jan 2027 – Present"
                  value={editing.period}
                  onChange={(e) =>
                    setEditing({ ...editing, period: e.target.value })
                  }
                />
              </Field>
            </div>

            <Field label="Key Achievements / Responsibilities">
              <BulletListEditor
                items={editing.bullets}
                onChange={(bullets) => setEditing({ ...editing, bullets })}
                placeholder="Describe impact, tech used, or metrics..."
              />
            </Field>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border)] pt-4">
              <ToggleSwitch
                checked={editing.isPublished !== false}
                onChange={(checked) =>
                  setEditing({ ...editing, isPublished: checked })
                }
                label="Published on live site"
              />
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setEditing(null)}
                  className={BTN_SECONDARY}
                >
                  Cancel
                </button>
                <button type="submit" disabled={saving} className={BTN_PRIMARY}>
                  {saving ? 'Saving...' : isNew ? 'Add Role' : 'Save Changes'}
                </button>
              </div>
            </div>
          </form>
        )}
      </ModalShell>
    </div>
  )
}
