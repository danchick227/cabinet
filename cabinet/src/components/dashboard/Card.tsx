type CardProps = {
  label: string
  value: number | string
  description: string
  icon: string
  color: string
}

export default function Card({ label, value, description, icon, color }: CardProps) {
  return (
    <div className="rounded-2xl border border-slate-200/80 bg-surface p-5 shadow-sm">
      <div className="flex items-start justify-between gap-4">
        <p className="text-sm font-medium text-slate-500">{label}</p>
        <span aria-hidden="true" className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-xl font-semibold ${color}`}>{icon}</span>
      </div>
      <p className="mt-2 text-3xl font-bold tracking-tight text-ink">{value}</p>
      <p className="mt-1 text-xs text-slate-400">{description}</p>
    </div>
  )
}
