interface Props {
  label: string
  value: string | number
  icon: string
  trend?: 'up' | 'down' | 'neutral'
}

export function StatCard({ label, value, icon, trend }: Props) {
  const trendColor =
    trend === 'up' ? 'text-emerald-500 bg-emerald-50' : trend === 'down' ? 'text-red-500 bg-red-50' : 'text-slate-400 bg-slate-100'

  return (
    <div className="group relative overflow-hidden rounded-[28px] bg-white/95 p-5 shadow-xl shadow-slate-200/20 transition duration-300 hover:-translate-y-0.5 hover:shadow-2xl">
      <div className="flex items-center justify-between gap-4">
        <div className="flex h-12 w-12 items-center justify-center rounded-3xl bg-slate-100 text-sm font-black text-slate-700 shadow-sm">
          {icon}
        </div>
        {trend && (
          <span className={`rounded-full px-3 py-1 text-xs font-semibold ${trendColor}`}>
            {trend === 'up' ? '▲ Up' : trend === 'down' ? '▼ Down' : 'Stable'}
          </span>
        )}
      </div>
      <div className="mt-5">
        <p className="text-3xl font-extrabold tracking-tight text-slate-950">{value}</p>
        <p className="mt-1 text-xs uppercase tracking-[0.3em] text-slate-400">{label}</p>
      </div>
    </div>
  )
}
