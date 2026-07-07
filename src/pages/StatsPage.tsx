import { useState, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'
import { useI18n } from '../i18n/context'
import { usePredictions } from '../hooks/usePredictions'
import { useSettings } from '../hooks/useSettings'
import { calcWinRate, filterPredictions, formatWinRate, groupByExpert } from '../utils/stats'
import { groupByMatchName, encodeRouteParam } from '../utils/events'
import { LeaderboardItem } from '../components/LeaderboardItem'
import { EventGroupCard } from '../components/EventGroupCard'
import { WinRateBar } from '../components/WinRateBar'
import { todayString } from '../utils/date'
import { getSportLabel } from '../utils/sports'
import type { DateRange } from '../types'

export function StatsPage() {
  const { tr } = useI18n()
  const navigate = useNavigate()
  const { predictions } = usePredictions()
  const { settings } = useSettings()
  const [dateRange, setDateRange] = useState<DateRange>('all')
  const [customStart, setCustomStart] = useState(() => {
    const d = new Date()
    d.setDate(d.getDate() - 30)
    return d.toISOString().slice(0, 10)
  })
  const [customEnd, setCustomEnd] = useState(todayString())
  const [expertFilter, setExpertFilter] = useState<string>('all')

  const filtered = useMemo(
    () =>
      filterPredictions(predictions, {
        dateRange,
        customStart: dateRange === 'custom' ? customStart : undefined,
        customEnd: dateRange === 'custom' ? customEnd : undefined,
        expert: expertFilter !== 'all' ? expertFilter : undefined,
      }),
    [predictions, dateRange, customStart, customEnd, expertFilter],
  )

  const overall = calcWinRate(filtered)

  const eventGroups = useMemo(
    () => groupByMatchName(filtered, { pendingOnly: true }),
    [filtered],
  )

  const byExpert = useMemo(() => {
    return [...groupByExpert(filtered).entries()]
      .map(([name, picks]) => [name, calcWinRate(picks)] as const)
      .filter(([, s]) => s.total > 0)
      .sort((a, b) => (b[1].rate ?? 0) - (a[1].rate ?? 0))
  }, [filtered])

  const bySport = useMemo(() => {
    const sports = [...new Set(filtered.map((p) => p.sportType))].sort()
    return sports
      .map((sport) => {
        const picks = filtered.filter((p) => p.sportType === sport)
        return { sport, stats: calcWinRate(picks) }
      })
      .filter((s) => s.stats.total > 0 || s.stats.pending > 0)
  }, [filtered])

  const ranges: { key: DateRange; label: string }[] = [
    { key: '7d', label: tr.stats.range7d },
    { key: '30d', label: tr.stats.range30d },
    { key: 'all', label: tr.stats.rangeAll },
    { key: 'custom', label: tr.stats.rangeCustom },
  ]

  const experts = settings?.experts ?? []
  const uniqueExperts = [
    ...new Set([...experts, ...predictions.map((p) => p.expert)]),
  ].sort()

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

      {dateRange === 'custom' && (
        <div className="date-range-picker">
          <div className="date-range-field">
            <label htmlFor="stats-from">{tr.stats.dateFrom}</label>
            <input
              id="stats-from"
              type="date"
              value={customStart}
              max={customEnd}
              onChange={(e) => setCustomStart(e.target.value)}
            />
          </div>
          <span className="date-range-sep">→</span>
          <div className="date-range-field">
            <label htmlFor="stats-to">{tr.stats.dateTo}</label>
            <input
              id="stats-to"
              type="date"
              value={customEnd}
              min={customStart}
              max={todayString()}
              onChange={(e) => setCustomEnd(e.target.value)}
            />
          </div>
        </div>
      )}

      {uniqueExperts.length > 0 && (
        <div className="filter-bar" style={{ marginTop: '0.5rem' }}>
          <button
            type="button"
            className={`filter-chip${expertFilter === 'all' ? ' active' : ''}`}
            onClick={() => setExpertFilter('all')}
          >
            {tr.records.filterAll}
          </button>
          {uniqueExperts.map((name) => (
            <button
              key={name}
              type="button"
              className={`filter-chip${expertFilter === name ? ' active' : ''}`}
              onClick={() => setExpertFilter(name)}
            >
              {name}
            </button>
          ))}
        </div>
      )}

      <div className="stat-card" style={{ marginBottom: '1.25rem' }}>
        <div style={{ fontSize: '0.8125rem', color: 'var(--muted)', marginBottom: '0.25rem' }}>
          {tr.stats.overall}
        </div>
        <div className="stat-value">{formatWinRate(overall.rate)}</div>
        <WinRateBar rate={overall.rate} />
        <div className="stat-breakdown">
          <span>{tr.stats.wins}: {overall.wins}</span>
          <span>{tr.stats.losses}: {overall.losses}</span>
          <span>{tr.stats.pushes}: {overall.pushes}</span>
          <span>{tr.stats.pending}: {overall.pending}</span>
          {overall.void > 0 && <span>{tr.stats.void}: {overall.void}</span>}
        </div>
      </div>

      {eventGroups.length > 0 && (
        <>
          <div className="section-title">{tr.events.title}</div>
          <p className="section-hint">{tr.events.statsHint}</p>
          {eventGroups.map((group) => (
            <EventGroupCard key={group.matchName} group={group} />
          ))}
        </>
      )}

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
              onClick={() => navigate(`/expert/${encodeRouteParam(name)}`)}
            />
          ))}
        </>
      )}

      {bySport.length > 0 && (
        <>
          <div className="section-title">{tr.stats.bySport}</div>
          {bySport.map(({ sport, stats }) => (
            <button
              key={sport}
              type="button"
              className="leaderboard-item clickable"
              onClick={() => navigate(`/sport/${encodeRouteParam(sport)}`)}
            >
              <div className="leaderboard-info">
                <div className="leaderboard-name">{getSportLabel(sport, tr.sports)}</div>
                <div className="leaderboard-meta">
                  {stats.wins}W / {stats.losses}L
                  {stats.pushes > 0 && ` · ${stats.pushes}P`}
                </div>
                <WinRateBar rate={stats.rate} />
              </div>
              <div className="leaderboard-rate">{formatWinRate(stats.rate)}</div>
              <ChevronRight size={18} className="leaderboard-chevron" />
            </button>
          ))}
        </>
      )}

      {byExpert.length === 0 && bySport.length === 0 && eventGroups.length === 0 && (
        <div className="empty-state">
          <p>{tr.stats.noStats}</p>
        </div>
      )}
    </div>
  )
}