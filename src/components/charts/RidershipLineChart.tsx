// no runtime React import required (new JSX transform)
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  ResponsiveContainer,
  Tooltip,
  Legend,
  CartesianGrid,
} from 'recharts'
import type { HourlyRidership } from '../../types'

interface Props {
  hourlyRidership: HourlyRidership[]
}

export function RidershipLineChart({ hourlyRidership }: Props) {
  const chartData = hourlyRidership.map((h) => ({
    hour: `${h.hour}:00`,
    Orange: h.orange,
    Blue: h.blue,
  }))

  const totalRidership = hourlyRidership.reduce((sum, h) => sum + h.orange + h.blue, 0)

  return (
    <div className="rounded-[28px] bg-white/95 p-6 shadow-2xl border border-slate-200/70">
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h3 className="text-xl font-semibold text-slate-950">Ridership by Hour</h3>
          <p className="mt-1 text-sm text-slate-500">Hourly demand for Orange and Blue lines.</p>
        </div>
        <div className="rounded-3xl bg-slate-950 px-4 py-2 text-right text-white shadow-lg shadow-slate-900/10">
          <p className="text-sm uppercase tracking-[0.3em] text-slate-300">Total Today</p>
          <p className="text-2xl font-bold">{totalRidership.toLocaleString()}</p>
        </div>
      </div>
      <ResponsiveContainer width="100%" height={380}>
        <LineChart data={chartData} margin={{ top: 10, right: 16, left: 0, bottom: 0 }}>
          <CartesianGrid vertical={false} stroke="#e2e8f0" strokeDasharray="3 3" />
          <XAxis dataKey="hour" tick={{ fontSize: 12, fill: '#64748b' }} axisLine={false} tickLine={false} padding={{ left: 10, right: 10 }} />
          <YAxis tick={{ fontSize: 12, fill: '#64748b' }} axisLine={false} tickLine={false} />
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
            formatter={(value, name) => [Number(value).toLocaleString(), name === 'Blue' ? 'Blue Line' : 'Orange Line']}
          />
          <Legend verticalAlign="top" height={36} wrapperStyle={{ paddingBottom: 8 }} formatter={(value) => (
            <span className="text-sm font-semibold text-slate-600">{value}</span>
          )} />
          <Line type="monotone" dataKey="Orange" stroke="#f97316" strokeWidth={3} dot={false} activeDot={{ r: 6, stroke: '#fff', strokeWidth: 3, fill: '#f97316' }} />
          <Line type="monotone" dataKey="Blue" stroke="#3b82f6" strokeWidth={3} dot={false} strokeDasharray="8 6" activeDot={{ r: 6, stroke: '#fff', strokeWidth: 3, fill: '#3b82f6' }} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}

export default RidershipLineChart
