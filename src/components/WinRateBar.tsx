export function WinRateBar({ rate }: { rate: number | null }) {
  const width = rate !== null ? `${Math.min(rate, 100)}%` : '0%'
  return (
    <div className="win-rate-bar">
      <div className="win-rate-fill" style={{ width }} />
    </div>
  )
}