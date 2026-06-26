import { useState, useRef } from 'react'
import { motion } from 'framer-motion'
import { RiSearchLine, RiFileCopyLine, RiCheckLine } from 'react-icons/ri'

export default function TranscriptTab({ lesson }) {
  const [search, setSearch] = useState('')
  const [copied, setCopied] = useState(false)
  const transcriptRef = useRef(null)

  const { transcript } = lesson
  if (!transcript) return <div className="text-slate-500 text-sm p-4">No transcript available for this lesson.</div>

  const handleCopy = () => {
    navigator.clipboard.writeText(transcript.fullText)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const highlight = (text) => {
    if (!search) return text
    const regex = new RegExp(`(${search})`, 'gi')
    const parts = text.split(regex)
    return parts.map((part, i) =>
      regex.test(part) ? <mark key={i} className="bg-violet-500/30 text-violet-200 rounded px-0.5">{part}</mark> : part
    )
  }

  const filteredTimestamps = transcript.timestamps?.filter(t =>
    !search || t.text.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="space-y-4">
      {/* Controls */}
      <div className="flex flex-wrap gap-2 items-center">
        <div className="flex-1 relative min-w-[200px]">
          <RiSearchLine className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 text-sm" />
          <input
            type="text"
            placeholder="Search transcript..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full bg-white/5 border border-white/5 rounded-xl pl-8 pr-3 py-2 text-xs text-slate-300 placeholder-slate-600 focus:outline-none focus:border-violet-500/40 transition-colors"
          />
        </div>
        <button
          onClick={handleCopy}
          className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium transition-all border
            ${copied ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400' : 'bg-white/5 border-white/5 text-slate-300 hover:bg-white/8'}`}
        >
          {copied ? <RiCheckLine size={14} /> : <RiFileCopyLine size={14} />}
          {copied ? 'Copied!' : 'Copy'}
        </button>
      </div>

      {/* Timestamps jump links */}
      {transcript.timestamps?.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {filteredTimestamps.map((ts, i) => (
            <span key={i} className="px-2.5 py-1 rounded-full bg-white/5 border border-white/5 text-xs text-slate-400 cursor-default hover:bg-white/8 transition-colors">
              <span className="text-violet-400 font-mono">{ts.time}</span> · {ts.text}
            </span>
          ))}
        </div>
      )}

      {/* Full transcript */}
      <motion.div
        ref={transcriptRef}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="bg-white/2 rounded-2xl p-6 border border-white/5 max-h-96 overflow-y-auto scrollbar-thin"
      >
        <div className="prose prose-invert prose-sm max-w-none">
          {transcript.fullText.split('\n').map((para, i) => para.trim() ? (
            <p key={i} className="text-slate-300 text-sm leading-relaxed mb-3 last:mb-0">
              {highlight(para)}
            </p>
          ) : <div key={i} className="mb-2" />)}
        </div>
      </motion.div>
    </div>
  )
}
