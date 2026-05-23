import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { poemApi } from '../api/client'
import { useUserStore } from '../store'
import PoemCard from '../components/poem/PoemCard'
import Loading from '../components/common/Loading'
import ErrorView from '../components/common/ErrorView'

export default function Home() {
  const navigate = useNavigate()
  const { isLoggedIn, username } = useUserStore()
  const [poemOfDay, setPoemOfDay] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [showAuth, setShowAuth] = useState(false)

  useEffect(() => {
    poemApi.poemOfDay()
      .then((res) => setPoemOfDay(res.data))
      .catch(() => setError('获取每日一诗失败'))
      .finally(() => setLoading(false))
  }, [])

  const categories = [
    { name: '思乡', icon: '🌙', bg: 'bg-indigo', glow: 'bg-indigo/5' },
    { name: '写景', icon: '🏔️', bg: 'bg-celadon', glow: 'bg-celadon/5' },
    { name: '送别', icon: '👋', bg: 'bg-gold', glow: 'bg-gold/5' },
    { name: '咏物', icon: '🪷', bg: 'bg-vermillion-light', glow: 'bg-vermillion/5' },
    { name: '哲理', icon: '💡', bg: 'bg-indigo-light', glow: 'bg-indigo/5' },
    { name: '田园', icon: '🌾', bg: 'bg-jade', glow: 'bg-jade/5' },
  ]

  if (loading) return <Loading text="正在准备今天的古诗..." />

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="px-5 pt-4 pb-24 space-y-7"
    >
      {/* ═══ Header ═══ */}
      <div className="flex items-center justify-between pt-3">
        <div>
          <h1 className="font-brush text-3xl text-ink leading-tight">
            古诗小达人
          </h1>
          <p className="text-xs text-ink-muted mt-1 tracking-wider">
            每天一首诗，腹有诗书气自华
          </p>
        </div>
        <button
          onClick={() => isLoggedIn ? navigate('/profile') : setShowAuth(!showAuth)}
          className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-300 ${
            isLoggedIn
              ? 'bg-vermillion-glow text-vermillion'
              : 'bg-rice-warm text-ink-muted hover:bg-vermillion-glow hover:text-vermillion'
          }`}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
            <circle cx="12" cy="7" r="4"/>
          </svg>
        </button>
      </div>

      {/* ═══ Welcome / Auth ═══ */}
      {isLoggedIn ? (
        <div className="flex items-center gap-2 text-sm text-ink-muted">
          <span>下午好，</span>
          <span className="font-bold text-ink font-display">{username}</span>
          <span>👋</span>
        </div>
      ) : (
        showAuth && <AuthPrompt onDone={() => setShowAuth(false)} />
      )}

      {/* ═══ Poem of the Day ═══ */}
      {error && <ErrorView msg={error} />}
      {poemOfDay && (
        <section className="animate-page-turn">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-5 h-5 rounded-full bg-gold/20 flex items-center justify-center">
              <div className="w-2 h-2 rounded-full bg-gold" />
            </div>
            <h2 className="font-display font-bold text-base text-ink tracking-wide">今日一诗</h2>
          </div>

          <div
            onClick={() => navigate(`/poem/${poemOfDay.id}`)}
            className="relative overflow-hidden rounded-3xl cursor-pointer group active:scale-[0.98] transition-all duration-300"
            style={{
              background: 'linear-gradient(160deg, #2C1810 0%, #3D2A1A 30%, #5C3A2A 60%, #2C1810 100%)',
              boxShadow: '0 12px 40px rgba(44, 24, 16, 0.2), 0 2px 8px rgba(44, 24, 16, 0.1)',
            }}
          >
            {/* Ink texture overlay */}
            <div className="absolute inset-0 opacity-10"
              style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.7' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.3'/%3E%3C/svg%3E")`,
              }}
            />

            {/* Moon circle */}
            <div className="absolute -top-10 -right-10 w-40 h-40 rounded-full opacity-[0.06]"
              style={{ background: 'radial-gradient(circle, rgba(255,255,255,0.8) 0%, transparent 70%)' }}
            />

            {/* Gold decorative line */}
            <div className="absolute top-8 left-8 right-8 h-[1px] bg-gradient-to-r from-transparent via-gold/30 to-transparent" />

            <div className="relative p-8">
              {/* Dynasty + Author */}
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-[1px] bg-gold/30" />
                <span className="text-gold/60 text-xs tracking-[0.2em] font-body">
                  {poemOfDay.dynasty} · {poemOfDay.author}
                </span>
              </div>

              {/* Title */}
              <h2 className="font-brush text-3xl text-gold-light mb-5 tracking-wide">
                《{poemOfDay.title}》
              </h2>

              {/* Content preview */}
              <div className="font-display text-white/80 text-base leading-loose space-y-1 mb-6 text-center">
                {poemOfDay.content.split('\n').slice(0, 4).map((line: string, i: number) => (
                  <p key={i}>{line}</p>
                ))}
              </div>

              {/* CTA */}
              <div className="flex items-center justify-between">
                <span className="text-gold/50 text-xs tracking-[0.15em]">
                  {poemOfDay.content.split('\n').length > 4 ? '...' : ''}
                </span>
                <span className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-gold/25 text-gold-light text-xs tracking-wider group-hover:bg-gold/10 transition-all">
                  品读赏析
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                    <path d="M5 12h14"/><path d="M12 5l7 7-7 7"/>
                  </svg>
                </span>
              </div>

              {/* Bottom seal */}
              <div className="absolute bottom-6 right-6 seal-stamp w-10 h-10 !text-xs rotate-12 opacity-50">
                诗
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ═══ Categories ═══ */}
      <section>
        <div className="flex items-center gap-2 mb-4">
          <div className="w-1 h-4 rounded-full bg-vermillion" />
          <h2 className="font-display font-bold text-base text-ink">分类浏览</h2>
        </div>
        <div className="grid grid-cols-3 gap-2.5">
          {categories.map((cat) => (
            <button
              key={cat.name}
              onClick={() => {
                localStorage.setItem('searchCategory', cat.name)
                navigate('/search')
              }}
              className="card-rice p-3.5 text-center group"
            >
              <div className="text-2xl mb-1.5 group-hover:scale-110 transition-transform duration-300">{cat.icon}</div>
              <span className="text-xs font-medium text-ink tracking-wider">{cat.name}</span>
            </button>
          ))}
        </div>
      </section>

      {/* ═══ Quick Actions ═══ */}
      <section>
        <div className="flex items-center gap-2 mb-4">
          <div className="w-1 h-4 rounded-full bg-celadon" />
          <h2 className="font-display font-bold text-base text-ink">快速入口</h2>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <QuickAction
            onClick={() => navigate('/search')}
            icon={
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/>
              </svg>
            }
            title="搜索诗词"
            desc="95首任你找"
            accent="text-ink"
          />
          <QuickAction
            onClick={() => navigate('/profile')}
            icon={
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/>
              </svg>
            }
            title="打卡记录"
            desc="查看我的统计"
            accent="text-gold"
          />
        </div>
      </section>

      {/* ═══ Footer decoration ═══ */}
      <div className="text-center pt-2 pb-6">
        <div className="scroll-divider">
          <span className="font-brush text-base text-ink-faint">熟读唐诗三百首</span>
        </div>
      </div>
    </motion.div>
  )
}

function QuickAction({ onClick, icon, title, desc, accent }: {
  onClick: () => void
  icon: React.ReactNode
  title: string
  desc: string
  accent: string
}) {
  return (
    <button
      onClick={onClick}
      className="card-rice p-4 flex items-center gap-3 group text-left"
    >
      <div className={`w-10 h-10 rounded-xl bg-rice-warm flex items-center justify-center ${accent} group-hover:scale-110 transition-transform duration-300`}>
        {icon}
      </div>
      <div>
        <div className="font-medium text-sm text-ink">{title}</div>
        <div className="text-[10px] text-ink-muted tracking-wider mt-0.5">{desc}</div>
      </div>
    </button>
  )
}

function AuthPrompt({ onDone }: { onDone: () => void }) {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [mode, setMode] = useState<'login' | 'register'>('register')
  const { setUser } = useUserStore()

  const handleSubmit = async () => {
    if (!username.trim() || !password.trim()) return
    try {
      const api = mode === 'login'
        ? (await import('../api/client')).authApi.login(username, password)
        : (await import('../api/client')).authApi.register(username, password)
      const res = await api
      setUser(res.data.user_id, res.data.username, res.data.token)
      onDone()
    } catch {
      alert(mode === 'login' ? '登录失败' : '注册失败，用户名可能已存在')
    }
  }

  return (
    <div className="card-rice p-5 space-y-3">
      <h3 className="font-display font-bold text-sm text-center text-ink">
        {mode === 'register' ? '创建账号开始打卡吧' : '登录你的账号'}
      </h3>
      <input value={username} onChange={(e) => setUsername(e.target.value)}
        placeholder="用户名"
        className="w-full px-4 py-2.5 rounded-xl border border-ink-faint/25 bg-rice text-sm focus:outline-none focus:border-vermillion/50 focus:ring-4 focus:ring-vermillion-glow/50 transition-all"
      />
      <input type="password" value={password} onChange={(e) => setPassword(e.target.value)}
        placeholder="密码"
        className="w-full px-4 py-2.5 rounded-xl border border-ink-faint/25 bg-rice text-sm focus:outline-none focus:border-vermillion/50 focus:ring-4 focus:ring-vermillion-glow/50 transition-all"
      />
      <button onClick={handleSubmit} className="btn-seal w-full text-sm">
        {mode === 'register' ? '注册' : '登录'}
      </button>
      <p className="text-xs text-ink-muted text-center">
        {mode === 'register' ? '已有账号？' : '没有账号？'}
        <button onClick={() => setMode(mode === 'register' ? 'login' : 'register')}
          className="text-vermillion font-medium ml-1">{
          mode === 'register' ? '去登录' : '去注册'
        }</button>
      </p>
    </div>
  )
}
