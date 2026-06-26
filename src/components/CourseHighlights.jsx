import { motion } from 'framer-motion'
import { RiRobot2Line, RiGeminiLine, RiBrainLine, RiLightbulbFlashLine, RiSpeedLine, RiShieldCheckLine } from 'react-icons/ri'

const highlights = [
  {
    icon: <RiRobot2Line />,
    title: 'ChatGPT',
    desc: 'Master the world\'s most popular AI assistant. Learn to write better prompts and get amazing results.',
    tag: 'OpenAI',
    color: 'from-emerald-500 to-teal-600',
    tagColor: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
  },
  {
    icon: <RiGeminiLine />,
    title: 'Gemini',
    desc: 'Google\'s powerful AI that works across text, images, and more. Perfect for research and study.',
    tag: 'Google',
    color: 'from-blue-500 to-indigo-600',
    tagColor: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
  },
  {
    icon: <RiBrainLine />,
    title: 'Claude',
    desc: 'Anthropic\'s Claude excels at long-form writing, analysis, and nuanced conversations.',
    tag: 'Anthropic',
    color: 'from-orange-500 to-amber-600',
    tagColor: 'bg-orange-500/10 text-orange-400 border-orange-500/20',
  },
  {
    icon: <RiLightbulbFlashLine />,
    title: 'Prompt Engineering',
    desc: 'The skill of the future — learn to communicate with AI to get exactly what you need.',
    tag: 'Core Skill',
    color: 'from-violet-500 to-purple-600',
    tagColor: 'bg-violet-500/10 text-violet-400 border-violet-500/20',
  },
  {
    icon: <RiSpeedLine />,
    title: 'AI Productivity',
    desc: 'Study faster, write better, research smarter. AI tools that save hours every week.',
    tag: 'Practical',
    color: 'from-pink-500 to-rose-600',
    tagColor: 'bg-pink-500/10 text-pink-400 border-pink-500/20',
  },
  {
    icon: <RiShieldCheckLine />,
    title: 'AI Safety',
    desc: 'Understand the ethical use of AI, privacy, and how to identify misinformation.',
    tag: 'Ethics',
    color: 'from-indigo-500 to-blue-600',
    tagColor: 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20',
  },
]

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
}
const item = {
  hidden: { opacity: 0, scale: 0.92 },
  show: { opacity: 1, scale: 1, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
}

export default function CourseHighlights() {
  return (
    <section id="highlights" className="relative py-28 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#050508] via-[#07070f] to-[#050508]" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-gradient-to-r from-violet-600/5 via-indigo-600/5 to-blue-600/5 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-300 text-sm font-medium mb-4">
            Course Highlights
          </span>
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-4 tracking-tight">
            What You'll <span className="gradient-text">Explore</span>
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            From the most popular AI tools to advanced prompt engineering — a comprehensive tour of modern AI.
          </p>
        </motion.div>

        {/* Grid */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {highlights.map((h) => (
            <motion.div
              key={h.title}
              variants={item}
              whileHover={{ y: -5 }}
              className="glass glass-hover glow-card rounded-3xl p-7 group cursor-default transition-all duration-300"
            >
              <div className="flex items-start justify-between mb-5">
                <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${h.color} flex items-center justify-center text-white text-xl shadow-lg group-hover:scale-110 transition-transform`}>
                  {h.icon}
                </div>
                <span className={`px-3 py-1 rounded-full text-xs font-medium border ${h.tagColor}`}>
                  {h.tag}
                </span>
              </div>
              <h3 className="text-white font-bold text-xl mb-2">{h.title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed">{h.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
