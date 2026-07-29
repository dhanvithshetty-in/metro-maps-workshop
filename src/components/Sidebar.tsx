import { useState } from 'react'
import type { Tab } from '../store/useStore'
import { useStore } from '../store/useStore'
import { stations } from '../data/stations'

const tabs: { id: Tab; label: string; icon: string }[] = [
  { id: 'overview', label: 'Overview', icon: 'OV' },
  { id: 'metrics', label: 'Performance', icon: 'PF' },
  { id: 'crowd', label: 'Crowd Insights', icon: 'CI' },
  { id: 'charts', label: 'Trends', icon: 'TR' },
]

export function Sidebar() {
  const [search, setSearch] = useState('')
  const activeTab = useStore((s) => s.activeTab)
  const setTab = useStore((s) => s.setTab)
  const selectStation = useStore((s) => s.selectStation)
  const query = search.trim().toLowerCase()
  const filteredStations = query
    ? stations
        .filter((station) =>
          station.name.toLowerCase().includes(query) || station.id.toLowerCase().includes(query)
        )
        .sort((a, b) => {
          const aStarts = a.name.toLowerCase().startsWith(query)
          const bStarts = b.name.toLowerCase().startsWith(query)
          if (aStarts === bStarts) return a.name.localeCompare(b.name)
          return aStarts ? -1 : 1
        })
        .slice(0, 8)
    : []

  const openStation = (stationId: string) => {
    setTab('overview')
    setSearch('')
    selectStation(stationId)
  }

  return (
    <aside className="sticky top-5 flex h-[calc(100vh-2.5rem)] min-w-[280px] flex-col gap-5 rounded-[34px] border border-slate-200/70 bg-white/95 p-5 shadow-[0_48px_100px_-60px_rgba(15,23,42,0.16)] backdrop-blur-xl">
      <div className="space-y-5 border-b border-slate-200/70 pb-5">
        <div className="flex items-center gap-4">
          <div className="grid h-14 w-14 place-items-center rounded-3xl bg-slate-900 text-sm font-black text-white shadow-sm">KM</div>
          <div>
            <h1 className="text-2xl font-semibold tracking-tight text-slate-950">Kanpur Metro</h1>
            <p className="mt-1 text-xs uppercase tracking-[0.28em] text-slate-400">Operations Dashboard</p>
          </div>
        </div>
        <div className="flex flex-wrap gap-2 text-[11px] font-semibold uppercase tracking-[0.24em] text-slate-500">
          <span className="inline-flex items-center gap-2 rounded-full bg-orange-50 px-3 py-2 text-orange-700">Orange line</span>
          <span className="inline-flex items-center gap-2 rounded-full bg-sky-50 px-3 py-2 text-sky-700">Blue line</span>
        </div>
        <div className="space-y-3">
          <label className="block text-xs font-semibold uppercase tracking-[0.3em] text-slate-500">Find station</label>
          <div className="flex gap-2">
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Type station name…"
              aria-label="Find station"
              aria-controls="sidebar-station-results"
              aria-expanded={Boolean(query)}
              className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700 outline-none transition focus:border-slate-400 focus:ring-2 focus:ring-slate-200"
            />
            <button
              type="button"
              onClick={() => {
                if (filteredStations[0]) openStation(filteredStations[0].id)
              }}
              className="rounded-3xl bg-slate-900 px-4 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
            >
              Search
            </button>
          </div>
          <p className="text-xs text-slate-500">Search by station name or abbreviation.</p>
          {query ? (
            <div id="sidebar-station-results" className="max-h-64 overflow-auto rounded-3xl border border-slate-200 bg-white p-2 shadow-sm">
              {filteredStations.length > 0 ? (
                filteredStations.map((station) => {
                  const status = station.tags.includes('uc') ? 'UC' : 'Live'
                  const line = station.line === 'blue' ? 'Blue Line' : station.line === 'both' ? 'Interchange' : 'Orange Line'
                  return (
                    <button
                      key={station.id}
                      type="button"
                      onClick={() => openStation(station.id)}
                      className="flex w-full items-center justify-between gap-3 rounded-2xl px-3 py-2.5 text-left transition hover:bg-slate-100"
                    >
                      <span>
                        <span className="block text-sm font-semibold text-slate-900">{station.name}</span>
                        <span className="text-xs font-medium text-slate-400">{line}</span>
                      </span>
                      <span className={`rounded-full px-2 py-1 text-[10px] font-black uppercase tracking-[0.14em] ${
                        status === 'UC' ? 'bg-amber-50 text-amber-700' : 'bg-emerald-50 text-emerald-700'
                      }`}
                      >
                        {status}
                      </span>
                    </button>
                  )
                })
              ) : (
                <div className="px-3 py-4 text-xs font-semibold text-rose-500">No matching stations</div>
              )}
            </div>
          ) : (
            <p className="text-xs text-slate-500">Type a station name to see live matches.</p>
          )}
        </div>
      </div>
      <div className="space-y-2">
        {tabs.map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className={`flex w-full items-center gap-3 rounded-3xl px-4 py-3 text-sm font-semibold transition-all ${
              activeTab === t.id
                ? 'bg-slate-900 text-white shadow-lg shadow-slate-950/10'
                : 'text-slate-600 hover:bg-slate-100 hover:text-slate-950'
            }`}
          >
            <span className={`grid h-10 w-10 place-items-center rounded-2xl border text-[10px] font-black ${
              activeTab === t.id
                ? 'bg-white text-slate-950 border-white/20'
                : 'bg-slate-100 text-slate-600 border-slate-200'
            }`}>
              {t.icon}
            </span>
            <span className="text-left">{t.label}</span>
          </button>
        ))}
      </div>
      <div className="mt-auto space-y-4 rounded-3xl border border-slate-200/60 bg-slate-50/80 p-4 text-sm text-slate-700 shadow-sm">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-slate-400">UP Metro Rail Corp.</p>
          <p className="mt-1 text-[10px] text-slate-500">v1.0 • Live</p>
        </div>
      </div>
    </aside>
  )
}
