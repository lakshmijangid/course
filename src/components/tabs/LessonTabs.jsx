import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { RiBookOpenLine, RiStickyNoteLine, RiFileTextLine, RiLightbulbLine, RiBrainLine, RiFolderLine } from 'react-icons/ri'
import OverviewTab from './OverviewTab'
import NotesTab from './NotesTab'
import TranscriptTab from './TranscriptTab'
import PracticeTab from './PracticeTab'
import QuizTab from './QuizTab'
import ResourcesTab from './ResourcesTab'

const TABS = [
  { id: 'overview', label: 'Overview', icon: <RiBookOpenLine /> },
  { id: 'notes', label: 'Notes', icon: <RiStickyNoteLine /> },
  { id: 'transcript', label: 'Transcript', icon: <RiFileTextLine /> },
  { id: 'practice', label: 'Practice', icon: <RiLightbulbLine /> },
  { id: 'quiz', label: 'Quiz', icon: <RiBrainLine /> },
  { id: 'resources', label: 'Resources', icon: <RiFolderLine /> },
]

export default function LessonTabs({ lesson }) {
  const [active, setActive] = useState('overview')

  const content = {
    overview: <OverviewTab lesson={lesson} />,
    notes: <NotesTab lesson={lesson} />,
    transcript: <TranscriptTab lesson={lesson} />,
    practice: <PracticeTab lesson={lesson} />,
    quiz: <QuizTab lesson={lesson} />,
    resources: <ResourcesTab lesson={lesson} />,
  }

  return (
    <div className="rounded-3xl bg-[#13131f] border border-white/5 overflow-hidden">
      {/* Tab bar */}
      <div className="flex overflow-x-auto border-b border-white/5 px-2 pt-2 gap-1 scrollbar-none">
        {TABS.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActive(tab.id)}
            className={`relative flex items-center gap-1.5 px-4 py-2.5 text-xs font-medium rounded-t-xl whitespace-nowrap transition-colors shrink-0
              ${active === tab.id ? 'text-violet-300 bg-violet-500/10' : 'text-slate-500 hover:text-slate-300 hover:bg-white/5'}`}
          >
            <span className="text-base">{tab.icon}</span>
            {tab.label}
            {active === tab.id && (
              <motion.div
                layoutId="tab-indicator"
                className="absolute bottom-0 left-2 right-2 h-0.5 bg-gradient-to-r from-violet-500 to-indigo-500 rounded-full"
              />
            )}
          </button>
        ))}
      </div>

      {/* Content */}
      <div className="p-5 md:p-6">
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
          >
            {content[active]}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}
