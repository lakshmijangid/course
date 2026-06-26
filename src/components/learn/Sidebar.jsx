import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  RiRobot2Line, RiSearchLine, RiCheckboxCircleFill, RiLockLine,
  RiPlayCircleLine, RiArrowDownSLine, RiTimeLine,
} from 'react-icons/ri'
import { useCourse } from '../../context/CourseContext'

function LessonItem({ lesson, isActive, isCompleted, isLocked, onClick }) {
  return (
    <motion.button
      whileHover={{ x: 2 }}
      onClick={onClick}
      disabled={isLocked}
      className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left transition-all duration-200 group
        ${isActive
          ? 'bg-violet-500/15 border border-violet-500/30'
          : 'hover:bg-white/5 border border-transparent'
        }
        ${isLocked ? 'opacity-40 cursor-not-allowed' : 'cursor-pointer'}
      `}
    >
      {/* Status icon */}
      <div className="shrink-0">
        {isLocked ? (
          <RiLockLine className="text-slate-500 text-sm" />
        ) : isCompleted ? (
          <RiCheckboxCircleFill className="text-violet-400 text-base" />
        ) : isActive ? (
          <RiPlayCircleLine className="text-violet-400 text-base animate-pulse" />
        ) : (
          <div className="w-4 h-4 rounded-full border border-slate-600 group-hover:border-violet-400 transition-colors" />
        )}
      </div>

      {/* Lesson info */}
      <div className="flex-1 min-w-0">
        <p className={`text-xs font-medium truncate leading-tight
          ${isActive ? 'text-violet-300' : isCompleted ? 'text-slate-300' : 'text-slate-400 group-hover:text-slate-200'}`}
        >
          {lesson.number}. {lesson.title}
        </p>
        <div className="flex items-center gap-1.5 mt-0.5">
          <RiTimeLine className="text-slate-600 text-[10px]" />
          <span className="text-[10px] text-slate-600">{lesson.duration}</span>
        </div>
      </div>
    </motion.button>
  )
}

function ModuleSection({ module, completedLessons, currentLessonId, onSelectLesson, defaultOpen }) {
  const [open, setOpen] = useState(defaultOpen)
  const done = module.lessons.filter(l => completedLessons.has(l.id)).length
  const pct = Math.round((done / module.lessons.length) * 100)

  return (
    <div className="mb-2">
      <button
        onClick={() => setOpen(o => !o)}
        className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-white/5 transition-colors group"
      >
        <div className={`w-7 h-7 rounded-lg bg-gradient-to-br ${module.color} flex items-center justify-center text-white text-xs font-bold shrink-0 shadow-sm`}>
          {module.number}
        </div>
        <div className="flex-1 min-w-0 text-left">
          <p className="text-xs font-semibold text-slate-200 truncate">{module.title}</p>
          <div className="flex items-center gap-2 mt-0.5">
            <div className="flex-1 h-1 bg-white/5 rounded-full overflow-hidden">
              <div className={`h-full bg-gradient-to-r ${module.color} rounded-full transition-all`} style={{ width: `${pct}%` }} />
            </div>
            <span className="text-[10px] text-slate-500 shrink-0">{done}/{module.lessons.length}</span>
          </div>
        </div>
        <motion.div
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.2 }}
          className="shrink-0 text-slate-500"
        >
          <RiArrowDownSLine size={16} />
        </motion.div>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="ml-2 pl-3 border-l border-white/5 py-1 space-y-0.5">
              {module.lessons.map(lesson => (
                <LessonItem
                  key={lesson.id}
                  lesson={lesson}
                  isActive={lesson.id === currentLessonId}
                  isCompleted={completedLessons.has(lesson.id)}
                  isLocked={false}
                  onClick={() => onSelectLesson(lesson.id)}
                />
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default function Sidebar({ onNavigate }) {
  const { course, currentLessonId, completedLessons, progressPercent, navigateToLesson } = useCourse()
  const [search, setSearch] = useState('')

  const handleSelect = (lessonId) => {
    navigateToLesson(lessonId)
    onNavigate?.('lesson')
  }

  const filteredModules = search
    ? course.modules.map(m => ({
        ...m,
        lessons: m.lessons.filter(l => l.title.toLowerCase().includes(search.toLowerCase())),
      })).filter(m => m.lessons.length > 0)
    : course.modules

  return (
    <div className="flex flex-col h-full bg-[#0d0d1a] dark:bg-[#0d0d1a] bg-white/95">
      {/* Header */}
      <div className="px-4 pt-6 pb-4 border-b border-white/5">
        <div className="flex items-center gap-2.5 mb-4">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-violet-600 to-indigo-600 flex items-center justify-center shadow-lg">
            <RiRobot2Line className="text-white text-sm" />
          </div>
          <div>
            <p className="text-white text-sm font-bold leading-tight">AI Essentials</p>
            <p className="text-slate-500 text-[10px]">for Students (Hindi)</p>
          </div>
        </div>

        {/* Search */}
        <div className="relative">
          <RiSearchLine className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 text-sm" />
          <input
            type="text"
            placeholder="Search lessons..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full bg-white/5 border border-white/5 rounded-xl pl-8 pr-3 py-2 text-xs text-slate-300 placeholder-slate-600 focus:outline-none focus:border-violet-500/40 transition-colors"
          />
        </div>
      </div>

      {/* Overall progress */}
      <div className="px-4 py-3 border-b border-white/5">
        <div className="flex items-center justify-between mb-2">
          <span className="text-[11px] text-slate-400 font-medium">Overall Progress</span>
          <span className="text-[11px] text-violet-400 font-bold">{progressPercent}%</span>
        </div>
        <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-violet-500 to-indigo-500 rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${progressPercent}%` }}
            transition={{ duration: 1, ease: 'easeOut' }}
          />
        </div>
        <p className="text-[10px] text-slate-600 mt-1">{completedLessons.size} of {course.totalLessons} lessons completed</p>
      </div>

      {/* Module list */}
      <div className="flex-1 overflow-y-auto px-3 py-3 scrollbar-thin">
        {filteredModules.map((module, i) => (
          <ModuleSection
            key={module.id}
            module={module}
            completedLessons={completedLessons}
            currentLessonId={currentLessonId}
            onSelectLesson={handleSelect}
            defaultOpen={i === 0}
          />
        ))}
        {filteredModules.length === 0 && (
          <div className="text-center py-8 text-slate-500 text-xs">No lessons found</div>
        )}
      </div>
    </div>
  )
}
