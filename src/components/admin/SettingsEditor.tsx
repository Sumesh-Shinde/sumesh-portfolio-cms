import { useState } from 'react'
import {
  Download,
  KeyRound,
  Loader2,
  Rocket,
  RotateCcw,
  Save,
  Upload,
} from 'lucide-react'
import type { PortfolioSnapshot, SiteSettings } from '../../types/portfolio'
import { api } from '../../lib/api'
import { downloadSnapshotJson, mergeSnapshot } from '../../lib/localStore'
import {
  BTN_DANGER,
  BTN_PRIMARY,
  BTN_SECONDARY,
  Field,
  INPUT_CLS,
  ToggleSwitch,
} from './AdminUI'

interface SettingsEditorProps {
  data: PortfolioSnapshot
  isApiMode: boolean
  publishing: boolean
  onSaveSettings: (next: SiteSettings) => Promise<void>
  onPublish: () => Promise<void>
  onImportSnapshot: (next: PortfolioSnapshot) => Promise<void>
  onResetPreview: () => void
  onToast: (type: 'success' | 'error', text: string) => void
}

export function SettingsEditor({
  data,
  isApiMode,
  publishing,
  onSaveSettings,
  onPublish,
  onImportSnapshot,
  onResetPreview,
  onToast,
}: SettingsEditorProps) {
  const [settings, setSettings] = useState<SiteSettings>(data.siteSettings)
  const [saving, setSaving] = useState(false)

  const [currentPassword, setCurrentPassword] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [changingPw, setChangingPw] = useState(false)

  const handleSave = async () => {
    setSaving(true)
    try {
      await onSaveSettings(settings)
    } finally {
      setSaving(false)
    }
  }

  const handleImportFile = async (file: File | null) => {
    if (!file) return
    try {
      const text = await file.text()
      const parsed = JSON.parse(text) as Partial<PortfolioSnapshot>
      await onImportSnapshot(mergeSnapshot(parsed))
      onToast('success', 'Snapshot imported!')
    } catch {
      onToast('error', 'Invalid JSON snapshot file.')
    }
  }

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault()
    if (newPassword.length < 8) {
      onToast('error', 'New password must be at least 8 characters.')
      return
    }
    setChangingPw(true)
    try {
      await api.changePassword(currentPassword, newPassword)
      setCurrentPassword('')
      setNewPassword('')
      onToast('success', 'Password updated successfully.')
    } catch (err) {
      onToast(
        'error',
        err instanceof Error ? err.message : 'Failed to change password.'
      )
    } finally {
      setChangingPw(false)
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-[var(--text)]">
          Settings, Publish &amp; Backup
        </h2>
        <p className="mt-1 text-xs text-[var(--text-muted)]">
          Control section visibility, publish your CDN snapshot, back up JSON data, and manage security.
        </p>
      </div>

      {/* Publish to CDN Card */}
      <div className="surface-card rounded-2xl border-amber-500/30 p-5 sm:p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="text-base font-semibold text-[var(--text)]">
              Zero Cold-Start CDN Publish
            </h3>
            <p className="mt-1 max-w-xl text-xs leading-relaxed text-[var(--text-secondary)]">
              {isApiMode
                ? 'Commits your published content to public/portfolio-snapshot.json in GitHub and triggers a Vercel rebuild so visitors never wait on Render.'
                : 'In Local Preview mode, publishing downloads portfolio-snapshot.json so you can drop it into public/ anytime.'}
            </p>
          </div>
          <button
            type="button"
            disabled={publishing}
            onClick={onPublish}
            className={`${BTN_PRIMARY} shrink-0`}
          >
            {publishing ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
            ) : (
              <Rocket className="h-3.5 w-3.5" />
            )}
            {isApiMode ? 'Publish Live' : 'Download Snapshot'}
          </button>
        </div>
      </div>

      {/* Section Visibility */}
      <div className="surface-card rounded-2xl p-5 sm:p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-mono-tech text-xs uppercase tracking-wider text-amber-500">
            Section Visibility &amp; Theme
          </h3>
          <button
            type="button"
            onClick={handleSave}
            disabled={saving}
            className={BTN_PRIMARY}
          >
            {saving ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
            ) : (
              <Save className="h-3.5 w-3.5" />
            )}
            Save Settings
          </button>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Default Theme for First-Time Visitors">
            <select
              className={INPUT_CLS}
              value={settings.defaultTheme}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  defaultTheme: e.target.value as 'dark' | 'light',
                })
              }
            >
              <option value="dark">Dark (Recommended)</option>
              <option value="light">Light</option>
            </select>
          </Field>
        </div>

        <div className="grid gap-3 pt-2 sm:grid-cols-2">
          {(['work', 'about', 'experience', 'contact'] as const).map((key) => (
            <div
              key={key}
              className="rounded-xl border border-[var(--border)] bg-[var(--surface-elevated)]/40 px-4 py-3"
            >
              <ToggleSwitch
                checked={settings.sectionVisibility[key]}
                onChange={(checked) =>
                  setSettings({
                    ...settings,
                    sectionVisibility: {
                      ...settings.sectionVisibility,
                      [key]: checked,
                    },
                  })
                }
                label={`Show "${key[0].toUpperCase() + key.slice(1)}" section`}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Backup / Restore */}
      <div className="surface-card rounded-2xl p-5 sm:p-6 space-y-4">
        <h3 className="font-mono-tech text-xs uppercase tracking-wider text-amber-500">
          Backup &amp; Restore
        </h3>
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => downloadSnapshotJson(data)}
            className={BTN_SECONDARY}
          >
            <Download className="h-3.5 w-3.5 text-amber-500" />
            Export JSON Backup
          </button>
          <label className={BTN_SECONDARY}>
            <Upload className="h-3.5 w-3.5" />
            Import JSON Snapshot
            <input
              type="file"
              accept="application/json"
              className="hidden"
              onChange={(e) => handleImportFile(e.target.files?.[0] ?? null)}
            />
          </label>
          {!isApiMode && (
            <button
              type="button"
              onClick={() => {
                if (window.confirm('Reset Local Preview back to default portfolio data?')) {
                  onResetPreview()
                }
              }}
              className={BTN_DANGER}
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset Local Preview
            </button>
          )}
        </div>
      </div>

      {/* Change Password (API Mode Only) */}
      {isApiMode && (
        <form
          onSubmit={handleChangePassword}
          className="surface-card rounded-2xl p-5 sm:p-6 space-y-4"
        >
          <div className="flex items-center gap-2 text-amber-500">
            <KeyRound className="h-4 w-4" />
            <h3 className="font-mono-tech text-xs uppercase tracking-wider">
              Change Admin Password
            </h3>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Current Password">
              <input
                type="password"
                required
                className={INPUT_CLS}
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
              />
            </Field>
            <Field label="New Password" hint="Min 8 chars">
              <input
                type="password"
                required
                minLength={8}
                className={INPUT_CLS}
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
              />
            </Field>
          </div>
          <button type="submit" disabled={changingPw} className={BTN_PRIMARY}>
            {changingPw ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : null}
            Update Password
          </button>
        </form>
      )}
    </div>
  )
}
