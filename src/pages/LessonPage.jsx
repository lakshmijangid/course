import { motion } from 'framer-motion'
import {
  RiArrowLeftLine, RiArrowRightLine, RiCheckboxCircleLine,
  RiCheckboxCircleFill, RiSkipForwardLine,
} from 'react-icons/ri'
import LessonPlayer from '../components/player/LessonPlayer'
import LessonTabs from '../components/tabs/LessonTabs'
import RightSidebar from '../components/learn/RightSidebar'
import { useCourse } from '../context/CourseContext'

export default function LessonPage({ onNavigate }) {
  const {
    currentLesson, prevLesson, nextLesson,
    completedLessons, markComplete, navigateToLesson,
  } = useCourse()

  if (!currentLesson) return null

  const isCompleted = completedLessons.has(currentLesson.id)

  const goNext = () => {
    if (nextLesson) navigateToLesson(nextLesson.id)
  }

  const goPrev = () => {
    if (prevLesson) navigateToLesson(prevLesson.id)
  }

  return (
    <div className="flex flex-col lg:flex-row min-h-full">
      {/* Main content */}
      <main className="flex-1 min-w-0">
        <motion.div
          key={currentLesson.id}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="p-4 md:p-6 pb-24 lg:pb-8 space-y-5 max-w-3xl mx-auto"
        >
          {/* Lesson breadcrumb */}
          <div className="flex items-center gap-2 text-xs text-slate-500">
            <button onClick={() => onNavigate('dashboard')} className="hover:text-slate-300 transition-colors">Dashboard</button>
            <span>/</span>
            <span className="text-slate-400">{currentLesson.moduleName.split(':')[0]}</span>
            <span>/</span>
            <span className="text-slate-300 truncate">{currentLesson.title}</span>
          </div>

          {/* Lesson header */}
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="text-xs text-violet-400 font-medium">{currentLesson.moduleName.split(':')[0]}</span>
              <span className="text-xs text-slate-600">·</span>
              <span className="text-xs text-slate-500">Lesson {currentLesson.number}</span>
              {isCompleted && (
                <span className="flex items-center gap-1 text-xs text-emerald-400 font-medium">
                  <RiCheckboxCircleFill size={12} /> Completed
                </span>
              )}
            </div>
            <h1 className="text-xl md:text-2xl font-bold text-white leading-tight">{currentLesson.title}</h1>
            <p className="text-slate-400 text-sm mt-1">{currentLesson.subtitle}</p>
          </div>

          {/* Player */}
          <LessonPlayer />

          {/* Navigation */}
          <div className="flex items-center justify-between gap-3">
            <button
              onClick={goPrev}
              disabled={!prevLesson}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/5 border border-white/5 text-slate-300 text-sm hover:bg-white/8 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
            >
              <RiArrowLeftLine size={16} />
              <span className="hidden sm:block">Previous</span>
            </button>

            {!isCompleted ? (
              <button
                onClick={() => markComplete(currentLesson.id)}
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-violet-500/15 border border-violet-500/25 text-violet-300 text-sm font-medium hover:bg-violet-500/25 transition-all"
              >
                <RiCheckboxCircleLine size={16} />
                Mark Complete
              </button>
            ) : (
              <span className="flex items-center gap-2 text-emerald-400 text-sm font-medium">
                <RiCheckboxCircleFill size={16} /> Lesson Complete!
              </span>
            )}

            <button
              onClick={goNext}
              disabled={!nextLesson}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 text-white text-sm font-medium hover:opacity-90 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
            >
              <span className="hidden sm:block">Next</span>
              <RiArrowRightLine size={16} />
            </button>
          </div>

          {/* Tabs */}
          <LessonTabs lesson={currentLesson} />
        </motion.div>
      </main>

      {/* Right sidebar — desktop only */}
      <aside className="hidden xl:block w-72 shrink-0 border-l border-white/5 overflow-y-auto">
        <div className="sticky top-0 h-screen overflow-y-auto pt-4">
          <RightSidebar onNavigate={onNavigate} />
        </div>
      </aside>
    </div>
  )
}
