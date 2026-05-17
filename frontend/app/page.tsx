'use client'
import { useEffect, useMemo, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { api } from '@/lib/api'
import { Bug } from '@/types/bug'
import { ThemeToggle } from '@/components/ThemeToggle'
import { SearchBar } from '@/components/SearchBar'
import { BugCard } from '@/components/BugCard'
import { BugForm } from '@/components/BugForm'
import { DashboardStats } from '@/components/DashboardStats'
import { Skeleton } from '@/components/Skeleton'
import { Toast } from '@/components/Toast'
import { Button } from '@/components/ui/Button'
import { useKeyboardShortcuts } from '@/lib/useKeyboardShortcuts'

export default function Home() {
  const [bugs, setBugs] = useState<Bug[]>([])
  const [q, setQ] = useState('')
  const [loading, setLoading] = useState(true)
  const [toast, setToast] = useState('')
  const [stats, setStats] = useState<any>(null)
  const searchRef = useRef<HTMLInputElement>(null)

  useKeyboardShortcuts(() => searchRef.current?.focus(), () => window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' }))

  async function ensureLogin() {
    if (!localStorage.getItem('bugboard_token')) {
      const res = await api.login('admin@example.com', 'demo123')
      localStorage.setItem('bugboard_token', res.access_token)
    }
  }

  async function load() {
    setLoading(true)
    await ensureLogin()
    const [bugData, statData] = await Promise.all([api.bugs(q), api.stats()])
    setBugs(bugData); setStats(statData); setLoading(false)
  }

  useEffect(() => { load() }, [])
  useEffect(() => { const t = setTimeout(load, 350); return () => clearTimeout(t) }, [q])
  useEffect(() => {
    if ('serviceWorker' in navigator) navigator.serviceWorker.register('/sw.js')
    const saved = localStorage.getItem('theme'); if (saved === 'dark') document.documentElement.classList.add('dark')
  }, [])

  async function move(id: number, status: Bug['status']) {
    await api.updateBug(id, { status })
    setToast('Bug status updated')
    setTimeout(() => setToast(''), 1800)
    load()
  }

  const columns = useMemo(() => ['todo','in_progress','review','done'] as Bug['status'][], [])

  return (
    <main className="mx-auto min-h-screen max-w-7xl space-y-6 p-4 md:p-6">
      <header className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-sm text-brand-600">Modern SaaS Learning App</p>
          <h1 className="text-3xl font-black tracking-tight">BugBoard Pro v2</h1>
          <p className="text-sm text-slate-500">Shortcuts: <kbd>/</kbd> search, <kbd>Ctrl/⌘ + N</kbd> new bug</p>
        </div>
        <div className="flex gap-2"><Button onClick={load}>Refresh</Button><ThemeToggle /></div>
      </header>

      <SearchBar value={q} onChange={setQ} inputRef={searchRef} />
      <DashboardStats stats={stats} />

      {loading ? <div className="grid gap-3 md:grid-cols-4">{Array.from({length: 8}).map((_, i) => <Skeleton key={i} className="h-36" />)}</div> : (
        <div className="grid gap-4 md:grid-cols-4">
          {columns.map(col => (
            <section key={col} className="space-y-3">
              <h2 className="rounded-2xl bg-slate-100 px-3 py-2 font-bold capitalize dark:bg-slate-900">{col.replace('_',' ')}</h2>
              {bugs.filter(b => b.status === col).map(bug => <motion.div key={bug.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}><BugCard bug={bug} onMove={move} /></motion.div>)}
            </section>
          ))}
        </div>
      )}

      <BugForm onCreated={() => { setToast('Bug created'); load() }} />
      <Toast message={toast} />
    </main>
  )
}
