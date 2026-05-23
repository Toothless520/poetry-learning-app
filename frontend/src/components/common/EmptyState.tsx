export default function EmptyState({ icon, text = '暂无内容' }: { icon?: string; text?: string }) {
  return (
    <div className="flex flex-col items-center justify-center py-20 gap-4">
      <div className="text-5xl opacity-40">{icon || '🍃'}</div>
      <p className="text-sm text-ink-muted tracking-wider">{text}</p>
    </div>
  )
}
