import { useNavigate } from 'react-router-dom'
import { Button } from '@heroui/react'
import { ClipboardList, Plus } from 'lucide-react'
import { useI18n } from '../i18n/context'
import { usePredictions } from '../hooks/usePredictions'
import { todayString } from '../utils/date'
import { calcWinRate, groupByExpert, formatWinRate } from '../utils/stats'
import { LeaderboardItem } from '../components/LeaderboardItem'

export function HomePage() {
  const { tr } = useI18n()
  const navigate = useNavigate()
  const { predictions } = usePredictions()

  const today = todayString()
  const todayPredictions = predictions.filter((p) => p.date === today)
  const pendingCount = predictions.filter((p) => p.status === 'pending').length
  const overall = calcWinRate(predictions)

  const expertGroups = groupByExpert(predictions)
  const leaderboard = [...expertGroups.entries()]
    .map(([name, picks]) => {
      const stats = calcWinRate(picks)
      return { name, ...stats }
    })
    .filter((e) => e.total > 0)
    .sort((a, b) => (b.rate ?? 0) - (a.rate ?? 0))
    .slice(0, 5)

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

      <div style={{ display: 'flex', gap: '0.75rem', margin: '1.25rem 0' }}>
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
            />
          ))}
        </>
      ) : (
        <div className="empty-state">
          <ClipboardList size={48} />
          <p>{tr.home.noData}</p>
          <p style={{ fontSize: '0.8125rem', marginTop: '0.5rem' }}>{tr.home.noDataHint}</p>
        </div>
      )}
    </div>
  )
}