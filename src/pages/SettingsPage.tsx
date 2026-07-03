import { useRef, useState } from 'react'
import { Button, Input, Label, TextField } from '@heroui/react'
import { Globe, Moon, Sun, Monitor, Trash2, X } from 'lucide-react'
import { useI18n } from '../i18n/context'
import { useSettings } from '../hooks/useSettings'
import { exportData, exportCSV, importData } from '../db/database'
import type { Language, Theme } from '../types'

export function SettingsPage() {
  const { tr, lang, setLang, theme, setTheme } = useI18n()
  const { settings, addExpert, removeExpert, addSportType, removeSportType, clearAllData } = useSettings()
  const [newExpert, setNewExpert] = useState('')
  const [newSportType, setNewSportType] = useState('')
  const [importMsg, setImportMsg] = useState('')
  const fileRef = useRef<HTMLInputElement>(null)

  const handleAddExpert = async () => {
    if (newExpert.trim()) {
      await addExpert(newExpert.trim())
      setNewExpert('')
    }
  }

  const handleAddSportType = async () => {
    if (newSportType.trim()) {
      await addSportType(newSportType.trim())
      setNewSportType('')
    }
  }

  const handleExportJson = async () => {
    const json = await exportData()
    downloadFile(json, 'pickledger-backup.json', 'application/json')
  }

  const handleExportCsv = async () => {
    const csv = await exportCSV()
    downloadFile(csv, 'pickledger-export.csv', 'text/csv')
  }

  const handleImport = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    try {
      const text = await file.text()
      await importData(text)
      setImportMsg(tr.settings.importSuccess)
    } catch {
      setImportMsg(tr.settings.importError)
    }
    e.target.value = ''
    setTimeout(() => setImportMsg(''), 3000)
  }

  const handleClear = async () => {
    if (window.confirm(tr.settings.clearConfirm)) {
      await clearAllData()
      setImportMsg(tr.settings.cleared)
      setTimeout(() => setImportMsg(''), 3000)
    }
  }

  const themes: { key: Theme; label: string; icon: typeof Sun }[] = [
    { key: 'light', label: tr.settings.themeLight, icon: Sun },
    { key: 'dark', label: tr.settings.themeDark, icon: Moon },
    { key: 'system', label: tr.settings.themeSystem, icon: Monitor },
  ]

  return (
    <div className="page-content">
      <h1 className="page-title">{tr.settings.title}</h1>
      <p className="page-subtitle">{tr.settings.subtitle}</p>

      <div className="section-title">{tr.settings.language}</div>
      <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.25rem' }}>
        {(['zh', 'en'] as Language[]).map((l) => (
          <button
            key={l}
            type="button"
            className={`filter-chip${lang === l ? ' active' : ''}`}
            onClick={() => setLang(l)}
            style={{ display: 'flex', alignItems: 'center', gap: '0.375rem' }}
          >
            <Globe size={14} />
            {l === 'zh' ? '中文' : 'English'}
          </button>
        ))}
      </div>

      <div className="section-title">{tr.settings.theme}</div>
      <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.25rem' }}>
        {themes.map(({ key, label, icon: Icon }) => (
          <button
            key={key}
            type="button"
            className={`filter-chip${theme === key ? ' active' : ''}`}
            onClick={() => setTheme(key)}
            style={{ display: 'flex', alignItems: 'center', gap: '0.375rem' }}
          >
            <Icon size={14} />
            {label}
          </button>
        ))}
      </div>

      <div className="section-title">{tr.settings.experts}</div>
      <p style={{ fontSize: '0.8125rem', color: 'var(--muted)', margin: '0 0 0.75rem' }}>
        {tr.settings.expertsHint}
      </p>

      <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '0.75rem' }}>
        <TextField fullWidth value={newExpert} onChange={setNewExpert}>
          <Label>{tr.settings.addExpert}</Label>
          <Input placeholder={tr.add.expertPlaceholder} />
        </TextField>
        <Button variant="primary" onPress={handleAddExpert} style={{ alignSelf: 'flex-end' }}>
          +
        </Button>
      </div>

      {settings && settings.experts.length > 0 && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginBottom: '1.25rem' }}>
          {settings.experts.map((name) => (
            <div
              key={name}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '0.75rem 1rem',
                borderRadius: '0.75rem',
                background: 'var(--surface)',
                border: '1px solid var(--border)',
              }}
            >
              <span style={{ fontWeight: 500 }}>{name}</span>
              <button
                type="button"
                onClick={() => removeExpert(name)}
                style={{
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  color: 'var(--muted)',
                  padding: '0.25rem',
                }}
              >
                <X size={18} />
              </button>
            </div>
          ))}
        </div>
      )}

      <div className="section-title">{tr.settings.sportTypes}</div>
      <p style={{ fontSize: '0.8125rem', color: 'var(--muted)', margin: '0 0 0.75rem' }}>
        {tr.settings.sportTypesHint}
      </p>

      <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '0.75rem' }}>
        <TextField fullWidth value={newSportType} onChange={setNewSportType}>
          <Label>{tr.settings.addSportType}</Label>
          <Input placeholder={tr.settings.sportTypePlaceholder} />
        </TextField>
        <Button variant="primary" onPress={handleAddSportType} style={{ alignSelf: 'flex-end' }}>
          +
        </Button>
      </div>

      {settings && settings.sportTypes.length > 0 && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginBottom: '1.25rem' }}>
          {settings.sportTypes.map((name) => (
            <div
              key={name}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '0.75rem 1rem',
                borderRadius: '0.75rem',
                background: 'var(--surface)',
                border: '1px solid var(--border)',
              }}
            >
              <span style={{ fontWeight: 500 }}>{name}</span>
              <button
                type="button"
                onClick={() => removeSportType(name)}
                style={{
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  color: 'var(--muted)',
                  padding: '0.25rem',
                }}
              >
                <X size={18} />
              </button>
            </div>
          ))}
        </div>
      )}

      <div className="section-title">Data</div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
        <Button variant="secondary" fullWidth onPress={handleExportJson}>
          {tr.settings.exportJson}
        </Button>
        <Button variant="secondary" fullWidth onPress={handleExportCsv}>
          {tr.settings.exportCsv}
        </Button>
        <Button variant="secondary" fullWidth onPress={() => fileRef.current?.click()}>
          {tr.settings.importData}
        </Button>
        <input
          ref={fileRef}
          type="file"
          accept=".json"
          style={{ display: 'none' }}
          onChange={handleImport}
        />
        <Button variant="danger" fullWidth onPress={handleClear}>
          <Trash2 size={16} />
          {tr.settings.clearData}
        </Button>
      </div>

      {importMsg && (
        <p style={{ fontSize: '0.875rem', color: 'var(--accent)', marginTop: '0.75rem', textAlign: 'center' }}>
          {importMsg}
        </p>
      )}

      <p style={{ fontSize: '0.75rem', color: 'var(--muted)', textAlign: 'center', marginTop: '2rem' }}>
        {tr.appName} · {tr.appNameEn} · v1.0.0
      </p>
    </div>
  )
}

function downloadFile(content: string, filename: string, mime: string) {
  const blob = new Blob([content], { type: mime })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  a.click()
  URL.revokeObjectURL(url)
}