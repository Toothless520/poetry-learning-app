export default function ErrorView({ msg = '出错了', onRetry }: { msg?: string; onRetry?: () => void }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 gap-4">
      <div className="w-16 h-16 rounded-full bg-vermillion-glow flex items-center justify-center">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--color-vermillion)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
        </svg>
      </div>
      <p className="text-sm text-ink-muted">{msg}</p>
      {onRetry && (
        <button onClick={onRetry} className="btn-seal text-sm px-6 py-2">
          重试
        </button>
      )}
    </div>
  )
}
