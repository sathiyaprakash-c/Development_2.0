'use client'
import { Card } from './ui/Card'

export function DashboardStats({ stats }: { stats: {total: number; by_status: Record<string, number>; by_priority: Record<string, number>} | null }) {
  const cards = [
    ['Total Bugs', stats?.total ?? 0],
    ['Todo', stats?.by_status?.todo ?? 0],
    ['In Progress', stats?.by_status?.in_progress ?? 0],
    ['Urgent', stats?.by_priority?.urgent ?? 0]
  ]
  return <div className="grid grid-cols-2 gap-3 md:grid-cols-4">{cards.map(([k,v]) => <Card key={k as string}><p className="text-sm text-slate-500">{k}</p><p className="text-2xl font-bold">{v}</p></Card>)}</div>
}
