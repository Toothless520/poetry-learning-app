interface Props {
  score: number
}

export default function ScoreMeter({ score }: Props) {
  let color = 'text-vermillion'
  let bg = 'bg-vermillion'
  let emoji = '🌱'
  let label = '继续加油'

  if (score >= 95) { color = 'text-gold'; bg = 'bg-gradient-to-r from-gold-light via-gold to-gold-warm'; emoji = '👑'; label = '小小诗仙' }
  else if (score >= 85) { color = 'text-vermillion-light'; bg = 'bg-gradient-to-r from-vermillion-light to-vermillion'; emoji = '🌟'; label = '才华横溢' }
  else if (score >= 70) { color = 'text-celadon'; bg = 'bg-celadon'; emoji = '✨'; label = '非常不错' }
  else if (score >= 55) { color = 'text-gold-warm'; bg = 'bg-gold'; emoji = '💪'; label = '继续加油' }

  return (
    <div className="text-center py-4 animate-stamp">
      {/* Emoji */}
      <div className="text-5xl mb-3 animate-float">{emoji}</div>

      {/* Score number */}
      <div className={`text-6xl font-bold font-display ${color} mb-1`}>
        {score}
        <span className="text-base text-ink-muted font-body font-normal ml-1">分</span>
      </div>

      {/* Label */}
      <p className="text-xs text-ink-muted tracking-[0.2em] mb-4 font-medium">{label}</p>

      {/* Progress bar */}
      <div className="w-full bg-ink-faint/15 rounded-full h-2.5 overflow-hidden">
        <div
          className={`h-full rounded-full transition-all duration-[1500ms] ease-out ${bg}`}
          style={{ width: `${score}%` }}
        />
      </div>

      {/* Tick marks */}
      <div className="flex justify-between mt-1">
        {[0, 25, 50, 75, 100].map((tick) => (
          <span key={tick} className="text-[9px] text-ink-faint">{tick}</span>
        ))}
      </div>
    </div>
  )
}
