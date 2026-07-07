import { useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { Button } from '@heroui/react'
import { ClipboardList, Plus } from 'lucide-react'
import { useI18n } from '../i18n/context'
import { usePredictions } from '../hooks/usePredictions'
import { todayString } from '../utils/date'
import { calcWinRate, groupByExpert, formatWinRate } from '../utils/stats'
import { groupByMatchName, encodeRouteParam } from '../utils/events'
import { LeaderboardItem } from '../components/LeaderboardItem'
import { EventGroupCard } from '../components/EventGroupCard'

export function HomePage() {
  const { tr } = useI18n()
  const navigate = useNavigate()
  const { predictions } = usePredictions()

  const today = todayString()
  const todayPredictions = predictions.filter((p) => p.date === today)
  const pendingCount = predictions.filter((p) => p.status === 'pending').length
  const overall = calcWinRate(predictions)

  const eventGroups = useMemo(
    () => groupByMatchName(predictions, { pendingOnly: true }),
    [predictions],
  )

  const leaderboard = useMemo(() => {
    return [...groupByExpert(predictions).entries()]
      .map(([name, picks]) => {
        const stats = calcWinRate(picks)
        return { name, ...stats }
      })
      .filter((e) => e.total > 0)
      .sort((a, b) => (b.rate ?? 0) - (a.rate ?? 0))
      .slice(0, 5)
  }, [predictions])

  return (
    <div className="page-content">
      <h1 className="page-title">{tr.appName}</h1>
      <p className="page-subtitle">{tr.home.title}</p>

      <div className="stat-grid">
        <div className="stat-card">
          <div className="stat-value">{todayPredictions.length}</div>
          <div className="stat-label">{tr.home.todayCount}</div>
        </div>
        <div className="stat-card">
          <div className="stat-value" style={{ color: pendingCount > 0 ? 'oklch(0.55 0.15 80)' : undefined }}>
            {pendingCount}
          </div>
          <div className="stat-label">{tr.home.pendingCount}</div>
        </div>
        <div className="stat-card" style={{ gridColumn: 'span 2' }}>
          <div className="stat-value">{formatWinRate(overall.rate)}</div>
          <div className="stat-label">
            {tr.stats.overall} · {overall.wins}W / {overall.losses}L
          </div>
        </div>
      </div>

      <div className="quick-actions">
        <Button variant="primary" fullWidth onPress={() => navigate('/add')}>
          <Plus size={18} />
          {tr.home.quickAdd}
        </Button>
        {pendingCount > 0 && (
          <Button variant="secondary" fullWidth onPress={() => navigate('/records?status=pending')}>
            <ClipboardList size={18} />
            {tr.home.quickVerify}
          </Button>
        )}
      </div>

      {eventGroups.length > 0 && (
        <>
          <div className="section-title">{tr.events.title}</div>
          <p className="section-hint">{tr.events.homeHint}</p>
          {eventGroups.map((group) => (
            <EventGroupCard key={group.matchName} group={group} />
          ))}
        </>
      )}

      {leaderboard.length > 0 ? (
        <>
          <div className="section-title">{tr.home.topExperts}</div>
          {leaderboard.map((item, i) => (
            <LeaderboardItem
              key={item.name}
              rank={i + 1}
              name={item.name}
              wins={item.wins}
              losses={item.losses}
              rate={item.rate}
              metaLabel={tr.stats.recordCount.replace('{n}', String(item.total))}
              onClick={() => navigate(`/expert/${encodeRouteParam(item.name)}`)}
            />
          ))}
        </>
      ) : (
        <div className="empty-state">
          <ClipboardList size={48} />
          <p>{tr.home.noData}</p>
          <p className="empty-state-hint">{tr.home.noDataHint}</p>
        </div>
      )}
    </div>
  )
}