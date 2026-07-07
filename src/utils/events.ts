import type { Prediction } from '../types'

export interface EventGroup {
  matchName: string
  predictions: Prediction[]
  pendingCount: number
  expertCount: number
  sportTypes: string[]
  latestDate: string
}

export function groupByMatchName(
  predictions: Prediction[],
  options: { pendingOnly?: boolean } = {},
): EventGroup[] {
  const { pendingOnly = false } = options

  let list = predictions.filter((p) => p.matchName?.trim())
  if (pendingOnly) {
    list = list.filter((p) => p.status === 'pending')
  }

  const map = new Map<string, Prediction[]>()
  for (const p of list) {
    const key = p.matchName!.trim()
    const group = map.get(key) ?? []
    group.push(p)
    map.set(key, group)
  }

  return [...map.entries()]
    .map(([matchName, preds]) => {
      const sorted = [...preds].sort((a, b) => b.createdAt - a.createdAt)
      return {
        matchName,
        predictions: sorted,
        pendingCount: sorted.filter((p) => p.status === 'pending').length,
        expertCount: new Set(sorted.map((p) => p.expert)).size,
        sportTypes: [...new Set(sorted.map((p) => p.sportType))],
        latestDate: sorted.reduce((max, p) => (p.date > max ? p.date : max), sorted[0].date),
      }
    })
    .sort(
      (a, b) =>
        b.latestDate.localeCompare(a.latestDate) ||
        b.expertCount - a.expertCount,
    )
}

export function encodeRouteParam(value: string): string {
  return encodeURIComponent(value)
}

export function decodeRouteParam(value: string): string {
  return decodeURIComponent(value)
}