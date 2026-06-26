import { motion } from 'framer-motion'
import { RiCheckboxCircleLine, RiLightbulbLine, RiBookLine, RiAlertLine, RiFlashlightLine } from 'react-icons/ri'

const item = { hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0, transition: { duration: 0.4 } } }
const container = { hidden: {}, show: { transition: { staggerChildren: 0.07 } } }

function Section({ icon, title, children, color = 'violet' }) {
  const colors = {
    violet: 'bg-violet-500/10 border-violet-500/20 text-violet-400',
    blue: 'bg-blue-500/10 border-blue-500/20 text-blue-400',
    emerald: 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400',
    amber: 'bg-amber-500/10 border-amber-500/20 text-amber-400',
    rose: 'bg-rose-500/10 border-rose-500/20 text-rose-400',
  }
  return (
    <motion.div variants={item} className={`rounded-2xl p-5 border ${colors[color]}`}>
      <div className="flex items-center gap-2 mb-3">
        <span className={`text-lg ${colors[color].split(' ')[2]}`}>{icon}</span>
        <h3 className="text-sm font-semibold text-slate-200">{title}</h3>
      </div>
      {children}
    </motion.div>
  )
}

export default function OverviewTab({ lesson }) {
  const { overview } = lesson
  if (!overview) return null

  return (
    <motion.div variants={container} initial="hidden" animate="show" className="space-y-4">
      {/* Description */}
      <motion.div variants={item} className="rounded-2xl p-5 bg-white/3 border border-white/5">
        <p className="text-slate-300 text-sm leading-relaxed">{overview.description}</p>
      </motion.div>

      {/* Learning objectives */}
      <Section icon={<RiCheckboxCircleLine />} title="Learning Objectives" color="violet">
        <ul className="space-y-2">
          {overview.objectives.map((obj, i) => (
            <li key={i} className="flex items-start gap-2.5">
              <span className="w-5 h-5 rounded-full bg-violet-500/20 text-violet-300 text-xs flex items-center justify-center shrink-0 mt-0.5 font-bold">{i + 1}</span>
              <span className="text-slate-300 text-sm leading-relaxed">{obj}</span>
            </li>
          ))}
        </ul>
      </Section>

      {/* Key takeaways */}
      <Section icon={<RiBookLine />} title="Key Takeaways" color="emerald">
        <ul className="space-y-2">
          {overview.keyTakeaways.map((t, i) => (
            <li key={i} className="flex items-start gap-2.5">
              <RiCheckboxCircleLine className="text-emerald-400 text-sm shrink-0 mt-0.5" />
              <span className="text-slate-300 text-sm leading-relaxed">{t}</span>
            </li>
          ))}
        </ul>
      </Section>

      {/* Definitions */}
      {overview.definitions?.length > 0 && (
        <Section icon={<RiBookLine />} title="Important Definitions" color="blue">
          <div className="space-y-3">
            {overview.definitions.map((def, i) => (
              <div key={i} className="bg-blue-500/5 rounded-xl p-3">
                <p className="text-blue-300 font-semibold text-sm">{def.term}</p>
                <p className="text-slate-400 text-xs leading-relaxed mt-1">{def.meaning}</p>
              </div>
            ))}
          </div>
        </Section>
      )}

      {/* Examples */}
      {overview.examples?.length > 0 && (
        <Section icon={<RiFlashlightLine />} title="Real-Life Examples" color="amber">
          <ul className="space-y-2">
            {overview.examples.map((ex, i) => (
              <li key={i} className="text-slate-300 text-sm leading-relaxed pl-3 border-l-2 border-amber-500/30">{ex}</li>
            ))}
          </ul>
        </Section>
      )}

      {/* Tips + Mistakes side by side */}
      <div className="grid sm:grid-cols-2 gap-4">
        {overview.tips?.length > 0 && (
          <Section icon={<RiLightbulbLine />} title="Pro Tips" color="violet">
            <ul className="space-y-2">
              {overview.tips.map((tip, i) => (
                <li key={i} className="text-slate-300 text-xs leading-relaxed flex gap-2">
                  <span className="text-violet-400 mt-0.5">•</span> {tip}
                </li>
              ))}
            </ul>
          </Section>
        )}
        {overview.commonMistakes?.length > 0 && (
          <Section icon={<RiAlertLine />} title="Common Mistakes" color="rose">
            <ul className="space-y-2">
              {overview.commonMistakes.map((m, i) => (
                <li key={i} className="text-slate-300 text-xs leading-relaxed flex gap-2">
                  <span className="text-rose-400 mt-0.5">×</span> {m}
                </li>
              ))}
            </ul>
          </Section>
        )}
      </div>
    </motion.div>
  )
}
