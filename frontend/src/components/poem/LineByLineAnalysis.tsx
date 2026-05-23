interface LineItem {
  line: string
  pinyin: string
  interpretation: string
  visual_cue: string
  poet_technique?: string
  modern_link?: string
}

interface Props {
  lines: LineItem[]
}

export default function LineByLineAnalysis({ lines }: Props) {
  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2 mb-4">
        <div className="w-1 h-5 rounded-full bg-vermillion" />
        <h3 className="font-display font-bold text-lg text-ink">逐句讲解</h3>
      </div>
      {lines.map((item, i) => (
        <details key={i} className="group card-rice overflow-hidden" open={i === 0}>
          <summary className="px-5 py-4 cursor-pointer flex items-center justify-between hover:bg-vermillion-glow/50 transition-colors list-none">
            <span className="font-display text-base text-ink font-medium">{item.line}</span>
            <svg
              className="w-4 h-4 text-ink-muted group-open:rotate-180 transition-transform duration-300"
              viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"
            >
              <path d="M6 9l6 6 6-6"/>
            </svg>
          </summary>
          <div className="px-5 pb-4 space-y-3 border-t border-ink-faint/15 pt-4">
            {/* Pinyin */}
            {item.pinyin && (
              <p className="text-xs text-ink-muted tracking-wide italic font-classical">{item.pinyin}</p>
            )}

            {/* 白话解释 */}
            <p className="text-sm text-ink leading-relaxed">
              <span className="inline-flex items-center gap-1 mr-1.5 px-2 py-0.5 bg-vermillion-glow text-vermillion-deep text-[10px] rounded-full font-bold tracking-wider">
                白话
              </span>
              {item.interpretation}
            </p>

            {/* 诗人的小心机 */}
            {item.poet_technique && (
              <p className="text-xs text-ink-muted leading-relaxed pl-3 py-2 rounded-lg"
                style={{ background: 'linear-gradient(135deg, var(--color-gold-glow) 0%, transparent 100%)' }}
              >
                <span className="inline-flex items-center gap-1 mr-1 px-1.5 py-0.5 bg-gold/15 text-gold text-[10px] rounded font-bold tracking-wider">
                  🎩 诗人的小心机
                </span>
                {item.poet_technique}
              </p>
            )}

            {/* 画面 */}
            {item.visual_cue && (
              <p className="text-xs text-ink-muted/70 leading-relaxed pl-1 border-l-2 border-celadon-light">
                <span className="text-celadon font-medium">🎨 画面 — </span>
                {item.visual_cue}
              </p>
            )}

            {/* 穿越小剧场 */}
            {item.modern_link && (
              <p className="text-xs text-ink-muted leading-relaxed pl-3 py-2 rounded-lg"
                style={{ background: 'linear-gradient(135deg, var(--color-celadon-glow) 0%, transparent 100%)' }}
              >
                <span className="inline-flex items-center gap-1 mr-1 px-1.5 py-0.5 bg-celadon/15 text-celadon text-[10px] rounded font-bold tracking-wider">
                  🕰️ 穿越到今天
                </span>
                {item.modern_link}
              </p>
            )}
          </div>
        </details>
      ))}
    </div>
  )
}
