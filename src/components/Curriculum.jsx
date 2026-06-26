import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { RiAddLine, RiSubtractLine, RiCheckboxCircleLine } from 'react-icons/ri'

const modules = [
  {
    id: 1,
    title: 'Module 1: AI की दुनिया में आपका स्वागत है',
    subtitle: 'Welcome to the World of AI',
    lessons: 6,
    duration: '60 min',
    color: 'from-violet-500 to-purple-600',
    topics: [
      'AI क्या है? — सरल हिंदी में समझाएं',
      'AI का इतिहास और विकास',
      'Machine Learning vs AI vs Deep Learning',
      'AI आज हमारी जिंदगी में कहाँ है?',
      'भारत में AI के अवसर',
      'इस कोर्स को कैसे पढ़ें',
    ],
  },
  {
    id: 2,
    title: 'Module 2: ChatGPT — आपका AI दोस्त',
    subtitle: 'Mastering ChatGPT',
    lessons: 7,
    duration: '75 min',
    color: 'from-emerald-500 to-teal-600',
    topics: [
      'ChatGPT क्या है और कैसे काम करता है',
      'Account बनाना और basic usage',
      'अच्छे prompts कैसे लिखें',
      'Study और homework में ChatGPT का उपयोग',
      'ChatGPT से content create करना',
      'ChatGPT की limitations को समझें',
      'ChatGPT Plus vs Free — क्या फर्क है?',
    ],
  },
  {
    id: 3,
    title: 'Module 3: Gemini & Claude — अन्य AI Tools',
    subtitle: 'Exploring More AI Assistants',
    lessons: 6,
    duration: '65 min',
    color: 'from-blue-500 to-indigo-600',
    topics: [
      'Google Gemini का परिचय',
      'Gemini से research और analysis',
      'Claude AI — क्यों है यह खास?',
      'तीनों tools की तुलना: ChatGPT vs Gemini vs Claude',
      'किस काम के लिए कौन सा tool?',
      'Free vs Paid plans का विश्लेषण',
    ],
  },
  {
    id: 4,
    title: 'Module 4: Prompt Engineering — AI से बात करने की कला',
    subtitle: 'The Art of Prompting',
    lessons: 7,
    duration: '80 min',
    color: 'from-orange-500 to-amber-600',
    topics: [
      'Prompt Engineering क्या है?',
      'Zero-shot, Few-shot prompting techniques',
      'Chain-of-thought prompting',
      'Role-play prompts कैसे लिखें',
      'Image generation prompts (DALL-E, Midjourney)',
      'Prompt templates और frameworks',
      'Advanced prompting for professionals',
    ],
  },
  {
    id: 5,
    title: 'Module 5: AI Safety, Ethics & Future',
    subtitle: 'Responsible AI Use',
    lessons: 6,
    duration: '60 min',
    color: 'from-pink-500 to-rose-600',
    topics: [
      'AI की ethical challenges',
      'Deepfakes और misinformation को पहचानें',
      'Privacy और data security',
      'AI का career और jobs पर प्रभाव',
      'Final Project: Complete AI Productivity System',
      'आगे कहाँ जाएं? — Resources and roadmap',
    ],
  },
]

export default function Curriculum() {
  const [openId, setOpenId] = useState(null)

  return (
    <section id="curriculum" className="relative py-28 overflow-hidden section-glow">
      <div className="absolute inset-0 bg-[#050508]" />

      <div className="relative z-10 max-w-4xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-violet-500/10 border border-violet-500/20 text-violet-300 text-sm font-medium mb-4">
            Course Curriculum
          </span>
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-4 tracking-tight">
            5 Modules, <span className="gradient-text">30 Lessons</span>
          </h2>
          <p className="text-slate-400 text-lg">
            A structured learning path from zero to AI-confident in 5+ hours.
          </p>
        </motion.div>

        {/* Module Accordion */}
        <div className="space-y-4">
          {modules.map((mod, i) => (
            <motion.div
              key={mod.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.5 }}
              className={`glass rounded-3xl overflow-hidden transition-all duration-300 border ${
                openId === mod.id ? 'border-violet-500/30' : 'border-white/5 hover:border-white/10'
              }`}
            >
              {/* Header row */}
              <button
                className="w-full px-7 py-5 flex items-center gap-5 text-left"
                onClick={() => setOpenId(openId === mod.id ? null : mod.id)}
              >
                <div className={`w-10 h-10 rounded-2xl bg-gradient-to-br ${mod.color} flex items-center justify-center text-white font-bold text-sm shrink-0 shadow-lg`}>
                  {mod.id}
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-white font-semibold text-base leading-snug">{mod.title}</h3>
                  <p className="text-slate-500 text-xs mt-0.5">{mod.subtitle}</p>
                </div>
                <div className="hidden sm:flex items-center gap-4 shrink-0">
                  <span className="text-xs text-slate-500 font-medium">{mod.lessons} lessons</span>
                  <span className="text-xs text-slate-500 font-medium">{mod.duration}</span>
                </div>
                <motion.div
                  animate={{ rotate: openId === mod.id ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                  className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                    openId === mod.id ? 'bg-violet-500/20 text-violet-300' : 'bg-white/5 text-slate-400'
                  }`}
                >
                  {openId === mod.id ? <RiSubtractLine /> : <RiAddLine />}
                </motion.div>
              </button>

              {/* Expanded content */}
              <AnimatePresence>
                {openId === mod.id && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden"
                  >
                    <div className="px-7 pb-6 pt-2 border-t border-white/5">
                      <div className="grid sm:grid-cols-2 gap-2.5 mt-3">
                        {mod.topics.map((topic, j) => (
                          <motion.div
                            key={j}
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: j * 0.05 }}
                            className="flex items-center gap-2.5"
                          >
                            <RiCheckboxCircleLine className="text-violet-400 text-base shrink-0" />
                            <span className="text-slate-300 text-sm">{topic}</span>
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
