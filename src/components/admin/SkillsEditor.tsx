import { useState } from 'react'
import { Loader2, Plus, Save, Trash2 } from 'lucide-react'
import type { SkillGroup } from '../../types/portfolio'
import { generateId } from '../../lib/localStore'
import {
  BTN_DANGER,
  BTN_PRIMARY,
  BTN_SECONDARY,
  Field,
  INPUT_CLS,
  moveItem,
  ReorderButtons,
  TagListEditor,
} from './AdminUI'

interface SkillsEditorProps {
  skillGroups: SkillGroup[]
  coreConcepts: string[]
  onSaveSkillGroups: (next: SkillGroup[]) => Promise<void>
  onSaveCoreConcepts: (next: string[]) => Promise<void>
}

export function SkillsEditor({
  skillGroups,
  coreConcepts,
  onSaveSkillGroups,
  onSaveCoreConcepts,
}: SkillsEditorProps) {
  const [groups, setGroups] = useState<SkillGroup[]>(skillGroups)
  const [concepts, setConcepts] = useState<string[]>(coreConcepts)
  const [saving, setSaving] = useState(false)

  const updateGroup = (idx: number, patch: Partial<SkillGroup>) => {
    setGroups((prev) => prev.map((g, i) => (i === idx ? { ...g, ...patch } : g)))
  }

  const addGroup = () => {
    setGroups((prev) => [
      ...prev,
      {
        id: generateId('skills'),
        label: 'New Category',
        description: 'Short description',
        skills: [],
      },
    ])
  }

  const saveAll = async () => {
    setSaving(true)
    try {
      await onSaveSkillGroups(groups)
      await onSaveCoreConcepts(concepts)
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-[var(--text)]">
            Skills &amp; Core CS
          </h2>
          <p className="mt-1 text-xs text-[var(--text-muted)]">
            Organize your technical stack into clean groups and maintain Core CS concept pills.
          </p>
        </div>
        <div className="flex gap-2">
          <button type="button" onClick={addGroup} className={BTN_SECONDARY}>
            <Plus className="h-3.5 w-3.5" />
            Add Group
          </button>
          <button type="button" onClick={saveAll} disabled={saving} className={BTN_PRIMARY}>
            {saving ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Save className="h-3.5 w-3.5" />}
            Save Skills
          </button>
        </div>
      </div>

      <div className="space-y-4">
        {groups.map((group, idx) => (
          <div key={group.id} className="surface-card rounded-2xl p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="grid flex-1 gap-3 sm:grid-cols-2">
                <Field label="Group Name">
                  <input
                    className={INPUT_CLS}
                    value={group.label}
                    onChange={(e) => updateGroup(idx, { label: e.target.value })}
                  />
                </Field>
                <Field label="Short Description">
                  <input
                    className={INPUT_CLS}
                    value={group.description}
                    onChange={(e) =>
                      updateGroup(idx, { description: e.target.value })
                    }
                  />
                </Field>
              </div>
              <div className="flex items-center gap-2 pt-5">
                <ReorderButtons
                  index={idx}
                  total={groups.length}
                  onMove={(from, to) => setGroups((prev) => moveItem(prev, from, to))}
                />
                <button
                  type="button"
                  onClick={() =>
                    setGroups((prev) => prev.filter((_, i) => i !== idx))
                  }
                  className={BTN_DANGER}
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
            <Field label="Skills">
              <TagListEditor
                items={group.skills}
                onChange={(skills) => updateGroup(idx, { skills })}
                placeholder="Add skill (e.g. Docker)..."
              />
            </Field>
          </div>
        ))}
      </div>

      <div className="surface-card rounded-2xl p-5 space-y-3">
        <h3 className="font-mono-tech text-xs uppercase tracking-wider text-amber-500">
          Core CS Concepts Strip
        </h3>
        <TagListEditor
          items={concepts}
          onChange={setConcepts}
          placeholder="Add concept (e.g. Operating Systems)..."
        />
      </div>
    </div>
  )
}
