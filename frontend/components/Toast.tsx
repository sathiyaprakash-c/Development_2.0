'use client'
export function Toast({ message }: { message: string }) {
  if (!message) return null
  return <div role="status" className="fixed bottom-4 right-4 rounded-2xl bg-slate-950 px-4 py-3 text-white shadow-lg dark:bg-white dark:text-slate-950">{message}</div>
}
