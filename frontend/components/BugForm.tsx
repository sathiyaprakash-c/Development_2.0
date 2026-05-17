'use client'
import { useState } from 'react'
import { Button } from './ui/Button'
import { api } from '@/lib/api'

export function BugForm({ onCreated }: { onCreated: () => void }) {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [priority, setPriority] = useState('medium')
  const [ai, setAi] = useState('')

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    if (title.length < 3) return alert('Title must be at least 3 characters')
    await api.createBug({ title, description, priority: priority as any, status: 'todo', severity: 'minor', tags: 'sample' })
    setTitle(''); setDescription(''); onCreated()
  }

  async function summarize() {
    const res = await api.aiSummary(title, description)
    setAi(`${res.summary} | Suggested priority: ${res.recommended_priority}`)
  }

  return (
    <form onSubmit={submit} className="space-y-3 rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
      <h2 className="text-lg font-bold">Create Bug</h2>
      <input value={title} onChange={e => setTitle(e.target.value)} placeholder="Bug title" className="focus-ring w-full rounded-2xl border p-2 dark:border-slate-700 dark:bg-slate-950" />
      <textarea value={description} onChange={e => setDescription(e.target.value)} placeholder="Description" className="focus-ring min-h-24 w-full rounded-2xl border p-2 dark:border-slate-700 dark:bg-slate-950" />
      <select value={priority} onChange={e => setPriority(e.target.value)} className="focus-ring w-full rounded-2xl border p-2 dark:border-slate-700 dark:bg-slate-950">
        <option>low</option><option>medium</option><option>high</option><option>urgent</option>
      </select>
      {ai && <p className="rounded-2xl bg-indigo-50 p-3 text-sm dark:bg-indigo-950">{ai}</p>}
      <div className="flex gap-2"><Button type="submit">Add Bug</Button><Button type="button" onClick={summarize} className="bg-slate-900 dark:bg-slate-700">AI Summary</Button></div>
    </form>
  )
}
