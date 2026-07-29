// no runtime React import required (new JSX transform)
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  ResponsiveContainer,
  Tooltip,
  Cell,
} from 'recharts'
import type { CrowdHour } from '../../types'

interface Props {
  crowdByHour: CrowdHour[]
}

export function CrowdBarChart({ crowdByHour }: Props) {
  const chartData = crowdByHour.map((c) => ({
    hour: `${c.hour}:00`,
    level: c.level,
  }))

  const barColor = (level: number) => {
    if (level >= 70) return '#ef4444'
    if (level >= 45) return '#f97316'
    return '#22c55e'
  }

  return (
    <div className="rounded-[28px] bg-white/95 p-6 shadow-2xl border border-slate-200/70">
      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 className="text-xl font-semibold text-slate-950">Crowd Level by Hour</h3>
          <p className="mt-1 text-sm text-slate-500">Passenger density across the network throughout the day.</p>
        </div>
        <div className="flex flex-wrap items-center gap-3 text-sm text-slate-500">
          <span className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-3 py-2 text-slate-700">● Low</span>
          <span className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-3 py-2 text-slate-700">● Medium</span>
          <span className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-3 py-2 text-slate-700">● High</span>
        </div>
      </div>
      <ResponsiveContainer width="100%" height={280}>
        <BarChart data={chartData} margin={{ top: 10, right: 16, left: 0, bottom: 0 }}>
          <XAxis dataKey="hour" tick={{ fontSize: 12, fill: '#64748b' }} axisLine={false} tickLine={false} padding={{ left: 8, right: 8 }} />
          <YAxis domain={[0, 100]} tick={{ fontSize: 12, fill: '#64748b' }} axisLine={false} tickLine={false} unit="%" />
          <Tooltip
            contentStyle={{
              fontSize: 12,
              padding: '10px 14px',
              borderRadius: 14,
              border: '1px solid rgba(148,163,184,0.24)',
              boxShadow: '0 12px 30px rgba(15,23,42,0.12)',
              background: '#0f172a',
              color: '#f8fafc',
            }}
            formatter={(value) => [`${Number(value)}%`, 'Crowd Level']}
            cursor={{ fill: 'rgba(15,23,42,0.08)' }}
          />
          <Bar dataKey="level" radius={[8, 8, 0, 0]} maxBarSize={40}>
            {chartData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={barColor(entry.level)} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}

export default CrowdBarChart
