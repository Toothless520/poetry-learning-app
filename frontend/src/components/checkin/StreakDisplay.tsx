interface Props {
  currentStreak: number
  longestStreak: number
  total: number
}

export default function StreakDisplay({ currentStreak, longestStreak, total }: Props) {
  const items = [
    {
      label: '当前连续',
      value: currentStreak,
      suffix: '天',
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/>
        </svg>
      ),
      accent: 'text-vermillion',
      bg: 'bg-vermillion-glow',
    },
    {
      label: '最长记录',
      value: longestStreak,
      suffix: '天',
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="8" r="6"/>
          <path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/>
        </svg>
      ),
      accent: 'text-gold',
      bg: 'bg-gold-glow',
    },
    {
      label: '累计打卡',
      value: total,
      suffix: '次',
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/>
          <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>
        </svg>
      ),
      accent: 'text-indigo',
      bg: 'bg-rice-cool',
    },
  ]

  return (
    <div className="flex gap-3">
      {items.map((item) => (
        <div
          key={item.label}
          className={`flex-1 ${item.bg} rounded-2xl p-4 text-center relative overflow-hidden`}
        >
          <div className={`flex justify-center mb-2 ${item.accent}`}>
            {item.icon}
          </div>
          <div className={`text-2xl font-bold font-display ${item.accent}`}>
            {item.value}
            <span className="text-xs text-ink-muted font-normal ml-0.5">{item.suffix}</span>
          </div>
          <div className="text-[10px] text-ink-muted tracking-wider mt-1">{item.label}</div>
        </div>
      ))}
    </div>
  )
}
