import {
  LayoutDashboard,
  GraduationCap,
  FolderKanban,
  Users,
  Calendar,
  Presentation,
  User,
} from 'lucide-react'
import type { AuthUser } from '../../api/auth'

const navItems = [
  { label: 'Главная', icon: LayoutDashboard, teacherOnly: false },
  { label: 'Программы', icon: GraduationCap, teacherOnly: true },
  { label: 'Проекты', icon: FolderKanban, teacherOnly: false },
  { label: 'Команды', icon: Users, teacherOnly: true },
  { label: 'Календарь', icon: Calendar, teacherOnly: false },
  { label: 'Конструктор защиты', icon: Presentation, teacherOnly: false },
  { label: 'Профиль / Студенты', icon: User, teacherOnly: true },
]

interface Props {
  activeSection: string
  onSelectSection: (section: string) => void
  user: AuthUser
}

export default function Sidebar({ activeSection, onSelectSection, user }: Props) {
  const visibleItems = navItems.filter(
    (item) => !item.teacherOnly || user.role === 'teacher',
  )

  return (
    <aside className="w-64 shrink-0 overflow-y-auto bg-graphite text-white">
      <nav className="space-y-1 p-3">
        {visibleItems.map((item) => {
          const Icon = item.icon
          const active = activeSection === item.label
          return (
            <button
              key={item.label}
              onClick={() => onSelectSection(item.label)}
              aria-current={active ? 'page' : undefined}
              className={`flex w-full items-center gap-3 rounded-btn px-3 py-2.5 text-left text-sm font-semibold transition-colors ${
                active
                  ? 'bg-white/10 text-white shadow-[inset_3px_0_0_0_#fff]'
                  : 'text-white/65 hover:bg-white/5 hover:text-white' 
              }`}
            >
              <Icon size={18} strokeWidth={1.75} />
              {item.label}
            </button>
          )
        })}
      </nav>
    </aside>
  )
}