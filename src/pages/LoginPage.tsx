import { useState, type FormEvent } from 'react'
import { LogIn, KeyRound, UserPlus, Eye, EyeOff } from 'lucide-react'
import { login, type AuthUser } from '../api/auth'

interface Props {
  onLogin: (user: AuthUser) => void
}

type Mode = 'login' | 'activate' | 'register'

const labelClass = 'mb-1.5 block text-xs font-semibold text-muted'
const inputClass =
  'w-full rounded-btn border border-line bg-surface px-3 py-2.5 text-sm text-ink placeholder:text-muted/60 focus:border-ink focus:outline-none focus:ring-1 focus:ring-ink'
const primaryBtnClass =
  'flex w-full items-center justify-center gap-2 rounded-btn bg-ink py-3 text-sm font-semibold text-white transition-colors hover:bg-graphite disabled:opacity-50'
const linkBtnClass =
  'font-semibold text-ink underline underline-offset-2 hover:text-muted'

function PasswordInput({
  value,
  onChange,
  placeholder = '••••••••',
}: {
  value?: string
  onChange?: (value: string) => void
  placeholder?: string
}) {
  const [visible, setVisible] = useState(false)

  return (
    <div className="relative">
      <input
        type={visible ? 'text' : 'password'}
        value={value}
        onChange={onChange ? (e) => onChange(e.target.value) : undefined}
        className={`${inputClass} pr-11`}
        placeholder={placeholder}
      />
      <button
        type="button"
        onClick={() => setVisible((v) => !v)}
        aria-label={visible ? 'Скрыть пароль' : 'Показать пароль'}
        aria-pressed={visible}
        className="absolute inset-y-0 right-0 flex w-11 items-center justify-center text-muted transition-colors hover:text-ink"
      >
        {visible ? (
          <EyeOff size={18} strokeWidth={1.75} />
        ) : (
          <Eye size={18} strokeWidth={1.75} />
        )}
      </button>
    </div>
  )
}

export default function LoginPage({ onLogin }: Props) {
  const [mode, setMode] = useState<Mode>('login')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [code, setCode] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleLogin = async (e: FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      const user = await login(email, password)
      onLogin(user)
    } catch {
      setError('Неверные данные')
    } finally {
      setLoading(false)
    }
  }

  const handleActivate = (e: FormEvent) => {
    e.preventDefault()
    setError('Активация по коду будет реализована позже')
  }

  const tabClass = (active: boolean) =>
    `-mb-px border-b-2 px-1 pb-3 text-sm font-semibold transition-colors ${
      active
        ? 'border-ink text-ink'
        : 'border-transparent text-muted hover:text-ink'
    }`

  return (
    <div className="grid min-h-screen bg-bg lg:grid-cols-[1fr_1.1fr]">
      {/* Левая панель */}
      <aside className="hidden flex-col justify-between bg-graphite p-12 text-white lg:flex animate-fade-in">
        <div className="flex items-center gap-3 animate-fade-up">
          <img src="/logo.svg" alt="" className="h-10 w-10" />
          <span className="font-mono text-[11px] uppercase tracking-widest text-white/60">
            Project Office
          </span>
        </div>
        <div className="animate-fade-up [animation-delay:120ms]">
          <h1 className="max-w-md text-4xl font-extrabold leading-tight tracking-tight">
            Проектный офис
          </h1>
          <p className="mt-4 max-w-md text-base leading-relaxed text-white/60">
            Информационная система сопровождения проектной деятельности студентов
          </p>
        </div>
        <p className="font-mono text-[11px] uppercase tracking-widest text-white/40 animate-fade-up [animation-delay:240ms]">
          Контрольные точки · Отчётность · Защиты
        </p>
      </aside>

      {/* Форма */}
      <main className="flex items-center justify-center px-6 py-12">
        <div className="w-full max-w-sm">
          <div className="mb-8 flex items-center gap-3 lg:hidden animate-fade-up">
            <img src="/logo.svg" alt="" className="h-10 w-10" />
            <div>
              <h1 className="text-xl font-extrabold tracking-tight text-ink">
                Проектный офис
              </h1>
              <p className="text-xs text-muted">
                Сопровождение проектной деятельности
              </p>
            </div>
          </div>

          <div className="rounded-card border border-line bg-surface p-7 animate-fade-up [animation-delay:80ms]">
            <div className="mb-6 flex gap-5 border-b border-line">
              <button
                type="button"
                onClick={() => {
                  setMode('login')
                  setError('')
                }}
                className={tabClass(mode === 'login')}
              >
                Вход
              </button>
              <button
                type="button"
                onClick={() => {
                  setMode('activate')
                  setError('')
                }}
                className={tabClass(mode === 'activate')}
              >
                Активация по коду
              </button>
            </div>

            <div key={mode} className="animate-fade-up">
              {error && (
                <div className="mb-5 rounded-btn border border-danger/30 bg-danger/5 px-3 py-2.5 text-sm text-danger animate-fade-up">
                  {error}
                </div>
              )}

              {mode === 'login' && (
                <>
                  <form onSubmit={handleLogin} className="space-y-4">
                    <div>
                      <label className={labelClass}>Email или логин</label>
                      <input
                        type="text"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className={inputClass}
                        placeholder="teacher@test.ru"
                      />
                    </div>

                    <div>
                      <label className={labelClass}>Пароль</label>
                      <PasswordInput value={password} onChange={setPassword} />
                    </div>

                    <button type="submit" disabled={loading} className={primaryBtnClass}>
                      <LogIn size={16} />
                      {loading ? 'Вход…' : 'Войти'}
                    </button>
                  </form>

                  <p className="mt-5 border-t border-line pt-4 text-center text-sm text-muted">
                    Нет аккаунта?{' '}
                    <button
                      type="button"
                      onClick={() => setMode('register')}
                      className={linkBtnClass}
                    >
                      Регистрация преподавателя
                    </button>
                  </p>
                </>
              )}

              {mode === 'activate' && (
                <form onSubmit={handleActivate} className="space-y-4">
                  <div>
                    <label className={labelClass}>Одноразовый код</label>
                    <input
                      type="text"
                      value={code}
                      onChange={(e) => setCode(e.target.value)}
                      className={`${inputClass} font-mono uppercase tracking-wider`}
                      placeholder="PRJ-7391"
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Придумайте пароль</label>
                    <PasswordInput value={password} onChange={setPassword} />
                  </div>
                  <button type="submit" className={primaryBtnClass}>
                    <KeyRound size={16} />
                    Активировать
                  </button>
                </form>
              )}

              {mode === 'register' && (
                <>
                  <form onSubmit={(e) => e.preventDefault()} className="space-y-4">
                    <div>
                      <label className={labelClass}>ФИО</label>
                      <input
                        type="text"
                        className={inputClass}
                        placeholder="Иванов Иван Иванович"
                      />
                    </div>
                    <div>
                      <label className={labelClass}>Email</label>
                      <input
                        type="email"
                        className={inputClass}
                        placeholder="teacher@test.ru"
                      />
                    </div>
                    <div>
                      <label className={labelClass}>Пароль</label>
                      <PasswordInput />
                    </div>
                    <button type="submit" className={primaryBtnClass}>
                      <UserPlus size={16} />
                      Зарегистрироваться
                    </button>
                  </form>
                  <p className="mt-5 border-t border-line pt-4 text-center text-sm text-muted">
                    Уже есть аккаунт?{' '}
                    <button
                      type="button"
                      onClick={() => setMode('login')}
                      className={linkBtnClass}
                    >
                      Войти
                    </button>
                  </p>
                </>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}