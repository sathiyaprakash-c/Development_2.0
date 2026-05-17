'use client'
import { Bug } from '@/types/bug'
import { Card } from './ui/Card'
import { AlertTriangle, Tag } from 'lucide-react'

export function BugCard({ bug, onMove }: { bug: Bug; onMove: (id: number, status: Bug['status']) => void }) {
  return (
    <Card className="space-y-3 transition hover:-translate-y-0.5 hover:shadow-md">
      <div className="flex items-start justify-between gap-2">
        <h3 className="font-semibold">{bug.title}</h3>
        <span className="rounded-full bg-slate-100 px-2 py-1 text-xs dark:bg-slate-800">{bug.priority}</span>
      </div>
      <p className="line-clamp-2 text-sm text-slate-600 dark:text-slate-300">{bug.description}</p>
      <div className="flex items-center gap-2 text-xs text-slate-500"><Tag className="h-3 w-3" /> {bug.tags || 'no-tags'}</div>
      <div className="flex gap-2">
        {(['todo','in_progress','review','done'] as Bug['status'][]).map(s => <button key={s} onClick={() => onMove(bug.id, s)} className="rounded-xl border px-2 py-1 text-xs dark:border-slate-700">{s}</button>)}
      </div>
    </Card>
  )
}
