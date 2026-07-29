import { useStore } from '../../store/useStore'
import { StatCard } from '../cards/StatCard'
import { RidershipSparkline } from '../cards/RidershipSparkline'
import { Suspense, lazy } from 'react'

const MetroMap = lazy(() => import('../Map/MetroMap').then((m) => ({ default: m.MetroMap })))
const StationDashboard = lazy(() => import('../cards/StationDashboard').then((m) => ({ default: m.StationDashboard })))
import { operationalStations, stationMap, undergroundStations } from '../../data/stations'

export function OverviewTab() {
  const liveData = useStore((s) => s.liveData)
  const selectedStationId = useStore((s) => s.selectedStationId)
  const selectedStation = selectedStationId ? stationMap.get(selectedStationId) : null

  return (
    <div className="flex flex-col gap-6">
      <div className="rounded-[28px] border border-slate-200/70 bg-white/95 p-6 shadow-2xl">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between mb-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.32em] text-slate-400">Network overview</p>
            <h2 className="text-3xl font-semibold tracking-tight text-slate-950">Route Map & Station Insights</h2>
            <p className="max-w-2xl text-sm leading-6 text-slate-500 mt-2">Select a station to reveal live station metrics, chart insights, and operational status at a glance.</p>
          </div>
          <span className="inline-flex items-center rounded-full bg-slate-100 px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-slate-500 shadow-sm">
            Select a station
          </span>
        </div>
        <Suspense fallback={<div className="rounded-[28px] bg-slate-50 p-8 text-center text-sm text-slate-500 shadow-sm">Loading map…</div>}>
          {/* @ts-ignore dynamic import typed component */}
          <MetroMap />
        </Suspense>
      </div>

      {selectedStation && (
        <Suspense fallback={<div className="rounded-[28px] bg-white/95 p-10 text-center text-slate-500 shadow-2xl border border-slate-200/70">Loading station details…</div>}>
          {/* @ts-ignore dynamic import typed component */}
          <StationDashboard station={selectedStation} />
        </Suspense>
      )}

      {/* Stats Grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <StatCard label="Trains Today" value={liveData.trainsToday} icon="TR" trend="up" />
        <StatCard label="Frequency" value={`${liveData.currentFrequency} min`} icon="HF" trend="neutral" />
        <StatCard label="Daily Ridership" value={liveData.avgDailyRidership.toLocaleString()} icon="RD" trend="up" />
        <StatCard label="Crowd Level" value={`${liveData.crowdLevel}%`} icon="CL" trend={liveData.crowdLevel > 70 ? 'down' : 'up'} />
        <StatCard label="Platforms" value={liveData.platformCount} icon="PF" />
        <StatCard label="Interchanges" value={liveData.interchangeLines} icon="IC" />
      </div>

      {/* Sparkline + Station Info */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <RidershipSparkline />
        </div>
        <div className="rounded-[28px] bg-white/95 p-6 shadow-2xl border border-slate-200/70">
          <h3 className="text-sm font-semibold uppercase tracking-[0.25em] text-slate-500 mb-4">
            Network Summary
          </h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-500">Total Stations</span>
              <span className="text-sm font-bold text-slate-900">{liveData.connectedStations}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-500">Operational</span>
              <span className="text-sm font-bold text-emerald-600">{operationalStations.length}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-500">Under Construction</span>
              <span className="text-sm font-bold text-amber-600">{liveData.connectedStations - operationalStations.length}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-500">Elevated</span>
              <span className="text-sm font-bold text-orange-600">{liveData.connectedStations - undergroundStations.length}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-500">Underground</span>
              <span className="text-sm font-bold text-blue-600">{undergroundStations.length}</span>
            </div>
          </div>
          <div className="mt-4 pt-3 border-t border-gray-100">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Connected Stations</span>
            <div className="flex flex-wrap gap-1.5 mt-2">
              {operationalStations.map((s) => (
                <span
                  key={s.id}
                  className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
                    s.tags.includes('underground')
                      ? 'bg-sky-50 text-sky-700'
                      : 'bg-orange-50 text-orange-700'
                  }`}
                >
                  {s.name}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

    </div>
  )
}
