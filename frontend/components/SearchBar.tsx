'use client'
import { Search } from 'lucide-react'
import { RefObject } from 'react'

export function SearchBar({ value, onChange, inputRef }: { value: string; onChange: (v: string) => void; inputRef?: RefObject<HTMLInputElement> }) {
  return (
    <div className="relative w-full">
      <Search className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
      <input ref={inputRef} value={value} onChange={e => onChange(e.target.value)} placeholder="Search bugs... Press /" className="focus-ring w-full rounded-2xl border border-slate-200 bg-white py-2 pl-10 pr-3 dark:border-slate-800 dark:bg-slate-900" />
    </div>
  )
}
