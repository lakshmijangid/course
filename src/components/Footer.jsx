import { motion } from 'framer-motion'
import { RiRobot2Line, RiTwitterXLine, RiYoutubeLine, RiInstagramLine, RiLinkedinBoxLine, RiGithubLine, RiHeartFill } from 'react-icons/ri'

const footerLinks = {
  Course: [
    { label: 'Overview', href: '#about' },
    { label: 'Curriculum', href: '#curriculum' },
    { label: 'Highlights', href: '#highlights' },
    { label: 'Projects', href: '#' },
  ],
  Resources: [
    { label: 'ChatGPT', href: '#' },
    { label: 'Gemini', href: '#' },
    { label: 'Claude', href: '#' },
    { label: 'Prompt Guide', href: '#' },
  ],
  Company: [
    { label: 'About Us', href: '#' },
    { label: 'Contact', href: '#' },
    { label: 'Privacy Policy', href: '#' },
    { label: 'Terms of Use', href: '#' },
  ],
}

const socials = [
  { icon: <RiTwitterXLine />, href: '#', label: 'Twitter' },
  { icon: <RiYoutubeLine />, href: '#', label: 'YouTube' },
  { icon: <RiInstagramLine />, href: '#', label: 'Instagram' },
  { icon: <RiLinkedinBoxLine />, href: '#', label: 'LinkedIn' },
  { icon: <RiGithubLine />, href: '#', label: 'GitHub' },
]

export default function Footer() {
  return (
    <footer className="relative border-t border-white/5 bg-[#030305]">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2.5 mb-5">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-violet-600 to-indigo-600 flex items-center justify-center shadow-lg">
                <RiRobot2Line className="text-white text-lg" />
              </div>
              <span className="font-bold text-white text-lg tracking-tight">AI Essentials</span>
            </div>
            <p className="text-slate-500 text-sm leading-relaxed mb-6 max-w-xs">
              Making AI education accessible to every Hindi-speaking student in India. Learn, create, and grow with artificial intelligence.
            </p>
            {/* Socials */}
            <div className="flex items-center gap-3">
              {socials.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  whileHover={{ y: -3, scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  aria-label={social.label}
                  className="w-9 h-9 rounded-xl glass glass-hover flex items-center justify-center text-slate-400 hover:text-white transition-colors"
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="text-white font-semibold text-sm mb-5">{category}</h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-slate-500 hover:text-slate-200 transition-colors text-sm"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-slate-600 text-sm">
            © 2024 AI Essentials for Students. All rights reserved.
          </p>
          <p className="text-slate-600 text-sm flex items-center gap-1.5">
            Made with <RiHeartFill className="text-rose-500 text-xs" /> for Indian Students
          </p>
        </div>
      </div>
    </footer>
  )
}
