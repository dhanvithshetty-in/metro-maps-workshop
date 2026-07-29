import { useEffect } from 'react'
import { useStore } from '../store/useStore'
import { Sidebar } from './Sidebar'
import { OverviewTab } from './tabs/OverviewTab'
import { MetricsTab } from './tabs/MetricsTab'
import { CrowdAlertsTab } from './tabs/CrowdAlertsTab'
import { ChartsTab } from './tabs/ChartsTab'

export function Dashboard() {
  const activeTab = useStore((s) => s.activeTab)
  const updateLiveData = useStore((s) => s.updateLiveData)

  useEffect(() => {
    const interval = setInterval(updateLiveData, 10000)
    return () => clearInterval(interval)
  }, [updateLiveData])

  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-slate-50 to-slate-100 p-6 text-slate-900">
      <div className="mx-auto flex min-h-screen max-w-[1580px] gap-6 xl:gap-8">
        <Sidebar />
        <main className="min-w-0 flex-1 pb-6">
          <div className="rounded-[34px] border border-slate-200/70 bg-white/90 p-6 shadow-[0_40px_120px_-60px_rgba(15,23,42,0.2)]">
            {activeTab === 'overview' && <OverviewTab />}
            {activeTab === 'metrics' && <MetricsTab />}
            {activeTab === 'crowd' && <CrowdAlertsTab />}
            {activeTab === 'charts' && <ChartsTab />}
          </div>
        </main>
      </div>
    </div>
  )
}
