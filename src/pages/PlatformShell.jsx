import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Sidebar from '../components/learn/Sidebar'
import TopNav from '../components/learn/TopNav'
import MobileNav from '../components/learn/MobileNav'
import Dashboard from './Dashboard'
import LessonPage from './LessonPage'
import CertificatePage from './CertificatePage'
import { CourseProvider } from '../context/CourseContext'

function PlatformContent() {
  const [view, setView] = useState('dashboard')
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const navigate = (target) => {
    setView(target)
    setSidebarOpen(false)
  }

  const pages = {
    dashboard: <Dashboard onNavigate={navigate} />,
    lesson: <LessonPage onNavigate={navigate} />,
    certificate: <CertificatePage onNavigate={navigate} />,
  }

  return (
    <div className="flex h-screen overflow-hidden dark:bg-[#0a0a14] bg-gray-50 text-slate-100">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex w-72 shrink-0 flex-col border-r border-white/5 overflow-hidden">
        <Sidebar onNavigate={navigate} />
      </aside>

      {/* Mobile Sidebar Overlay */}
      <AnimatePresence>
        {sidebarOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSidebarOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden"
            />
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              className="fixed left-0 top-0 bottom-0 w-72 z-50 lg:hidden flex flex-col border-r border-white/5"
            >
              <Sidebar onNavigate={navigate} />
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Main content area */}
      <div className="flex-1 min-w-0 flex flex-col overflow-hidden">
        <TopNav
          currentView={view}
          onNavigate={navigate}
          onToggleSidebar={() => setSidebarOpen(o => !o)}
        />

        <main className="flex-1 overflow-y-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={view}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="min-h-full"
            >
              {pages[view]}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>

      {/* Mobile bottom nav */}
      <MobileNav currentView={view} onNavigate={navigate} />
    </div>
  )
}

export default function PlatformShell() {
  return (
    <CourseProvider>
      <PlatformContent />
    </CourseProvider>
  )
}
