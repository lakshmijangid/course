import { motion } from 'framer-motion'
import { RiCodeBoxLine, RiPresentationLine, RiFileTextLine, RiBrainLine } from 'react-icons/ri'

const projects = [
  {
    icon: <RiBrainLine />,
    title: 'Personal AI Study Assistant',
    desc: 'Build your own AI-powered study system using ChatGPT and Gemini. Create prompts for any subject, generate quizzes, and summarize textbooks.',
    tags: ['ChatGPT', 'Gemini', 'Prompting'],
    difficulty: 'Beginner',
    difficultyColor: 'bg-green-500/10 text-green-400 border-green-500/20',
    color: 'from-violet-500 to-purple-600',
    gradient: 'from-violet-600/10 to-purple-600/5',
  },
  {
    icon: <RiPresentationLine />,
    title: 'AI-Powered Presentation Creator',
    desc: 'Create professional presentations for school/college using AI. Generate slide content, speaker notes, and design suggestions automatically.',
    tags: ['Claude', 'Productivity', 'Content'],
    difficulty: 'Intermediate',
    difficultyColor: 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20',
    color: 'from-indigo-500 to-blue-600',
    gradient: 'from-indigo-600/10 to-blue-600/5',
  },
  {
    icon: <RiFileTextLine />,
    title: 'AI Blog & Content Writer',
    desc: 'Launch your own AI-assisted blog or YouTube channel. Learn to write, edit, and optimize content with AI tools for any niche.',
    tags: ['ChatGPT', 'Claude', 'Writing'],
    difficulty: 'Beginner',
    difficultyColor: 'bg-green-500/10 text-green-400 border-green-500/20',
    color: 'from-emerald-500 to-teal-600',
    gradient: 'from-emerald-600/10 to-teal-600/5',
  },
  {
    icon: <RiCodeBoxLine />,
    title: 'AI Career Toolkit',
    desc: 'Build a complete career-ready toolkit: AI-written resume, cover letter templates, interview preparation guides, and a personal portfolio.',
    tags: ['All Tools', 'Career', 'Advanced'],
    difficulty: 'Advanced',
    difficultyColor: 'bg-red-500/10 text-red-400 border-red-500/20',
    color: 'from-orange-500 to-amber-600',
    gradient: 'from-orange-600/10 to-amber-600/5',
  },
]

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
}
const item = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
}

export default function FinalProject() {
  return (
    <section className="relative py-28 overflow-hidden section-glow">
      <div className="absolute inset-0 bg-[#050508]" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-gradient-to-r from-violet-600/5 to-indigo-600/5 blur-3xl" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-300 text-sm font-medium mb-4">
            Final Projects
          </span>
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-4 tracking-tight">
            Build Real Things,
            <span className="gradient-text"> Not Just Theory</span>
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Complete your course with a hands-on project you can actually show to colleges and employers.
          </p>
        </motion.div>

        {/* Project Cards */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-1 sm:grid-cols-2 gap-6"
        >
          {projects.map((project) => (
            <motion.div
              key={project.title}
              variants={item}
              whileHover={{ y: -6, scale: 1.01 }}
              className={`glass glass-hover glow-card rounded-3xl p-8 bg-gradient-to-br ${project.gradient} border border-white/5 hover:border-white/10 cursor-default transition-all duration-300 group`}
            >
              <div className="flex items-start gap-4 mb-5">
                <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${project.color} flex items-center justify-center text-white text-xl shadow-lg group-hover:scale-110 transition-transform shrink-0`}>
                  {project.icon}
                </div>
                <div>
                  <h3 className="text-white font-bold text-lg leading-tight mb-1">{project.title}</h3>
                  <span className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-medium border ${project.difficultyColor}`}>
                    {project.difficulty}
                  </span>
                </div>
              </div>

              <p className="text-slate-400 text-sm leading-relaxed mb-5">{project.desc}</p>

              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span key={tag} className="px-3 py-1 rounded-full bg-white/5 text-slate-400 text-xs border border-white/5">
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
