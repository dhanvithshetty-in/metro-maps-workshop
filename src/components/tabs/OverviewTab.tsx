import { useStore } from '../../store/useStore'
import { Suspense, lazy, useMemo, useState } from 'react'
import { stationMap, stations } from '../../data/stations'

const MetroMap = lazy(() => import('../Map/MetroMap').then((m) => ({ default: m.MetroMap })))
const StationDashboard = lazy(() => import('../cards/StationDashboard').then((m) => ({ default: m.StationDashboard })))

export function OverviewTab() {
  const selectedStationId = useStore((s) => s.selectedStationId)
  const selectStation = useStore((s) => s.selectStation)
  const [stationSearch, setStationSearch] = useState('')
  const selectedStation = selectedStationId ? stationMap.get(selectedStationId) : null
  const matchingStations = useMemo(() => {
    const query = stationSearch.trim().toLowerCase()
    if (!query) return []

    return stations
      .filter((station) => station.name.toLowerCase().includes(query))
      .sort((a, b) => {
        const aStarts = a.name.toLowerCase().startsWith(query)
        const bStarts = b.name.toLowerCase().startsWith(query)
        if (aStarts === bStarts) return a.name.localeCompare(b.name)
        return aStarts ? -1 : 1
      })
      .slice(0, 8)
  }, [stationSearch])

  const openStation = (stationId: string) => {
    selectStation(stationId)
    setStationSearch('')
  }

  const clearStationSearch = () => {
    setStationSearch('')
  }

  return (
    <div className="flex flex-col gap-6">
      <header className="sticky top-4 z-50 rounded-[34px] border border-slate-200/70 bg-white/95 p-5 shadow-[0_40px_120px_-70px_rgba(15,23,42,0.25)] backdrop-blur-xl sm:p-6">
        <div className="flex flex-col gap-5 xl:flex-row xl:items-start xl:justify-between">
          <div className="flex min-w-0 items-start gap-4">
            <div className="grid h-14 w-14 shrink-0 place-items-center rounded-3xl bg-slate-900 text-sm font-black text-white shadow-sm">KM</div>
            <div className="min-w-0">
              <h1 className="text-3xl font-semibold tracking-tight text-slate-950">Kanpur Metro Dashboard</h1>
              <p className="mt-1 text-xs font-semibold uppercase tracking-[0.28em] text-slate-400">Operations Control View</p>
              <div className="mt-4 flex flex-wrap gap-2 text-[11px] font-semibold uppercase tracking-[0.22em]">
                <span className="rounded-full bg-orange-50 px-3 py-2 text-orange-700">Orange Line</span>
                <span className="rounded-full bg-sky-50 px-3 py-2 text-sky-700">Blue Line</span>
              </div>
            </div>
          </div>

          <div className="relative z-50 w-full xl:w-[520px]">
            <label htmlFor="station-search" className="mb-2 block text-xs font-bold uppercase tracking-[0.24em] text-slate-400">
              Station Search
            </label>
            <div className="flex overflow-hidden rounded-3xl border border-slate-200 bg-slate-50 shadow-sm focus-within:border-slate-400 focus-within:ring-2 focus-within:ring-slate-200">
              <input
                id="station-search"
                type="text"
                value={stationSearch}
                onChange={(event) => {
                  setStationSearch(event.target.value)
                }}
                onKeyDown={(event) => {
                  if (event.key === 'Enter' && matchingStations[0]) {
                    event.preventDefault()
                    openStation(matchingStations[0].id)
                  }
                  if (event.key === 'Escape') clearStationSearch()
                }}
                placeholder="Start typing station name"
                className="min-w-0 flex-1 bg-transparent px-5 py-4 text-sm font-semibold text-slate-800 outline-none placeholder:text-slate-400"
                aria-label="Search metro stations"
                aria-autocomplete="list"
                aria-controls="station-search-results"
                aria-expanded={Boolean(stationSearch.trim())}
                role="combobox"
              />
              <button
                type="button"
                onClick={clearStationSearch}
                className="border-l border-slate-200 px-5 text-xs font-bold uppercase tracking-[0.18em] text-slate-500 transition-colors hover:bg-white hover:text-slate-950"
              >
                Clear
              </button>
            </div>
            {stationSearch.trim() && (
              <div
                id="station-search-results"
                role="listbox"
                className="absolute left-0 right-0 top-full z-50 mt-2 max-h-72 w-full overflow-auto rounded-3xl border border-slate-200 bg-white p-2 shadow-2xl shadow-slate-300/40"
              >
                <div className="px-3 pb-2 pt-1 text-[10px] font-black uppercase tracking-[0.22em] text-slate-400">
                  {matchingStations.length} matching stations
                </div>
                {matchingStations.length > 0 ? (
                  matchingStations.map((station) => {
                    const isUc = station.tags.includes('uc')
                    const lineName = station.line === 'blue' ? 'Blue Line' : station.line === 'both' ? 'Interchange' : 'Orange Line'
                    return (
                      <button
                        key={station.id}
                        type="button"
                        onMouseDown={(event) => {
                          event.preventDefault()
                          openStation(station.id)
                        }}
                        onClick={() => openStation(station.id)}
                        aria-label={`Open ${station.name} from search`}
                        role="option"
                        className="flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left transition-colors hover:bg-slate-100"
                      >
                        <span>
                          <span className="block text-sm font-bold text-slate-900">{station.name}</span>
                          <span className="text-xs font-semibold text-slate-400">{lineName}</span>
                        </span>
                        <span className={`rounded-full px-2.5 py-1 text-[10px] font-black uppercase tracking-[0.14em] ${
                          isUc ? 'bg-amber-50 text-amber-700' : 'bg-emerald-50 text-emerald-700'
                        }`}
                        >
                          {isUc ? 'UC' : 'Live'}
                        </span>
                      </button>
                    )
                  })
                ) : (
                  <div className="px-3 py-4 text-sm font-semibold text-slate-400">No matching stations</div>
                )}
              </div>
            )}
          </div>
        </div>
      </header>

      <section className="rounded-[34px] border border-slate-200/70 bg-white/95 p-5 shadow-[0_40px_120px_-70px_rgba(15,23,42,0.25)] sm:p-6">
        <div className="mb-4">
          <p className="text-xs font-semibold uppercase tracking-[0.32em] text-slate-400">Network overview</p>
          <h2 className="text-3xl font-semibold tracking-tight text-slate-950">Route Map & Station Insights</h2>
          <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-500">Select a station on the map or search from the top bar to reveal live station metrics and operating status.</p>
        </div>
        <Suspense fallback={<div className="rounded-[28px] bg-slate-50 p-8 text-center text-sm text-slate-500 shadow-sm">Loading map…</div>}>
          {/* @ts-ignore dynamic import typed component */}
          <MetroMap />
        </Suspense>
      </section>

      {selectedStation && (
        <Suspense fallback={<div className="rounded-[28px] bg-white/95 p-10 text-center text-slate-500 shadow-2xl border border-slate-200/70">Loading station details…</div>}>
          {/* @ts-ignore dynamic import typed component */}
          <StationDashboard station={selectedStation} />
        </Suspense>
      )}
    </div>
  )
}
