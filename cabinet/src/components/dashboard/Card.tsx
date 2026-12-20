type CardProps = {
  label: string
  value: number | string
  description: string
  icon: string
  color: string
}

export default function Card({ label, value, description, icon, color }: CardProps) {
  return (
    <div className="rounded-2xl border border-slate-200/80 bg-surface p-5 shadow-sm max-sm:rounded-xl max-sm:p-2.5 max-sm:wrap-anywhere">
      <div className="flex items-start justify-between gap-4 max-sm:items-center max-sm:gap-1.5">
        <p className="text-sm font-medium text-slate-500 max-sm:text-xs">{label}</p>
        <span aria-hidden="true" className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-xl font-semibold max-sm:h-6 max-sm:w-6 max-sm:rounded-md max-sm:text-base ${color}`}>{icon}</span>
      </div>
      <p className="mt-2 text-3xl font-bold tracking-tight text-ink max-sm:mt-1 max-sm:text-xl">{value}</p>
      <p className="mt-1 text-xs text-slate-400 max-sm:mt-0.5">{description}</p>
    </div>
  )
}
