import { Suspense, lazy } from 'react'
import { useStore } from '../../store/useStore'

const CrowdBarChart = lazy(() => import('../charts/CrowdBarChart'))

export function CrowdAlertsTab() {
  const crowdByHour = useStore((s) => s.crowdByHour)
  const alerts = useStore((s) => s.alerts)

  const alertStyles: Record<string, { bg: string; border: string; mark: string; label: string }> = {
    error: { bg: 'bg-red-50', border: 'border-red-200', mark: 'bg-red-500', label: 'Error' },
    warning: { bg: 'bg-amber-50', border: 'border-amber-200', mark: 'bg-amber-500', label: 'Warning' },
    info: { bg: 'bg-blue-50', border: 'border-blue-200', mark: 'bg-blue-500', label: 'Info' },
  }

  const lineLabel = (line: string) => {
    switch (line) {
      case 'orange': return 'Orange Line'
      case 'blue': return 'Blue Line'
      default: return 'Network'
    }
  }

  return (
    <div className="flex flex-col gap-5">
      {/* Crowd Chart (lazy) */}
      <Suspense fallback={<div className="rounded-[28px] bg-white/95 p-6 shadow-2xl border border-slate-200/70">Loading chart…</div>}>
        {/* @ts-ignore dynamic import typed component */}
        <CrowdBarChart crowdByHour={crowdByHour} />
      </Suspense>

      {/* Alerts */}
      <div className="rounded-[28px] bg-white/95 p-6 shadow-2xl border border-slate-200/70">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between mb-4">
          <div>
            <h3 className="text-base font-bold text-slate-950">Live Alerts</h3>
            <p className="text-xs text-slate-400 mt-0.5">System notifications & updates</p>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">
            <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
            Live
          </span>
        </div>
        {alerts.length === 0 ? (
          <div className="text-center py-8 text-gray-400 text-sm">No active alerts</div>
        ) : (
          <div className="flex flex-col gap-2">
            {alerts.map((alert) => {
              const style = alertStyles[alert.type]
              return (
                <div
                  key={alert.id}
                  className={`flex items-start gap-3 rounded-xl p-4 ${style.bg} ${style.border} border`}
                >
                  <span className={`mt-1 h-2.5 w-2.5 rounded-full ${style.mark}`} />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className={`text-xs font-bold uppercase ${alert.type === 'error' ? 'text-red-600' : alert.type === 'warning' ? 'text-amber-600' : 'text-blue-600'}`}>
                        {style.label}
                      </span>
                      <span className="text-xs text-gray-400">{alert.timestamp}</span>
                    </div>
                    <p className="text-sm text-gray-800 mt-1">{alert.message}</p>
                    <span className="text-xs text-gray-400 font-medium mt-0.5 block">
                      {lineLabel(alert.line)}
                    </span>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}
