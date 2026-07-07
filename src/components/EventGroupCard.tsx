import { useNavigate } from 'react-router-dom'
import { ChevronRight, Users } from 'lucide-react'
import { useI18n } from '../i18n/context'
import { formatDate } from '../utils/date'
import type { EventGroup } from '../utils/events'
import { encodeRouteParam } from '../utils/events'
import { getSportLabel } from '../utils/sports'

const PREVIEW_LIMIT = 3

export function EventGroupCard({ group }: { group: EventGroup }) {
  const { tr, lang } = useI18n()
  const navigate = useNavigate()

  const preview = group.predictions.slice(0, PREVIEW_LIMIT)
  const sportLabel = group.sportTypes
    .map((s) => getSportLabel(s, tr.sports))
    .join(' · ')

  return (
    <button
      type="button"
      className="event-group-card"
      onClick={() => navigate(`/event/${encodeRouteParam(group.matchName)}`)}
    >
      <div className="event-group-card-header">
        <div className="event-group-card-title">{group.matchName}</div>
        <ChevronRight size={18} className="event-group-chevron" />
      </div>
      <div className="event-group-card-meta">
        <span>{sportLabel}</span>
        <span>·</span>
        <span>{formatDate(group.latestDate, lang)}</span>
        <span>·</span>
        <span className="event-group-experts">
          <Users size={12} />
          {tr.events.expertCount.replace('{n}', String(group.expertCount))}
        </span>
        {group.pendingCount > 0 && (
          <span className="event-group-pending">
            {tr.events.pendingCount.replace('{n}', String(group.pendingCount))}
          </span>
        )}
      </div>
      <div className="event-group-picks">
        {preview.map((p) => (
          <div key={p.id} className="event-group-pick">
            <span className="event-group-pick-expert">{p.expert}</span>
            <span className="event-group-pick-text">{p.prediction}</span>
          </div>
        ))}
        {group.predictions.length > PREVIEW_LIMIT && (
          <div className="event-group-more">
            {tr.events.morePicks.replace('{n}', String(group.predictions.length - PREVIEW_LIMIT))}
          </div>
        )}
      </div>
    </button>
  )
}