import { useEffect, useState } from 'react'
import LoginPage from './pages/LoginPage'
import AppLayout from './components/layout/AppLayout'
import DashboardPage from './pages/DashboardPage'
import { me, logout, type AuthUser } from './api/auth'

export default function App() {
  const [user, setUser] = useState<AuthUser | null>(null)
  const [loading, setLoading] = useState(true)
  const [activeSection, setActiveSection] = useState('Главная')

  useEffect(() => {
    if (!localStorage.getItem('token')) {
      setLoading(false)
      return
    }
    me()
      .then(setUser)
      .catch(() => setUser(null))
      .finally(() => setLoading(false))
  }, [])

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center text-sm text-slate-400">
        Загрузка…
      </div>
    )
  }

  if (!user) {
    return <LoginPage onLogin={setUser} />
  }

  return (
    <AppLayout
      activeSection={activeSection}
      onSelectSection={setActiveSection}
      user={user}
      onLogout={async () => {
        await logout()
        setUser(null)
      }}
    >
      <DashboardPage title={activeSection} role={user.role} />
    </AppLayout>
  )
}