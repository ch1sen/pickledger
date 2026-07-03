import type { AppSettings, Prediction } from '../types'
import { DEFAULT_SPORT_TYPES, SPORT_EMOJI } from './constants'

export function ensureSportTypes(settings: AppSettings): AppSettings {
  if (settings.sportTypes?.length) return settings
  return { ...settings, sportTypes: [...DEFAULT_SPORT_TYPES] }
}

export function mergeSportTypes(
  settings: AppSettings | null,
  predictions: Prediction[],
): string[] {
  const configured = settings?.sportTypes ?? DEFAULT_SPORT_TYPES
  const used = predictions.map((p) => p.sportType)
  return [...new Set([...configured, ...used])].sort()
}

export function getSportEmoji(sport: string): string {
  return SPORT_EMOJI[sport] ?? '🏆'
}

export function getSportLabel(
  sport: string,
  labels: Record<string, string>,
): string {
  return labels[sport] ?? sport
}