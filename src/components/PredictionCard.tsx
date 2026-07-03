import { Button } from '@heroui/react'
import { Ban, Pencil, Trash2 } from 'lucide-react'
import type { Prediction, PredictionStatus } from '../types'
import { useI18n } from '../i18n/context'
import { formatDate } from '../utils/date'
import { StatusBadge } from './StatusBadge'
import { SportTag } from './SportTag'

interface PredictionCardProps {
  prediction: Prediction
  showVerify?: boolean
  onVerify?: (status: PredictionStatus) => void
  onEdit?: () => void
  onDelete?: () => void
}

export function PredictionCard({
  prediction,
  showVerify = false,
  onVerify,
  onEdit,
  onDelete,
}: PredictionCardProps) {
  const { tr, lang } = useI18n()

  return (
    <div className="prediction-card">
      <div className="prediction-card-header">
        <div>
          <div className="expert-name">{prediction.expert}</div>
          <div className="card-date">{formatDate(prediction.date, lang)}</div>
        </div>
        <StatusBadge status={prediction.status} />
      </div>

      <SportTag sport={prediction.sportType} />

      {prediction.matchName && (
        <div className="match-name">{prediction.matchName}</div>
      )}
      <div className="prediction-text">{prediction.prediction}</div>
      {prediction.notes && (
        <div className="match-name">{prediction.notes}</div>
      )}

      {showVerify && prediction.status === 'pending' && onVerify && (
        <div className="verify-grid">
          <Button variant="primary" size="sm" onPress={() => onVerify('win')}>
            ✓ {tr.records.verifyWin}
          </Button>
          <Button variant="danger" size="sm" onPress={() => onVerify('loss')}>
            ✗ {tr.records.verifyLoss}
          </Button>
          <Button variant="secondary" size="sm" onPress={() => onVerify('push')}>
            — {tr.records.verifyPush}
          </Button>
          <Button variant="ghost" size="sm" onPress={() => onVerify('void')}>
            <Ban size={14} />
            {tr.records.verifyVoid}
          </Button>
        </div>
      )}

      {showVerify && prediction.status !== 'pending' && onVerify && (
        <div className="verify-grid verify-grid--compact">
          <Button variant="ghost" size="sm" onPress={() => onVerify('pending')}>
            {tr.status.pending}
          </Button>
          <Button variant="ghost" size="sm" onPress={() => onVerify('win')}>
            {tr.records.verifyWin}
          </Button>
          <Button variant="ghost" size="sm" onPress={() => onVerify('loss')}>
            {tr.records.verifyLoss}
          </Button>
          <Button variant="ghost" size="sm" onPress={() => onVerify('push')}>
            {tr.records.verifyPush}
          </Button>
        </div>
      )}

      {(onEdit || onDelete) && (
        <div className="card-actions">
          {onEdit && (
            <Button variant="ghost" size="sm" onPress={onEdit}>
              <Pencil size={14} />
              {tr.records.edit}
            </Button>
          )}
          {onDelete && (
            <Button variant="ghost" size="sm" onPress={onDelete}>
              <Trash2 size={14} />
              {tr.records.delete}
            </Button>
          )}
        </div>
      )}
    </div>
  )
}