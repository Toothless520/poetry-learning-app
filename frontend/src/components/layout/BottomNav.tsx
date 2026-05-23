import { useNavigate, useLocation } from 'react-router-dom'

const tabs = [
  {
    path: '/',
    label: '首页',
    activeIcon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
        <polyline points="9 22 9 12 15 12 15 22"/>
      </svg>
    ),
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
        <polyline points="9 22 9 12 15 12 15 22"/>
      </svg>
    ),
  },
  {
    path: '/search',
    label: '搜索',
    activeIcon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="11" cy="11" r="8"/>
        <path d="M21 21l-4.35-4.35"/>
      </svg>
    ),
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="11" cy="11" r="8"/>
        <path d="M21 21l-4.35-4.35"/>
      </svg>
    ),
  },
  {
    path: '/profile',
    label: '我的',
    activeIcon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
        <circle cx="12" cy="7" r="4"/>
      </svg>
    ),
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
        <circle cx="12" cy="7" r="4"/>
      </svg>
    ),
  },
]

export default function BottomNav() {
  const navigate = useNavigate()
  const { pathname } = useLocation()

  return (
    <nav className="fixed bottom-3 left-1/2 -translate-x-1/2 w-[calc(100%-2rem)] max-w-[398px] z-50">
      <div className="bg-paper/90 backdrop-blur-xl border border-ink-faint/25 rounded-2xl shadow-float flex justify-around items-center py-2 px-1">
        {tabs.map((tab) => {
          const active = pathname === tab.path
          return (
            <button
              key={tab.path}
              onClick={() => navigate(tab.path)}
              className={`relative flex flex-col items-center gap-0.5 px-5 py-1.5 rounded-xl transition-all duration-300 ${
                active
                  ? 'text-vermillion'
                  : 'text-ink-muted hover:text-ink-light'
              }`}
            >
              {/* Active background pill */}
              {active && (
                <div className="absolute inset-1 bg-vermillion-glow rounded-lg -z-10 animate-ink-bloom" />
              )}
              <div className={`transition-transform duration-300 ${active ? 'scale-110' : ''}`}>
                {active ? tab.activeIcon : tab.icon}
              </div>
              <span className={`text-[10px] font-medium transition-all duration-300 ${
                active ? 'font-bold tracking-wide' : ''
              }`}>
                {tab.label}
              </span>
              {/* Active dot indicator */}
              {active && (
                <div className="absolute -bottom-0.5 w-1 h-1 rounded-full bg-vermillion animate-stamp" />
              )}
            </button>
          )
        })}
      </div>
    </nav>
  )
}
