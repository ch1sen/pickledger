import { useMemo } from 'react'
import { useParams } from 'react-router-dom'
import { useI18n } from '../i18n/context'
import { usePredictions } from '../hooks/usePredictions'
import { DetailHeader } from '../components/DetailHeader'
import { StatusBadge } from '../components/StatusBadge'
import { SportTag } from '../components/SportTag'
import { decodeRouteParam } from '../utils/events'
import { formatDate } from '../utils/date'

export function EventDetailPage() {
  const { matchKey = '' } = useParams()
  const matchName = decodeRouteParam(matchKey)
  const { tr, lang } = useI18n()
  const { predictions, verifyPrediction } = usePredictions()

  const picks = useMemo(
    () =>
      predictions
        .filter((p) => p.matchName?.trim() === matchName)
        .sort((a, b) => b.createdAt - a.createdAt),
    [predictions, matchName],
  )

  const pendingCount = picks.filter((p) => p.status === 'pending').length
  const experts = [...new Set(picks.map((p) => p.expert))]

  if (!matchName) {
    return (
      <div className="page-content">
        <DetailHeader title={tr.detail.notFound} />
      </div>
    )
  }

  return (
    <div className="page-content">
      <DetailHeader
        title={matchName}
        subtitle={tr.detail.eventSubtitle
          .replace('{experts}', String(experts.length))
          .replace('{pending}', String(pendingCount))}
      />

      {picks.length === 0 ? (
        <div className="empty-state">
          <p>{tr.detail.noPicks}</p>
        </div>
      ) : (
        <div className="event-detail-list">
          {picks.map((p) => (
            <div key={p.id} className="event-detail-item">
              <div className="event-detail-item-header">
                <div>
                  <div className="expert-name">{p.expert}</div>
                  <div className="card-date">{formatDate(p.date, lang)}</div>
                </div>
                <StatusBadge status={p.status} />
              </div>
              <SportTag sport={p.sportType} />
              <div className="prediction-text">{p.prediction}</div>
              {p.notes && <div className="match-name">{p.notes}</div>}
              {p.status === 'pending' && (
                <div className="verify-grid verify-grid--compact">
                  <button type="button" className="verify-chip win" onClick={() => verifyPrediction(p.id, 'win')}>
                    {tr.records.verifyWin}
                  </button>
                  <button type="button" className="verify-chip loss" onClick={() => verifyPrediction(p.id, 'loss')}>
                    {tr.records.verifyLoss}
                  </button>
                  <button type="button" className="verify-chip push" onClick={() => verifyPrediction(p.id, 'push')}>
                    {tr.records.verifyPush}
                  </button>
                  <button type="button" className="verify-chip void" onClick={() => verifyPrediction(p.id, 'void')}>
                    {tr.records.verifyVoid}
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}