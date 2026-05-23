import { useState } from 'react'

interface Props {
  onCheckIn: () => Promise<{ streak: number; total: number } | null>
  streak: number
}

export default function CheckInButton({ onCheckIn, streak }: Props) {
  const [loading, setLoading] = useState(false)
  const [celebrate, setCelebrate] = useState(false)

  const handleClick = async () => {
    setLoading(true)
    const result = await onCheckIn()
    setLoading(false)
    if (result) {
      setCelebrate(true)
      setTimeout(() => setCelebrate(false), 2400)
    }
  }

  return (
    <div className="relative">
      <button
        onClick={handleClick}
        disabled={loading}
        className="btn-seal w-full relative overflow-hidden"
      >
        {loading ? (
          <span className="flex items-center gap-2">
            <span className="animate-spin inline-block w-4 h-4 border-2 border-white/30 border-t-white rounded-full" />
            正在打卡...
          </span>
        ) : (
          <span className="flex items-center gap-2">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="20 6 9 17 4 12"/>
            </svg>
            打卡背诵
          </span>
        )}
      </button>

      {streak > 0 && (
        <div className="text-center mt-2.5">
          <span className="inline-flex items-center gap-1 text-xs text-ink-muted">
            <span className="text-gold text-sm">🔥</span>
            已连续打卡{' '}
            <span className="text-vermillion font-bold text-lg font-display">{streak}</span>{' '}
            天
          </span>
        </div>
      )}

      {/* Celebration particles */}
      {celebrate && (
        <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
          {['🌸', '✨', '🎋', '💮', '🏮'].map((e, i) => (
            <span
              key={i}
              className="absolute text-xl animate-confetti"
              style={{
                left: `${15 + i * 18}%`,
                animationDelay: `${i * 0.12}s`,
              }}
            >
              {e}
            </span>
          ))}
        </div>
      )}
    </div>
  )
}
