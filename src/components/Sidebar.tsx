import { useState } from 'react'
import type { FormEvent } from 'react'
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
  const [searchMessage, setSearchMessage] = useState('Type a station name to search')
  const [searchStatus, setSearchStatus] = useState<'info' | 'success' | 'error'>('info')
  const activeTab = useStore((s) => s.activeTab)
  const setTab = useStore((s) => s.setTab)
  const selectStation = useStore((s) => s.selectStation)

  const handleSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const query = search.trim().toLowerCase()
    if (!query) {
      setSearchStatus('info')
      setSearchMessage('Type a station name to search')
      return
    }

    const match = stations.find((station) =>
      station.name.toLowerCase().includes(query) || station.id.toLowerCase().includes(query)
    )

    if (!match) {
      setSearchStatus('error')
      setSearchMessage('No station found')
      return
    }

    setSearch('')
    setSearchStatus('success')
    setSearchMessage(`Opening ${match.name}`)
    selectStation(match.id)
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
        <form onSubmit={handleSearch} className="space-y-3">
          <label className="block text-xs font-semibold uppercase tracking-[0.3em] text-slate-500">Find station</label>
          <div className="flex gap-2">
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Type station name…"
              className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700 outline-none transition focus:border-slate-400 focus:ring-2 focus:ring-slate-200"
            />
            <button
              type="submit"
              className="rounded-3xl bg-slate-900 px-4 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
            >
              Search
            </button>
          </div>
          <p className="text-xs text-slate-500">Search by station name or abbreviation.</p>
          <p className={`text-xs ${searchStatus === 'success' ? 'text-emerald-600' : searchStatus === 'error' ? 'text-rose-500' : 'text-slate-500'}`}>{searchMessage}</p>
        </form>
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
