import { motion } from 'framer-motion'
import { RiRocketLine, RiArrowRightLine, RiShieldCheckLine, RiTimeLine, RiGiftLine } from 'react-icons/ri'
import { HiSparkles } from 'react-icons/hi2'

const perks = [
  { icon: <RiShieldCheckLine />, text: 'Free to Start' },
  { icon: <RiTimeLine />, text: 'Learn at Your Own Pace' },
  { icon: <RiGiftLine />, text: 'Completion Certificate' },
]

export default function FinalCTA() {
  return (
    <section id="cta" className="relative py-28 overflow-hidden">
      <div className="absolute inset-0 bg-[#050508]" />

      {/* Big glow */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-[800px] h-[500px] bg-gradient-to-r from-violet-600/15 via-indigo-600/15 to-blue-600/15 rounded-full blur-3xl" />
      </div>

      {/* Grid */}
      <div className="absolute inset-0 opacity-[0.025]"
        style={{
          backgroundImage: 'linear-gradient(rgba(139,92,246,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(139,92,246,0.5) 1px, transparent 1px)',
          backgroundSize: '60px 60px'
        }}
      />

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-violet-500/10 border border-violet-500/20 text-violet-300 text-sm font-medium mb-8">
            <HiSparkles className="text-violet-400" />
            <span>Your AI Journey Starts Today</span>
          </div>

          {/* Heading */}
          <h2 className="text-5xl lg:text-7xl font-bold text-white mb-6 tracking-tight leading-tight">
            Ready to Master
            <br />
            <span className="gradient-text">Artificial Intelligence?</span>
          </h2>

          <p className="text-xl text-slate-400 leading-relaxed mb-10 max-w-2xl mx-auto">
            Join thousands of students who are already using AI to study smarter, create better, and build their future.
            <br />
            <strong className="text-slate-300">शुरुआत आज करें — हिंदी में सीखें।</strong>
          </p>

          {/* Perks */}
          <div className="flex flex-wrap justify-center gap-6 mb-12">
            {perks.map((perk) => (
              <div key={perk.text} className="flex items-center gap-2 text-slate-400 text-sm">
                <span className="text-violet-400 text-base">{perk.icon}</span>
                {perk.text}
              </div>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-wrap gap-4 justify-center">
            <motion.a
              href="#curriculum"
              whileHover={{ scale: 1.04, y: -3 }}
              whileTap={{ scale: 0.97 }}
              className="flex items-center gap-3 px-10 py-5 bg-gradient-to-r from-violet-600 to-indigo-600 text-white rounded-2xl font-bold text-lg shadow-2xl shadow-violet-500/30 hover:shadow-violet-500/50 transition-shadow"
            >
              <RiRocketLine className="text-xl" />
              Start Learning Free
              <RiArrowRightLine />
            </motion.a>
            <motion.a
              href="#curriculum"
              whileHover={{ scale: 1.04, y: -3 }}
              whileTap={{ scale: 0.97 }}
              className="flex items-center gap-3 px-10 py-5 glass glass-hover text-white rounded-2xl font-bold text-lg transition-all"
            >
              View Full Curriculum
            </motion.a>
          </div>

          {/* Bottom note */}
          <p className="mt-8 text-sm text-slate-600">
            No credit card required · No login required to preview · Cancel anytime
          </p>
        </motion.div>
      </div>
    </section>
  )
}
