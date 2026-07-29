import { create } from 'zustand'
import type { LiveData, Alert, HourlyRidership, CrowdHour } from '../types'
import {
  generateLiveData,
  generateAlerts,
  generateHourlyRidership,
  generateCrowdHours,
  baselineLiveData,
  baselineAlerts,
} from '../data/mockData'

export type Tab = 'overview' | 'metrics' | 'crowd' | 'charts'

const initialTheme = 'light'

interface Store {
  activeTab: Tab
  setTab: (tab: Tab) => void
  selectedStationId: string | null
  selectStation: (stationId: string | null) => void
  theme: 'light' | 'dark'
  setTheme: (theme: 'light' | 'dark') => void
  toggleTheme: () => void
  liveData: LiveData
  alerts: Alert[]
  hourlyRidership: HourlyRidership[]
  crowdByHour: CrowdHour[]
  updateLiveData: () => void
}

export const useStore = create<Store>((set) => ({
  activeTab: 'overview',
  setTab: (tab) => set({ activeTab: tab }),
  selectedStationId: null,
  selectStation: (stationId) => set({ selectedStationId: stationId }),
  theme: initialTheme,
  setTheme: () => {
    if (typeof window !== 'undefined') window.localStorage.setItem('theme', 'light')
    set({ theme: 'light' })
  },
  toggleTheme: () => {
    set({ theme: 'light' })
  },
  liveData: baselineLiveData,
  alerts: baselineAlerts,
  hourlyRidership: generateHourlyRidership(),
  crowdByHour: generateCrowdHours(),
  updateLiveData: () =>
    set((state) => ({
      liveData: generateLiveData(state.liveData),
      alerts: generateAlerts(),
      hourlyRidership: generateHourlyRidership(),
      crowdByHour: generateCrowdHours(),
    })),
}))
