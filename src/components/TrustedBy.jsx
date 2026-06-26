import { motion } from 'framer-motion'
import {
  RiGraduationCapLine, RiBookLine, RiTeamLine,
  RiUserLine, RiMedalLine,
} from 'react-icons/ri'

const audiences = [
  {
    icon: <RiGraduationCapLine />,
    title: 'School Students',
    desc: 'Class 8–12 students who want to stay ahead in technology and understand AI before everyone else.',
    color: 'from-violet-500 to-purple-600',
    glow: 'hover:shadow-violet-500/20',
  },
  {
    icon: <RiBookLine />,
    title: 'College Students',
    desc: 'Engineering, commerce, arts — AI skills make every graduate more employable in today\'s market.',
    color: 'from-indigo-500 to-blue-600',
    glow: 'hover:shadow-indigo-500/20',
  },
  {
    icon: <RiTeamLine />,
    title: 'Teachers & Educators',
    desc: 'Integrate AI into classrooms, automate lesson planning, and prepare students for a digital future.',
    color: 'from-blue-500 to-cyan-600',
    glow: 'hover:shadow-blue-500/20',
  },
  {
    icon: <RiUserLine />,
    title: 'Complete Beginners',
    desc: 'No prior tech experience needed. If you can use a smartphone, you can learn AI with this course.',
    color: 'from-purple-500 to-fuchsia-600',
    glow: 'hover:shadow-purple-500/20',
  },
  {
    icon: <RiMedalLine />,
    title: 'Exam Aspirants',
    desc: 'UPSC, SSC, banking, and other competitive exams now include AI topics. Stay one step ahead.',
    color: 'from-fuchsia-500 to-violet-600',
    glow: 'hover:shadow-fuchsia-500/20',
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

export default function TrustedBy() {
  return (
    <section className="relative py-28 overflow-hidden section-glow">
      <div className="absolute inset-0 bg-[#050508]" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-sm font-medium mb-4">
            Who Is This For?
          </span>
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-4 tracking-tight">
            Perfect For <span className="gradient-text">Every Student</span>
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Whether you're in school, college, or preparing for exams — this course is designed to fit your journey.
          </p>
        </motion.div>

        {/* Cards */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5"
        >
          {audiences.map((aud) => (
            <motion.div
              key={aud.title}
              variants={item}
              whileHover={{ y: -6, scale: 1.02 }}
              className={`glass glass-hover glow-card rounded-3xl p-6 flex flex-col gap-4 cursor-default transition-all duration-300 ${aud.glow} hover:shadow-xl`}
            >
              <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${aud.color} flex items-center justify-center text-white text-xl shadow-lg`}>
                {aud.icon}
              </div>
              <div>
                <h3 className="text-white font-semibold text-base mb-2">{aud.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{aud.desc}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
