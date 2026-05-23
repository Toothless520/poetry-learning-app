import { useNavigate } from 'react-router-dom'

interface Props {
  id: number
  title: string
  author: string
  dynasty: string
  category: string
  difficulty: number
  contentPreview: string
}

const difficultyChars = (n: number) => {
  const full = '●'.repeat(n)
  const empty = '○'.repeat(5 - n)
  return { full, empty }
}

const categoryStyles: Record<string, string> = {
  '思乡': 'bg-indigo text-white',
  '写景': 'bg-celadon text-white',
  '哲理': 'bg-vermillion/80 text-white',
  '咏物': 'bg-gold/80 text-white',
  '送别': 'bg-indigo-light/80 text-white',
  '亲情': 'bg-vermillion-light/80 text-white',
  '边塞': 'bg-ink-muted text-white',
  '田园': 'bg-jade/80 text-white',
  '节日': 'bg-vermillion-light/80 text-white',
  '叙事': 'bg-celadon-light text-ink',
  '爱国': 'bg-vermillion-deep text-white',
  '抒情': 'bg-indigo-light/80 text-white',
}

export default function PoemCard({ id, title, author, dynasty, category, difficulty, contentPreview }: Props) {
  const navigate = useNavigate()
  const tagStyle = categoryStyles[category] || 'bg-ink-faint text-ink'

  return (
    <div
      onClick={() => navigate(`/poem/${id}`)}
      className="card-rice p-5 cursor-pointer active:scale-[0.98] transition-all duration-300 group relative overflow-hidden"
    >
      {/* Hover ink line */}
      <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-vermillion/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 min-w-0">
          {/* Title row */}
          <div className="flex items-center gap-2 mb-1.5">
            <h3 className="font-display font-bold text-lg text-ink truncate">{title}</h3>
          </div>
          <p className="text-xs text-ink-muted tracking-wide">
            {dynasty} · {author}
          </p>
        </div>
        <span className={`shrink-0 text-[10px] px-2.5 py-1 rounded-full font-medium tracking-wider ${tagStyle}`}>
          {category}
        </span>
      </div>

      {/* Preview text */}
      <p className="text-sm text-ink-muted/80 mt-2.5 line-clamp-2 leading-relaxed font-classical">
        {contentPreview}
      </p>

      {/* Bottom row */}
      <div className="flex items-center justify-between mt-3 pt-3 border-t border-ink-faint/15">
        <div className="flex items-center gap-0.5 text-[10px] tracking-[0.1em]">
          <span className="text-gold">{difficultyChars(difficulty).full}</span>
          <span className="text-ink-faint">{difficultyChars(difficulty).empty}</span>
        </div>
        <span className="text-[10px] text-ink-muted group-hover:text-vermillion transition-colors tracking-wider">
          查看解析 →
        </span>
      </div>
    </div>
  )
}
