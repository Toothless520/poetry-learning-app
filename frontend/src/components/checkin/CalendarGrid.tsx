interface Props {
  data: { date: string; count: number }[]
}

export default function CalendarGrid({ data }: Props) {
  const dateSet = new Set(data.map((d) => d.date))

  const today = new Date()
  const year = today.getFullYear()
  const month = today.getMonth()
  const firstDay = new Date(year, month, 1).getDay()
  const daysInMonth = new Date(year, month + 1, 0).getDate()

  const weeks: { day: number; dateStr: string; checked: boolean }[][] = []
  let currentWeek: typeof weeks[0] = []

  for (let i = 0; i < firstDay; i++) currentWeek.push({ day: 0, dateStr: '', checked: false })
  for (let d = 1; d <= daysInMonth; d++) {
    const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`
    currentWeek.push({ day: d, dateStr, checked: dateSet.has(dateStr) })
    if (currentWeek.length === 7) { weeks.push(currentWeek); currentWeek = [] }
  }
  if (currentWeek.length > 0) weeks.push(currentWeek)

  const weekHeaders = ['日', '一', '二', '三', '四', '五', '六']

  return (
    <div>
      {/* Headers */}
      <div className="grid grid-cols-7 gap-1 mb-2">
        {weekHeaders.map((w, i) => (
          <div key={w} className={`text-center text-[10px] font-medium tracking-wider py-1 ${
            i === 0 || i === 6 ? 'text-vermillion/50' : 'text-ink-muted'
          }`}>
            {w}
          </div>
        ))}
      </div>

      {/* Grid */}
      <div className="flex flex-col gap-1">
        {weeks.map((week, wi) => (
          <div key={wi} className="grid grid-cols-7 gap-1">
            {week.map((d, di) => (
              <div key={di} className="aspect-square flex items-center justify-center">
                {d.day > 0 && (
                  <div
                    className={`w-full h-full rounded-lg flex items-center justify-center text-xs font-medium transition-all ${
                      d.checked
                        ? 'bg-vermillion text-white shadow-vermillion font-bold'
                        : 'bg-ink-faint/8 text-ink-muted'
                    } ${d.day === today.getDate() && !d.checked
                        ? 'ring-1 ring-vermillion ring-offset-1'
                        : ''
                    }`}
                  >
                    {d.day}
                  </div>
                )}
              </div>
            ))}
          </div>
        ))}
      </div>

      {/* Legend */}
      <div className="flex items-center justify-center gap-4 mt-3 pt-3 border-t border-ink-faint/15">
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-3 rounded bg-vermillion" />
          <span className="text-[10px] text-ink-muted">已打卡</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-3 rounded bg-ink-faint/8" />
          <span className="text-[10px] text-ink-muted">未打卡</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-3 rounded ring-1 ring-vermillion" />
          <span className="text-[10px] text-ink-muted">今天</span>
        </div>
      </div>
    </div>
  )
}
