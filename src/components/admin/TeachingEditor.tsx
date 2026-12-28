import { useState } from 'react'
import { Loader2, Plus, Save, Trash2 } from 'lucide-react'
import type { CourseItem, LanguageItem } from '../../types/portfolio'
import { generateId } from '../../lib/localStore'
import {
  BTN_DANGER,
  BTN_PRIMARY,
  BTN_SECONDARY,
  Field,
  INPUT_CLS,
  TagListEditor,
} from './AdminUI'

interface TeachingEditorProps {
  coursesTaught: CourseItem[]
  teachingSubjects: string[]
  certifications: string[]
  languages: LanguageItem[]
  onSaveAll: (payload: {
    coursesTaught: CourseItem[]
    teachingSubjects: string[]
    certifications: string[]
    languages: LanguageItem[]
  }) => Promise<void>
}

export function TeachingEditor({
  coursesTaught,
  teachingSubjects,
  certifications,
  languages,
  onSaveAll,
}: TeachingEditorProps) {
  const [courses, setCourses] = useState<CourseItem[]>(coursesTaught)
  const [subjects, setSubjects] = useState<string[]>(teachingSubjects)
  const [certs, setCerts] = useState<string[]>(certifications)
  const [langs, setLangs] = useState<LanguageItem[]>(languages)
  const [saving, setSaving] = useState(false)

  const handleSave = async () => {
    setSaving(true)
    try {
      await onSaveAll({
        coursesTaught: courses,
        teachingSubjects: subjects,
        certifications: certs,
        languages: langs,
      })
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-[var(--text)]">
            Teaching, Certifications &amp; Languages
          </h2>
          <p className="mt-1 text-xs text-[var(--text-muted)]">
            Edit courses taught, core CS subjects cloud, certifications, and spoken languages.
          </p>
        </div>
        <button type="button" onClick={handleSave} disabled={saving} className={BTN_PRIMARY}>
          {saving ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Save className="h-3.5 w-3.5" />}
          Save All
        </button>
      </div>

      {/* Courses Taught */}
      <div className="surface-card rounded-2xl p-5 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-mono-tech text-xs uppercase tracking-wider text-amber-500">
            Courses Taught
          </h3>
          <button
            type="button"
            onClick={() =>
              setCourses((prev) => [
                ...prev,
                {
                  id: generateId('course'),
                  code: 'CS',
                  title: 'New Course',
                  summary: '',
                },
              ])
            }
            className={BTN_SECONDARY}
          >
            <Plus className="h-3.5 w-3.5" />
            Add Course
          </button>
        </div>

        <div className="space-y-3">
          {courses.map((course, idx) => (
            <div
              key={course.id}
              className="rounded-xl border border-[var(--border)] bg-[var(--surface-elevated)]/40 p-4 space-y-3"
            >
              <div className="flex flex-wrap items-end gap-3">
                <div className="w-28">
                  <Field label="Code">
                    <input
                      className={INPUT_CLS}
                      value={course.code}
                      onChange={(e) =>
                        setCourses((prev) =>
                          prev.map((c, i) =>
                            i === idx ? { ...c, code: e.target.value } : c
                          )
                        )
                      }
                    />
                  </Field>
                </div>
                <div className="min-w-[180px] flex-1">
                  <Field label="Course Title">
                    <input
                      className={INPUT_CLS}
                      value={course.title}
                      onChange={(e) =>
                        setCourses((prev) =>
                          prev.map((c, i) =>
                            i === idx ? { ...c, title: e.target.value } : c
                          )
                        )
                      }
                    />
                  </Field>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    setCourses((prev) => prev.filter((_, i) => i !== idx))
                  }
                  className={BTN_DANGER}
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
              <Field label="Summary">
                <textarea
                  rows={2}
                  className={`${INPUT_CLS} resize-none`}
                  value={course.summary}
                  onChange={(e) =>
                    setCourses((prev) =>
                      prev.map((c, i) =>
                        i === idx ? { ...c, summary: e.target.value } : c
                      )
                    )
                  }
                />
              </Field>
            </div>
          ))}
        </div>
      </div>

      {/* Subjects */}
      <div className="surface-card rounded-2xl p-5 space-y-3">
        <h3 className="font-mono-tech text-xs uppercase tracking-wider text-amber-500">
          Core CS &amp; Teachable Subjects
        </h3>
        <TagListEditor
          items={subjects}
          onChange={setSubjects}
          placeholder="Add subject..."
        />
      </div>

      {/* Certifications */}
      <div className="surface-card rounded-2xl p-5 space-y-3">
        <h3 className="font-mono-tech text-xs uppercase tracking-wider text-amber-500">
          Certifications
        </h3>
        <TagListEditor
          items={certs}
          onChange={setCerts}
          placeholder="Add certification..."
        />
      </div>

      {/* Languages */}
      <div className="surface-card rounded-2xl p-5 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-mono-tech text-xs uppercase tracking-wider text-amber-500">
            Languages
          </h3>
          <button
            type="button"
            onClick={() =>
              setLangs((prev) => [
                ...prev,
                { id: generateId('lang'), name: '', level: 'Professional' },
              ])
            }
            className={BTN_SECONDARY}
          >
            <Plus className="h-3.5 w-3.5" />
            Add Language
          </button>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          {langs.map((lang, idx) => (
            <div
              key={lang.id}
              className="flex items-end gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface-elevated)]/40 p-3"
            >
              <div className="flex-1">
                <Field label="Language">
                  <input
                    className={INPUT_CLS}
                    value={lang.name}
                    onChange={(e) =>
                      setLangs((prev) =>
                        prev.map((l, i) =>
                          i === idx ? { ...l, name: e.target.value } : l
                        )
                      )
                    }
                  />
                </Field>
              </div>
              <div className="flex-1">
                <Field label="Proficiency">
                  <input
                    className={INPUT_CLS}
                    value={lang.level}
                    onChange={(e) =>
                      setLangs((prev) =>
                        prev.map((l, i) =>
                          i === idx ? { ...l, level: e.target.value } : l
                        )
                      )
                    }
                  />
                </Field>
              </div>
              <button
                type="button"
                onClick={() => setLangs((prev) => prev.filter((_, i) => i !== idx))}
                className={BTN_DANGER}
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
