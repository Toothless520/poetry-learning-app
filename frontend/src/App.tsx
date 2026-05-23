import { Routes, Route } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import { useLocation } from 'react-router-dom'
import BottomNav from './components/layout/BottomNav'
import Home from './pages/Home'
import Search from './pages/Search'
import Analysis from './pages/Analysis'
import Writing from './pages/Writing'
import Profile from './pages/Profile'

export default function App() {
  const location = useLocation()

  const hideNav = location.pathname.includes('/poem/')

  return (
    <div className="min-h-screen pb-16">
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<Home />} />
          <Route path="/search" element={<Search />} />
          <Route path="/poem/:id" element={<Analysis />} />
          <Route path="/poem/:id/write" element={<Writing />} />
          <Route path="/profile" element={<Profile />} />
        </Routes>
      </AnimatePresence>
      {!hideNav && <BottomNav />}
    </div>
  )
}
