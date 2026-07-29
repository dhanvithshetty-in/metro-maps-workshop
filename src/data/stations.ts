import type { Station } from '../types'

export const stations: Station[] = [
  // Orange Line — Operational (IIT Kanpur → Moti Jheel)
  { id: 'iit', name: 'IIT Kanpur', x: 180, y: 80, line: 'orange', tags: ['elevated'], platforms: 2, labelDx: 0, labelDy: -32, labelAnchor: 'middle' },
  { id: 'kalyanpur', name: 'Kalyanpur', x: 180, y: 180, line: 'orange', tags: ['elevated'], platforms: 2, labelDx: 26, labelDy: -8, labelAnchor: 'start' },
  { id: 'spm-hospital', name: 'SPM Hospital', x: 180, y: 280, line: 'orange', tags: ['elevated'], platforms: 2, labelDx: 26, labelDy: -8, labelAnchor: 'start' },
  { id: 'vishwavidyalaya', name: 'Vishwavidyalaya', x: 260, y: 335, line: 'orange', tags: ['elevated'], platforms: 2, labelDx: -12, labelDy: -30, labelAnchor: 'middle' },
  { id: 'gurudev', name: 'Gurudev Chauraha', x: 350, y: 395, line: 'orange', tags: ['elevated'], platforms: 2, labelDx: 28, labelDy: -18, labelAnchor: 'start' },
  { id: 'geeta-nagar', name: 'Geeta Nagar', x: 350, y: 485, line: 'orange', tags: ['elevated'], platforms: 2, labelDx: 28, labelDy: -18, labelAnchor: 'start' },
  { id: 'rawatpur', name: 'Rawatpur', x: 350, y: 575, line: 'both', tags: ['elevated', 'interchange'], platforms: 4, labelDx: 28, labelDy: -18, labelAnchor: 'start' },
  { id: 'llr-hospital', name: 'LLR Hospital', x: 450, y: 625, line: 'orange', tags: ['elevated'], platforms: 2, labelDy: 34 },
  { id: 'moti-jheel', name: 'Moti Jheel', x: 570, y: 625, line: 'orange', tags: ['elevated'], platforms: 2, labelDy: 34 },
  // Orange Line — Operational Underground (Chunniganj → Kanpur Central)
  { id: 'chunniganj', name: 'Chunniganj', x: 690, y: 625, line: 'orange', tags: ['underground'], platforms: 2, labelDy: 34 },
  { id: 'naveen-market', name: 'Naveen Market', x: 810, y: 625, line: 'orange', tags: ['underground'], platforms: 2, labelDy: 34 },
  { id: 'bada-chauraha', name: 'Bada Chauraha', x: 950, y: 625, line: 'orange', tags: ['underground'], platforms: 2, labelDy: 34 },
  { id: 'nayaganj', name: 'Nayaganj', x: 1080, y: 700, line: 'orange', tags: ['underground'], platforms: 2, labelDx: 28, labelDy: -4, labelAnchor: 'start' },
  { id: 'kanpur-central', name: 'Kanpur Central', x: 850, y: 750, line: 'orange', tags: ['underground'], platforms: 2, labelDx: -18, labelDy: -28, labelAnchor: 'end' },
  // Orange Line — Under Construction (Jhakarkati → Naubasta)
  { id: 'jhakarkati', name: 'Jhakarkati Bus Terminal', x: 734, y: 458, line: 'orange', tags: ['underground', 'uc'], platforms: 2 },
  { id: 'transport-nagar', name: 'Transport Nagar', x: 786, y: 480, line: 'orange', tags: ['underground', 'uc'], platforms: 2 },
  { id: 'bara-devi', name: 'Bara Devi', x: 842, y: 504, line: 'orange', tags: ['elevated', 'uc'], platforms: 2 },
  { id: 'kidwai-nagar', name: 'Kidwai Nagar', x: 900, y: 526, line: 'orange', tags: ['elevated', 'uc'], platforms: 2 },
  { id: 'vasant-vihar', name: 'Vasant Vihar', x: 956, y: 548, line: 'orange', tags: ['elevated', 'uc'], platforms: 2 },
  { id: 'baudh-nagar', name: 'Baudh Nagar', x: 1014, y: 568, line: 'orange', tags: ['elevated', 'uc'], platforms: 2 },
  { id: 'naubasta', name: 'Naubasta', x: 1070, y: 590, line: 'orange', tags: ['elevated', 'uc'], platforms: 2 },
  // Blue Line — Under Construction (Agriculture University → Barra 8)
  { id: 'agriculture-univ', name: 'Agriculture University', x: 300, y: 100, line: 'blue', tags: ['elevated', 'uc'], platforms: 2, labelDx: 0, labelDy: -28, labelAnchor: 'middle' },
  { id: 'kakadeo', name: 'Kakadeo', x: 300, y: 360, line: 'blue', tags: ['underground', 'uc'], platforms: 2, labelDx: 20, labelDy: -30, labelAnchor: 'start' },
  { id: 'double-pulia', name: 'Double Pulia', x: 300, y: 470, line: 'blue', tags: ['underground', 'uc'], platforms: 2, labelDx: -34, labelDy: -18, labelAnchor: 'end' },
  { id: 'vijay-nagar', name: 'Vijay Nagar Chauraha', x: 400, y: 635, line: 'blue', tags: ['underground', 'uc'], platforms: 2, labelDx: -24, labelDy: -36, labelAnchor: 'end' },
  { id: 'shastri-chowk', name: 'Shastri Chowk', x: 400, y: 685, line: 'blue', tags: ['underground', 'uc'], platforms: 2, labelDx: 28, labelDy: -4, labelAnchor: 'start' },
  { id: 'barra-7', name: 'Barra 7', x: 400, y: 725, line: 'blue', tags: ['elevated', 'uc'], platforms: 2, labelDx: 28, labelDy: -4, labelAnchor: 'start' },
  { id: 'barra-8', name: 'Barra 8', x: 400, y: 760, line: 'blue', tags: ['elevated', 'uc'], platforms: 2, labelDx: 28, labelDy: -4, labelAnchor: 'start' },
]

export const stationMap = new Map(stations.map(s => [s.id, s]))

export const operationalStations = stations.filter(s => !s.tags.includes('uc'))
export const undergroundStations = stations.filter(s => s.tags.includes('underground'))
