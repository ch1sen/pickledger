import { useMemo } from 'react'
import { useParams } from 'react-router-dom'
import { useI18n } from '../i18n/context'
import { usePredictions } from '../hooks/usePredictions'
import { DetailHeader } from '../components/DetailHeader'
import { PredictionCard } from '../components/PredictionCard'
import { WinRateBar } from '../components/WinRateBar'
import { calcWinRate, formatWinRate } from '../utils/stats'
import { decodeRouteParam } from '../utils/events'

export function ExpertDetailPage() {
  const { expertName = '' } = useParams()
  const expert = decodeRouteParam(expertName)
  const { tr } = useI18n()
  const { predictions } = usePredictions()

  const picks = useMemo(
    () =>
      predictions
        .filter((p) => p.expert === expert)
        .sort((a, b) => b.date.localeCompare(a.date) || b.createdAt - a.createdAt),
    [predictions, expert],
  )

  const stats = calcWinRate(picks)

  if (!expert) {
    return (
      <div className="page-content">
        <DetailHeader title={tr.detail.notFound} />
      </div>
    )
  }

  return (
    <div className="page-content">
      <DetailHeader
        title={expert}
        subtitle={tr.detail.expertSubtitle}
      />

      <div className="stat-card" style={{ marginBottom: '1.25rem' }}>
        <div className="stat-value">{formatWinRate(stats.rate)}</div>
        <WinRateBar rate={stats.rate} />
        <div className="stat-breakdown">
          <span>{tr.stats.wins}: {stats.wins}</span>
          <span>{tr.stats.losses}: {stats.losses}</span>
          <span>{tr.stats.pushes}: {stats.pushes}</span>
          <span>{tr.stats.pending}: {stats.pending}</span>
          <span>{tr.detail.totalPicks}: {picks.length}</span>
        </div>
      </div>

      {picks.length === 0 ? (
        <div className="empty-state">
          <p>{tr.detail.noPicks}</p>
        </div>
      ) : (
        picks.map((p) => <PredictionCard key={p.id} prediction={p} />)
      )}
    </div>
  )
}