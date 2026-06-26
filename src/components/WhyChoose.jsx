import { motion } from 'framer-motion'
import {
  RiTranslate2, RiHandHeartLine, RiSeedlingLine,
  RiToolsLine, RiUserStarLine, RiRocketLine,
} from 'react-icons/ri'

const features = [
  {
    icon: <RiTranslate2 />,
    title: 'Learn in Simple Hindi',
    desc: 'Every concept explained in easy, conversational Hindi. No English jargon, no confusion.',
    color: 'from-violet-500 to-purple-600',
    bg: 'bg-violet-500/5',
    border: 'border-violet-500/10 hover:border-violet-500/30',
  },
  {
    icon: <RiHandHeartLine />,
    title: 'Practical Learning',
    desc: 'Hands-on assignments and real-world tasks. You learn by doing, not just watching.',
    color: 'from-indigo-500 to-blue-600',
    bg: 'bg-indigo-500/5',
    border: 'border-indigo-500/10 hover:border-indigo-500/30',
  },
  {
    icon: <RiSeedlingLine />,
    title: 'Beginner Friendly',
    desc: 'Zero prerequisites. If you know how to use a phone or laptop, you\'re ready to start.',
    color: 'from-blue-500 to-cyan-600',
    bg: 'bg-blue-500/5',
    border: 'border-blue-500/10 hover:border-blue-500/30',
  },
  {
    icon: <RiToolsLine />,
    title: 'Real AI Tools',
    desc: 'Practice with ChatGPT, Gemini, Claude, and other tools used by professionals worldwide.',
    color: 'from-purple-500 to-fuchsia-600',
    bg: 'bg-purple-500/5',
    border: 'border-purple-500/10 hover:border-purple-500/30',
  },
  {
    icon: <RiUserStarLine />,
    title: 'Student Focused',
    desc: 'Examples, projects, and use cases designed specifically for Indian student life and needs.',
    color: 'from-fuchsia-500 to-violet-600',
    bg: 'bg-fuchsia-500/5',
    border: 'border-fuchsia-500/10 hover:border-fuchsia-500/30',
  },
  {
    icon: <RiRocketLine />,
    title: 'Future Ready Skills',
    desc: 'Build skills that are in demand today and will remain critical for the next decade.',
    color: 'from-cyan-500 to-blue-600',
    bg: 'bg-cyan-500/5',
    border: 'border-cyan-500/10 hover:border-cyan-500/30',
  },
]

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
}
const item = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
}

export default function WhyChoose() {
  return (
    <section className="relative py-28 overflow-hidden section-glow">
      <div className="absolute inset-0 bg-[#050508]" />
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-96 h-96 bg-indigo-600/5 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-violet-500/10 border border-violet-500/20 text-violet-300 text-sm font-medium mb-4">
            Why Choose This Course
          </span>
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-4 tracking-tight">
            Built Different,
            <span className="gradient-text"> Built Better</span>
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Every decision in designing this course was made with one goal: your success as a student in an AI world.
          </p>
        </motion.div>

        {/* Feature Grid */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {features.map((feat) => (
            <motion.div
              key={feat.title}
              variants={item}
              whileHover={{ y: -6, scale: 1.02 }}
              className={`${feat.bg} ${feat.border} border rounded-3xl p-7 cursor-default transition-all duration-300 glow-card group`}
            >
              <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${feat.color} flex items-center justify-center text-white text-xl mb-5 shadow-lg group-hover:scale-110 transition-transform`}>
                {feat.icon}
              </div>
              <h3 className="text-white font-semibold text-lg mb-2.5">{feat.title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed">{feat.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
