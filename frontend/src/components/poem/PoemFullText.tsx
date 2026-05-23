interface Props {
  title: string
  author: string
  dynasty: string
  content: string
}

export default function PoemFullText({ title, author, dynasty, content }: Props) {
  const lines = content.split('\n').filter(Boolean)

  return (
    <div className="relative overflow-hidden rounded-3xl card-rice animate-page-turn">
      {/* Rice paper texture overlay */}
      <div className="absolute inset-0 opacity-[0.03] bg-repeat"
        style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.04'/%3E%3C/svg%3E")` }}
      />

      {/* Top decorative border */}
      <div className="absolute top-0 left-6 right-6 h-[2px] bg-gradient-to-r from-transparent via-vermillion/30 to-transparent" />

      <div className="relative p-8 text-center">
        {/* Dynasty & Author */}
        <div className="flex items-center justify-center gap-3 mb-5">
          <span className="h-[1px] w-8 bg-ink-faint" />
          <span className="text-xs tracking-[0.2em] text-ink-muted font-body uppercase">
            {dynasty} · {author}
          </span>
          <span className="h-[1px] w-8 bg-ink-faint" />
        </div>

        {/* Title with vermillion accent */}
        <h2 className="font-brush text-3xl text-ink mb-6 leading-relaxed">
          {title}
        </h2>

        {/* Poem content — each line with staggered reveal */}
        <div className="poem-content space-y-1.5">
          {lines.map((line, i) => (
            <p
              key={i}
              className="leading-loose animate-page-turn"
              style={{ animationDelay: `${0.1 + i * 0.08}s` }}
            >
              {line}
            </p>
          ))}
        </div>

        {/* Vermillion seal decoration */}
        <div className="mt-6 flex justify-center">
          <div className="seal-stamp animate-stamp" style={{ animationDelay: '0.6s' }}>
            诗
          </div>
        </div>
      </div>

      {/* Bottom decorative border */}
      <div className="absolute bottom-0 left-6 right-6 h-[2px] bg-gradient-to-r from-transparent via-ink-faint/30 to-transparent" />
    </div>
  )
}
