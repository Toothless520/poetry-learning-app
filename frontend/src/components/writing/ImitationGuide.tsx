interface GuideAspect {
  name: string
  description: string
  example_from_original: string
}

interface Props {
  guide: Record<string, GuideAspect>
}

const aspectIcons = ['❤️', '🏗️', '🔄', '👀']
const aspectColors = [
  { bg: 'bg-vermillion/5', border: 'border-vermillion/15', text: 'text-vermillion' },
  { bg: 'bg-gold/5', border: 'border-gold/15', text: 'text-gold' },
  { bg: 'bg-celadon/5', border: 'border-celadon/15', text: 'text-celadon' },
  { bg: 'bg-indigo/5', border: 'border-indigo/15', text: 'text-indigo' },
]

export default function ImitationGuide({ guide }: Props) {
  if (!guide) return null

  const aspects = Object.values(guide).filter(Boolean)

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2">
        <div className="w-1 h-5 rounded-full bg-vermillion" />
        <h3 className="font-display font-bold text-lg text-ink">🎯 从哪几个方面开始仿写？</h3>
      </div>

      <div className="grid gap-3">
        {aspects.map((aspect, i) => {
          const color = aspectColors[i] || aspectColors[0]
          return (
            <div
              key={i}
              className={`card-rice p-4 border-l-[3px] animate-page-turn ${color.border}`}
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <div className="flex items-center gap-2.5 mb-2">
                <span className="text-lg">{aspectIcons[i] || '💡'}</span>
                <div>
                  <h4 className={`font-display font-bold text-sm ${color.text}`}>
                    方面{i + 1}：{aspect.name}
                  </h4>
                </div>
              </div>

              <p className="text-xs text-ink-muted leading-relaxed mb-2 pl-8">
                {aspect.description}
              </p>

              {aspect.example_from_original && (
                <div className="ml-8 text-[11px] text-ink-muted/70 italic pl-2.5 py-1.5 border-l-2 border-ink-faint/20 bg-rice-warm/50 rounded-r-lg">
                  原诗示范：{aspect.example_from_original}
                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
