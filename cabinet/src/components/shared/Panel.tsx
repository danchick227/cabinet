import type { ReactNode } from 'react'

export default function Panel({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`rounded-2xl border border-slate-200/80 bg-surface p-5 shadow-sm sm:p-6 ${className}`}>{children}</div>
}
