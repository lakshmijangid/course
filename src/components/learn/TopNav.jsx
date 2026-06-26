import { motion } from 'framer-motion'
import {
  RiRobot2Line, RiSunLine, RiMoonLine, RiMenuLine,
  RiDashboardLine, RiAwardLine, RiArrowLeftLine, RiCheckboxCircleLine,
} from 'react-icons/ri'
import { useTheme } from '../../context/ThemeContext'
import { useCourse } from '../../context/CourseContext'

export default function TopNav({ currentView, onNavigate, onToggleSidebar }) {
  const { toggle, isDark } = useTheme()
  const { currentLesson, completedLessons, totalLessons, progressPercent, markComplete } = useCourse()

  const isLessonView = currentView === 'lesson'
  const isCompleted = currentLesson && completedLessons.has(currentLesson.id)

  return (
    <header className="h-14 flex items-center justify-between px-4 lg:px-6 border-b border-white/5 dark:bg-[#0a0a14]/90 bg-white/90 backdrop-blur-xl shrink-0 z-40">
      {/* Left */}
      <div className="flex items-center gap-3">
        <button
          onClick={onToggleSidebar}
          className="lg:hidden w-8 h-8 flex items-center justify-center rounded-lg hover:bg-white/5 text-slate-400 transition-colors"
        >
          <RiMenuLine size={18} />
        </button>

        {isLessonView ? (
          <button
            onClick={() => onNavigate('dashboard')}
            className="flex items-center gap-1.5 text-slate-400 hover:text-white transition-colors text-sm"
          >
            <RiArrowLeftLine size={16} />
            <span className="hidden sm:block">Dashboard</span>
          </button>
        ) : (
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-violet-600 to-indigo-600 flex items-center justify-center">
              <RiRobot2Line className="text-white text-xs" />
            </div>
            <span className="text-white font-semibold text-sm hidden sm:block">AI Essentials</span>
          </div>
        )}
      </div>

      {/* Center — progress pill */}
      <div className="hidden md:flex items-center gap-3">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/5">
          <div className="w-24 h-1.5 bg-white/10 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-violet-500 to-indigo-500 rounded-full transition-all"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
          <span className="text-xs text-slate-400">{completedLessons.size}/{totalLessons}</span>
        </div>
        {isLessonView && currentLesson && (
          <span className="text-xs text-slate-500 truncate max-w-[200px]">{currentLesson.title}</span>
        )}
      </div>

      {/* Right */}
      <div className="flex items-center gap-2">
        {isLessonView && currentLesson && !isCompleted && (
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => markComplete(currentLesson.id)}
            className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 bg-violet-500/10 hover:bg-violet-500/20 border border-violet-500/20 hover:border-violet-500/40 text-violet-300 rounded-full text-xs font-medium transition-all"
          >
            <RiCheckboxCircleLine size={14} />
            Mark Complete
          </motion.button>
        )}
        {isCompleted && (
          <span className="hidden sm:flex items-center gap-1.5 text-xs text-emerald-400 font-medium">
            <RiCheckboxCircleLine size={14} />
            Completed
          </span>
        )}

        <button
          onClick={() => onNavigate('dashboard')}
          className={`w-8 h-8 flex items-center justify-center rounded-lg transition-colors
            ${currentView === 'dashboard' ? 'bg-violet-500/15 text-violet-400' : 'hover:bg-white/5 text-slate-400 hover:text-white'}`}
        >
          <RiDashboardLine size={16} />
        </button>

        <button
          onClick={() => onNavigate('certificate')}
          className={`w-8 h-8 flex items-center justify-center rounded-lg transition-colors
            ${currentView === 'certificate' ? 'bg-violet-500/15 text-violet-400' : 'hover:bg-white/5 text-slate-400 hover:text-white'}`}
        >
          <RiAwardLine size={16} />
        </button>

        <button
          onClick={toggle}
          className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-white/5 text-slate-400 hover:text-white transition-colors"
        >
          {isDark ? <RiSunLine size={16} /> : <RiMoonLine size={16} />}
        </button>
      </div>
    </header>
  )
}
