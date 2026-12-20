export default function StatusBadge({ label, className }: { label: string; className: string }) {
  return <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ring-1 ring-inset ${className}`}><span className="h-1.5 w-1.5 rounded-full bg-current" />{label}</span>
}
