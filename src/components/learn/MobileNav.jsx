import { RiDashboardLine, RiBookOpenLine, RiAwardLine, RiUser3Line } from 'react-icons/ri'

const tabs = [
  { id: 'dashboard', icon: <RiDashboardLine size={20} />, label: 'Home' },
  { id: 'lesson', icon: <RiBookOpenLine size={20} />, label: 'Lesson' },
  { id: 'certificate', icon: <RiAwardLine size={20} />, label: 'Certificate' },
  { id: 'profile', icon: <RiUser3Line size={20} />, label: 'Profile' },
]

export default function MobileNav({ currentView, onNavigate }) {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 lg:hidden bg-[#0d0d1a]/95 backdrop-blur-xl border-t border-white/5 flex items-center justify-around px-2 pb-safe pt-2">
      {tabs.map(tab => {
        const active = currentView === tab.id
        return (
          <button
            key={tab.id}
            onClick={() => onNavigate(tab.id)}
            className={`flex flex-col items-center gap-1 px-4 py-2 rounded-xl transition-all
              ${active ? 'text-violet-400' : 'text-slate-500 hover:text-slate-300'}`}
          >
            {tab.icon}
            <span className="text-[10px] font-medium">{tab.label}</span>
          </button>
        )
      })}
    </nav>
  )
}
