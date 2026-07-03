import type { Prediction, StatsFilter, WinRateStats } from '../types'
import { getDateRangeStart } from './date'

export function calcWinRate(predictions: Prediction[]): WinRateStats {
  const wins = predictions.filter((p) => p.status === 'win').length
  const losses = predictions.filter((p) => p.status === 'loss').length
  const pushes = predictions.filter((p) => p.status === 'push').length
  const pending = predictions.filter((p) => p.status === 'pending').length
  const voidCount = predictions.filter((p) => p.status === 'void').length
  const total = wins + losses
  const rate = total > 0 ? (wins / total) * 100 : null

  return { wins, losses, pushes, pending, void: voidCount, total, rate }
}

export function filterPredictions(
  predictions: Prediction[],
  filter: StatsFilter,
): Prediction[] {
  let result = [...predictions]

  if (filter.dateRange !== 'all') {
    const start =
      filter.dateRange === 'custom'
        ? filter.customStart
        : getDateRangeStart(filter.dateRange)
    const end =
      filter.dateRange === 'custom' ? filter.customEnd : todayEnd()

    if (start) {
      result = result.filter((p) => p.date >= start)
    }
    if (end) {
      result = result.filter((p) => p.date <= end)
    }
  }

  if (filter.expert) {
    result = result.filter((p) => p.expert === filter.expert)
  }

  if (filter.sportType) {
    result = result.filter((p) => p.sportType === filter.sportType)
  }

  return result
}

function todayEnd(): string {
  return new Date().toISOString().slice(0, 10)
}

export function groupByExpert(predictions: Prediction[]): Map<string, Prediction[]> {
  const map = new Map<string, Prediction[]>()
  for (const p of predictions) {
    const list = map.get(p.expert) ?? []
    list.push(p)
    map.set(p.expert, list)
  }
  return map
}

export function groupBySport(predictions: Prediction[]): Map<string, Prediction[]> {
  const map = new Map<string, Prediction[]>()
  for (const p of predictions) {
    const list = map.get(p.sportType) ?? []
    list.push(p)
    map.set(p.sportType, list)
  }
  return map
}

export function formatWinRate(rate: number | null): string {
  if (rate === null) return '—'
  return `${rate.toFixed(1)}%`
}