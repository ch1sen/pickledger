import { useState, useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Button, Input, Label, TextArea, TextField } from '@heroui/react'
import { useI18n } from '../i18n/context'
import { usePredictions } from '../hooks/usePredictions'
import { useSettings } from '../hooks/useSettings'
import { PredictionCard } from '../components/PredictionCard'
import { SportTypeSelect } from '../components/SportTypeSelect'
import type { Prediction, PredictionStatus } from '../types'
import { mergeSportTypes, getSportLabel } from '../utils/sports'

type StatusFilter = 'all' | PredictionStatus

export function RecordsPage() {
  const { tr } = useI18n()
  const [searchParams] = useSearchParams()
  const { predictions, verifyPrediction, updatePrediction, deletePrediction } = usePredictions()
  const { settings } = useSettings()

  const sportTypes = useMemo(
    () => mergeSportTypes(settings, predictions),
    [settings, predictions],
  )

  const [statusFilter, setStatusFilter] = useState<StatusFilter>(
    (searchParams.get('status') as StatusFilter) || 'all',
  )
  const [sportFilter, setSportFilter] = useState<string>('all')
  const [editing, setEditing] = useState<Prediction | null>(null)

  const filtered = useMemo(() => {
    return predictions.filter((p) => {
      if (statusFilter !== 'all' && p.status !== statusFilter) return false
      if (sportFilter !== 'all' && p.sportType !== sportFilter) return false
      return true
    })
  }, [predictions, statusFilter, sportFilter])

  const statusFilters: { key: StatusFilter; label: string }[] = [
    { key: 'all', label: tr.records.filterAll },
    { key: 'pending', label: tr.records.filterPending },
    { key: 'win', label: tr.records.filterWin },
    { key: 'loss', label: tr.records.filterLoss },
    { key: 'push', label: tr.records.filterPush },
    { key: 'void', label: tr.records.filterVoid },
  ]

  const handleDelete = async (id: string) => {
    if (window.confirm(tr.records.deleteConfirm)) {
      await deletePrediction(id)
    }
  }

  const handleSaveEdit = async () => {
    if (!editing) return
    await updatePrediction(editing.id, {
      date: editing.date,
      expert: editing.expert,
      sportType: editing.sportType,
      matchName: editing.matchName,
      prediction: editing.prediction,
      notes: editing.notes,
    })
    setEditing(null)
  }

  if (editing) {
    return (
      <div className="page-content">
        <h1 className="page-title">{tr.records.edit}</h1>
        <div className="form-stack">
          <div className="form-field">
            <label>{tr.add.date}</label>
            <input
              type="date"
              value={editing.date}
              onChange={(e) => setEditing({ ...editing, date: e.target.value })}
              className="native-input"
            />
          </div>
          <TextField fullWidth value={editing.expert} onChange={(v) => setEditing({ ...editing, expert: v })}>
            <Label>{tr.add.expert}</Label>
            <Input />
          </TextField>
          <div className="form-field">
            <label>{tr.add.sportType}</label>
            <SportTypeSelect
              sportTypes={sportTypes}
              value={editing.sportType}
              onChange={(sport) => setEditing({ ...editing, sportType: sport })}
            />
          </div>
          <TextField fullWidth value={editing.prediction} onChange={(v) => setEditing({ ...editing, prediction: v })}>
            <Label>{tr.add.prediction}</Label>
            <Input />
          </TextField>
          <TextField fullWidth value={editing.matchName ?? ''} onChange={(v) => setEditing({ ...editing, matchName: v })}>
            <Label>{tr.add.matchName}</Label>
            <Input />
          </TextField>
          <TextField fullWidth value={editing.notes ?? ''} onChange={(v) => setEditing({ ...editing, notes: v })}>
            <Label>{tr.add.notes}</Label>
            <TextArea rows={2} />
          </TextField>
          <div style={{ display: 'flex', gap: '0.75rem' }}>
            <Button variant="tertiary" fullWidth onPress={() => setEditing(null)}>
              {tr.records.cancel}
            </Button>
            <Button variant="primary" fullWidth onPress={handleSaveEdit}>
              {tr.records.save}
            </Button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="page-content">
      <h1 className="page-title">{tr.records.title}</h1>
      <p className="page-subtitle">{tr.records.subtitle}</p>

      <div className="filter-bar">
        {statusFilters.map((f) => (
          <button
            key={f.key}
            type="button"
            className={`filter-chip${statusFilter === f.key ? ' active' : ''}`}
            onClick={() => setStatusFilter(f.key)}
          >
            {f.label}
          </button>
        ))}
      </div>

      <div className="filter-bar">
        <button
          type="button"
          className={`filter-chip${sportFilter === 'all' ? ' active' : ''}`}
          onClick={() => setSportFilter('all')}
        >
          {tr.records.filterAll}
        </button>
        {sportTypes.map((sport) => (
          <button
            key={sport}
            type="button"
            className={`filter-chip${sportFilter === sport ? ' active' : ''}`}
            onClick={() => setSportFilter(sport)}
          >
            {getSportLabel(sport, tr.sports)}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="empty-state">
          <p>{tr.records.noRecords}</p>
        </div>
      ) : (
        filtered.map((p) => (
          <PredictionCard
            key={p.id}
            prediction={p}
            showVerify
            onVerify={(status) => verifyPrediction(p.id, status)}
            onEdit={() => setEditing(p)}
            onDelete={() => handleDelete(p.id)}
          />
        ))
      )}
    </div>
  )
}