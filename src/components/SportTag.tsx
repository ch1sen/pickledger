import { useI18n } from '../i18n/context'
import { getSportEmoji, getSportLabel } from '../utils/sports'

export function SportTag({ sport }: { sport: string }) {
  const { tr } = useI18n()
  return (
    <span className="sport-tag">
      {getSportEmoji(sport)} {getSportLabel(sport, tr.sports)}
    </span>
  )
}