import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { poemApi, writingApi } from '../api/client'
import TopBar from '../components/layout/TopBar'
import WritingInput from '../components/writing/WritingInput'
import ScoreMeter from '../components/writing/ScoreMeter'
import FeedbackCard from '../components/writing/FeedbackCard'
import ImitationExamples from '../components/writing/ImitationExamples'
import ImitationGuide from '../components/writing/ImitationGuide'
import Loading from '../components/common/Loading'

export default function Writing() {
  const { id } = useParams<{ id: string }>()
  const [poem, setPoem] = useState<any>(null)
  const [content, setContent] = useState('')
  const [loading, setLoading] = useState(true)
  const [scoring, setScoring] = useState(false)
  const [result, setResult] = useState<any>(null)

  useEffect(() => {
    poemApi.detail(Number(id))
      .then((res) => setPoem(res.data))
      .finally(() => setLoading(false))
  }, [id])

  const handleSubmit = async () => {
    if (!content.trim()) return
    setScoring(true)
    try { const res = await writingApi.score(Number(id), content); setResult(res.data) }
    catch { alert('打分失败，请稍后重试') }
    setScoring(false)
  }

  const handleReset = () => { setContent(''); setResult(null) }

  if (loading) return <Loading />

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="pb-28"
    >
      <TopBar title="仿写古诗" showBack />

      <div className="px-5 space-y-6 pt-2">
        {/* ═══ Reference Poem ═══ */}
        {poem && (
          <div className="card-rice p-5 relative overflow-hidden animate-page-turn">
            <div className="absolute top-0 right-0 w-20 h-20 bg-gold/5 rounded-bl-[60px]" />
            <div className="flex items-center gap-2 mb-3">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--color-gold)" strokeWidth="2" strokeLinecap="round">
                <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>
              </svg>
              <span className="text-xs font-bold text-gold tracking-[0.15em]">原诗参考</span>
            </div>
            <h4 className="font-brush text-2xl text-ink text-center mb-2">《{poem.title}》</h4>
            <p className="text-xs text-ink-muted text-center mb-3">{poem.author}</p>
            <div className="font-display text-base leading-loose text-center text-ink/80">
              {poem.content.split('\n').map((line: string, i: number) => (
                <p key={i}>{line}</p>
              ))}
            </div>
          </div>
        )}

        {/* ═══ Writing Input ═══ */}
        {!result ? (
          <div className="space-y-4">
            <WritingInput value={content} onChange={setContent} disabled={scoring} />
            <button
              onClick={handleSubmit}
              disabled={scoring || !content.trim()}
              className="btn-seal w-full text-base"
            >
              {scoring ? (
                <span className="flex items-center gap-2">
                  <svg className="animate-spin" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M21 12a9 9 0 1 1-6.219-8.56"/>
                  </svg>
                  古诗小评委正在打分...
                </span>
              ) : (
                <span className="flex items-center gap-2">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                    <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>
                  </svg>
                  提交打分
                </span>
              )}
            </button>
          </div>
        ) : (
          <div className="space-y-6">
            {/* ═══ Score ═══ */}
            <div className="card-rice p-6">
              <ScoreMeter score={result.score} />
            </div>

            {/* ═══ Feedback ═══ */}
            <FeedbackCard
              feedback={result.feedback}
              goodPoints={result.good_points}
              suggestions={result.suggestions}
              improvedVersion={result.improved_version}
            />

            {/* ═══ Imitation Examples ═══ */}
            {result.imitation_examples?.length > 0 && (
              <ImitationExamples examples={result.imitation_examples} />
            )}

            {/* ═══ Imitation Guide ═══ */}
            {result.imitation_guide && (
              <ImitationGuide guide={result.imitation_guide} />
            )}

            {/* ═══ User's Poem ═══ */}
            <div className="card-rice p-5 relative overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-vermillion/30 to-transparent" />
              <h4 className="flex items-center gap-2 text-xs font-bold text-ink-muted tracking-[0.15em] mb-3">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  <path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/>
                </svg>
                你的作品
              </h4>
              <div className="font-display text-sm text-center leading-relaxed whitespace-pre-wrap text-ink">
                {content}
              </div>
            </div>

            {/* ═══ Actions ═══ */}
            <div className="flex gap-3 pb-4">
              <button onClick={handleReset} className="btn-seal flex-1">
                再写一首
              </button>
              <button onClick={() => window.history.back()} className="btn-gold-outline flex-1">
                返回解析
              </button>
            </div>
          </div>
        )}
      </div>
    </motion.div>
  )
}
