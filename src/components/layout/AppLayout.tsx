import TopBar from './TopBar'
import Sidebar from './Sidebar'
import type { AuthUser } from '../../api/auth'

interface Props {
  activeSection: string
  onSelectSection: (section: string) => void
  user: AuthUser
  onLogout: () => void
  children: React.ReactNode
}

export default function AppLayout({ activeSection, onSelectSection, user, onLogout, children }: Props) {
  return (
    <div className="min-h-screen bg-neutral-50 flex flex-col">
      <TopBar user={user} onLogout={onLogout} />
      <div className="flex flex-1 overflow-hidden">
        <Sidebar activeSection={activeSection} onSelectSection={onSelectSection} user={user} />
        <main className="flex-1 overflow-y-auto p-6">
          {children}
        </main>
      </div>
    </div>
  )
}