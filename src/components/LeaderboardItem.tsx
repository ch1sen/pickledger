import { ChevronRight } from 'lucide-react'
import { formatWinRate } from '../utils/stats'
import { WinRateBar } from './WinRateBar'

interface LeaderboardItemProps {
  rank: number
  name: string
  wins: number
  losses: number
  rate: number | null
  metaLabel: string
  onClick?: () => void
}

export function LeaderboardItem({
  rank,
  name,
  wins,
  losses,
  rate,
  metaLabel,
  onClick,
}: LeaderboardItemProps) {
  const Tag = onClick ? 'button' : 'div'

  return (
    <Tag
      type={onClick ? 'button' : undefined}
      className={`leaderboard-item${onClick ? ' clickable' : ''}`}
      onClick={onClick}
    >
      <div className={`leaderboard-rank${rank <= 3 ? ' top' : ''}`}>{rank}</div>
      <div className="leaderboard-info">
        <div className="leaderboard-name">{name}</div>
        <div className="leaderboard-meta">
          {wins}W / {losses}L · {metaLabel}
        </div>
        <WinRateBar rate={rate} />
      </div>
      <div className="leaderboard-rate">{formatWinRate(rate)}</div>
      {onClick && <ChevronRight size={18} className="leaderboard-chevron" />}
    </Tag>
  )
}