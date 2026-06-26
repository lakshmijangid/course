import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { RiCheckboxCircleFill, RiCloseCircleFill, RiRefreshLine, RiTrophyLine } from 'react-icons/ri'
import { useCourse } from '../../context/CourseContext'

export default function QuizTab({ lesson }) {
  const { saveQuizScore, quizScores } = useCourse()
  const questions = lesson.quiz || []
  const [answers, setAnswers] = useState({})
  const [submitted, setSubmitted] = useState(false)
  const [showReview, setShowReview] = useState(false)
  const previousScore = quizScores[lesson.id]

  if (questions.length === 0) {
    return <div className="text-slate-500 text-sm p-4">Quiz coming soon for this lesson.</div>
  }

  const score = submitted
    ? questions.filter((q, i) => answers[i] === q.correctAnswer).length
    : 0

  const pct = submitted ? Math.round((score / questions.length) * 100) : 0

  const handleSubmit = () => {
    if (Object.keys(answers).length < questions.length) {
      alert('Please answer all questions before submitting.')
      return
    }
    setSubmitted(true)
    saveQuizScore(lesson.id, score, questions.length)
  }

  const handleRetry = () => {
    setAnswers({})
    setSubmitted(false)
    setShowReview(false)
  }

  // Result screen
  if (submitted && !showReview) {
    const grade = pct >= 80 ? 'Excellent!' : pct >= 60 ? 'Good Job!' : 'Keep Practicing!'
    const gradeColor = pct >= 80 ? 'text-emerald-400' : pct >= 60 ? 'text-amber-400' : 'text-rose-400'

    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex flex-col items-center py-10 text-center"
      >
        {/* Score ring */}
        <div className="relative w-32 h-32 mb-6">
          <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
            <circle cx="50" cy="50" r="40" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="8" />
            <motion.circle
              cx="50" cy="50" r="40" fill="none"
              stroke="url(#quiz-gradient)" strokeWidth="8" strokeLinecap="round"
              strokeDasharray={`${2 * Math.PI * 40}`}
              initial={{ strokeDashoffset: 2 * Math.PI * 40 }}
              animate={{ strokeDashoffset: 2 * Math.PI * 40 * (1 - pct / 100) }}
              transition={{ duration: 1.2, ease: 'easeOut' }}
            />
            <defs>
              <linearGradient id="quiz-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#8b5cf6" />
                <stop offset="100%" stopColor="#6366f1" />
              </linearGradient>
            </defs>
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-3xl font-bold text-white">{pct}%</span>
            <span className="text-xs text-slate-500">{score}/{questions.length}</span>
          </div>
        </div>

        <RiTrophyLine className={`text-4xl mb-3 ${gradeColor}`} />
        <h3 className={`text-xl font-bold mb-2 ${gradeColor}`}>{grade}</h3>
        <p className="text-slate-400 text-sm mb-8">
          You scored <strong className="text-white">{score}</strong> out of <strong className="text-white">{questions.length}</strong>
        </p>

        <div className="flex gap-3">
          <button
            onClick={() => setShowReview(true)}
            className="px-5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-slate-300 text-sm hover:bg-white/8 transition-colors"
          >
            Review Answers
          </button>
          <button
            onClick={handleRetry}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 text-white text-sm font-medium hover:opacity-90 transition-opacity"
          >
            <RiRefreshLine size={16} /> Retry Quiz
          </button>
        </div>
      </motion.div>
    )
  }

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-semibold text-slate-200">{lesson.title} — Quiz</p>
          <p className="text-xs text-slate-500">{questions.length} questions · Select the best answer</p>
        </div>
        {previousScore && (
          <div className="text-right">
            <p className="text-xs text-slate-500">Best score</p>
            <p className="text-sm font-bold text-violet-400">{Math.round((previousScore.score / previousScore.total) * 100)}%</p>
          </div>
        )}
      </div>

      {/* Progress */}
      {!submitted && (
        <div className="h-1 bg-white/5 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-violet-500 to-indigo-500 rounded-full transition-all"
            style={{ width: `${(Object.keys(answers).length / questions.length) * 100}%` }}
          />
        </div>
      )}

      {/* Questions */}
      {questions.map((q, i) => {
        const chosen = answers[i]
        const showResult = submitted || showReview

        return (
          <div key={q.id} className="rounded-2xl bg-white/3 border border-white/5 p-5">
            <div className="flex items-start gap-3 mb-4">
              <span className={`w-6 h-6 rounded-full text-xs flex items-center justify-center font-bold shrink-0 mt-0.5
                ${showResult
                  ? chosen === q.correctAnswer ? 'bg-emerald-500/20 text-emerald-300' : 'bg-rose-500/20 text-rose-300'
                  : 'bg-violet-500/20 text-violet-300'}`}
              >{i + 1}</span>
              <p className="text-slate-200 text-sm font-medium leading-relaxed">{q.question}</p>
            </div>

            <div className="space-y-2">
              {q.options.map((opt, j) => {
                let style = 'border-white/5 text-slate-300'
                if (!showResult) {
                  style += chosen === j ? ' bg-violet-500/15 border-violet-500/40 text-violet-200' : ' hover:border-white/15 hover:bg-white/3'
                } else {
                  if (j === q.correctAnswer) style = 'border-emerald-500/40 bg-emerald-500/10 text-emerald-300'
                  else if (j === chosen && chosen !== q.correctAnswer) style = 'border-rose-500/40 bg-rose-500/10 text-rose-300'
                  else style = 'border-white/5 text-slate-500 opacity-50'
                }
                return (
                  <button
                    key={j}
                    onClick={() => !showResult && setAnswers(a => ({ ...a, [i]: j }))}
                    disabled={showResult}
                    className={`w-full flex items-center gap-3 p-3 rounded-xl border text-sm text-left transition-all ${style}`}
                  >
                    <span className="w-5 h-5 rounded-full border border-current flex items-center justify-center text-xs shrink-0 font-medium">
                      {String.fromCharCode(65 + j)}
                    </span>
                    <span className="flex-1">{opt}</span>
                    {showResult && j === q.correctAnswer && <RiCheckboxCircleFill className="text-emerald-400 shrink-0" />}
                    {showResult && j === chosen && chosen !== q.correctAnswer && <RiCloseCircleFill className="text-rose-400 shrink-0" />}
                  </button>
                )
              })}
            </div>

            <AnimatePresence>
              {showResult && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  className="overflow-hidden mt-3"
                >
                  <div className="bg-amber-500/8 border border-amber-500/20 rounded-xl p-3">
                    <p className="text-amber-400 text-xs font-semibold mb-1">Explanation</p>
                    <p className="text-slate-300 text-xs leading-relaxed">{q.explanation}</p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )
      })}

      {/* Submit / back buttons */}
      {!submitted && (
        <button
          onClick={handleSubmit}
          className="w-full py-3 rounded-2xl bg-gradient-to-r from-violet-600 to-indigo-600 text-white font-semibold text-sm hover:opacity-90 transition-opacity"
        >
          Submit Quiz ({Object.keys(answers).length}/{questions.length} answered)
        </button>
      )}
      {showReview && (
        <div className="flex gap-3">
          <button onClick={handleRetry} className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl bg-white/5 border border-white/10 text-slate-300 text-sm hover:bg-white/8 transition-colors">
            <RiRefreshLine size={16} /> Retry
          </button>
        </div>
      )}
    </div>
  )
}
