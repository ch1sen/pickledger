import { useLiveQuery } from 'dexie-react-hooks'
import { db, addExpertToList, getSettings, saveSettings } from '../db/database'
import type { Prediction, PredictionStatus } from '../types'

export function usePredictions() {
  const predictions = useLiveQuery(() => db.predictions.orderBy('createdAt').reverse().toArray(), [])

  const addPrediction = async (
    data: Omit<Prediction, 'id' | 'createdAt' | 'status'>,
  ) => {
    const prediction: Prediction = {
      ...data,
      id: crypto.randomUUID(),
      status: 'pending',
      createdAt: Date.now(),
    }
    await db.predictions.add(prediction)
    await addExpertToList(data.expert)
    const settings = await getSettings()
    await saveSettings({ ...settings, lastExpert: data.expert.trim() })
    return prediction
  }

  const updatePrediction = async (id: string, updates: Partial<Prediction>) => {
    await db.predictions.update(id, updates)
    if (updates.expert) await addExpertToList(updates.expert)
  }

  const verifyPrediction = async (id: string, status: PredictionStatus) => {
    await db.predictions.update(id, {
      status,
      verifiedAt: status === 'pending' ? undefined : Date.now(),
    })
  }

  const deletePrediction = async (id: string) => {
    await db.predictions.delete(id)
  }

  return {
    predictions: predictions ?? [],
    loading: predictions === undefined,
    addPrediction,
    updatePrediction,
    verifyPrediction,
    deletePrediction,
  }
}