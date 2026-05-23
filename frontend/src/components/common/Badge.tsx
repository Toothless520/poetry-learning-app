interface Props { name: string; icon?: string; earned?: boolean }

const badgeStyles: Record<string, string> = {
  '诗仙在世': 'bg-gradient-to-br from-gold-light via-gold to-gold-warm',
  '文采飞扬': 'bg-gradient-to-br from-vermillion-light via-vermillion to-vermillion-deep',
}

export default function Badge({ name, icon, earned = true }: Props) {
  const gradient = badgeStyles[name] || 'bg-gradient-to-br from-celadon-light via-celadon to-celadon'

  return (
    <div className={`flex flex-col items-center gap-1.5 ${!earned && 'opacity-20 grayscale'}`}>
      <div className={`w-14 h-14 rounded-xl ${gradient} flex items-center justify-center text-xl shadow-lg rotate-[-2deg] transform transition-transform hover:rotate-0 hover:scale-110 duration-300 relative`}>
        {/* Stamp border */}
        <div className="absolute inset-1.5 rounded-lg border border-white/30" />
        <span className="relative z-10">{icon || '🏅'}</span>
      </div>
      <span className="text-[10px] text-ink-muted font-medium text-center leading-tight tracking-wider">
        {name}
      </span>
    </div>
  )
}
