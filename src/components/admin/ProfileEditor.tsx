import { useEffect, useState } from 'react'
import { Loader2, Save, Upload } from 'lucide-react'
import type { ProfileData } from '../../types/portfolio'
import { api } from '../../lib/api'
import { BTN_PRIMARY, BTN_SECONDARY, Field, INPUT_CLS, TagListEditor } from './AdminUI'

interface ProfileEditorProps {
  profile: ProfileData
  isApiMode: boolean
  onSave: (next: ProfileData) => Promise<void>
  onToast: (type: 'success' | 'error', text: string) => void
}

export function ProfileEditor({
  profile,
  isApiMode,
  onSave,
  onToast,
}: ProfileEditorProps) {
  const [draft, setDraft] = useState<ProfileData>(profile)
  const [saving, setSaving] = useState(false)
  const [uploading, setUploading] = useState(false)

  useEffect(() => {
    setDraft(profile)
  }, [profile])

  const setField = <K extends keyof ProfileData>(key: K, value: ProfileData[K]) => {
    setDraft((prev) => ({ ...prev, [key]: value }))
  }

  const updateStat = (idx: number, key: 'value' | 'label', val: string) => {
    const nextStats = draft.heroStats.map((s, i) =>
      i === idx ? { ...s, [key]: val } : s
    )
    setField('heroStats', nextStats)
  }

  const handleResumeUpload = async (file: File | null) => {
    if (!file) return
    if (!isApiMode) {
      onToast(
        'error',
        'Direct PDF upload requires the live Spring Boot + Cloudinary backend. You can paste a URL instead in Local Preview.'
      )
      return
    }
    setUploading(true)
    try {
      const res = await api.uploadMedia(file, 'resume')
      setField('resumeDownloadUrl', res.url)
      setField('resumeUrl', res.url)
      onToast('success', 'Resume uploaded! Click Save Changes to persist.')
    } catch (err) {
      onToast('error', err instanceof Error ? err.message : 'Upload failed.')
    } finally {
      setUploading(false)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSaving(true)
    try {
      await onSave(draft)
    } finally {
      setSaving(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-[var(--text)]">
            Profile, Hero &amp; Links
          </h2>
          <p className="mt-1 text-xs text-[var(--text-muted)]">
            Controls your Hero section, About bio, social links, resume, contact intro, and SEO tags.
          </p>
        </div>
        <button type="submit" disabled={saving} className={BTN_PRIMARY}>
          {saving ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Save className="h-3.5 w-3.5" />}
          Save Profile
        </button>
      </div>

      {/* Identity */}
      <div className="surface-card rounded-2xl p-5 sm:p-6 space-y-4">
        <h3 className="font-mono-tech text-xs uppercase tracking-wider text-amber-500">
          Identity &amp; Status
        </h3>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Full Name">
            <input
              className={INPUT_CLS}
              value={draft.name}
              onChange={(e) => setField('name', e.target.value)}
            />
          </Field>
          <Field label="Logo Initials" hint="Max 3 chars">
            <input
              className={INPUT_CLS}
              maxLength={3}
              value={draft.initials}
              onChange={(e) => setField('initials', e.target.value)}
            />
          </Field>
          <Field label="Primary Role">
            <input
              className={INPUT_CLS}
              value={draft.role}
              onChange={(e) => setField('role', e.target.value)}
            />
          </Field>
          <Field label="Location">
            <input
              className={INPUT_CLS}
              value={draft.location}
              onChange={(e) => setField('location', e.target.value)}
            />
          </Field>
          <Field label="Availability Badge">
            <input
              className={INPUT_CLS}
              value={draft.availability}
              onChange={(e) => setField('availability', e.target.value)}
            />
          </Field>
          <Field label="Phone">
            <input
              className={INPUT_CLS}
              value={draft.phone}
              onChange={(e) => setField('phone', e.target.value)}
            />
          </Field>
        </div>
        <Field label="About Bio">
          <textarea
            rows={4}
            className={`${INPUT_CLS} resize-none`}
            value={draft.bio}
            onChange={(e) => setField('bio', e.target.value)}
          />
        </Field>
        <Field label="Current Focus Pills">
          <TagListEditor
            items={draft.currentFocus}
            onChange={(next) => setField('currentFocus', next)}
            placeholder="e.g. Microservices with Spring Cloud"
          />
        </Field>
      </div>

      {/* Hero Section */}
      <div className="surface-card rounded-2xl p-5 sm:p-6 space-y-4">
        <h3 className="font-mono-tech text-xs uppercase tracking-wider text-amber-500">
          Hero Headline &amp; Proof Stats
        </h3>
        <div className="grid gap-4 sm:grid-cols-3">
          <Field label="Headline Prefix">
            <input
              className={INPUT_CLS}
              value={draft.heroHeadlinePrefix}
              onChange={(e) => setField('heroHeadlinePrefix', e.target.value)}
            />
          </Field>
          <Field label="Highlighted Text" hint="Amber">
            <input
              className={INPUT_CLS}
              value={draft.heroHeadlineHighlight}
              onChange={(e) => setField('heroHeadlineHighlight', e.target.value)}
            />
          </Field>
          <Field label="Headline Suffix">
            <input
              className={INPUT_CLS}
              value={draft.heroHeadlineSuffix}
              onChange={(e) => setField('heroHeadlineSuffix', e.target.value)}
            />
          </Field>
        </div>
        <Field label="Hero Subtitle">
          <textarea
            rows={3}
            className={`${INPUT_CLS} resize-none`}
            value={draft.heroSubtitle}
            onChange={(e) => setField('heroSubtitle', e.target.value)}
          />
        </Field>
        <div>
          <span className="text-xs font-medium text-[var(--text-secondary)]">
            3 Hero Stats Strip
          </span>
          <div className="mt-2 grid gap-3 sm:grid-cols-3">
            {draft.heroStats.slice(0, 3).map((stat, idx) => (
              <div
                key={idx}
                className="rounded-xl border border-[var(--border)] bg-[var(--surface-elevated)]/40 p-3 space-y-2"
              >
                <input
                  className="w-full rounded-lg border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1.5 text-sm font-semibold text-[var(--text)] focus:border-amber-500 focus:outline-none"
                  value={stat.value}
                  placeholder="40+"
                  onChange={(e) => updateStat(idx, 'value', e.target.value)}
                />
                <input
                  className="w-full rounded-lg border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1.5 font-mono-tech text-[11px] text-[var(--text-secondary)] focus:border-amber-500 focus:outline-none"
                  value={stat.label}
                  placeholder="Students Mentored"
                  onChange={(e) => updateStat(idx, 'label', e.target.value)}
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Links & Resume */}
      <div className="surface-card rounded-2xl p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h3 className="font-mono-tech text-xs uppercase tracking-wider text-amber-500">
            Social Links &amp; Resume
          </h3>
          <label className={BTN_SECONDARY}>
            {uploading ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
            ) : (
              <Upload className="h-3.5 w-3.5 text-amber-500" />
            )}
            <span>{uploading ? 'Uploading...' : 'Upload Resume PDF'}</span>
            <input
              type="file"
              accept="application/pdf"
              className="hidden"
              disabled={uploading}
              onChange={(e) => handleResumeUpload(e.target.files?.[0] ?? null)}
            />
          </label>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Email">
            <input
              type="email"
              className={INPUT_CLS}
              value={draft.email}
              onChange={(e) => setField('email', e.target.value)}
            />
          </Field>
          <Field label="WhatsApp URL">
            <input
              className={INPUT_CLS}
              value={draft.whatsappUrl}
              onChange={(e) => setField('whatsappUrl', e.target.value)}
            />
          </Field>
          <Field label="GitHub URL">
            <input
              className={INPUT_CLS}
              value={draft.githubUrl}
              onChange={(e) => setField('githubUrl', e.target.value)}
            />
          </Field>
          <Field label="LinkedIn URL">
            <input
              className={INPUT_CLS}
              value={draft.linkedinUrl}
              onChange={(e) => setField('linkedinUrl', e.target.value)}
            />
          </Field>
          <Field label="Resume View URL">
            <input
              className={INPUT_CLS}
              value={draft.resumeUrl}
              onChange={(e) => setField('resumeUrl', e.target.value)}
            />
          </Field>
          <Field label="Resume Download URL">
            <input
              className={INPUT_CLS}
              value={draft.resumeDownloadUrl}
              onChange={(e) => setField('resumeDownloadUrl', e.target.value)}
            />
          </Field>
        </div>
      </div>

      {/* Contact & SEO */}
      <div className="surface-card rounded-2xl p-5 sm:p-6 space-y-4">
        <h3 className="font-mono-tech text-xs uppercase tracking-wider text-amber-500">
          Contact Section &amp; SEO
        </h3>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Contact Heading">
            <input
              className={INPUT_CLS}
              value={draft.contactHeading}
              onChange={(e) => setField('contactHeading', e.target.value)}
            />
          </Field>
          <Field label="Response Time Note">
            <input
              className={INPUT_CLS}
              value={draft.contactResponseNote}
              onChange={(e) => setField('contactResponseNote', e.target.value)}
            />
          </Field>
        </div>
        <Field label="Contact Intro Text">
          <textarea
            rows={2}
            className={`${INPUT_CLS} resize-none`}
            value={draft.contactDescription}
            onChange={(e) => setField('contactDescription', e.target.value)}
          />
        </Field>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Browser Tab Title">
            <input
              className={INPUT_CLS}
              value={draft.siteTitle}
              onChange={(e) => setField('siteTitle', e.target.value)}
            />
          </Field>
          <Field label="Meta Description">
            <input
              className={INPUT_CLS}
              value={draft.siteDescription}
              onChange={(e) => setField('siteDescription', e.target.value)}
            />
          </Field>
        </div>
      </div>
    </form>
  )
}
