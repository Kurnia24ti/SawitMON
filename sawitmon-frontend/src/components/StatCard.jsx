/**
 * Card used for summary statistics across dashboards.
 */
export default function StatCard({ label, value, description, icon, variant = 'neutral' }) {
  const variants = {
    emerald: { bg: 'bg-emerald-100', fg: 'text-emerald-600' },
    sky: { bg: 'bg-sky-100', fg: 'text-sky-600' },
    amber: { bg: 'bg-amber-100', fg: 'text-amber-600' },
    blue: { bg: 'bg-blue-100', fg: 'text-blue-600' },
    primary: { bg: 'bg-primary/10', fg: 'text-primary' },
    neutral: { bg: 'bg-neutral/10', fg: 'text-neutral' },
  }

  const color = variants[variant] || variants.neutral

  return (
    <article className="rounded-2xl border border-slate-200 bg-card p-6 shadow-panel transition-shadow duration-200 hover:shadow-lg">
      <div className="flex items-center justify-between gap-4">
        <div className="flex-1 min-w-0">
          <p className="text-sm font-semibold text-textMuted truncate">{label}</p>
          <p className="mt-2 text-3xl font-extrabold text-textPrimary leading-tight truncate">{value}</p>
        </div>
        <div className={`flex items-center justify-center w-14 h-14 rounded-xl ${color.bg} ${color.fg} flex-shrink-0`} aria-hidden>
          {icon}
        </div>
      </div>
      {description && <p className="mt-3 text-sm text-textMuted">{description}</p>}
    </article>
  )
}

