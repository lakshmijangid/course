import { motion } from 'framer-motion'
import {
  RiBookOpenLine, RiTimeLine, RiStarLine, RiArrowRightLine,
  RiPlayCircleLine, RiBrainLine, RiFlashlightLine, RiShieldCheckLine,
} from 'react-icons/ri'
import { HiSparkles } from 'react-icons/hi2'

const stats = [
  { icon: <RiBookOpenLine />, value: '5', label: 'Modules', color: 'from-violet-500 to-purple-600' },
  { icon: <RiFlashlightLine />, value: '30', label: 'Lessons', color: 'from-indigo-500 to-blue-600' },
  { icon: <RiTimeLine />, value: '5+', label: 'Hours Content', color: 'from-blue-500 to-cyan-600' },
  { icon: <RiStarLine />, value: '100%', label: 'Beginner Friendly', color: 'from-purple-500 to-violet-600' },
]

const floatingTags = [
  { text: 'ChatGPT', icon: '🤖', delay: 0 },
  { text: 'Gemini', icon: '✨', delay: 0.3 },
  { text: 'Claude AI', icon: '🧠', delay: 0.6 },
  { text: 'Prompt Eng.', icon: '⚡', delay: 0.9 },
]

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 bg-[#050508]" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[600px] bg-gradient-to-b from-violet-600/10 via-indigo-600/5 to-transparent rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/4 left-0 w-72 h-72 bg-violet-600/5 rounded-full blur-3xl" />
      <div className="absolute top-1/3 right-0 w-96 h-96 bg-indigo-600/5 rounded-full blur-3xl" />

      {/* Grid pattern */}
      <div className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: 'linear-gradient(rgba(139,92,246,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(139,92,246,0.5) 1px, transparent 1px)',
          backgroundSize: '60px 60px'
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-20 grid lg:grid-cols-2 gap-16 items-center">
        {/* Left Content */}
        <div>
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-violet-500/10 border border-violet-500/20 text-violet-300 text-sm font-medium mb-6"
          >
            <HiSparkles className="text-violet-400" />
            <span>New Course Available in Hindi</span>
          </motion.div>

          {/* Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-5xl lg:text-6xl xl:text-7xl font-bold text-white leading-[1.05] tracking-tight mb-6"
          >
            AI Essentials
            <br />
            <span className="gradient-text">for Students</span>
            <br />
            <span className="text-slate-300 text-4xl lg:text-5xl">(Hindi)</span>
          </motion.h1>

          {/* Subheading */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="text-xl text-slate-400 leading-relaxed mb-4 font-medium"
          >
            Master Artificial Intelligence from Scratch in Simple Hindi
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="text-base text-slate-500 leading-relaxed mb-10 max-w-xl"
          >
            Designed exclusively for Indian students — learn AI tools like ChatGPT, Gemini, and Claude,
            master prompt engineering, and prepare for an AI-powered future. No prior experience needed.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.45 }}
            className="flex flex-wrap gap-4 mb-14"
          >
            <motion.a
              href="#curriculum"
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.97 }}
              className="flex items-center gap-2.5 px-8 py-4 bg-gradient-to-r from-violet-600 to-indigo-600 text-white rounded-2xl font-semibold text-base shadow-xl shadow-violet-500/30 hover:shadow-violet-500/50 transition-shadow"
            >
              <RiBookOpenLine className="text-lg" />
              Explore Curriculum
            </motion.a>
            <motion.a
              href="#/platform"
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.97 }}
              className="flex items-center gap-2.5 px-8 py-4 glass glass-hover text-white rounded-2xl font-semibold text-base transition-all"
            >
              <RiPlayCircleLine className="text-lg text-violet-400" />
              Get Started Free
              <RiArrowRightLine className="text-slate-400" />
            </motion.a>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.55 }}
            className="grid grid-cols-2 sm:grid-cols-4 gap-3"
          >
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.6 + i * 0.1 }}
                className="glass glass-hover rounded-2xl p-4 text-center group cursor-default transition-all duration-300"
              >
                <div className={`w-8 h-8 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center text-white text-base mb-2 mx-auto`}>
                  {stat.icon}
                </div>
                <div className="text-2xl font-bold text-white mb-0.5">{stat.value}</div>
                <div className="text-xs text-slate-400 leading-tight">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Right Visual */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="relative hidden lg:block"
        >
          {/* Main card */}
          <div className="relative">
            {/* Glow orb */}
            <div className="absolute inset-0 bg-gradient-to-br from-violet-600/20 to-indigo-600/20 rounded-3xl blur-2xl" />

            <div className="relative glass rounded-3xl p-8 glow-purple">
              {/* AI Brain Visual */}
              <div className="relative flex items-center justify-center mb-8">
                <div className="absolute w-64 h-64 bg-gradient-to-br from-violet-600/20 to-indigo-600/20 rounded-full blur-2xl" />
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
                  className="absolute w-52 h-52 rounded-full border border-dashed border-violet-500/20"
                />
                <motion.div
                  animate={{ rotate: -360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                  className="absolute w-40 h-40 rounded-full border border-dashed border-indigo-500/30"
                />
                <div className="relative z-10 w-28 h-28 rounded-3xl bg-gradient-to-br from-violet-600 to-indigo-700 flex items-center justify-center shadow-2xl shadow-violet-500/40">
                  <RiBrainLine className="text-white text-5xl" />
                </div>

                {/* Floating orbit dots */}
                {[0, 90, 180, 270].map((angle, i) => (
                  <motion.div
                    key={angle}
                    className="absolute w-3 h-3 rounded-full bg-gradient-to-br from-violet-400 to-indigo-400"
                    style={{
                      top: `${50 + 42 * Math.sin((angle * Math.PI) / 180)}%`,
                      left: `${50 + 42 * Math.cos((angle * Math.PI) / 180)}%`,
                      transform: 'translate(-50%, -50%)',
                    }}
                    animate={{ scale: [1, 1.4, 1] }}
                    transition={{ duration: 2, repeat: Infinity, delay: i * 0.5 }}
                  />
                ))}
              </div>

              {/* Floating Tags */}
              <div className="grid grid-cols-2 gap-3">
                {floatingTags.map((tag, i) => (
                  <motion.div
                    key={tag.text}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.8 + i * 0.15 }}
                    whileHover={{ y: -3, scale: 1.03 }}
                    className="glass glass-hover rounded-2xl px-4 py-3 flex items-center gap-2.5 cursor-default transition-all"
                  >
                    <span className="text-xl">{tag.icon}</span>
                    <span className="text-sm font-medium text-slate-200">{tag.text}</span>
                  </motion.div>
                ))}
              </div>

              {/* Bottom bar */}
              <div className="mt-6 pt-5 border-t border-white/5 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <RiShieldCheckLine className="text-green-400 text-lg" />
                  <span className="text-xs text-slate-400">Free to Start</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="flex -space-x-2">
                    {['🧑‍🎓', '👩‍💻', '🧑‍🏫'].map((e, i) => (
                      <div key={i} className="w-7 h-7 rounded-full bg-gradient-to-br from-violet-600 to-indigo-600 flex items-center justify-center text-xs border-2 border-[#050508]">{e}</div>
                    ))}
                  </div>
                  <span className="text-xs text-slate-400">1000+ Students</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#050508] to-transparent pointer-events-none" />
    </section>
  )
}
