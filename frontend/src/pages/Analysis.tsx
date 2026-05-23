import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { poemApi, analysisApi, checkinApi } from '../api/client'
import { useUserStore } from '../store'
import TopBar from '../components/layout/TopBar'
import PoemFullText from '../components/poem/PoemFullText'
import LineByLineAnalysis from '../components/poem/LineByLineAnalysis'
import KeyWordsSection from '../components/poem/KeyWordsSection'
import FunFactsSection from '../components/poem/FunFactsSection'
import CheckInButton from '../components/checkin/CheckInButton'
import Loading from '../components/common/Loading'
import ErrorView from '../components/common/ErrorView'

export default function Analysis() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { userId } = useUserStore()
  const [poem, setPoem] = useState<any>(null)
  const [analysis, setAnalysis] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [analyzing, setAnalyzing] = useState(false)
  const [error, setError] = useState('')
  const [streak, setStreak] = useState(0)

  useEffect(() => { loadPoem(); loadStreak() }, [id])

  const loadPoem = async () => {
    try { const res = await poemApi.detail(Number(id)); setPoem(res.data) }
    catch { setError('诗词未找到') }
    setLoading(false)
  }

  const loadStreak = async () => {
    if (!userId) return
    try { const res = await checkinApi.stats(userId); setStreak(res.data.current_streak) } catch {}
  }

  const handleAnalyze = async () => {
    setAnalyzing(true); setError('')
    try { const res = await analysisApi.analyze(Number(id)); setAnalysis(res.data) }
    catch { setError('AI 解析失败，请稍后重试') }
    setAnalyzing(false)
  }

  const handleCheckIn = async () => {
    if (!userId) return null
    try { const res = await checkinApi.checkin(userId, Number(id)); setStreak(res.data.streak); return res.data }
    catch { return null }
  }

  if (loading) return <Loading text="品读诗词中..." />

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="pb-28"
    >
      <TopBar title="品读诗词" showBack />

      <div className="px-5 space-y-6 pt-2">
        {error && <ErrorView msg={error} />}

        {/* ═══ Poem Full Text ═══ */}
        {poem && (
          <PoemFullText
            title={poem.title}
            author={poem.author}
            dynasty={poem.dynasty}
            content={poem.content}
          />
        )}

        {/* ═══ Annotation ═══ */}
        {poem?.annotation && (
          <div className="rounded-2xl p-5 border border-celadon-light/50" style={{ background: 'linear-gradient(135deg, var(--color-celadon-glow), var(--color-paper))' }}>
            <div className="flex items-center gap-2 mb-1.5">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--color-celadon)" strokeWidth="2" strokeLinecap="round">
                <circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>
              </svg>
              <span className="text-xs font-bold text-celadon tracking-[0.15em]">创作背景</span>
            </div>
            <p className="text-sm text-ink leading-relaxed">{poem.annotation}</p>
          </div>
        )}

        {/* ═══ Analyze Button ═══ */}
        {!analysis ? (
          <div className="text-center py-6">
            <div className="mb-4">
              <div className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full bg-rice-warm text-ink-muted text-sm">
                <span className="w-2 h-2 rounded-full bg-vermillion animate-pulse" />
                点击下方按钮，AI小精灵为你解析
              </div>
            </div>
            <button
              onClick={handleAnalyze}
              disabled={analyzing}
              className="btn-seal px-10 py-3.5 text-lg"
            >
              {analyzing ? (
                <span className="flex items-center gap-3">
                  <svg className="animate-spin" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M21 12a9 9 0 1 1-6.219-8.56"/>
                  </svg>
                  正在解析中...
                </span>
              ) : (
                <span className="flex items-center gap-2">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                    <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>
                  </svg>
                  让AI小精灵帮我解析
                </span>
              )}
            </button>
          </div>
        ) : (
          <>
            <div className="ink-line-vermillion" />

            {/* Line by Line */}
            {analysis.line_by_line?.length > 0 && (
              <LineByLineAnalysis lines={analysis.line_by_line} />
            )}

            <div className="ink-line" />

            {/* Key Words */}
            {analysis.key_words?.length > 0 && (
              <KeyWordsSection words={analysis.key_words} />
            )}

            <div className="ink-line" />

            {/* Fun Facts */}
            {analysis.fun_facts?.length > 0 && (
              <FunFactsSection facts={analysis.fun_facts} />
            )}

            {/* Modern Connection */}
            {analysis.modern_connection && (
              <div className="rounded-2xl p-5 border border-vermillion-light/30" style={{ background: 'linear-gradient(135deg, var(--color-vermillion-glow), var(--color-paper))' }}>
                <div className="flex items-center gap-2 mb-1.5">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--color-vermillion)" strokeWidth="2" strokeLinecap="round">
                    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
                  </svg>
                  <span className="text-xs font-bold text-vermillion tracking-[0.15em]">和你有什么关系？</span>
                </div>
                <p className="text-sm text-ink leading-relaxed">{analysis.modern_connection}</p>
              </div>
            )}
          </>
        )}

        {/* ═══ Check-in ═══ */}
        {poem && (
          <div className="pt-2">
            <CheckInButton onCheckIn={handleCheckIn} streak={streak} />
          </div>
        )}

        {/* ═══ Write imitation CTA ═══ */}
        {analysis && poem && (
          <div className="text-center pb-4">
            <button
              onClick={() => navigate(`/poem/${poem.id}/write`)}
              className="btn-gold-outline"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/>
              </svg>
              我也要仿写一首
            </button>
          </div>
        )}
      </div>
    </motion.div>
  )
}
