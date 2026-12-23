import api from './client'

export interface AuthUser {
  id: number
  name: string
  email: string
  role: 'teacher' | 'student'
}

export async function login(email: string, password: string): Promise<AuthUser> {
  const { data } = await api.post<{ user: AuthUser; token: string }>('/login', {
    email,
    password,
  })
  localStorage.setItem('token', data.token)
  return data.user
}

export async function logout() {
  await api.post('/logout')
  localStorage.removeItem('token')
}

export async function me(): Promise<AuthUser> {
  const { data } = await api.get<{ user: AuthUser }>('/user')
  return data.user
}