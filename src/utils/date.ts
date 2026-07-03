export function todayString(): string {
  return new Date().toISOString().slice(0, 10)
}

export function formatDate(date: string, locale: string): string {
  const d = new Date(date + 'T00:00:00')
  return d.toLocaleDateString(locale === 'zh' ? 'zh-CN' : 'en-US', {
    month: 'short',
    day: 'numeric',
    weekday: 'short',
  })
}

export function isToday(date: string): boolean {
  return date === todayString()
}

export function getDateRangeStart(range: '7d' | '30d' | 'all', customStart?: string): string | null {
  if (range === 'all') return null
  if (range === 'custom' as never) return customStart ?? null
  const days = range === '7d' ? 7 : 30
  const d = new Date()
  d.setDate(d.getDate() - days)
  return d.toISOString().slice(0, 10)
}