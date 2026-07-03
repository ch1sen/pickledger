import { useState, useEffect } from 'react'
import { Button, Input, Label, Select, ListBox, TextArea, TextField } from '@heroui/react'
import { Check } from 'lucide-react'
import { useI18n } from '../i18n/context'
import { usePredictions } from '../hooks/usePredictions'
import { useSettings } from '../hooks/useSettings'
import { SPORT_TYPES } from '../utils/constants'
import { todayString } from '../utils/date'
import type { SportType } from '../types'

export function AddPage() {
  const { tr } = useI18n()
  const { addPrediction } = usePredictions()
  const { settings } = useSettings()

  const [date, setDate] = useState(todayString())
  const [expert, setExpert] = useState('')

  useEffect(() => {
    if (settings?.lastExpert && !expert) {
      setExpert(settings.lastExpert)
    }
  }, [settings?.lastExpert])
  const [sportType, setSportType] = useState<SportType>('NBA')
  const [matchName, setMatchName] = useState('')
  const [prediction, setPrediction] = useState('')
  const [notes, setNotes] = useState('')
  const [error, setError] = useState('')
  const [saved, setSaved] = useState(false)

  const handleSubmit = async (continueAdding: boolean) => {
    if (!expert.trim() || !prediction.trim()) {
      setError(tr.add.required)
      return
    }
    setError('')
    await addPrediction({
      date,
      expert: expert.trim(),
      sportType,
      matchName: matchName.trim() || undefined,
      prediction: prediction.trim(),
      notes: notes.trim() || undefined,
    })
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)

    if (continueAdding) {
      setPrediction('')
      setMatchName('')
      setNotes('')
    } else {
      setPrediction('')
      setMatchName('')
      setNotes('')
    }
  }

  return (
    <div className="page-content">
      <h1 className="page-title">{tr.add.title}</h1>
      <p className="page-subtitle">{tr.add.subtitle}</p>

      <div className="form-stack">
        <div className="form-field">
          <label htmlFor="date">{tr.add.date}</label>
          <input
            id="date"
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            style={{
              width: '100%',
              padding: '0.75rem 1rem',
              borderRadius: '0.75rem',
              border: '1px solid var(--border)',
              background: 'var(--surface)',
              color: 'var(--foreground)',
              fontSize: '1rem',
            }}
          />
        </div>

        <div className="form-field">
          <TextField fullWidth value={expert} onChange={setExpert}>
            <Label>{tr.add.expert}</Label>
            <Input placeholder={tr.add.expertPlaceholder} />
          </TextField>
          {settings && settings.experts.length > 0 && (
            <div className="chip-row">
              {settings.experts.map((name) => (
                <button
                  key={name}
                  type="button"
                  className="chip"
                  onClick={() => setExpert(name)}
                >
                  {name}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="form-field">
          <label>{tr.add.sportType}</label>
          <Select
            fullWidth
            selectedKey={sportType}
            onSelectionChange={(key) => setSportType(key as SportType)}
          >
            <Select.Trigger>
              <Select.Value />
              <Select.Indicator />
            </Select.Trigger>
            <Select.Popover>
              <ListBox>
                {SPORT_TYPES.map((sport) => (
                  <ListBox.Item key={sport} id={sport} textValue={tr.sports[sport]}>
                    {tr.sports[sport]}
                    <ListBox.ItemIndicator />
                  </ListBox.Item>
                ))}
              </ListBox>
            </Select.Popover>
          </Select>
        </div>

        <div className="form-field">
          <TextField fullWidth value={matchName} onChange={setMatchName}>
            <Label>{tr.add.matchName}</Label>
            <Input placeholder={tr.add.matchNamePlaceholder} />
          </TextField>
        </div>

        <div className="form-field">
          <TextField fullWidth value={prediction} onChange={setPrediction} isRequired>
            <Label>{tr.add.prediction}</Label>
            <Input placeholder={tr.add.predictionPlaceholder} />
          </TextField>
        </div>

        <div className="form-field">
          <TextField fullWidth value={notes} onChange={setNotes}>
            <Label>{tr.add.notes}</Label>
            <TextArea placeholder={tr.add.notesPlaceholder} rows={2} />
          </TextField>
        </div>

        {error && (
          <p style={{ color: 'oklch(0.5 0.2 25)', fontSize: '0.875rem', margin: 0 }}>
            {error}
          </p>
        )}

        {saved && (
          <p style={{ color: 'oklch(0.45 0.15 145)', fontSize: '0.875rem', margin: 0, display: 'flex', alignItems: 'center', gap: '0.375rem' }}>
            <Check size={16} /> {tr.add.saved}
          </p>
        )}

        <Button variant="primary" fullWidth onPress={() => handleSubmit(false)}>
          {tr.add.submit}
        </Button>
        <Button variant="secondary" fullWidth onPress={() => handleSubmit(true)}>
          {tr.add.submitAnother}
        </Button>
      </div>
    </div>
  )
}