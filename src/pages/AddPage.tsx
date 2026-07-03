import { useState, useEffect, useMemo } from 'react'
import { Button, Input, Label, TextArea, TextField } from '@heroui/react'
import { Check } from 'lucide-react'
import { useI18n } from '../i18n/context'
import { usePredictions } from '../hooks/usePredictions'
import { useSettings } from '../hooks/useSettings'
import { SportTypeSelect } from '../components/SportTypeSelect'
import { todayString } from '../utils/date'
import { mergeSportTypes } from '../utils/sports'

export function AddPage() {
  const { tr } = useI18n()
  const { addPrediction, predictions } = usePredictions()
  const { settings } = useSettings()

  const sportTypes = useMemo(
    () => mergeSportTypes(settings, predictions),
    [settings, predictions],
  )

  const [date, setDate] = useState(todayString())
  const [expert, setExpert] = useState('')
  const [sportType, setSportType] = useState('NBA')
  const [matchName, setMatchName] = useState('')
  const [prediction, setPrediction] = useState('')
  const [notes, setNotes] = useState('')
  const [error, setError] = useState('')
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    if (settings?.lastExpert && !expert) {
      setExpert(settings.lastExpert)
    }
  }, [settings?.lastExpert])

  useEffect(() => {
    if (sportTypes.length && !sportTypes.includes(sportType)) {
      setSportType(sportTypes[0])
    }
  }, [sportTypes, sportType])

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
            className="native-input"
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
          <SportTypeSelect
            sportTypes={sportTypes}
            value={sportType}
            onChange={setSportType}
          />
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
          <p className="form-error">{error}</p>
        )}

        {saved && (
          <p className="form-success">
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