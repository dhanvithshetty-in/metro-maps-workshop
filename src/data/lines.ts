import type { Line } from '../types'

export const lines: Line[] = [
  {
    id: 'orange',
    name: 'Orange Line',
    color: '#f97316',
    stations: [
      'iit', 'kalyanpur', 'spm-hospital', 'vishwavidyalaya', 'gurudev',
      'geeta-nagar', 'rawatpur', 'llr-hospital', 'moti-jheel',
      'chunniganj', 'naveen-market', 'bada-chauraha', 'nayaganj',
      'kanpur-central', 'jhakarkati', 'transport-nagar', 'bara-devi',
      'kidwai-nagar', 'vasant-vihar', 'baudh-nagar', 'naubasta',
    ],
    mapStations: [
      'iit', 'kalyanpur', 'spm-hospital', 'vishwavidyalaya', 'gurudev',
      'geeta-nagar', 'rawatpur', 'llr-hospital', 'moti-jheel',
      'chunniganj', 'naveen-market', 'bada-chauraha', 'nayaganj',
      'kanpur-central',
    ],
    path: 'M180,80 L180,280 Q180,335 235,335 L310,335 Q350,335 350,375 L350,560 Q350,625 415,625 L1000,625 Q1080,625 1080,705 L1080,710 Q1080,750 1040,750 L850,750',
  },
  {
    id: 'blue',
    name: 'Blue Line',
    color: '#3b82f6',
    stations: [
      'agriculture-univ', 'rawatpur', 'kakadeo', 'double-pulia',
      'vijay-nagar', 'shastri-chowk', 'barra-7', 'barra-8',
    ],
    path: 'M300,100 L300,515 Q300,575 350,575 Q400,575 400,635 L400,760',
  },
]
