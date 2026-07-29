export interface Station {
  id: string
  name: string
  x: number
  y: number
  line: 'orange' | 'blue' | 'both'
  tags: StationTag[]
  platforms: number
  labelDx?: number
  labelDy?: number
  labelAnchor?: 'start' | 'middle' | 'end'
}

export type StationTag = 'elevated' | 'underground' | 'interchange' | 'uc'

export interface Line {
  id: 'orange' | 'blue'
  name: string
  color: string
  stations: string[]
  path: string
  mapStations?: string[]
}

export interface LiveData {
  trainsToday: number
  currentFrequency: number
  avgDailyRidership: number
  crowdLevel: number
  platformCount: number
  interchangeLines: number
  connectedStations: number
  firstTrain: string
  lastTrain: string
  peakFrequency: number
  offPeakFrequency: number
  avgDwellTime: number
  escalators: number
  lifts: number
  trainsPerDay: number
}

export interface Alert {
  id: string
  type: 'info' | 'warning' | 'error'
  message: string
  line: 'orange' | 'blue' | 'both'
  timestamp: string
}

export interface HourlyRidership {
  hour: number
  orange: number
  blue: number
}

export interface CrowdHour {
  hour: number
  level: number
}
