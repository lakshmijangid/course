import { motion } from 'framer-motion'
import { RiRocketLine, RiLightbulbLine, RiHeartLine, RiCheckboxCircleLine } from 'react-icons/ri'

const points = [
  'AI is already changing jobs, education, and daily life in India.',
  'Most AI courses are in English — creating a barrier for Hindi-speaking students.',
  'This course bridges that gap: quality AI education in simple, clear Hindi.',
  'Practical focus — you use real tools, not just theory from a textbook.',
]

export default function AboutCourse() {
  return (
    <section id="about" className="relative py-28 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#050508] via-[#070710] to-[#050508]" />
      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-96 h-96 bg-violet-600/5 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Visual */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-violet-600/15 to-indigo-600/10 rounded-3xl blur-xl" />
            <div className="relative glass rounded-3xl p-8 glow-purple">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-violet-600 to-indigo-600 flex items-center justify-center shadow-lg">
                  <RiRocketLine className="text-white text-lg" />
                </div>
                <span className="text-white font-semibold text-lg">Why This Course?</span>
              </div>

              <div className="space-y-4">
                {points.map((point, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1, duration: 0.5 }}
                    className="flex items-start gap-3"
                  >
                    <RiCheckboxCircleLine className="text-violet-400 text-lg mt-0.5 shrink-0" />
                    <p className="text-slate-300 text-sm leading-relaxed">{point}</p>
                  </motion.div>
                ))}
              </div>

              {/* Decorative stats */}
              <div className="mt-8 pt-6 border-t border-white/5 grid grid-cols-3 gap-4">
                {[
                  { value: '2024', label: 'Updated Content' },
                  { value: 'Hindi', label: 'Medium' },
                  { value: 'Free', label: 'To Start' },
                ].map((s) => (
                  <div key={s.label} className="text-center">
                    <div className="text-2xl font-bold gradient-text">{s.value}</div>
                    <div className="text-xs text-slate-500 mt-1">{s.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right Content */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-violet-500/10 border border-violet-500/20 text-violet-300 text-sm font-medium mb-6">
              About the Course
            </span>
            <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6 tracking-tight leading-tight">
              Why AI Education
              <br />
              <span className="gradient-text">Matters Now</span>
            </h2>
            <div className="space-y-5 text-slate-400 text-base leading-relaxed">
              <p>
                Artificial Intelligence is no longer a distant future — it's happening right now, in your school, your office, your phone. Students who understand AI today will have a massive advantage in tomorrow's world.
              </p>
              <p>
                But most AI education is locked behind English content, expensive courses, or technical jargon. We created <strong className="text-violet-300">AI Essentials for Students (Hindi)</strong> to break these barriers.
              </p>
              <p>
                In this course, you'll learn not just what AI is, but how to <strong className="text-slate-300">actually use it</strong> — to study smarter, create better, and work faster. From ChatGPT to Gemini to Claude, you'll master the tools shaping our world.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap gap-4">
              {[
                { icon: <RiLightbulbLine />, text: 'Simple Hindi Explanations' },
                { icon: <RiHeartLine />, text: 'Made with Love for Students' },
              ].map((tag) => (
                <div key={tag.text} className="flex items-center gap-2 px-4 py-2.5 glass rounded-2xl text-slate-300 text-sm font-medium">
                  <span className="text-violet-400">{tag.icon}</span>
                  {tag.text}
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
