import { Bug } from '@/types/bug'

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000'

export function getToken() {
  if (typeof window === 'undefined') return ''
  return localStorage.getItem('bugboard_token') || ''
}

async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  const res = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(getToken() ? { Authorization: `Bearer ${getToken()}` } : {}),
      ...(options.headers || {})
    },
    cache: 'no-store'
  })
  if (!res.ok) throw new Error(await res.text())
  return res.json()
}

export const api = {
  login: (email: string, password: string) => request<{access_token: string; role: string}>('/api/v1/auth/login', { method: 'POST', body: JSON.stringify({ email, password }) }),
  bugs: (q = '', status = '') => request<Bug[]>(`/api/v1/bugs?q=${encodeURIComponent(q)}&status=${encodeURIComponent(status)}`),
  createBug: (bug: Partial<Bug>) => request<Bug>('/api/v1/bugs', { method: 'POST', body: JSON.stringify(bug) }),
  updateBug: (id: number, bug: Partial<Bug>) => request<Bug>(`/api/v1/bugs/${id}`, { method: 'PATCH', body: JSON.stringify(bug) }),
  stats: () => request<{total: number; by_status: Record<string, number>; by_priority: Record<string, number>}>('/api/v1/dashboard/stats'),
  aiSummary: (title: string, description: string) => request<{summary: string; recommended_priority: string; next_steps: string[]}>('/api/v1/ai/summarize-bug', { method: 'POST', body: JSON.stringify({ title, description }) })
}
