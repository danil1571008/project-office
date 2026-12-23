export interface Project {
  id: string
  name: string
  description: string
  status: 'В работе' | 'На проверке' | 'Завершён'
}

export interface Period {
  id: string
  name: string
  dates: string
  projects: Project[]
}

export type Role = 'coordinator' | 'supervisor' | 'student' | 'commission'

export interface UserAccount {
  id: string
  name: string
  role: Role
  roleLabel: string
}

export const accounts: UserAccount[] = [
  { id: 'u-1', name: 'Координатор', role: 'coordinator', roleLabel: 'Координатор' },
  { id: 'u-2', name: 'Руководитель', role: 'supervisor', roleLabel: 'Руководитель' },
  { id: 'u-3', name: 'Студент', role: 'student', roleLabel: 'Студент' },
  { id: 'u-4', name: 'Комиссия', role: 'commission', roleLabel: 'Представитель комиссии' },
]

export const rolePermissions: Record<Role, string[]> = {
  coordinator: ['periods.manage', 'projects.manage', 'projects.view'],
  supervisor: ['projects.view', 'projects.supervise'],
  student: ['projects.view.own'],
  commission: ['projects.view', 'defense.materials'],
}

export function can(role: Role, permission: string): boolean {
  return rolePermissions[role]?.includes(permission) ?? false
}

export const periods: Period[] = [
  {
    id: 'autumn-2026',
    name: 'Осенний семестр 2026',
    dates: '01.09.2026 — 25.12.2026',
    projects: [
      {
        id: 'p-101',
        name: 'Система учёта практик',
        description: 'Веб-приложение для распределения студентов по местам практики.',
        status: 'В работе',
      },
      {
        id: 'p-102',
        name: 'Мобильный гид по кампусу',
        description: 'Навигация по корпусам и расписанию занятий.',
        status: 'На проверке',
      },
      {
        id: 'p-103',
        name: 'Автоматизация расписания',
        description: 'Генератор расписания с учётом нагрузки преподавателей.',
        status: 'Завершён',
      },
    ],
  },
  {
    id: 'spring-2027',
    name: 'Весенний семестр 2027',
    dates: '09.02.2027 — 30.06.2027',
    projects: [
      {
        id: 'p-201',
        name: 'Портал научных конференций',
        description: 'Подача заявок и рецензирование студенческих работ.',
        status: 'В работе',
      },
      {
        id: 'p-202',
        name: 'Электронный журнал куратора',
        description: 'Учёт посещаемости и успеваемости групп.',
        status: 'В работе',
      },
    ],
  },
]