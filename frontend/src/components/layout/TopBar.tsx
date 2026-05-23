import { useNavigate } from 'react-router-dom'

interface Props {
  title: string
  showBack?: boolean
  action?: React.ReactNode
}

export default function TopBar({ title, showBack = false, action }: Props) {
  const navigate = useNavigate()

  return (
    <header className="sticky top-0 z-40 bg-rice/80 backdrop-blur-md border-b border-ink-faint/20 px-5 py-3 flex items-center justify-between safe-top">
      <div className="flex items-center gap-3">
        {showBack ? (
          <button
            onClick={() => navigate(-1)}
            className="w-9 h-9 flex items-center justify-center rounded-full bg-paper border border-ink-faint/30 shadow-ink hover:shadow-card transition-all text-ink-muted hover:text-vermillion active:scale-95"
            aria-label="返回"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M15 18l-6-6 6-6"/>
            </svg>
          </button>
        ) : (
          <div className="w-1 h-5 rounded-full bg-vermillion/60" />
        )}
        <h1 className="text-lg font-bold text-ink font-display tracking-wide">{title}</h1>
      </div>
      {action && <div>{action}</div>}
    </header>
  )
}
