'use client'
import { Moon, Sun } from 'lucide-react'

export function ThemeToggle() {
  function toggle() {
    document.documentElement.classList.toggle('dark')
    localStorage.setItem('theme', document.documentElement.classList.contains('dark') ? 'dark' : 'light')
  }
  return <button onClick={toggle} className="focus-ring rounded-2xl border border-slate-200 p-2 dark:border-slate-800" aria-label="Toggle theme"><Sun className="hidden h-5 w-5 dark:block"/><Moon className="h-5 w-5 dark:hidden"/></button>
}
