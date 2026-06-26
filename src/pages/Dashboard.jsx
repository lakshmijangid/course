import { motion } from 'framer-motion'
import {
  RiFireLine, RiTrophyLine, RiTimeLine, RiCheckboxCircleLine,
  RiArrowRightLine, RiBookOpenLine, RiFocus3Line,
} from 'react-icons/ri'
import { useCourse } from '../context/CourseContext'
import { LESSONS_MAP } from '../data/courseData'

const container = { hidden: {}, show: { transition: { staggerChildren: 0.07 } } }
const item = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } } }

function WelcomeCard({ onNavigate }) {
  const { currentLesson, streak, completedCount } = useCourse()
  const hours = new Date().getHours()
  const greeting = hours < 12 ? 'Good Morning' : hours < 17 ? 'Good Afternoon' : 'Good Evening'

  return (
    <motion.div variants={item} className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-violet-600/20 via-indigo-600/10 to-transparent border border-violet-500/20 p-6 md:p-8">
      <div className="absolute inset-0 bg-gradient-to-br from-violet-600/5 to-transparent pointer-events-none" />
      <div className="relative">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-violet-400 text-sm font-medium mb-1">{greeting}, Student! 👋</p>
            <h1 className="text-2xl md:text-3xl font-bold text-white mb-2">Ready to learn AI today?</h1>
            <p className="text-slate-400 text-sm mb-6">Pick up where you left off and keep your streak alive.</p>
            <div className="flex flex-wrap gap-3">
              <button
                onClick={() => onNavigate('lesson')}
                className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-violet-600 to-indigo-600 text-white rounded-2xl font-semibold text-sm shadow-lg shadow-violet-500/25 hover:shadow-violet-500/40 transition-shadow"
              >
                Continue Learning <RiArrowRightLine />
              </button>
            </div>
          </div>
          <div className="hidden sm:flex flex-col gap-3 shrink-0">
            <div className="glass rounded-2xl p-3 text-center min-w-[80px]">
              <RiFireLine className="text-orange-400 text-xl mx-auto mb-1" />
              <p className="text-xl font-bold text-white">{streak}</p>
              <p className="text-[10px] text-slate-500">Day Streak</p>
            </div>
            <div className="glass rounded-2xl p-3 text-center">
              <RiCheckboxCircleLine className="text-violet-400 text-xl mx-auto mb-1" />
              <p className="text-xl font-bold text-white">{completedCount}</p>
              <p className="text-[10px] text-slate-500">Completed</p>
            </div>
          </div>
        </div>
        {currentLesson && (
          <div className="mt-4 pt-4 border-t border-white/5">
            <p className="text-xs text-slate-500 mb-1">Current Lesson</p>
            <p className="text-sm text-slate-200 font-medium">{currentLesson.title}</p>
            <p className="text-xs text-slate-500">{currentLesson.moduleName.split(':')[0]} · {currentLesson.duration}</p>
          </div>
        )}
      </div>
    </motion.div>
  )
}

function ProgressSection() {
  const { progressPercent, completedCount, totalLessons, estimatedRemainingMinutes, moduleProgress, course } = useCourse()

  return (
    <motion.div variants={item} className="rounded-3xl bg-white/3 border border-white/5 p-6">
      <h2 className="text-base font-bold text-white mb-4">Course Progress</h2>
      <div className="flex items-end gap-4 mb-3">
        <span className="text-4xl font-bold text-white">{progressPercent}%</span>
        <span className="text-slate-500 text-sm mb-1">{completedCount} / {totalLessons} lessons</span>
      </div>
      <div className="h-2.5 bg-white/5 rounded-full overflow-hidden mb-6">
        <motion.div
          className="h-full bg-gradient-to-r from-violet-500 to-indigo-500 rounded-full"
          initial={{ width: 0 }}
          animate={{ width: `${progressPercent}%` }}
          transition={{ duration: 1.2, ease: 'easeOut' }}
        />
      </div>

      <div className="space-y-3">
        {course.modules.map((mod, i) => {
          const mp = moduleProgress[i]
          return (
            <div key={mod.id} className="flex items-center gap-3">
              <div className={`w-2 h-2 rounded-full bg-gradient-to-br ${mod.color} shrink-0`} />
              <span className="text-xs text-slate-400 flex-1 truncate">{mod.title}</span>
              <div className="w-20 h-1 bg-white/5 rounded-full overflow-hidden">
                <div className={`h-full bg-gradient-to-r ${mod.color} rounded-full`} style={{ width: `${mp.percent}%` }} />
              </div>
              <span className="text-xs text-slate-500 w-8 text-right">{mp.percent}%</span>
            </div>
          )
        })}
      </div>

      <div className="mt-4 pt-4 border-t border-white/5 flex items-center gap-2 text-slate-500 text-xs">
        <RiTimeLine size={12} />
        <span>~{Math.ceil(estimatedRemainingMinutes / 60)}h remaining to complete</span>
      </div>
    </motion.div>
  )
}

function ModuleCards({ onNavigate }) {
  const { course, completedLessons, navigateToLesson } = useCourse()

  return (
    <motion.div variants={item}>
      <h2 className="text-base font-bold text-white mb-4">Modules</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
        {course.modules.map(mod => {
          const done = mod.lessons.filter(l => completedLessons.has(l.id)).length
          const pct = Math.round((done / mod.lessons.length) * 100)
          const firstIncomplete = mod.lessons.find(l => !completedLessons.has(l.id))

          return (
            <motion.button
              key={mod.id}
              whileHover={{ y: -3, scale: 1.01 }}
              onClick={() => {
                navigateToLesson(firstIncomplete?.id || mod.lessons[0].id)
                onNavigate('lesson')
              }}
              className="text-left rounded-2xl bg-white/3 border border-white/5 hover:border-white/10 p-5 group transition-all"
            >
              <div className={`w-10 h-10 rounded-2xl bg-gradient-to-br ${mod.color} flex items-center justify-center text-white font-bold text-sm mb-3 shadow-lg group-hover:scale-110 transition-transform`}>
                {mod.number}
              </div>
              <h3 className="text-white font-semibold text-sm mb-1 leading-tight">{mod.title}</h3>
              <p className="text-slate-500 text-xs mb-3 leading-relaxed line-clamp-2">{mod.description}</p>
              <div className="flex items-center justify-between">
                <div className="flex-1 h-1 bg-white/5 rounded-full overflow-hidden mr-3">
                  <div className={`h-full bg-gradient-to-r ${mod.color} rounded-full`} style={{ width: `${pct}%` }} />
                </div>
                <span className="text-[10px] text-slate-500">{done}/{mod.lessons.length}</span>
              </div>
            </motion.button>
          )
        })}
      </div>
    </motion.div>
  )
}

function StatsRow() {
  const { completedCount, totalLessons, streak, todayMinutes, dailyGoalMinutes } = useCourse()

  const stats = [
    { icon: <RiCheckboxCircleLine />, value: completedCount, label: 'Completed', color: 'text-violet-400' },
    { icon: <RiFireLine />, value: `${streak}d`, label: 'Streak', color: 'text-orange-400' },
    { icon: <RiTimeLine />, value: `${todayMinutes}m`, label: 'Today', color: 'text-blue-400' },
    { icon: <RiFocus3Line />, value: `${Math.min(100, Math.round((todayMinutes / dailyGoalMinutes) * 100))}%`, label: 'Daily Goal', color: 'text-emerald-400' },
  ]

  return (
    <motion.div variants={item} className="grid grid-cols-2 sm:grid-cols-4 gap-3">
      {stats.map(s => (
        <div key={s.label} className="rounded-2xl bg-white/3 border border-white/5 p-4 text-center">
          <div className={`text-xl ${s.color} mb-1 flex justify-center`}>{s.icon}</div>
          <p className="text-xl font-bold text-white">{s.value}</p>
          <p className="text-xs text-slate-500">{s.label}</p>
        </div>
      ))}
    </motion.div>
  )
}

function RecentLessonsCard({ onNavigate }) {
  const { recentLessons, navigateToLesson, completedLessons } = useCourse()

  if (recentLessons.length === 0) return null

  return (
    <motion.div variants={item} className="rounded-3xl bg-white/3 border border-white/5 p-6">
      <h2 className="text-base font-bold text-white mb-4">Recently Viewed</h2>
      <div className="space-y-2">
        {recentLessons.map(id => {
          const l = LESSONS_MAP[id]
          if (!l) return null
          return (
            <button
              key={id}
              onClick={() => { navigateToLesson(id); onNavigate('lesson') }}
              className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-white/5 transition-colors group text-left"
            >
              <div className="w-8 h-8 rounded-xl bg-violet-500/10 flex items-center justify-center">
                <RiBookOpenLine className="text-violet-400 text-sm" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-slate-200 text-sm font-medium truncate">{l.title}</p>
                <p className="text-slate-500 text-xs">{l.moduleName.split(':')[0]} · {l.duration}</p>
              </div>
              {completedLessons.has(id) && <RiCheckboxCircleLine className="text-violet-400 shrink-0" size={16} />}
            </button>
          )
        })}
      </div>
    </motion.div>
  )
}

function CertificatePreviewCard({ onNavigate }) {
  const { isCertificateUnlocked, progressPercent } = useCourse()

  return (
    <motion.div variants={item}
      className={`rounded-3xl border p-6 text-center relative overflow-hidden
        ${isCertificateUnlocked ? 'bg-gradient-to-br from-amber-500/10 to-orange-500/5 border-amber-500/20' : 'bg-white/3 border-white/5'}`}
    >
      <RiTrophyLine className={`text-4xl mx-auto mb-3 ${isCertificateUnlocked ? 'text-amber-400' : 'text-slate-600'}`} />
      <h3 className="text-white font-bold text-base mb-1">Completion Certificate</h3>
      <p className="text-slate-500 text-xs mb-4">
        {isCertificateUnlocked ? 'Congratulations! Your certificate is ready.' : `Complete all ${30} lessons to unlock your certificate.`}
      </p>
      {!isCertificateUnlocked && (
        <div className="mb-4">
          <div className="h-1.5 bg-white/5 rounded-full overflow-hidden mb-1">
            <div className="h-full bg-gradient-to-r from-amber-500 to-orange-400 rounded-full" style={{ width: `${progressPercent}%` }} />
          </div>
          <p className="text-[10px] text-slate-600">{progressPercent}% complete</p>
        </div>
      )}
      <button
        onClick={() => onNavigate('certificate')}
        className={`px-5 py-2 rounded-xl text-sm font-semibold transition-all
          ${isCertificateUnlocked ? 'bg-gradient-to-r from-amber-500 to-orange-500 text-white shadow-lg shadow-amber-500/25' : 'bg-white/5 text-slate-400 cursor-default'}`}
        disabled={!isCertificateUnlocked}
      >
        {isCertificateUnlocked ? 'View Certificate' : 'Locked 🔒'}
      </button>
    </motion.div>
  )
}

export default function Dashboard({ onNavigate }) {
  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="show"
      className="max-w-5xl mx-auto p-4 md:p-6 pb-24 lg:pb-8 space-y-6"
    >
      <WelcomeCard onNavigate={onNavigate} />
      <StatsRow />

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <ProgressSection />
        </div>
        <div className="space-y-4">
          <RecentLessonsCard onNavigate={onNavigate} />
          <CertificatePreviewCard onNavigate={onNavigate} />
        </div>
      </div>

      <ModuleCards onNavigate={onNavigate} />
    </motion.div>
  )
}
