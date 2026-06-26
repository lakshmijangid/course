import { useState } from 'react'
import { motion } from 'framer-motion'
import { RiDownloadLine, RiPrinterLine, RiBookmarkLine, RiBookmarkFill, RiStickyNoteLine } from 'react-icons/ri'
import { useCourse } from '../../context/CourseContext'

const highlights = {
  purple: 'bg-violet-500/10 border-l-2 border-violet-500 text-violet-200 rounded-r-xl p-4',
  blue: 'bg-blue-500/10 border-l-2 border-blue-500 text-blue-200 rounded-r-xl p-4',
  green: 'bg-emerald-500/10 border-l-2 border-emerald-500 text-emerald-200 rounded-r-xl p-4',
  orange: 'bg-amber-500/10 border-l-2 border-amber-500 text-amber-200 rounded-r-xl p-4',
  red: 'bg-rose-500/10 border-l-2 border-rose-500 text-rose-200 rounded-r-xl p-4',
}

function NoteSection({ section }) {
  switch (section.type) {
    case 'heading':
      return <h3 className="text-white font-bold text-base mt-5 mb-2 first:mt-0">{section.content}</h3>
    case 'paragraph':
      return <p className="text-slate-300 text-sm leading-relaxed mb-3">{section.content}</p>
    case 'list':
      return (
        <ul className="mb-3 space-y-2">
          {section.items?.map((item, i) => (
            <li key={i} className="flex items-start gap-2.5 text-slate-300 text-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-violet-400 shrink-0 mt-2" />
              <span className="leading-relaxed">{item}</span>
            </li>
          ))}
        </ul>
      )
    case 'highlight':
      return <div className={`mb-3 ${highlights[section.variant || 'purple']}`}><p className="text-sm leading-relaxed">{section.content}</p></div>
    case 'tip':
      return (
        <div className="mb-3 bg-emerald-500/8 border border-emerald-500/20 rounded-2xl p-4">
          <p className="text-emerald-300 text-sm leading-relaxed">{section.content}</p>
        </div>
      )
    case 'example':
      return (
        <div className="mb-3 bg-blue-500/8 border border-blue-500/20 rounded-2xl p-4">
          <p className="text-xs text-blue-400 font-semibold mb-1 uppercase tracking-wide">Example</p>
          <p className="text-slate-300 text-sm leading-relaxed">{section.content}</p>
        </div>
      )
    case 'table':
      return (
        <div className="mb-3 overflow-x-auto rounded-2xl border border-white/5">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-white/5 border-b border-white/5">
                {section.headers?.map((h, i) => (
                  <th key={i} className="px-4 py-2.5 text-left text-xs font-semibold text-slate-300 uppercase tracking-wide">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {section.rows?.map((row, i) => (
                <tr key={i} className="border-b border-white/5 last:border-0 hover:bg-white/3 transition-colors">
                  {row.map((cell, j) => (
                    <td key={j} className="px-4 py-2.5 text-slate-300 text-xs">{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )
    default: return null
  }
}

export default function NotesTab({ lesson }) {
  const { bookmarks, toggleBookmark, userNotes, saveUserNote } = useCourse()
  const [userNote, setUserNote] = useState(userNotes[lesson.id] || '')
  const [saved, setSaved] = useState(false)
  const isBookmarked = bookmarks.has(lesson.id)

  const handleSave = () => {
    saveUserNote(lesson.id, userNote)
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  const handlePrint = () => window.print()

  return (
    <div className="space-y-6">
      {/* Action buttons */}
      <div className="flex flex-wrap gap-2">
        <button
          onClick={handlePrint}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/8 text-slate-300 text-xs font-medium transition-colors border border-white/5"
        >
          <RiPrinterLine size={14} /> Print
        </button>
        <button
          onClick={() => toggleBookmark(lesson.id)}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium transition-all border
            ${isBookmarked ? 'bg-violet-500/10 border-violet-500/20 text-violet-300' : 'bg-white/5 border-white/5 text-slate-300 hover:bg-white/8'}`}
        >
          {isBookmarked ? <RiBookmarkFill size={14} /> : <RiBookmarkLine size={14} />}
          {isBookmarked ? 'Bookmarked' : 'Bookmark'}
        </button>
        <button
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/8 text-slate-300 text-xs font-medium transition-colors border border-white/5"
        >
          <RiDownloadLine size={14} /> Download PDF
        </button>
      </div>

      {/* Notes content */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="bg-white/2 rounded-2xl p-6 border border-white/5"
      >
        {lesson.notes?.sections?.map((section, i) => (
          <NoteSection key={i} section={section} />
        ))}
      </motion.div>

      {/* User personal notes */}
      <div className="rounded-2xl border border-white/5 overflow-hidden">
        <div className="flex items-center gap-2 px-5 py-3 bg-white/3 border-b border-white/5">
          <RiStickyNoteLine className="text-amber-400 text-sm" />
          <span className="text-sm font-medium text-slate-300">My Personal Notes</span>
        </div>
        <div className="p-4">
          <textarea
            value={userNote}
            onChange={e => setUserNote(e.target.value)}
            placeholder="Write your own notes here... (auto-saved per lesson)"
            rows={5}
            className="w-full bg-transparent text-slate-300 text-sm placeholder-slate-600 resize-none focus:outline-none leading-relaxed"
          />
          <div className="flex justify-end mt-2">
            <button
              onClick={handleSave}
              className={`px-4 py-1.5 rounded-xl text-xs font-semibold transition-all ${saved ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/20' : 'bg-violet-500/20 hover:bg-violet-500/30 text-violet-300 border border-violet-500/20'}`}
            >
              {saved ? 'Saved ✓' : 'Save Notes'}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
