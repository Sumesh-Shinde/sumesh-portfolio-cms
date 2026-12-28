import { useState } from 'react'
import { GraduationCap, Pencil, Plus, Trash2 } from 'lucide-react'
import type { EducationItem } from '../../types/portfolio'
import { generateId } from '../../lib/localStore'
import {
  BTN_DANGER,
  BTN_PRIMARY,
  BTN_SECONDARY,
  Field,
  INPUT_CLS,
  ModalShell,
  moveItem,
  ReorderButtons,
  ToggleSwitch,
} from './AdminUI'

interface EducationEditorProps {
  items: EducationItem[]
  onSave: (next: EducationItem[]) => Promise<void>
}

export function EducationEditor({ items, onSave }: EducationEditorProps) {
  const [editing, setEditing] = useState<EducationItem | null>(null)
  const [isNew, setIsNew] = useState(false)

  const openAdd = () => {
    setIsNew(true)
    setEditing({
      id: generateId('edu'),
      degree: '',
      institution: '',
      period: '',
      detail: '',
      note: '',
      isPublished: true,
    })
  }

  const handleSaveItem = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!editing || !editing.degree.trim()) return
    const next = isNew
      ? [editing, ...items]
      : items.map((x) => (x.id === editing.id ? editing : x))
    await onSave(next)
    setEditing(null)
  }

  const handleDelete = async (id: string) => {
    if (!window.confirm('Delete this education entry?')) return
    await onSave(items.filter((x) => x.id !== id))
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-[var(--text)]">Education</h2>
          <p className="mt-1 text-xs text-[var(--text-muted)]">
            Add degrees, diplomas, grades, and notes.
          </p>
        </div>
        <button type="button" onClick={openAdd} className={BTN_PRIMARY}>
          <Plus className="h-3.5 w-3.5" />
          Add Education
        </button>
      </div>

      <div className="space-y-3">
        {items.map((edu, idx) => (
          <div key={edu.id} className="surface-card rounded-2xl p-5">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <GraduationCap className="h-4 w-4 text-amber-500" />
                  <h3 className="text-base font-semibold text-[var(--text)]">
                    {edu.degree}
                  </h3>
                  {edu.detail && (
                    <span className="font-mono-tech rounded border border-[var(--border)] bg-[var(--surface-elevated)] px-2 py-0.5 text-[10px] text-amber-500">
                      {edu.detail}
                    </span>
                  )}
                </div>
                <p className="mt-1 text-xs text-[var(--text-secondary)]">
                  {edu.institution} · {edu.period}
                </p>
                {edu.note && (
                  <p className="mt-1.5 text-xs text-[var(--text-muted)]">
                    {edu.note}
                  </p>
                )}
              </div>
              <div className="flex items-center gap-2">
                <ReorderButtons
                  index={idx}
                  total={items.length}
                  onMove={(from, to) => onSave(moveItem(items, from, to))}
                />
                <button
                  type="button"
                  onClick={() => {
                    setIsNew(false)
                    setEditing({ ...edu })
                  }}
                  className={BTN_SECONDARY}
                >
                  <Pencil className="h-3.5 w-3.5" />
                  Edit
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(edu.id)}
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
        title={isNew ? 'Add Education' : 'Edit Education'}
        onClose={() => setEditing(null)}
      >
        {editing && (
          <form onSubmit={handleSaveItem} className="space-y-4">
            <Field label="Degree / Diploma *">
              <input
                required
                className={INPUT_CLS}
                value={editing.degree}
                onChange={(e) => setEditing({ ...editing, degree: e.target.value })}
              />
            </Field>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Institution *">
                <input
                  required
                  className={INPUT_CLS}
                  value={editing.institution}
                  onChange={(e) =>
                    setEditing({ ...editing, institution: e.target.value })
                  }
                />
              </Field>
              <Field label="Period *">
                <input
                  required
                  className={INPUT_CLS}
                  value={editing.period}
                  onChange={(e) =>
                    setEditing({ ...editing, period: e.target.value })
                  }
                />
              </Field>
            </div>
            <Field label="Grade / Score Badge">
              <input
                className={INPUT_CLS}
                placeholder="e.g. Grade: A or 8.9 CGPA"
                value={editing.detail}
                onChange={(e) => setEditing({ ...editing, detail: e.target.value })}
              />
            </Field>
            <Field label="Note">
              <textarea
                rows={3}
                className={`${INPUT_CLS} resize-none`}
                value={editing.note}
                onChange={(e) => setEditing({ ...editing, note: e.target.value })}
              />
            </Field>
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border)] pt-4">
              <ToggleSwitch
                checked={editing.isPublished !== false}
                onChange={(checked) =>
                  setEditing({ ...editing, isPublished: checked })
                }
                label="Published"
              />
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setEditing(null)}
                  className={BTN_SECONDARY}
                >
                  Cancel
                </button>
                <button type="submit" className={BTN_PRIMARY}>
                  {isNew ? 'Add Education' : 'Save Changes'}
                </button>
              </div>
            </div>
          </form>
        )}
      </ModalShell>
    </div>
  )
}
