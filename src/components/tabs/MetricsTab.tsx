import { useStore } from '../../store/useStore'
import { StatCard } from '../cards/StatCard'
import { operationalStations, stations } from '../../data/stations'

const progressItems = [
  { label: 'Network Readiness', value: 68, color: 'bg-orange-500' },
  { label: 'On-Time Performance', value: 96, color: 'bg-emerald-500' },
  { label: 'Peak Load Balance', value: 74, color: 'bg-blue-500' },
  { label: 'Asset Availability', value: 91, color: 'bg-slate-700' },
]

export function MetricsTab() {
  const liveData = useStore((s) => s.liveData)
  const alerts = useStore((s) => s.alerts)
  const readiness = Math.round((operationalStations.length / stations.length) * 100)
  const openAlerts = alerts.length

  return (
    <div className="flex flex-col gap-5">
      <div className="rounded-[28px] bg-white/95 p-6 shadow-2xl border border-slate-200/70">
        <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="text-2xl font-semibold text-slate-950">Performance Summary</h2>
            <p className="text-sm text-slate-500">Clear operational insights for stations, line health, and alert status</p>
          </div>
          <span className="inline-flex items-center rounded-full bg-emerald-50 px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-emerald-700">
            Live control view
          </span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
        <StatCard label="First Train" value={liveData.firstTrain} icon="FT" />
        <StatCard label="Last Train" value={liveData.lastTrain} icon="LT" />
        <StatCard label="Peak Frequency" value={`${liveData.peakFrequency} min`} icon="PK" />
        <StatCard label="Off-Peak" value={`${liveData.offPeakFrequency} min`} icon="OP" />
        <StatCard label="Dwell Time" value={`${liveData.avgDwellTime}s`} icon="DW" />
        <StatCard label="Platforms" value={liveData.platformCount} icon="PF" />
        <StatCard label="Escalators" value={liveData.escalators} icon="ES" />
        <StatCard label="Lifts" value={liveData.lifts} icon="LF" />
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        <div className="rounded-[28px] bg-white/95 p-6 shadow-2xl border border-slate-200/70 lg:col-span-2">
          <div className="mb-5 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <h3 className="text-xl font-semibold text-slate-950">Network Health</h3>
              <p className="text-sm text-slate-500 mt-1">A compact view of readiness and operating reliability</p>
            </div>
            <span className="rounded-full bg-orange-50 px-4 py-2 text-sm font-semibold text-orange-700">
              {readiness}% station readiness
            </span>
          </div>
          <div className="space-y-4">
            {progressItems.map((item) => (
              <div key={item.label}>
                <div className="mb-1.5 flex items-center justify-between">
                  <span className="text-sm font-semibold text-gray-600">{item.label}</span>
                  <span className="text-sm font-extrabold text-gray-900">{item.value}%</span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-gray-100">
                  <div className={`h-full rounded-full ${item.color}`} style={{ width: `${item.value}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-lg bg-white p-5 shadow-sm border border-slate-200">
          <h3 className="text-base font-bold text-slate-800">Control Summary</h3>
          <div className="mt-4 space-y-3">
            <div className="flex items-center justify-between rounded-lg bg-gray-50 px-4 py-3">
              <span className="text-sm font-semibold text-gray-500">Open Alerts</span>
              <span className="text-lg font-extrabold text-gray-900">{openAlerts}</span>
            </div>
            <div className="flex items-center justify-between rounded-lg bg-gray-50 px-4 py-3">
              <span className="text-sm font-semibold text-gray-500">Operational Stations</span>
              <span className="text-lg font-extrabold text-emerald-600">{operationalStations.length}</span>
            </div>
            <div className="flex items-center justify-between rounded-lg bg-gray-50 px-4 py-3">
              <span className="text-sm font-semibold text-gray-500">UC Stations</span>
              <span className="text-lg font-extrabold text-amber-600">{stations.length - operationalStations.length}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="rounded-[28px] bg-white/95 p-6 shadow-2xl border border-slate-200/70">
        <h3 className="text-xl font-semibold text-slate-950 mb-4">Line Comparison</h3>
        <div className="overflow-hidden rounded-[24px] border border-slate-200/70">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200">
                <th className="py-3 px-4 text-left font-semibold text-gray-600">Metric</th>
                <th className="py-3 px-4 text-left font-semibold text-gray-600">
                  <span className="inline-flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-orange-500" />
                    Orange Line
                  </span>
                </th>
                <th className="py-3 px-4 text-left font-semibold text-gray-600">
                  <span className="inline-flex items-center gap-2 text-gray-600">
                    <span className="w-3 h-3 rounded-full bg-blue-500" />
                    Blue Line
                  </span>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              <tr className="hover:bg-gray-50/50 transition-colors">
                <td className="py-3 px-4 text-gray-500 font-medium">Route</td>
                <td className="py-3 px-4 font-semibold text-gray-800">IIT Kanpur to Naubasta</td>
                <td className="py-3 px-4 font-semibold text-gray-800">Agri. Univ. to Barra 8</td>
              </tr>
              <tr className="hover:bg-gray-50/50 transition-colors">
                <td className="py-3 px-4 text-gray-500 font-medium">Length</td>
                <td className="py-3 px-4 font-semibold text-gray-800">23.8 km</td>
                <td className="py-3 px-4 font-semibold text-gray-800">8.6 km</td>
              </tr>
              <tr className="hover:bg-gray-50/50 transition-colors">
                <td className="py-3 px-4 text-gray-500 font-medium">Stations</td>
                <td className="py-3 px-4 font-semibold text-gray-800">21 (14 active, 7 UC)</td>
                <td className="py-3 px-4 font-semibold text-gray-800">8 (all UC)</td>
              </tr>
              <tr className="hover:bg-gray-50/50 transition-colors">
                <td className="py-3 px-4 text-gray-500 font-medium">Type</td>
                <td className="py-3 px-4">
                  <span className="inline-flex gap-1">
                    <span className="rounded-full bg-green-100 px-2 py-0.5 text-xs font-semibold text-green-700">Elevated</span>
                    <span className="rounded-full bg-blue-100 px-2 py-0.5 text-xs font-semibold text-blue-700">Underground</span>
                  </span>
                </td>
                <td className="py-3 px-4">
                  <span className="rounded-full bg-yellow-100 px-2 py-0.5 text-xs font-semibold text-yellow-700">Under Construction</span>
                </td>
              </tr>
              <tr className="hover:bg-gray-50/50 transition-colors">
                <td className="py-3 px-4 text-gray-500 font-medium">Status</td>
                <td className="py-3 px-4">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                    Partially Operational
                  </span>
                </td>
                <td className="py-3 px-4">
                  <span className="rounded-full bg-yellow-100 px-3 py-1 text-xs font-semibold text-yellow-700">
                    Under Construction
                  </span>
                </td>
              </tr>
              <tr className="hover:bg-gray-50/50 transition-colors">
                <td className="py-3 px-4 text-gray-500 font-medium">Trains / Day</td>
                <td className="py-3 px-4 font-semibold text-gray-800">{liveData.trainsPerDay}</td>
                <td className="py-3 px-4 font-semibold text-gray-400">-</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
