import { motion } from 'framer-motion'
import {
  RiFireLine, RiBookmarkLine, RiBookmarkFill, RiTrophyLine,
  RiTimeLine, RiFocus3Line, RiArrowRightLine, RiCheckboxCircleLine,
} from 'react-icons/ri'
import { useCourse } from '../../context/CourseContext'
import { LESSONS_MAP } from '../../data/courseData'

const ACHIEVEMENTS = [
  { id: 'first', icon: '🚀', title: 'First Lesson', desc: 'Complete your first lesson', unlockAt: 1 },
  { id: 'halfway', icon: '⚡', title: 'Halfway There', desc: 'Complete 15 lessons', unlockAt: 15 },
  { id: 'module1', icon: '🎯', title: 'Module 1 Done', desc: 'Complete Module 1', unlockAt: 5 },
  { id: 'complete', icon: '🏆', title: 'AI Graduate', desc: 'Complete all 30 lessons', unlockAt: 30 },
]

export default function RightSidebar({ onNavigate }) {
  const {
    currentLessonId, completedCount, totalLessons, progressPercent,
    moduleProgress, bookmarks, recentLessons, streak,
    dailyGoalMinutes, todayMinutes, estimatedRemainingMinutes,
    navigateToLesson, toggleBookmark, nextLesson,
  } = useCourse()

  const { course } = useCourse()
  const isBookmarked = bookmarks.has(currentLessonId)
  const todayGoalPct = Math.min(100, Math.round((todayMinutes / dailyGoalMinutes) * 100))

  return (
    <div className="h-full overflow-y-auto px-4 py-4 space-y-4 scrollbar-thin">

      {/* Continue learning */}
      {nextLesson && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass rounded-2xl p-4 border border-white/5"
        >
          <p className="text-xs text-slate-500 font-medium mb-2 uppercase tracking-wide">Up Next</p>
          <button
            onClick={() => { navigateToLesson(nextLesson.id); onNavigate?.('lesson') }}
            className="w-full text-left group"
          >
            <p className="text-sm text-white font-medium group-hover:text-violet-300 transition-colors leading-tight mb-1">{nextLesson.title}</p>
            <div className="flex items-center gap-2">
              <span className="text-xs text-slate-500">{nextLesson.moduleName.split(':')[0]}</span>
              <span className="text-xs text-slate-600">·</span>
              <span className="text-xs text-slate-500">{nextLesson.duration}</span>
            </div>
          </button>
          <button
            onClick={() => { navigateToLesson(nextLesson.id); onNavigate?.('lesson') }}
            className="mt-3 w-full flex items-center justify-center gap-2 py-2 bg-gradient-to-r from-violet-600 to-indigo-600 text-white text-xs font-semibold rounded-xl hover:opacity-90 transition-opacity"
          >
            Continue <RiArrowRightLine size={14} />
          </button>
        </motion.div>
      )}

      {/* Overall progress */}
      <div className="glass rounded-2xl p-4 border border-white/5">
        <p className="text-xs text-slate-500 font-medium mb-3 uppercase tracking-wide">Course Progress</p>
        <div className="flex items-end justify-between mb-2">
          <span className="text-2xl font-bold text-white">{progressPercent}%</span>
          <span className="text-xs text-slate-500">{completedCount}/{totalLessons}</span>
        </div>
        <div className="h-2 bg-white/5 rounded-full overflow-hidden mb-4">
          <motion.div
            className="h-full bg-gradient-to-r from-violet-500 to-indigo-500 rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${progressPercent}%` }}
            transition={{ duration: 1 }}
          />
        </div>
        <div className="space-y-2">
          {moduleProgress.map((mp, i) => {
            const mod = course.modules[i]
            return (
              <div key={mp.moduleId} className="flex items-center gap-2">
                <div className={`w-1.5 h-1.5 rounded-full bg-gradient-to-br ${mod.color}`} />
                <div className="flex-1 h-1 bg-white/5 rounded-full overflow-hidden">
                  <div className={`h-full bg-gradient-to-r ${mod.color} rounded-full transition-all`} style={{ width: `${mp.percent}%` }} />
                </div>
                <span className="text-[10px] text-slate-600 w-8 text-right">{mp.percent}%</span>
              </div>
            )
          })}
        </div>
      </div>

      {/* Daily Goal */}
      <div className="glass rounded-2xl p-4 border border-white/5">
        <div className="flex items-center justify-between mb-3">
          <p className="text-xs text-slate-500 font-medium uppercase tracking-wide">Daily Goal</p>
          <RiFocus3Line className="text-violet-400 text-sm" />
        </div>
        <div className="flex items-end gap-2 mb-2">
          <span className="text-xl font-bold text-white">{todayMinutes}</span>
          <span className="text-xs text-slate-500 mb-0.5">/ {dailyGoalMinutes} min</span>
        </div>
        <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
          <div
            className={`h-full rounded-full transition-all ${todayGoalPct >= 100 ? 'bg-emerald-500' : 'bg-gradient-to-r from-violet-500 to-indigo-500'}`}
            style={{ width: `${todayGoalPct}%` }}
          />
        </div>
        {todayGoalPct >= 100 && (
          <p className="text-xs text-emerald-400 mt-2 flex items-center gap-1">
            <RiCheckboxCircleLine size={12} /> Goal achieved today!
          </p>
        )}
      </div>

      {/* Streak & time */}
      <div className="grid grid-cols-2 gap-3">
        <div className="glass rounded-2xl p-3 border border-white/5 text-center">
          <RiFireLine className="text-orange-400 text-lg mx-auto mb-1" />
          <p className="text-xl font-bold text-white">{streak}</p>
          <p className="text-[10px] text-slate-500">Day Streak</p>
        </div>
        <div className="glass rounded-2xl p-3 border border-white/5 text-center">
          <RiTimeLine className="text-blue-400 text-lg mx-auto mb-1" />
          <p className="text-xl font-bold text-white">{Math.ceil(estimatedRemainingMinutes / 60)}h</p>
          <p className="text-[10px] text-slate-500">Remaining</p>
        </div>
      </div>

      {/* Bookmarks */}
      <div className="glass rounded-2xl p-4 border border-white/5">
        <div className="flex items-center justify-between mb-3">
          <p className="text-xs text-slate-500 font-medium uppercase tracking-wide">Bookmarks</p>
          <button onClick={() => toggleBookmark(currentLessonId)} className="text-slate-400 hover:text-violet-400 transition-colors">
            {isBookmarked ? <RiBookmarkFill className="text-violet-400" size={14} /> : <RiBookmarkLine size={14} />}
          </button>
        </div>
        {bookmarks.size === 0 ? (
          <p className="text-xs text-slate-600">No bookmarks yet. Click ☆ to save lessons.</p>
        ) : (
          <div className="space-y-1.5">
            {[...bookmarks].slice(0, 4).map(id => {
              const l = LESSONS_MAP[id]
              if (!l) return null
              return (
                <button
                  key={id}
                  onClick={() => { navigateToLesson(id); onNavigate?.('lesson') }}
                  className="w-full text-left text-xs text-slate-300 hover:text-violet-300 truncate transition-colors"
                >
                  · {l.title}
                </button>
              )
            })}
          </div>
        )}
      </div>

      {/* Recent lessons */}
      {recentLessons.length > 0 && (
        <div className="glass rounded-2xl p-4 border border-white/5">
          <p className="text-xs text-slate-500 font-medium mb-3 uppercase tracking-wide">Recent</p>
          <div className="space-y-1.5">
            {recentLessons.slice(0, 4).map(id => {
              const l = LESSONS_MAP[id]
              if (!l) return null
              return (
                <button
                  key={id}
                  onClick={() => { navigateToLesson(id); onNavigate?.('lesson') }}
                  className="w-full text-left text-xs text-slate-400 hover:text-slate-200 truncate transition-colors"
                >
                  · {l.title}
                </button>
              )
            })}
          </div>
        </div>
      )}

      {/* Achievements */}
      <div className="glass rounded-2xl p-4 border border-white/5">
        <div className="flex items-center gap-2 mb-3">
          <RiTrophyLine className="text-amber-400 text-sm" />
          <p className="text-xs text-slate-500 font-medium uppercase tracking-wide">Achievements</p>
        </div>
        <div className="grid grid-cols-2 gap-2">
          {ACHIEVEMENTS.map(ach => {
            const unlocked = completedCount >= ach.unlockAt
            return (
              <div key={ach.id} className={`rounded-xl p-2.5 text-center border transition-all ${unlocked ? 'bg-amber-500/10 border-amber-500/20' : 'bg-white/3 border-white/5 opacity-40'}`}>
                <span className="text-xl block mb-1">{ach.icon}</span>
                <p className="text-[10px] text-slate-300 font-medium leading-tight">{ach.title}</p>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
