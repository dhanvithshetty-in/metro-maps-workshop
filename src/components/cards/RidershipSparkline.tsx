import { Area, AreaChart, ResponsiveContainer, Tooltip } from 'recharts'
import { useStore } from '../../store/useStore'

export function RidershipSparkline() {
  const hourlyRidership = useStore((s) => s.hourlyRidership)

  const total = hourlyRidership.map((h) => ({
    hour: `${h.hour}:00`,
    total: h.orange + h.blue,
  }))

  const totalRiders = total.reduce((sum, entry) => sum + entry.total, 0)

  return (
    <div className="rounded-[28px] bg-white/95 p-5 shadow-2xl border border-slate-200/70">
      <div className="mb-4 flex items-center justify-between gap-3">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-500">Ridership Today</p>
          <p className="text-sm text-slate-500">Total passenger demand across the network</p>
        </div>
        <div className="rounded-3xl bg-slate-950 px-4 py-2 text-sm font-semibold text-white">
          {totalRiders.toLocaleString()} riders
        </div>
      </div>
      <ResponsiveContainer width="100%" height={96}>
        <AreaChart data={total} margin={{ top: 5, right: 4, left: 4, bottom: 0 }}>
          <defs>
            <linearGradient id="sparkline-fill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#f97316" stopOpacity={0.24} />
              <stop offset="100%" stopColor="#f97316" stopOpacity={0} />
            </linearGradient>
          </defs>
          <Tooltip
            contentStyle={{ fontSize: 12, padding: '6px 10px', borderRadius: 12, border: '1px solid rgba(148,163,184,0.24)', background: '#0f172a', color: '#f8fafc' }}
            formatter={(value) => [Number(value).toLocaleString(), 'Riders']}
          />
          <Area
            type="monotone"
            dataKey="total"
            stroke="#f97316"
            strokeWidth={3}
            fill="url(#sparkline-fill)"
            dot={false}
            activeDot={{ r: 5, fill: '#f97316', stroke: '#fff', strokeWidth: 2 }}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  )
}
