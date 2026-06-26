import { motion } from 'framer-motion'
import { RiCheckboxCircleFill } from 'react-icons/ri'

const outcomes = [
  {
    category: 'AI Fundamentals',
    color: 'from-violet-500 to-purple-600',
    borderColor: 'border-violet-500/20',
    items: [
      'AI क्या है और यह कैसे काम करता है',
      'Machine Learning और Deep Learning का परिचय',
      'AI के real-world applications समझें',
      'AI tools को confidently use करें',
    ],
  },
  {
    category: 'Tool Mastery',
    color: 'from-indigo-500 to-blue-600',
    borderColor: 'border-indigo-500/20',
    items: [
      'ChatGPT से advanced tasks करना',
      'Gemini से research करना',
      'Claude से long-form content बनाना',
      'Image generation tools use करना',
    ],
  },
  {
    category: 'Prompt Engineering',
    color: 'from-blue-500 to-cyan-600',
    borderColor: 'border-blue-500/20',
    items: [
      'Effective prompts लिखने की कला',
      'Zero-shot और few-shot techniques',
      'Role-play और chain-of-thought prompting',
      'Templates और frameworks बनाना',
    ],
  },
  {
    category: 'Practical Skills',
    color: 'from-emerald-500 to-teal-600',
    borderColor: 'border-emerald-500/20',
    items: [
      'AI से study और notes बनाना',
      'Projects और assignments में AI का उपयोग',
      'Presentations और content creation',
      'AI Productivity System बनाना',
    ],
  },
  {
    category: 'AI Safety & Ethics',
    color: 'from-orange-500 to-amber-600',
    borderColor: 'border-orange-500/20',
    items: [
      'Deepfakes और misinformation पहचानना',
      'Privacy और data safety',
      'Responsible AI use',
      'Ethical decision making with AI',
    ],
  },
  {
    category: 'Career & Future',
    color: 'from-pink-500 to-rose-600',
    borderColor: 'border-pink-500/20',
    items: [
      'AI से career opportunities समझें',
      'आगे पढ़ने के resources',
      'AI roadmap for students',
      'Industry-ready AI skills',
    ],
  },
]

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
}
const item = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
}

export default function WhatYouLearn() {
  return (
    <section className="relative py-28 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#050508] via-[#07070f] to-[#050508]" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 text-sm font-medium mb-4">
            Learning Outcomes
          </span>
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-4 tracking-tight">
            What You'll <span className="gradient-text">Actually Learn</span>
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Concrete, measurable skills you'll walk away with after completing this course.
          </p>
        </motion.div>

        {/* Cards Grid */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {outcomes.map((outcome) => (
            <motion.div
              key={outcome.category}
              variants={item}
              whileHover={{ y: -4 }}
              className={`glass glass-hover glow-card rounded-3xl p-7 border ${outcome.borderColor} transition-all duration-300`}
            >
              {/* Category header */}
              <div className="flex items-center gap-3 mb-5">
                <div className={`w-2 h-8 rounded-full bg-gradient-to-b ${outcome.color}`} />
                <h3 className="text-white font-bold text-base">{outcome.category}</h3>
              </div>

              {/* Checklist */}
              <ul className="space-y-3">
                {outcome.items.map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <RiCheckboxCircleFill className={`text-base shrink-0 mt-0.5 bg-gradient-to-br ${outcome.color} rounded-full`}
                      style={{ background: 'none', color: outcome.color.includes('violet') ? '#a78bfa' :
                        outcome.color.includes('indigo') ? '#818cf8' :
                        outcome.color.includes('blue') ? '#60a5fa' :
                        outcome.color.includes('emerald') ? '#34d399' :
                        outcome.color.includes('orange') ? '#fb923c' : '#f472b6'
                      }}
                    />
                    <span className="text-slate-300 text-sm leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
