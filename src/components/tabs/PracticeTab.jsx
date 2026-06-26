import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { RiCheckboxCircleFill, RiCloseCircleFill, RiLightbulbLine, RiRefreshLine } from 'react-icons/ri'

const DIFFICULTY_COLORS = {
  easy: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
  medium: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
  hard: 'bg-rose-500/10 text-rose-400 border-rose-500/20',
}

function MCQQuestion({ q, index }) {
  const [selected, setSelected] = useState(null)
  const [revealed, setRevealed] = useState(false)

  const correct = selected === q.correctAnswer
  const showResult = revealed || selected !== null

  return (
    <div className="rounded-2xl bg-white/3 border border-white/5 p-5">
      <div className="flex items-start justify-between gap-3 mb-4">
        <div className="flex items-start gap-3">
          <span className="w-6 h-6 rounded-full bg-violet-500/20 text-violet-300 text-xs flex items-center justify-center font-bold shrink-0 mt-0.5">{index + 1}</span>
          <p className="text-slate-200 text-sm font-medium leading-relaxed">{q.question}</p>
        </div>
        <span className={`px-2 py-0.5 rounded-full text-[10px] font-medium border shrink-0 ${DIFFICULTY_COLORS[q.difficulty || 'medium']}`}>{q.difficulty || 'medium'}</span>
      </div>

      <div className="space-y-2 mb-4">
        {q.options.map((opt, i) => {
          let style = 'border-white/5 text-slate-300 hover:border-violet-500/30 hover:bg-white/5'
          if (selected !== null || revealed) {
            if (i === q.correctAnswer) style = 'border-emerald-500/40 bg-emerald-500/10 text-emerald-300'
            else if (i === selected && !correct) style = 'border-rose-500/40 bg-rose-500/10 text-rose-300'
            else style = 'border-white/5 text-slate-500 opacity-60'
          }
          return (
            <button
              key={i}
              onClick={() => selected === null && !revealed && setSelected(i)}
              disabled={selected !== null || revealed}
              className={`w-full flex items-center gap-3 p-3 rounded-xl border text-sm text-left transition-all ${style}`}
            >
              <span className="w-5 h-5 rounded-full border border-current flex items-center justify-center text-xs shrink-0 font-medium">
                {String.fromCharCode(65 + i)}
              </span>
              {opt}
              {(selected !== null || revealed) && i === q.correctAnswer && (
                <RiCheckboxCircleFill className="text-emerald-400 ml-auto shrink-0" />
              )}
              {selected === i && !correct && i !== q.correctAnswer && (
                <RiCloseCircleFill className="text-rose-400 ml-auto shrink-0" />
              )}
            </button>
          )
        })}
      </div>

      <AnimatePresence>
        {(selected !== null || revealed) && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden"
          >
            <div className={`rounded-xl p-3 border ${correct || revealed ? 'bg-emerald-500/8 border-emerald-500/20' : 'bg-rose-500/8 border-rose-500/20'}`}>
              <div className="flex items-center gap-1.5 mb-1.5">
                <RiLightbulbLine className="text-amber-400 text-sm" />
                <span className="text-xs font-semibold text-amber-400">Explanation</span>
              </div>
              <p className="text-slate-300 text-xs leading-relaxed">{q.explanation}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex gap-2 mt-3">
        {selected === null && !revealed && (
          <button onClick={() => setRevealed(true)} className="text-xs text-slate-500 hover:text-slate-300 transition-colors">
            Reveal Answer
          </button>
        )}
        {(selected !== null || revealed) && (
          <button onClick={() => { setSelected(null); setRevealed(false) }} className="flex items-center gap-1 text-xs text-violet-400 hover:text-violet-300 transition-colors">
            <RiRefreshLine size={12} /> Try Again
          </button>
        )}
      </div>
    </div>
  )
}

function TFQuestion({ q, index }) {
  const [selected, setSelected] = useState(null)
  const revealed = selected !== null
  const correct = selected === q.correctAnswer

  return (
    <div className="rounded-2xl bg-white/3 border border-white/5 p-5">
      <div className="flex items-start gap-3 mb-4">
        <span className="w-6 h-6 rounded-full bg-blue-500/20 text-blue-300 text-xs flex items-center justify-center font-bold shrink-0 mt-0.5">T/F</span>
        <p className="text-slate-200 text-sm font-medium leading-relaxed">{q.question}</p>
      </div>
      <div className="flex gap-3 mb-4">
        {[true, false].map(val => {
          let style = 'border-white/5 text-slate-300 hover:border-blue-500/30'
          if (revealed) {
            if (val === q.correctAnswer) style = 'border-emerald-500/40 bg-emerald-500/10 text-emerald-300'
            else if (val === selected) style = 'border-rose-500/40 bg-rose-500/10 text-rose-300'
            else style = 'border-white/5 text-slate-500 opacity-50'
          }
          return (
            <button key={String(val)} onClick={() => !revealed && setSelected(val)}
              disabled={revealed}
              className={`flex-1 py-2.5 rounded-xl border text-sm font-medium transition-all ${style}`}
            >
              {val ? 'True ✓' : 'False ✗'}
            </button>
          )
        })}
      </div>
      {revealed && (
        <div className={`rounded-xl p-3 border ${correct ? 'bg-emerald-500/8 border-emerald-500/20' : 'bg-rose-500/8 border-rose-500/20'}`}>
          <p className="text-slate-300 text-xs leading-relaxed">{q.explanation}</p>
        </div>
      )}
    </div>
  )
}

function ShortAnswerQuestion({ q, index }) {
  const [answer, setAnswer] = useState('')
  const [revealed, setRevealed] = useState(false)

  return (
    <div className="rounded-2xl bg-white/3 border border-white/5 p-5">
      <div className="flex items-start gap-3 mb-4">
        <span className="w-6 h-6 rounded-full bg-amber-500/20 text-amber-300 text-xs flex items-center justify-center font-bold shrink-0 mt-0.5">SA</span>
        <p className="text-slate-200 text-sm font-medium leading-relaxed">{q.question}</p>
      </div>
      <textarea
        value={answer}
        onChange={e => setAnswer(e.target.value)}
        placeholder="Type your answer here..."
        rows={3}
        className="w-full bg-white/3 border border-white/5 rounded-xl p-3 text-slate-300 text-sm placeholder-slate-600 resize-none focus:outline-none focus:border-violet-500/40 transition-colors mb-3"
      />
      <button
        onClick={() => setRevealed(true)}
        className="text-xs text-violet-400 hover:text-violet-300 transition-colors"
      >
        Show Sample Answer
      </button>
      <AnimatePresence>
        {revealed && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            className="overflow-hidden mt-3"
          >
            <div className="bg-violet-500/8 border border-violet-500/20 rounded-xl p-3">
              <p className="text-xs text-violet-400 font-semibold mb-1">Sample Answer</p>
              <p className="text-slate-300 text-xs leading-relaxed">{q.sampleAnswer}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default function PracticeTab({ lesson }) {
  const questions = lesson.practice || []

  if (questions.length === 0) {
    return <div className="text-slate-500 text-sm p-4">Practice questions coming soon for this lesson.</div>
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <p className="text-sm text-slate-400">{questions.length} practice questions</p>
        <div className="flex gap-2">
          {['easy', 'medium', 'hard'].map(d => (
            <span key={d} className={`px-2 py-0.5 rounded-full text-[10px] font-medium border ${DIFFICULTY_COLORS[d]}`}>{d}</span>
          ))}
        </div>
      </div>

      {questions.map((q, i) => {
        if (q.type === 'mcq') return <MCQQuestion key={q.id} q={q} index={i} />
        if (q.type === 'truefalse') return <TFQuestion key={q.id} q={q} index={i} />
        if (q.type === 'shortanswer' || q.type === 'scenario') return <ShortAnswerQuestion key={q.id} q={q} index={i} />
        return null
      })}
    </div>
  )
}
