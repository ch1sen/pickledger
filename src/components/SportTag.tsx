import type { SportType } from '../types'
import { SPORT_EMOJI } from '../utils/constants'
import { useI18n } from '../i18n/context'

export function SportTag({ sport }: { sport: SportType }) {
  const { tr } = useI18n()
  return (
    <span className="sport-tag">
      {SPORT_EMOJI[sport]} {tr.sports[sport]}
    </span>
  )
}