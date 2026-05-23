import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { checkinApi } from '../api/client'
import { useUserStore } from '../store'
import StreakDisplay from '../components/checkin/StreakDisplay'
import CalendarGrid from '../components/checkin/CalendarGrid'
import Badge from '../components/common/Badge'
import Loading from '../components/common/Loading'

export default function Profile() {
  const { userId, username, isLoggedIn, logout } = useUserStore()
  const [stats, setStats] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (userId) loadStats()
    else setLoading(false)
  }, [userId])

  const loadStats = async () => {
    try { const res = await checkinApi.stats(userId!); setStats(res.data) }
    catch { setStats(null) }
    setLoading(false)
  }

  if (loading) return <Loading />

  if (!isLoggedIn) {
    return (
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
        className="flex flex-col items-center justify-center min-h-screen px-5 text-center gap-5 pb-20">
        <div className="w-20 h-20 rounded-full bg-rice-warm flex items-center justify-center">
          <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="var(--color-ink-muted)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>
          </svg>
        </div>
        <div>
          <h2 className="font-display text-xl font-bold text-ink mb-1">还没有登录哦</h2>
          <p className="text-sm text-ink-muted">注册账号后可以打卡、看统计、集徽章</p>
        </div>
        <button onClick={() => window.location.hash = '/'} className="btn-seal">
          回首页注册
        </button>
      </motion.div>
    )
  }

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      className="px-5 pt-4 pb-28 space-y-6">
      {/* ═══ User Card ═══ */}
      <div className="flex items-center justify-between pt-3">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-vermillion to-vermillion-light flex items-center justify-center shadow-vermillion">
            <span className="font-brush text-2xl text-white">{username[0]}</span>
          </div>
          <div>
            <h1 className="font-display font-bold text-xl text-ink">{username}</h1>
            <p className="text-xs text-ink-muted tracking-wider">古诗小达人</p>
          </div>
        </div>
        <button onClick={logout} className="text-xs text-ink-muted hover:text-vermillion transition-colors tracking-wider">
          退出登录
        </button>
      </div>

      {/* ═══ Streak Stats ═══ */}
      {stats && (
        <StreakDisplay
          currentStreak={stats.current_streak}
          longestStreak={stats.longest_streak}
          total={stats.total_checkins}
        />
      )}

      {/* ═══ Calendar ═══ */}
      <section>
        <div className="flex items-center gap-2 mb-3">
          <div className="w-1 h-4 rounded-full bg-vermillion" />
          <h3 className="font-display font-bold text-base text-ink">本月打卡日历</h3>
        </div>
        <div className="card-rice p-4">
          <CalendarGrid data={stats?.monthly_data || []} />
        </div>
      </section>

      {/* ═══ Badges ═══ */}
      {stats?.badges?.length > 0 && (
        <section>
          <div className="flex items-center gap-2 mb-3">
            <div className="w-1 h-4 rounded-full bg-gold" />
            <h3 className="font-display font-bold text-base text-ink">我的徽章</h3>
            <span className="text-[10px] text-ink-muted ml-1">{stats.badges.length}枚</span>
          </div>
          <div className="grid grid-cols-4 gap-4">
            {stats.badges.map((b: string) => (
              <Badge key={b} name={b} />
            ))}
          </div>
        </section>
      )}

      {/* ═══ Writing Stats ═══ */}
      {stats && (
        <section>
          <div className="flex items-center gap-2 mb-3">
            <div className="w-1 h-4 rounded-full bg-celadon" />
            <h3 className="font-display font-bold text-base text-ink">仿写统计</h3>
          </div>
          <div className="card-rice p-5">
            <div className="flex gap-8">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-vermillion-glow flex items-center justify-center">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--color-vermillion)" strokeWidth="2" strokeLinecap="round">
                    <path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/>
                  </svg>
                </div>
                <div>
                  <div className="text-xl font-bold font-display text-ink">{stats.total_writings}</div>
                  <div className="text-[10px] text-ink-muted tracking-wider">创作数量</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gold-glow flex items-center justify-center">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--color-gold)" strokeWidth="2" strokeLinecap="round">
                    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
                  </svg>
                </div>
                <div>
                  <div className="text-xl font-bold font-display text-ink">{stats.avg_score || 0}</div>
                  <div className="text-[10px] text-ink-muted tracking-wider">平均得分</div>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ═══ Footer ═══ */}
      <div className="text-center pt-2 pb-6">
        <div className="scroll-divider">
          <span className="font-brush text-base text-ink-faint">不积跬步 无以至千里</span>
        </div>
      </div>
    </motion.div>
  )
}
