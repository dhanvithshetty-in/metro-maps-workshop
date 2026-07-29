import type { HourlyRidership, CrowdHour, Alert, LiveData } from '../types'

const alertMessages: [Alert['type'], string, Alert['line']][] = [
  ['info', 'Trains running on schedule across all lines', 'both'],
  ['info', 'Orange Line: Frequency increased during peak hours', 'orange'],
  ['warning', 'Blue Line: Testing underway between Rawatpur and Barra-8', 'blue'],
  ['warning', 'Rawatpur Interchange: Escalator maintenance in progress', 'both'],
  ['info', 'New fare structure effective from next month', 'both'],
  ['error', 'Signal issue near Kanpur Central — delays of 5-7 min', 'orange'],
  ['info', 'Naveen Market station: New ticket vending machines installed', 'orange'],
  ['warning', 'Peak hour crowd expected at Kanpur Central and Rawatpur', 'both'],
]

const randomInt = (min: number, max: number) =>
  Math.floor(Math.random() * (max - min + 1)) + min

const randomFloat = (min: number, max: number, decimals = 1) =>
  parseFloat((Math.random() * (max - min) + min).toFixed(decimals))

export function generateLiveData(prev?: LiveData): LiveData {
  return {
    trainsToday: prev
      ? prev.trainsToday + randomInt(0, 2)
      : randomInt(180, 220),
    currentFrequency: randomFloat(4, 12, 1),
    avgDailyRidership: prev
      ? Math.max(35000, prev.avgDailyRidership + randomInt(-2000, 2000))
      : randomInt(40000, 50000),
    crowdLevel: randomInt(30, 85),
    platformCount: 30,
    interchangeLines: 1,
    connectedStations: 30,
    firstTrain: '06:00',
    lastTrain: '22:00',
    peakFrequency: 5,
    offPeakFrequency: 12,
    avgDwellTime: randomFloat(25, 45, 0),
    escalators: 48,
    lifts: 30,
    trainsPerDay: prev
      ? prev.trainsPerDay + randomInt(-1, 2)
      : randomInt(180, 220),
  }
}

export function generateAlerts(): Alert[] {
  const count = randomInt(1, 3)
  const alerts: Alert[] = []
  const used = new Set<number>()
  for (let i = 0; i < count; i++) {
    let idx: number
    do { idx = randomInt(0, alertMessages.length - 1) } while (used.has(idx))
    used.add(idx)
    const [type, message, line] = alertMessages[idx]
    alerts.push({
      id: `alert-${Date.now()}-${i}`,
      type,
      message,
      line,
      timestamp: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }),
    })
  }
  return alerts
}

export function generateHourlyRidership(): HourlyRidership[] {
  return Array.from({ length: 18 }, (_, i) => {
    const hour = i + 6
    const baseOrange = hour >= 8 && hour <= 10 ? 3200 : hour >= 17 && hour <= 20 ? 2800 : 1200
    const baseBlue = Math.round(baseOrange * 0.35)
    return {
      hour,
      orange: Math.max(0, baseOrange + randomInt(-400, 400)),
      blue: Math.max(0, baseBlue + randomInt(-150, 150)),
    }
  })
}

export function generateCrowdHours(): CrowdHour[] {
  return Array.from({ length: 18 }, (_, i) => {
    const hour = i + 6
    const base = hour >= 8 && hour <= 10 ? 75 : hour >= 17 && hour <= 20 ? 65 : 30
    return { hour, level: Math.min(100, base + randomInt(-15, 15)) }
  })
}

export const baselineLiveData: LiveData = generateLiveData()
export const baselineAlerts: Alert[] = generateAlerts()
