import { useState, useMemo } from 'react'
import { useI18n } from '../i18n/context'
import { usePredictions } from '../hooks/usePredictions'
import { calcWinRate, filterPredictions, formatWinRate, groupByExpert } from '../utils/stats'
import { LeaderboardItem } from '../components/LeaderboardItem'
import { WinRateBar } from '../components/WinRateBar'
import { SPORT_TYPES } from '../utils/constants'
import type { DateRange } from '../types'

export function StatsPage() {
  const { tr } = useI18n()
  const { predictions } = usePredictions()
  const [dateRange, setDateRange] = useState<DateRange>('all')

  const filtered = useMemo(
    () => filterPredictions(predictions, { dateRange }),
    [predictions, dateRange],
  )

  const overall = calcWinRate(filtered)

  const byExpert = useMemo(() => {
    return [...groupByExpert(filtered).entries()]
      .map(([name, picks]) => [name, calcWinRate(picks)] as const)
      .filter(([, s]) => s.total > 0)
      .sort((a, b) => (b[1].rate ?? 0) - (a[1].rate ?? 0))
  }, [filtered])

  const bySport = useMemo(() => {
    return SPORT_TYPES.map((sport) => {
      const picks = filtered.filter((p) => p.sportType === sport)
      return { sport, stats: calcWinRate(picks) }
    }).filter((s) => s.stats.total > 0 || s.stats.pending > 0)
  }, [filtered])

  const ranges: { key: DateRange; label: string }[] = [
    { key: '7d', label: tr.stats.range7d },
    { key: '30d', label: tr.stats.range30d },
    { key: 'all', label: tr.stats.rangeAll },
  ]

  return (
    <div className="page-content">
      <h1 className="page-title">{tr.stats.title}</h1>
      <p className="page-subtitle">{tr.stats.subtitle}</p>

      <div className="filter-bar">
        {ranges.map((r) => (
          <button
            key={r.key}
            type="button"
            className={`filter-chip${dateRange === r.key ? ' active' : ''}`}
            onClick={() => setDateRange(r.key)}
          >
            {r.label}
          </button>
        ))}
      </div>

      <div className="stat-card" style={{ marginBottom: '1.25rem' }}>
        <div style={{ fontSize: '0.8125rem', color: 'var(--muted)', marginBottom: '0.25rem' }}>
          {tr.stats.overall}
        </div>
        <div className="stat-value">{formatWinRate(overall.rate)}</div>
        <WinRateBar rate={overall.rate} />
        <div style={{ display: 'flex', gap: '1rem', marginTop: '0.75rem', fontSize: '0.8125rem', color: 'var(--muted)' }}>
          <span>{tr.stats.wins}: {overall.wins}</span>
          <span>{tr.stats.losses}: {overall.losses}</span>
          <span>{tr.stats.pushes}: {overall.pushes}</span>
          <span>{tr.stats.pending}: {overall.pending}</span>
        </div>
      </div>

      {byExpert.length > 0 && (
        <>
          <div className="section-title">{tr.stats.byExpert}</div>
          {byExpert.map(([name, stats], i) => (
            <LeaderboardItem
              key={name}
              rank={i + 1}
              name={name}
              wins={stats.wins}
              losses={stats.losses}
              rate={stats.rate}
              metaLabel={tr.stats.recordCount.replace('{n}', String(stats.total))}
            />
          ))}
        </>
      )}

      {bySport.length > 0 && (
        <>
          <div className="section-title">{tr.stats.bySport}</div>
          {bySport.map(({ sport, stats }) => (
            <div key={sport} className="leaderboard-item">
              <div className="leaderboard-info">
                <div className="leaderboard-name">{tr.sports[sport]}</div>
                <div className="leaderboard-meta">
                  {stats.wins}W / {stats.losses}L
                  {stats.pushes > 0 && ` · ${stats.pushes}P`}
                </div>
                <WinRateBar rate={stats.rate} />
              </div>
              <div className="leaderboard-rate">{formatWinRate(stats.rate)}</div>
            </div>
          ))}
        </>
      )}

      {byExpert.length === 0 && bySport.length === 0 && (
        <div className="empty-state">
          <p>{tr.stats.noStats}</p>
        </div>
      )}
    </div>
  )
}