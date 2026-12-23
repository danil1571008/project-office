import {  LogOut } from 'lucide-react'
import type { AuthUser } from '../../api/auth'

interface Props {
  user: AuthUser
  onLogout: () => void
}

export default function TopBar({ user, onLogout }: Props) {
  return (
    <header className="flex h-16 shrink-0 items-center border-b border-line bg-surface px-6">
      <div className="flex items-center gap-3">
        <span className="grid h-9 w-9 place-items-center rounded-btn text-white">
          <img src="/logo.svg" alt="" className="h-9 w-9" />
        </span>
        <span className="text-base font-extrabold tracking-tight text-ink">
          Проектный офис
        </span>
      </div>

      <div className="ml-auto flex items-center gap-4">
        <div className="flex items-center gap-2.5">
          <span className="text-sm font-semibold text-ink">{user.name}</span>
          <span className="rounded-btn border border-line px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-muted">
            {user.role === 'teacher' ? 'Преподаватель' : 'Студент'}
          </span>
        </div>
        <button
          onClick={onLogout}
          className="flex items-center gap-2 rounded-btn border border-line px-3 py-1.5 text-sm font-semibold text-ink transition-colors hover:border-ink"
        >
          <LogOut size={16} strokeWidth={1.75} />
          Выйти
        </button>
      </div>
    </header>
  )
}