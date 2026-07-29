import type { Station } from '../../types'
import { useStore } from '../../store/useStore'
import { useEffect, useRef, useState, Suspense, lazy } from 'react'
import { StatCard } from '../cards/StatCard'
import { RidershipSparkline } from '../cards/RidershipSparkline'
import { stations } from '../../data/stations'

interface Props {
  station: Station
}

const stationScore = (station: Station) =>
  station.id.split('').reduce((total, char) => total + char.charCodeAt(0), 0)

const RidershipLineChart = lazy(() => import('../charts/RidershipLineChart'))

const slideLabels = ['Overview', 'Performance', 'Crowd Insights', 'Trends']

export function StationDashboard({ station }: Props) {
  const liveData = useStore((s) => s.liveData)
  const alerts = useStore((s) => s.alerts)
  const hourlyRidership = useStore((s) => s.hourlyRidership)
  const selectStation = useStore((s) => s.selectStation)
  
  const modalRef = useRef<HTMLDivElement | null>(null)
  const closeRef = useRef<HTMLButtonElement | null>(null)
  const [mounted, setMounted] = useState(false)
  const [slideIndex, setSlideIndex] = useState(0)

  useEffect(() => {
    // lock body scroll while modal is open
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    setMounted(true)

    // focus management: save previous and focus close button
    const previousActive = document.activeElement as HTMLElement | null
    setTimeout(() => closeRef.current?.focus(), 0)

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        selectStation(null)
      }
      if (e.key === 'Tab') {
        // trap focus inside modal
        const modal = modalRef.current
        if (!modal) return
        const focusable = modal.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])'
        )
        if (focusable.length === 0) return
        const first = focusable[0]
        const last = focusable[focusable.length - 1]
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first.focus()
        }
      }
    }

    document.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prev
      document.removeEventListener('keydown', onKey)
      previousActive?.focus()
    }
  }, [selectStation])

  useEffect(() => {
    setSlideIndex(0)
  }, [station.id])

  const stationScoreValue = stationScore(station)
  const isUc = station.tags.includes('uc')
  const isUnderground = station.tags.includes('underground')
  const isInterchange = station.tags.includes('interchange')
  const crowd = Math.min(95, Math.max(18, liveData.crowdLevel + (stationScoreValue % 21) - 10))
  const trainsToday = isUc ? 0 : Math.max(8, liveData.trainsToday - (stationScoreValue % 18))
  const status = isUc ? 'Under Construction' : 'Operational'
  const nextTrain = isUc ? 'N/A' : `${Math.max(2, Math.round(liveData.currentFrequency + (stationScoreValue % 4) - 1))} min`
  const peakHour = isUc ? 'Coming soon' : `${Math.max(350, 600 + (stationScoreValue % 12) * 25)}`
  const accessibility = isInterchange ? 'High' : 'Standard'
  const safetyRating = `${Math.min(5, Math.max(3, 4 + (stationScoreValue % 2)))} / 5`
  const utilization = isUc ? 'N/A' : `${Math.min(92, 50 + (stationScoreValue % 41))}%`
  const stationHealth = isUc ? 'N/A' : `${Math.min(100, 50 + stationScoreValue % 51)}`
  const stationLineLabel = station.line === 'both' ? 'Interchange' : `${station.line.charAt(0).toUpperCase() + station.line.slice(1)} Line`
  const connectedStations = stations
    .filter((other) => other.id !== station.id && other.line === station.line)
    .slice(0, 2)
    .map((other) => other.name)

  const stationAlerts = alerts.filter((a) => a.line === station.line || a.line === 'both')

  return (
    <section
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-100/80 p-4 backdrop-blur-xl overflow-hidden"
      role="dialog"
      aria-modal="true"
      aria-labelledby="station-dashboard-title"
      onClick={() => selectStation(null)}
    >
      <div
        ref={modalRef}
        className={`w-full max-w-6xl max-h-[calc(100vh-4rem)] overflow-auto rounded-[32px] border border-slate-200 bg-white shadow-[0_32px_80px_-24px_rgba(15,23,42,0.16)] transition-all duration-200 ${mounted ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}
        onClick={(event) => event.stopPropagation()}
      >
        <div className="sticky top-0 z-20 bg-white/95 backdrop-blur-sm flex flex-col gap-4 border-b border-slate-200 p-4 md:p-5">
          <div className="flex items-start gap-4">
            <div className="flex-1">
              <div className="flex items-center gap-3">
                <h3 id="station-dashboard-title" className="text-lg font-extrabold text-slate-950">{station.name}</h3>
                <span className={`rounded-full px-3 py-1 text-xs font-bold ${isUc ? 'bg-amber-100 text-amber-700' : 'bg-emerald-100 text-emerald-700'}`}>
                  {status}
                </span>
              </div>
              <p className="mt-1 text-xs font-medium text-slate-500">
                {isUnderground ? 'Underground' : 'Elevated'} — {station.platforms} platforms — {station.line === 'both' ? 'Interchange' : `${station.line.charAt(0).toUpperCase() + station.line.slice(1)} Line`}
              </p>
              <div className="mt-2 flex flex-wrap items-center gap-3 text-sm text-slate-600">
                <div className="px-2 py-1 rounded-full bg-slate-50">Next: <span className="font-semibold">{nextTrain}</span></div>
                <div className="px-2 py-1 rounded-full bg-slate-50">Crowd: <span className="font-semibold">{isUc ? 'N/A' : `${crowd}%`}</span></div>
              </div>
            </div>
            <button
              ref={closeRef}
              type="button"
              onClick={() => selectStation(null)}
              className="h-10 w-10 rounded-full border border-slate-200 bg-white text-slate-700 shadow-sm transition hover:bg-slate-100"
              aria-label="Close station dashboard"
            >
              ×
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {slideLabels.map((label, index) => (
              <button
                key={label}
                type="button"
                onClick={() => setSlideIndex(index)}
                className={`h-11 rounded-full px-5 text-sm font-semibold transition ${slideIndex === index ? 'bg-slate-900 text-white shadow-lg shadow-slate-200/40' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="p-5">
          <div className="overflow-hidden rounded-[28px] bg-slate-50 shadow-sm border border-slate-200">
            <div className="flex min-w-full transition-transform duration-500" style={{ transform: `translateX(-${slideIndex * 100}%)` }}>
              <div className="min-w-full p-6">
                <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
                  <StatCard label="Trains Today" value={trainsToday} icon="TR" />
                  <StatCard label="Current Frequency" value={`${liveData.currentFrequency} min`} icon="HF" />
                  <StatCard label="Avg Daily Ridership" value={liveData.avgDailyRidership.toLocaleString()} icon="RD" />
                  <StatCard label="Crowd Level" value={isUc ? 'N/A' : `${crowd}%`} icon="CL" />
                </div>
                <div className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-4">
                  <StatCard label="Platform Count" value={station.platforms} icon="PF" />
                  <StatCard label="Interchange" value={isInterchange ? 'Yes' : 'No'} icon="IC" />
                  <StatCard label="Peak Hour" value={peakHour} icon="PH" />
                  <StatCard label="Accessibility" value={accessibility} icon="AC" />
                </div>
                <div className="mt-6 rounded-[28px] bg-white p-5 shadow-sm border border-slate-200">
                  <div className="mb-4 flex items-center justify-between gap-4">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-500">Ridership Today</p>
                      <h4 className="mt-2 text-lg font-bold text-slate-900">Estimated demand</h4>
                    </div>
                    <div className="rounded-full bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-700">{liveData.avgDailyRidership.toLocaleString()} riders</div>
                  </div>
                  <RidershipSparkline />
                </div>
              </div>
              <div className="min-w-full p-6">
                <div className="grid grid-cols-1 gap-3 md:grid-cols-4">
                  <StatCard label="Safety" value={safetyRating} icon="SR" />
                  <StatCard label="Utilization" value={utilization} icon="UT" />
                  <StatCard label="Status" value={status} icon="ST" />
                  <StatCard label="Station Line" value={stationLineLabel} icon="LN" />
                </div>
                <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-4">
                  <StatCard label="Station Health" value={stationHealth} icon="SH" />
                  <StatCard label="Service Window" value={`${liveData.firstTrain} - ${liveData.lastTrain}`} icon="SW" />
                  <StatCard label="Dwell Time" value={`${liveData.avgDwellTime} sec`} icon="DT" />
                  <StatCard label="Escalators" value={liveData.escalators} icon="ES" />
                </div>
                <div className="mt-4 grid gap-3 lg:grid-cols-2">
                  <div className="rounded-3xl bg-white p-5 shadow-sm border border-slate-200">
                    <div className="flex items-center justify-between gap-4">
                      <div>
                        <h4 className="text-sm font-semibold text-slate-800">Connected Stations</h4>
                        <p className="text-xs text-slate-500 mt-1">Nearby transfer points on this line</p>
                      </div>
                      <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">{liveData.connectedStations}</span>
                    </div>
                    <div className="mt-3 flex flex-wrap gap-3">
                      {connectedStations.map((name) => (
                        <span key={name} className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">{name}</span>
                      ))}
                    </div>
                  </div>
                  <div className="rounded-3xl bg-white p-5 shadow-sm border border-slate-200">
                    <h4 className="text-sm font-semibold text-slate-800">Station Notes</h4>
                    <p className="mt-3 text-sm text-slate-600">Service times, capacity and access support are based on live estimates and planned schedules. Check alerts for any temporary disruptions.</p>
                    <div className="mt-4 grid gap-2">
                      <div className="rounded-2xl bg-slate-50 px-3 py-2 text-sm text-slate-700">First train: {liveData.firstTrain}</div>
                      <div className="rounded-2xl bg-slate-50 px-3 py-2 text-sm text-slate-700">Last train: {liveData.lastTrain}</div>
                      <div className="rounded-2xl bg-slate-50 px-3 py-2 text-sm text-slate-700">Avg dwell time: {liveData.avgDwellTime} sec</div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="min-w-full p-6">
                <div className="grid gap-4 xl:grid-cols-2 items-stretch">
                  <div className="rounded-3xl bg-white p-6 shadow-sm border border-slate-200 min-h-[460px] flex flex-col">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h4 className="text-sm font-bold text-slate-800 mb-2">Crowd Outlook</h4>
                        <p className="text-5xl font-extrabold tracking-tight text-slate-900">{isUc ? 'N/A' : `${crowd}%`}</p>
                        <p className="mt-2 uppercase tracking-[0.30em] text-xs text-slate-500">Live estimate</p>
                      </div>
                      <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-700">Stable</span>
                    </div>
                    <p className="mt-5 max-w-xl text-sm leading-6 text-slate-600">Crowd density is moderate for this station today. The platform flow remains healthy and arrival pacing is steady.</p>
                    <div className="mt-7 grid gap-3 sm:grid-cols-2">
                      <div className="rounded-3xl bg-slate-50 p-4">
                        <p className="text-xs uppercase tracking-[0.24em] text-slate-500">Forecast</p>
                        <p className="mt-2 text-sm font-semibold text-slate-800">Moderate through next 30 min</p>
                      </div>
                      <div className="rounded-3xl bg-slate-50 p-4">
                        <p className="text-xs uppercase tracking-[0.24em] text-slate-500">Peak sector</p>
                        <p className="mt-2 text-sm font-semibold text-slate-800">Northbound platform</p>
                      </div>
                      <div className="rounded-3xl bg-slate-50 p-4">
                        <p className="text-xs uppercase tracking-[0.24em] text-slate-500">Wait pressure</p>
                        <p className="mt-2 text-sm font-semibold text-slate-800">Low to moderate</p>
                      </div>
                      <div className="rounded-3xl bg-slate-50 p-4">
                        <p className="text-xs uppercase tracking-[0.24em] text-slate-500">Platform load</p>
                        <p className="mt-2 text-sm font-semibold text-slate-800">Safe operating range</p>
                      </div>
                    </div>
                    <div className="mt-6 rounded-3xl bg-slate-50 p-4 text-sm leading-6 text-slate-600">A balanced crowd pattern improves boarding flow and reduces delays, keeping this station smooth during the current cycle.</div>
                  </div>

                  <div className="rounded-3xl bg-white p-6 shadow-sm border border-slate-200 min-h-[460px] flex flex-col">
                    <div className="flex items-center justify-between gap-4">
                      <div>
                        <h4 className="text-sm font-bold text-slate-800">Live Alerts</h4>
                        <p className="text-xs text-slate-500 mt-1">Estimated from current line activity</p>
                      </div>
                      <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-700">All metrics estimated</span>
                    </div>
                    <div className="mt-6 flex-1 space-y-4 overflow-hidden">
                      {stationAlerts.length === 0 ? (
                        <div className="rounded-3xl p-4 border border-amber-200 bg-amber-50 text-sm text-slate-700">No active alerts for this line</div>
                      ) : (
                        stationAlerts.map((alert) => (
                          <div key={alert.id} className="rounded-3xl border border-amber-200 bg-amber-50 p-4 shadow-sm">
                            <div className="flex items-center justify-between gap-3">
                              <span className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-900">{alert.type}</span>
                              <span className="text-xs text-slate-500">{alert.timestamp}</span>
                            </div>
                            <p className="mt-2 text-sm leading-6 text-slate-700">{alert.message}</p>
                          </div>
                        ))
                      )}
                    </div>
                    <div className="mt-6 grid gap-3 sm:grid-cols-2">
                      <div className="rounded-3xl bg-slate-50 p-4 text-sm text-slate-700">Next refresh in 10 sec</div>
                      <div className="rounded-3xl bg-slate-50 p-4 text-sm text-slate-700">Alerts pulled from network health</div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="min-w-full p-6">
                <div className="rounded-3xl bg-white p-5 shadow-sm border border-slate-200">
                  <h4 className="text-sm font-bold text-slate-800 mb-3">Ridership Sparkline</h4>
                  <div className="min-h-[300px] overflow-hidden rounded-3xl bg-slate-50 p-4">
                    <Suspense fallback={<div className="h-full flex items-center justify-center text-sm text-slate-400">Loading chart…</div>}>
                      {/* @ts-ignore dynamic import */}
                      <RidershipLineChart hourlyRidership={hourlyRidership} />
                    </Suspense>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-5 flex items-center justify-between gap-3">
            <p className="text-xs uppercase tracking-[0.28em] text-slate-500">Slide {slideIndex + 1} of {slideLabels.length}</p>
            <div className="flex gap-2">
              <button
                type="button"
                disabled={slideIndex === 0}
                onClick={() => setSlideIndex((idx) => Math.max(0, idx - 1))}
                className="rounded-full border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 disabled:cursor-not-allowed disabled:opacity-40"
              >
                Previous
              </button>
              <button
                type="button"
                disabled={slideIndex === slideLabels.length - 1}
                onClick={() => setSlideIndex((idx) => Math.min(slideLabels.length - 1, idx + 1))}
                className="rounded-full border border-slate-300 bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-40"
              >
                Next
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
