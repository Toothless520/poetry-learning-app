export default function Loading({ text = '加载中...' }: { text?: string }) {
  return (
    <div className="flex flex-col items-center justify-center py-24 gap-5">
      {/* Ink brush loading animation */}
      <div className="relative w-16 h-16">
        <div className="absolute inset-0 rounded-full border-2 border-ink-faint/20" />
        <div className="absolute inset-0 rounded-full border-2 border-vermillion/60 border-t-transparent animate-spin" />
        <div className="absolute inset-2 rounded-full bg-vermillion-glow flex items-center justify-center">
          <span className="text-lg font-brush text-vermillion">墨</span>
        </div>
      </div>
      <p className="text-sm text-ink-muted tracking-wider animate-pulse">{text}</p>
    </div>
  )
}
