interface Props {
  feedback: string
  goodPoints: string[]
  suggestions: string[]
  improvedVersion: string
}

export default function FeedbackCard({ feedback, goodPoints, suggestions, improvedVersion }: Props) {
  return (
    <div className="space-y-4 stagger">
      {/* Overall feedback */}
      <div className="card-rice p-5 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-vermillion via-gold to-celadon opacity-60" />
        <div className="flex items-start gap-3">
          <div className="w-8 h-8 rounded-full bg-vermillion-glow flex items-center justify-center shrink-0 mt-0.5">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--color-vermillion)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/>
              <path d="M19 10v2a7 7 0 0 1-14 0v-2"/>
              <line x1="12" y1="19" x2="12" y2="22"/>
            </svg>
          </div>
          <p className="text-sm text-ink leading-relaxed flex-1">{feedback}</p>
        </div>
      </div>

      {/* Good points */}
      {goodPoints?.length > 0 && (
        <div className="rounded-2xl p-5 border border-jade-light/50" style={{ background: 'linear-gradient(135deg, var(--color-jade-glow), var(--color-paper))' }}>
          <h4 className="flex items-center gap-2 text-xs font-bold text-jade tracking-[0.15em] mb-3 uppercase">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="20 6 9 17 4 12"/>
            </svg>
            写得特别好的地方
          </h4>
          <ul className="space-y-2">
            {goodPoints.map((p, i) => (
              <li key={i} className="text-sm text-ink flex gap-2.5 leading-relaxed">
                <span className="text-jade shrink-0 mt-0.5">
                  <svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="12" r="8"/></svg>
                </span>
                {p}
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Suggestions */}
      {suggestions?.length > 0 && (
        <div className="rounded-2xl p-5 border border-celadon-light/50" style={{ background: 'linear-gradient(135deg, var(--color-celadon-glow), var(--color-paper))' }}>
          <h4 className="flex items-center gap-2 text-xs font-bold text-celadon tracking-[0.15em] mb-3 uppercase">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>
            </svg>
            还可以试试这样
          </h4>
          <ul className="space-y-2">
            {suggestions.map((s, i) => (
              <li key={i} className="text-sm text-ink flex gap-2.5 leading-relaxed">
                <span className="text-celadon shrink-0 mt-0.5">
                  <svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="12" r="8"/></svg>
                </span>
                {s}
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Improved version */}
      {improvedVersion && (
        <div className="rounded-2xl p-5 border border-gold-light/50" style={{ background: 'linear-gradient(135deg, var(--color-gold-glow), var(--color-paper))' }}>
          <h4 className="flex items-center gap-2 text-xs font-bold text-gold tracking-[0.15em] mb-3 uppercase">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/>
            </svg>
            示范参考
          </h4>
          <p className="text-sm text-ink italic leading-relaxed font-classical">{improvedVersion}</p>
        </div>
      )}
    </div>
  )
}
