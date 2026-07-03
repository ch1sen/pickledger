import Dexie, { type Table } from 'dexie'
import type { AppSettings, Prediction } from '../types'
import { DEFAULT_SETTINGS } from '../utils/constants'

export class PredictionDB extends Dexie {
  predictions!: Table<Prediction>
  settings!: Table<AppSettings>

  constructor() {
    super('PickLedgerDB')
    this.version(1).stores({
      predictions: 'id, date, expert, sportType, status, createdAt',
      settings: 'id',
    })
  }
}

export const db = new PredictionDB()

export async function getSettings(): Promise<AppSettings> {
  const stored = await db.settings.get('default')
  const settings: AppSettings = stored ?? { ...DEFAULT_SETTINGS }
  if (!settings.sportTypes?.length) {
    settings.sportTypes = [...DEFAULT_SETTINGS.sportTypes]
    await saveSettings(settings)
  }
  return settings
}

export async function saveSettings(settings: AppSettings): Promise<void> {
  await db.settings.put(settings)
}

export async function addExpertToList(name: string): Promise<void> {
  const trimmed = name.trim()
  if (!trimmed) return
  const settings = await getSettings()
  if (!settings.experts.includes(trimmed)) {
    settings.experts = [...settings.experts, trimmed].sort()
    await saveSettings(settings)
  }
}

export async function removeExpertFromList(name: string): Promise<void> {
  const settings = await getSettings()
  settings.experts = settings.experts.filter((e) => e !== name)
  await saveSettings(settings)
}

export async function addSportTypeToList(name: string): Promise<void> {
  const trimmed = name.trim()
  if (!trimmed) return
  const settings = await getSettings()
  if (!settings.sportTypes.includes(trimmed)) {
    settings.sportTypes = [...settings.sportTypes, trimmed].sort()
    await saveSettings(settings)
  }
}

export async function removeSportTypeFromList(name: string): Promise<void> {
  const settings = await getSettings()
  settings.sportTypes = settings.sportTypes.filter((s) => s !== name)
  await saveSettings(settings)
}

export async function exportData(): Promise<string> {
  const [predictions, settings] = await Promise.all([
    db.predictions.toArray(),
    getSettings(),
  ])
  return JSON.stringify({ predictions, settings, exportedAt: Date.now() }, null, 2)
}

export async function importData(json: string): Promise<void> {
  const data = JSON.parse(json) as {
    predictions?: Prediction[]
    settings?: AppSettings
  }
  await db.transaction('rw', db.predictions, db.settings, async () => {
    if (data.predictions) {
      await db.predictions.clear()
      await db.predictions.bulkAdd(data.predictions)
    }
    if (data.settings) {
      await saveSettings(data.settings)
    }
  })
}

export async function exportCSV(): Promise<string> {
  const predictions = await db.predictions.orderBy('date').reverse().toArray()
  const headers = [
    'date',
    'expert',
    'sportType',
    'matchName',
    'prediction',
    'status',
    'notes',
  ]
  const rows = predictions.map((p) =>
    [
      p.date,
      p.expert,
      p.sportType,
      p.matchName ?? '',
      p.prediction,
      p.status,
      p.notes ?? '',
    ]
      .map((v) => `"${String(v).replace(/"/g, '""')}"`)
      .join(','),
  )
  return [headers.join(','), ...rows].join('\n')
}