import type { PredictionStatus } from '../types'
import { useI18n } from '../i18n/context'

const STATUS_CLASS: Record<PredictionStatus, string> = {
  pending: 'status-pending',
  win: 'status-win',
  loss: 'status-loss',
  push: 'status-push',
  void: 'status-void',
}

export function StatusBadge({ status }: { status: PredictionStatus }) {
  const { tr } = useI18n()
  return (
    <span className={`status-badge ${STATUS_CLASS[status]}`}>
      {tr.status[status]}
    </span>
  )
}