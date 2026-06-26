import { useRef } from 'react'
import { motion } from 'framer-motion'
import { RiAwardLine, RiDownloadLine, RiShareLine, RiLockLine, RiArrowLeftLine } from 'react-icons/ri'
import { useCourse } from '../context/CourseContext'

function CertificateCard({ studentName }) {
  return (
    <div className="relative bg-gradient-to-br from-[#1a1a2e] via-[#16213e] to-[#0d0d1a] rounded-3xl border border-violet-500/30 shadow-2xl shadow-violet-500/10 overflow-hidden p-8 md:p-12 text-center">
      {/* Decorative corners */}
      <div className="absolute top-4 left-4 w-12 h-12 border-t-2 border-l-2 border-violet-500/40 rounded-tl-2xl" />
      <div className="absolute top-4 right-4 w-12 h-12 border-t-2 border-r-2 border-violet-500/40 rounded-tr-2xl" />
      <div className="absolute bottom-4 left-4 w-12 h-12 border-b-2 border-l-2 border-violet-500/40 rounded-bl-2xl" />
      <div className="absolute bottom-4 right-4 w-12 h-12 border-b-2 border-r-2 border-violet-500/40 rounded-br-2xl" />

      {/* Background pattern */}
      <div className="absolute inset-0 opacity-[0.02]"
        style={{ backgroundImage: 'radial-gradient(circle, rgba(139,92,246,0.8) 1px, transparent 1px)', backgroundSize: '30px 30px' }}
      />

      {/* Header */}
      <div className="relative">
        <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-violet-600 to-indigo-700 flex items-center justify-center mx-auto mb-4 shadow-xl shadow-violet-500/30">
          <RiAwardLine className="text-white text-4xl" />
        </div>

        <p className="text-violet-400 text-sm font-semibold tracking-widest uppercase mb-2">Certificate of Completion</p>

        <div className="w-24 h-px bg-gradient-to-r from-transparent via-violet-500/50 to-transparent mx-auto mb-6" />

        <p className="text-slate-400 text-sm mb-4">This certifies that</p>

        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 font-serif">{studentName || 'Student Name'}</h2>

        <div className="w-48 h-px bg-gradient-to-r from-transparent via-violet-500/30 to-transparent mx-auto mb-4" />

        <p className="text-slate-400 text-sm mb-2">has successfully completed the course</p>

        <h3 className="text-xl font-bold gradient-text mb-1">AI Essentials for Students (Hindi)</h3>
        <p className="text-slate-500 text-sm mb-8">Master Artificial Intelligence from Scratch in Simple Hindi</p>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          {[
            { value: '30', label: 'Lessons' },
            { value: '5', label: 'Modules' },
            { value: '5+ hrs', label: 'Content' },
          ].map(s => (
            <div key={s.label} className="bg-white/5 rounded-2xl p-3">
              <p className="text-white font-bold text-lg">{s.value}</p>
              <p className="text-slate-500 text-xs">{s.label}</p>
            </div>
          ))}
        </div>

        <div className="w-full h-px bg-gradient-to-r from-transparent via-violet-500/20 to-transparent mb-6" />

        {/* Signature area */}
        <div className="flex items-center justify-between">
          <div className="text-left">
            <div className="text-white font-serif text-xl mb-1" style={{ fontStyle: 'italic' }}>AI Essentials Team</div>
            <p className="text-slate-500 text-xs">Course Instructor</p>
          </div>
          <div className="text-right">
            <p className="text-slate-300 text-sm font-medium">{new Date().toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
            <p className="text-slate-500 text-xs">Date of Completion</p>
          </div>
        </div>

        {/* Verification */}
        <div className="mt-6 pt-4 border-t border-white/5">
          <p className="text-[10px] text-slate-600">Certificate ID: AI-ESS-{Date.now().toString(36).toUpperCase()}</p>
        </div>
      </div>
    </div>
  )
}

export default function CertificatePage({ onNavigate }) {
  const { isCertificateUnlocked, progressPercent, completedCount, totalLessons } = useCourse()
  const certRef = useRef(null)

  const handleDownload = () => {
    alert('In a real deployment, this would generate and download a PDF certificate.')
  }

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: 'AI Essentials Certificate',
        text: 'I just completed the AI Essentials for Students (Hindi) course!',
        url: window.location.href,
      }).catch(() => {})
    } else {
      alert('Share feature available on mobile devices.')
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-3xl mx-auto p-4 md:p-8 pb-24 lg:pb-8"
    >
      {/* Header */}
      <div className="flex items-center gap-3 mb-8">
        <button
          onClick={() => onNavigate('dashboard')}
          className="w-8 h-8 flex items-center justify-center rounded-xl bg-white/5 text-slate-400 hover:text-white transition-colors"
        >
          <RiArrowLeftLine size={16} />
        </button>
        <div>
          <h1 className="text-xl font-bold text-white">Your Certificate</h1>
          <p className="text-slate-500 text-xs">AI Essentials for Students (Hindi)</p>
        </div>
      </div>

      {isCertificateUnlocked ? (
        <>
          <div ref={certRef}>
            <CertificateCard studentName="AI Essentials Graduate" />
          </div>

          <div className="flex flex-wrap gap-3 mt-6 justify-center">
            <motion.button
              whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
              onClick={handleDownload}
              className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-violet-600 to-indigo-600 text-white rounded-2xl font-semibold text-sm shadow-xl shadow-violet-500/25"
            >
              <RiDownloadLine size={16} /> Download PDF
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
              onClick={handleShare}
              className="flex items-center gap-2 px-6 py-3 bg-white/5 border border-white/10 text-slate-300 rounded-2xl font-semibold text-sm hover:bg-white/8 transition-colors"
            >
              <RiShareLine size={16} /> Share
            </motion.button>
          </div>
        </>
      ) : (
        /* Locked state */
        <div className="text-center py-16">
          <div className="relative w-32 h-32 mx-auto mb-6">
            <div className="absolute inset-0 bg-gradient-to-br from-violet-600/10 to-indigo-600/10 rounded-3xl blur-xl" />
            <div className="relative w-full h-full rounded-3xl bg-white/5 border border-white/10 flex items-center justify-center">
              <RiLockLine className="text-slate-500 text-4xl" />
            </div>
          </div>
          <h2 className="text-xl font-bold text-white mb-2">Certificate Locked</h2>
          <p className="text-slate-400 text-sm mb-6 max-w-xs mx-auto">
            Complete all {totalLessons} lessons to unlock your completion certificate.
          </p>

          {/* Progress */}
          <div className="max-w-xs mx-auto mb-6">
            <div className="flex justify-between text-xs text-slate-500 mb-2">
              <span>Progress</span>
              <span>{completedCount}/{totalLessons} lessons</span>
            </div>
            <div className="h-2 bg-white/5 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-violet-500 to-indigo-500 rounded-full"
                initial={{ width: 0 }}
                animate={{ width: `${progressPercent}%` }}
                transition={{ duration: 1.2 }}
              />
            </div>
            <p className="text-xs text-slate-600 mt-1 text-center">{progressPercent}% complete</p>
          </div>

          <button
            onClick={() => onNavigate('lesson')}
            className="px-6 py-3 bg-gradient-to-r from-violet-600 to-indigo-600 text-white rounded-2xl font-semibold text-sm"
          >
            Continue Learning →
          </button>
        </div>
      )}
    </motion.div>
  )
}
