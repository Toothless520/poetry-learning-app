interface KeyWord {
  word: string
  pinyin: string
  // New fields (preferred)
  word_deconstruction?: string
  why_this_word?: string
  daily_usage?: string
  // Old fields (backward compat)
  explanation?: string
  example?: string
}

interface Props {
  words: KeyWord[]
}

export default function KeyWordsSection({ words }: Props) {
  if (!words?.length) return null

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2 mb-1">
        <div className="w-1 h-5 rounded-full bg-gold" />
        <h3 className="font-display font-bold text-lg text-ink">关键字词放大镜</h3>
      </div>
      <div className="grid gap-4">
        {words.map((w, i) => {
          const deconstruction = w.word_deconstruction || w.explanation || ''
          const whyWord = w.why_this_word || ''
          const usage = w.daily_usage || w.example || ''

          return (
            <div
              key={i}
              className="card-rice p-5 relative overflow-hidden animate-page-turn"
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              {/* Gold accent corner */}
              <div className="absolute top-0 right-0 w-12 h-12 bg-gradient-to-bl from-gold/8 to-transparent rounded-bl-3xl" />

              {/* Word header */}
              <div className="flex items-center gap-3 mb-4">
                <div className="flex items-center justify-center min-w-[2.5rem] h-10 rounded-lg bg-gold-glow">
                  <span className="font-brush text-2xl text-gold leading-none">{w.word}</span>
                </div>
                <div>
                  <span className="font-display text-lg font-bold text-ink">{w.word}</span>
                  {w.pinyin && (
                    <span className="ml-2 text-xs text-ink-muted font-classical">{w.pinyin}</span>
                  )}
                </div>
              </div>

              {/* 拆字游戏 */}
              {deconstruction && (
                <div className="mb-3">
                  <p className="text-xs font-bold text-ink-muted mb-1 flex items-center gap-1">
                    <span className="text-base">🧩</span> 拆字游戏
                  </p>
                  <p className="text-sm text-ink leading-relaxed pl-5">{deconstruction}</p>
                </div>
              )}

              {/* 为什么选它 */}
              {whyWord && (
                <div className="mb-3">
                  <p className="text-xs font-bold text-ink-muted mb-1 flex items-center gap-1">
                    <span className="text-base">🤔</span> 诗人为什么选它
                  </p>
                  <p className="text-sm text-ink leading-relaxed pl-5">{whyWord}</p>
                </div>
              )}

              {/* 生活中的它 */}
              {usage && (
                <div>
                  <p className="text-xs font-bold text-ink-muted mb-1 flex items-center gap-1">
                    <span className="text-base">💬</span> 生活中怎么用
                  </p>
                  <p className="text-xs text-ink-muted italic pl-5 py-2 bg-rice-cool rounded-lg leading-relaxed">
                    {usage}
                  </p>
                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
