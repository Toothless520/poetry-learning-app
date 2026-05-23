interface Example {
  title: string
  content: string
  tips: string
}

interface Props {
  examples: Example[]
}

export default function ImitationExamples({ examples }: Props) {
  if (!examples?.length) return null

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2">
        <div className="w-1 h-5 rounded-full bg-gold" />
        <h3 className="font-display font-bold text-lg text-ink">📝 仿写例子参考</h3>
      </div>

      <div className="grid gap-4">
        {examples.map((ex, i) => (
          <div
            key={i}
            className="card-rice p-5 relative overflow-hidden animate-page-turn"
            style={{
              animationDelay: `${i * 0.15}s`,
              ...(i === 0
                ? { background: 'linear-gradient(135deg, var(--color-rice-warm) 0%, var(--color-paper) 100%)' }
                : { background: 'linear-gradient(135deg, var(--color-celadon-glow) 0%, var(--color-paper) 100%)' }
              ),
            }}
          >
            {/* Label badge */}
            <div className="flex items-center gap-2 mb-3">
              <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold tracking-wider ${
                i === 0
                  ? 'bg-gold/15 text-gold'
                  : 'bg-celadon/15 text-celadon'
              }`}>
                {i === 0 ? '🎭 致敬原诗' : '🚀 穿越现代'}
              </span>
              <span className="text-xs font-bold text-ink-muted">{ex.title}</span>
            </div>

            {/* Example poem */}
            <div className="font-display text-sm text-center leading-loose text-ink/80 mb-4 py-3 px-2 bg-paper/50 rounded-xl border border-ink-faint/10">
              {ex.content}
            </div>

            {/* Tips */}
            {ex.tips && (
              <div className="text-xs text-ink-muted leading-relaxed pl-3 py-2.5 rounded-lg"
                style={{ background: 'linear-gradient(135deg, var(--color-vermillion-glow) 0%, transparent 100%)' }}
              >
                <span className="inline-flex items-center gap-1 mr-1 px-1.5 py-0.5 bg-vermillion/10 text-vermillion-deep text-[10px] rounded font-bold tracking-wider mb-1.5">
                  💡 模仿要点
                </span>
                <p className="whitespace-pre-line">{ex.tips}</p>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
