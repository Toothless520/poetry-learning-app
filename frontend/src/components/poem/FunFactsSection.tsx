interface FunFact {
  title: string
  content: string
}

interface Props {
  facts: FunFact[]
}

const emojis = ['✨', '💫', '🎋', '🏮']

export default function FunFactsSection({ facts }: Props) {
  if (!facts?.length) return null

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2 mb-1">
        <div className="w-1 h-5 rounded-full bg-celadon" />
        <h3 className="font-display font-bold text-lg text-ink">趣味小知识</h3>
      </div>
      <div className="grid gap-3">
        {facts.map((f, i) => (
          <div
            key={i}
            className="relative overflow-hidden rounded-2xl p-5 animate-page-turn"
            style={{
              background: 'linear-gradient(135deg, var(--color-gold-glow) 0%, var(--color-rice-warm) 100%)',
              animationDelay: `${i * 0.1}s`,
            }}
          >
            {/* Decorative corner */}
            <div className="absolute -top-3 -right-3 w-16 h-16 bg-gold/8 rounded-full" />

            <div className="flex items-center gap-3 mb-2.5 relative">
              <div className="flex items-center justify-center w-9 h-9 rounded-full bg-paper shadow-ink">
                <span className="text-base">{emojis[i % 4]}</span>
              </div>
              <h4 className="font-display font-bold text-sm text-ink">{f.title}</h4>
            </div>
            <p className="text-sm text-ink-light leading-relaxed relative">{f.content}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
