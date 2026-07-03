import { useLiveQuery } from 'dexie-react-hooks'
import { db, getSettings, saveSettings, removeExpertFromList } from '../db/database'

export function useSettings() {
  const settings = useLiveQuery(() => getSettings(), [])

  const addExpert = async (name: string) => {
    const s = await getSettings()
    const trimmed = name.trim()
    if (!trimmed || s.experts.includes(trimmed)) return
    await saveSettings({ ...s, experts: [...s.experts, trimmed].sort() })
  }

  const removeExpert = async (name: string) => {
    await removeExpertFromList(name)
  }

  const clearAllData = async () => {
    await db.predictions.clear()
  }

  return {
    settings: settings ?? null,
    loading: settings === undefined,
    addExpert,
    removeExpert,
    clearAllData,
  }
}