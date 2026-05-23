import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { poemApi } from '../api/client'
import PoemCard from '../components/poem/PoemCard'
import Loading from '../components/common/Loading'
import EmptyState from '../components/common/EmptyState'

export default function Search() {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState(localStorage.getItem('searchCategory') || '')
  const [poems, setPoems] = useState<any[]>([])
  const [loading, setLoading] = useState(false)
  const [hasSearched, setHasSearched] = useState(false)

  useEffect(() => {
    if (category) {
      loadPoems('', category)
      localStorage.removeItem('searchCategory')
    }
  }, [])

  const loadPoems = async (search = '', cat = '') => {
    setLoading(true)
    setHasSearched(true)
    try {
      const params: any = { limit: 50 }
      if (search) params.search = search
      if (cat) params.category = cat
      const res = await poemApi.list(params)
      setPoems(res.data.items)
    } catch { setPoems([]) }
    setLoading(false)
  }

  const handleSearch = (val: string) => {
    setQuery(val)
    setCategory('')
    if (val.length >= 1) loadPoems(val)
    if (val.length === 0) { setPoems([]); setHasSearched(false) }
  }

  const handleCategory = (cat: string) => {
    const newCat = cat === category ? '' : cat
    setCategory(newCat)
    setQuery('')
    if (newCat) loadPoems('', newCat)
    else { setPoems([]); setHasSearched(false) }
  }

  const cats = ['思乡', '写景', '送别', '咏物', '哲理', '田园', '边塞', '亲情', '节日', '爱国']

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="px-5 pt-4 pb-28 space-y-5"
    >
      {/* Header */}
      <div className="pt-3">
        <h1 className="font-brush text-3xl text-ink">寻诗觅句</h1>
        <p className="text-xs text-ink-muted mt-1 tracking-wider">搜一搜，看看你想学哪首诗</p>
      </div>

      {/* Search input */}
      <div className="relative">
        <div className="absolute left-4 top-1/2 -translate-y-1/2 text-ink-muted">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/>
          </svg>
        </div>
        <input
          value={query}
          onChange={(e) => handleSearch(e.target.value)}
          placeholder="诗名、作者、诗句..."
          className="w-full pl-12 pr-4 py-3.5 rounded-2xl border border-ink-faint/25 bg-paper text-sm focus:outline-none focus:border-vermillion/50 focus:ring-4 focus:ring-vermillion-glow/50 transition-all shadow-ink placeholder:text-ink-faint"
        />
      </div>

      {/* Category chips */}
      <div className="flex flex-wrap gap-2">
        {cats.map((cat) => (
          <button
            key={cat}
            onClick={() => handleCategory(cat)}
            className={`px-4 py-1.5 rounded-full text-xs font-medium tracking-wider transition-all duration-300 ${
              category === cat
                ? 'bg-vermillion text-white shadow-vermillion'
                : 'bg-paper text-ink-muted border border-ink-faint/20 hover:border-vermillion/30 hover:text-vermillion'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Results */}
      {loading && <Loading text="搜索中..." />}

      {!loading && hasSearched && poems.length === 0 && (
        <EmptyState icon="🍃" text="没有找到匹配的诗词，换个关键词试试～" />
      )}

      {!loading && !hasSearched && (
        <div className="text-center py-16">
          <div className="text-6xl mb-4 opacity-30">📜</div>
          <p className="text-sm text-ink-muted tracking-wider">输入诗名或选择分类开始探索</p>
        </div>
      )}

      <div className="space-y-3 stagger">
        {poems.map((poem) => (
          <PoemCard
            key={poem.id}
            id={poem.id}
            title={poem.title}
            author={poem.author}
            dynasty={poem.dynasty}
            category={poem.category}
            difficulty={poem.difficulty}
            contentPreview={poem.content_preview}
          />
        ))}
      </div>
    </motion.div>
  )
}
