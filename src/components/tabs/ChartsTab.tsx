import { Suspense, lazy } from 'react'
import { useStore } from '../../store/useStore'

const RidershipLineChart = lazy(() => import('../charts/RidershipLineChart'))

export function ChartsTab() {
  const hourlyRidership = useStore((s) => s.hourlyRidership)

  return (
    <div className="flex flex-col gap-5">
      <Suspense fallback={<div className="rounded-lg bg-white p-5 shadow-sm border border-slate-200">Loading chart…</div>}>
        {/* Lazy-loaded chart component */}
        {/* @ts-ignore dynamic import typed component */}
        <RidershipLineChart hourlyRidership={hourlyRidership} />
      </Suspense>
    </div>
  )
}

