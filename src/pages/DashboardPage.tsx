import { useState, type ReactNode } from 'react'
import { Clock, FolderOpen, ChevronRight, ShieldAlert } from 'lucide-react'
import { periods, type Project } from '../data/mock'

interface Props {
  title: string
  role: 'teacher' | 'student'
}

const STATUSES: Project['status'][] = ['В работе', 'На проверке', 'Завершён']

const statusStyles: Record<Project['status'], string> = {
  'В работе': 'border-accent/30 bg-accent/5 text-accent',
  'На проверке': 'border-amber-300 bg-amber-50 text-amber-700',
  'Завершён': 'border-success/30 bg-success/5 text-success',
}

function SectionTitle({ children }: { children: ReactNode }) {
  return (
    <h2 className="mb-4 text-lg font-extrabold tracking-tight text-ink">
      {children}
    </h2>
  )
}

function EmptyState({
  icon,
  title,
  hint,
}: {
  icon: ReactNode
  title: string
  hint: string
}) {
  return (
    <div className="rounded-card border border-dashed border-line bg-surface px-6 py-10 text-center">
      <div className="mx-auto mb-3 flex justify-center text-muted/50">{icon}</div>
      <p className="text-sm font-semibold text-ink">{title}</p>
      <p className="mt-1 text-xs text-muted">{hint}</p>
    </div>
  )
}

function StatusTag({
  status,
  className = '',
}: {
  status: Project['status']
  className?: string
}) {
  return (
    <span
      className={`rounded-btn border px-2 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider ${statusStyles[status]} ${className}`}
    >
      {status}
    </span>
  )
}

export default function DashboardPage({ title, role }: Props) {
  const [activePeriodId, setActivePeriodId] = useState(periods[0].id)
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null)

  const activePeriod = periods.find((p) => p.id === activePeriodId)!
  const selectedProject = activePeriod.projects.find(
    (p) => p.id === selectedProjectId,
  )

  const handlePeriodChange = (id: string) => {
    setActivePeriodId(id)
    setSelectedProjectId(null)
  }

  const blockedForStudent =
    role === 'student' && (title === 'Программы' || title === 'Команды')

  if (blockedForStudent) {
    return (
      <div className="space-y-8">
        <section>
          <SectionTitle>{title}</SectionTitle>
          <EmptyState
            icon={<ShieldAlert size={28} strokeWidth={1.5} />}
            title={`Нет доступа к разделу «${title}»`}
            hint="Роль «Студент» не имеет права просмотра этого раздела"
          />
        </section>
      </div>
    )
  }

  return (
    <div className="space-y-10">
      {title !== 'Проекты' && (
        <section>
          <SectionTitle>{title}</SectionTitle>
          <EmptyState
            icon={<FolderOpen size={28} strokeWidth={1.5} />}
            title={`Раздел «${title}» — заглушка`}
            hint="Наполнение на следующих этапах"
          />
        </section>
      )}

      {title === 'Проекты' && (
        <section>
          <SectionTitle>Проекты</SectionTitle>

          {/* Учебный период */}
          <div className="mb-6">
            <label className="mb-2 block text-xs font-semibold text-muted">
              Учебный период
            </label>
            <div className="flex flex-wrap gap-2">
              {periods.map((period) => {
                const active = period.id === activePeriodId
                return (
                  <button
                    key={period.id}
                    onClick={() => handlePeriodChange(period.id)}
                    aria-pressed={active}
                    className={`min-w-44 rounded-btn border px-4 py-3 text-left transition-colors ${
                      active
                        ? 'border-ink bg-ink text-white'
                        : 'border-line bg-surface text-ink hover:border-ink/40'
                    }`}
                  >
                    <div className="text-sm font-bold">{period.name}</div>
                    <div
                      className={`mt-1 font-mono text-[11px] ${
                        active ? 'text-white/60' : 'text-muted'
                      }`}
                    >
                      {period.dates}
                    </div>
                  </button>
                )
              })}
            </div>
          </div>

          {/* Сводка */}
          <div className="mb-4 grid grid-cols-3 divide-x divide-line overflow-hidden rounded-card border border-line bg-surface">
            {STATUSES.map((status) => {
              const count = activePeriod.projects.filter(
                (p) => p.status === status,
              ).length
              return (
                <div key={status} className="px-5 py-4">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-muted">
                    {status}
                  </p>
                  <p className="mt-1 text-3xl font-extrabold tracking-tight text-ink">
                    {count}
                  </p>
                </div>
              )
            })}
          </div>

          {/* Список */}
          <div className="overflow-hidden rounded-card border border-line bg-surface">
            {activePeriod.projects.length === 0 ? (
              <div className="px-6 py-10 text-center">
                <FolderOpen
                  size={28}
                  strokeWidth={1.5}
                  className="mx-auto mb-3 text-muted/50"
                />
                <p className="text-sm text-muted">
                  В этом периоде пока нет проектов
                </p>
              </div>
            ) : (
              <ul className="divide-y divide-line">
                {activePeriod.projects.map((project) => {
                  const selected = project.id === selectedProjectId
                  return (
                    <li key={project.id}>
                      <button
                        onClick={() => setSelectedProjectId(project.id)}
                        className={`group flex w-full items-start gap-3 border-l-2 px-5 py-4 text-left transition-colors ${
                          selected
                            ? 'border-ink bg-bg'
                            : 'border-transparent hover:bg-bg'
                        }`}
                      >
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-2.5">
                            <span className="text-sm font-bold text-ink">
                              {project.name}
                            </span>
                            <StatusTag status={project.status} />
                          </div>
                          <p className="mt-1 line-clamp-1 text-sm text-muted">
                            {project.description}
                          </p>
                        </div>
                        <ChevronRight
                          size={16}
                          className="mt-1 shrink-0 text-muted/40 transition-transform group-hover:translate-x-0.5 group-hover:text-ink"
                        />
                      </button>
                    </li>
                  )
                })}
              </ul>
            )}
          </div>

          {/* Детали проекта */}
          {selectedProject && (
            <div className="mt-4 rounded-card border border-line border-t-2 border-t-ink bg-surface p-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="text-lg font-extrabold tracking-tight text-ink">
                    {selectedProject.name}
                  </h3>
                  <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-muted">
                    {selectedProject.description}
                  </p>
                </div>
                <StatusTag status={selectedProject.status} className="shrink-0" />
              </div>
              <div className="mt-5 border-t border-line pt-3 font-mono text-[11px] uppercase tracking-wider text-muted">
                Период: {activePeriod.name} · {activePeriod.dates}
              </div>
            </div>
          )}
        </section>
      )}

      <section>
        <SectionTitle>Ближайшие события</SectionTitle>
        <EmptyState
          icon={<Clock size={28} strokeWidth={1.5} />}
          title="Сводка сроков и ближайших событий"
          hint="Заглушка — наполнение на следующих этапах"
        />
      </section>
    </div>
  )
}