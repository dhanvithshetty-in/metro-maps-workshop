import { useEffect } from 'react'
import { useStore } from '../store/useStore'
import { OverviewTab } from './tabs/OverviewTab'

export function Dashboard() {
  const updateLiveData = useStore((s) => s.updateLiveData)

  useEffect(() => {
    const interval = setInterval(updateLiveData, 10000)
    return () => clearInterval(interval)
  }, [updateLiveData])

  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-slate-50 to-slate-100 p-4 text-slate-900 sm:p-6">
      <main className="mx-auto max-w-[1720px]">
        <OverviewTab />
      </main>
    </div>
  )
}
