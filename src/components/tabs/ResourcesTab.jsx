import { motion } from 'framer-motion'
import {
  RiFilePdfLine, RiLinkM, RiFileTextLine, RiDownloadLine, RiExternalLinkLine,
} from 'react-icons/ri'

const TYPE_CONFIG = {
  pdf: { icon: <RiFilePdfLine />, color: 'text-rose-400 bg-rose-500/10 border-rose-500/20', label: 'PDF' },
  link: { icon: <RiLinkM />, color: 'text-blue-400 bg-blue-500/10 border-blue-500/20', label: 'Link' },
  template: { icon: <RiFileTextLine />, color: 'text-amber-400 bg-amber-500/10 border-amber-500/20', label: 'Template' },
  cheatsheet: { icon: <RiFileTextLine />, color: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20', label: 'Sheet' },
}

export default function ResourcesTab({ lesson }) {
  const resources = lesson.resources || []

  if (resources.length === 0) {
    return <div className="text-slate-500 text-sm p-4">No resources available for this lesson yet.</div>
  }

  return (
    <div className="space-y-3">
      <p className="text-xs text-slate-500">{resources.length} resource{resources.length !== 1 ? 's' : ''} available</p>

      {resources.map((res, i) => {
        const config = TYPE_CONFIG[res.type] || TYPE_CONFIG.link
        const isLink = res.type === 'link'

        return (
          <motion.div
            key={res.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
            className="group flex items-center gap-4 p-4 rounded-2xl bg-white/3 border border-white/5 hover:border-white/10 hover:bg-white/5 transition-all"
          >
            <div className={`w-10 h-10 rounded-xl border flex items-center justify-center text-lg shrink-0 ${config.color}`}>
              {config.icon}
            </div>

            <div className="flex-1 min-w-0">
              <p className="text-slate-200 text-sm font-medium truncate">{res.title}</p>
              <p className="text-slate-500 text-xs mt-0.5 leading-relaxed line-clamp-2">{res.description}</p>
              <div className="flex items-center gap-3 mt-1.5">
                <span className={`px-2 py-0.5 rounded-full text-[10px] font-medium border ${config.color}`}>{config.label}</span>
                {res.size && <span className="text-[10px] text-slate-600">{res.size}</span>}
              </div>
            </div>

            <a
              href={res.url}
              target={isLink ? '_blank' : undefined}
              rel={isLink ? 'noopener noreferrer' : undefined}
              className="w-9 h-9 flex items-center justify-center rounded-xl bg-violet-500/10 hover:bg-violet-500/20 text-violet-400 transition-colors shrink-0"
            >
              {isLink ? <RiExternalLinkLine size={16} /> : <RiDownloadLine size={16} />}
            </a>
          </motion.div>
        )
      })}
    </div>
  )
}
