interface Props {
  value: string
  onChange: (v: string) => void
  disabled?: boolean
}

export default function WritingInput({ value, onChange, disabled }: Props) {
  return (
    <div className="space-y-2">
      <label className="flex items-center gap-2 text-sm font-medium text-ink">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--color-vermillion)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/>
        </svg>
        你的仿写作品
      </label>
      <div className="relative">
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          disabled={disabled}
          placeholder="在这里写下你的诗吧～&#10;&#10;比如按照原诗的风格，写一首你自己的月亮诗、春天诗……"
          className="w-full h-44 p-5 rounded-2xl border border-ink-faint/25 bg-paper text-sm leading-relaxed resize-none focus:outline-none focus:border-vermillion/50 focus:ring-4 focus:ring-vermillion-glow/50 transition-all placeholder:text-ink-faint font-classical"
          maxLength={500}
        />
        {/* Decorative corner */}
        <div className="absolute top-0 right-0 w-10 h-10 overflow-hidden rounded-tr-2xl">
          <div className="absolute top-0 right-0 w-8 h-8 bg-gradient-to-bl from-rice-warm to-transparent" />
        </div>
      </div>
      <div className="flex justify-between items-center">
        <span className="text-[10px] text-ink-muted tracking-wider">
          <span className="text-ink-faint">小提示：</span>想象你就是诗人！
        </span>
        <span className={`text-xs tracking-wider ${value.length >= 450 ? 'text-vermillion font-bold' : 'text-ink-muted'}`}>
          {value.length}/500
        </span>
      </div>
    </div>
  )
}
