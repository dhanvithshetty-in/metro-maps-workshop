import { lines } from '../../data/lines'
import { stationMap } from '../../data/stations'
import { useStore } from '../../store/useStore'
import { LinePath } from './LinePath'
import { StationDot } from './StationDot'
import { useState } from 'react'

const legend = [
  { color: '#f97316', label: 'Orange Line', dashed: false },
  { color: '#3b82f6', label: 'Blue Line (UC)', dashed: true },
]

export function MetroMap() {
  const mapLines = lines
  const selectedStationId = useStore((s) => s.selectedStationId)
  const selectStation = useStore((s) => s.selectStation)
  const mapStationIds = Array.from(new Set(mapLines.flatMap((line) => line.mapStations ?? line.stations)))
  const [highlight, setHighlight] = useState<string | null>(null)

  return (
    <div className="overflow-hidden rounded-[28px] border border-slate-200/70 bg-white/95 shadow-2xl shadow-slate-200/20">
      <svg
        viewBox="0 0 1200 800"
        className="w-full h-auto"
      >
        <rect width="1200" height="800" fill="#fff" />

        {mapLines.map((line) => (
          <LinePath
            key={line.id}
            path={line.path}
            color={line.color}
            dashed={line.id === 'blue'}
            muted={Boolean(highlight && highlight.toLowerCase().includes(line.id === 'blue' ? 'orange' : 'blue'))}
          />
        ))}

        {mapStationIds.map((sid) => {
            const st = stationMap.get(sid)
            if (!st) return null
            const lineColor = st.line === 'blue' ? '#3b82f6' : '#f97316'
            return (
              <StationDot
                key={sid}
                station={st}
                color={lineColor}
                isSelected={selectedStationId === st.id}
                onSelect={selectStation}
              />
            )
          })}

        {/* Legend (accessible) */}
        <g transform="translate(735, 230)" role="group" aria-labelledby="metro-map-legend-title">
          <rect x={0} y={0} width={310} height={200} rx={10} fill="#f3f4f6" stroke="#e5e7eb" strokeWidth={1} />
          <text id="metro-map-legend-title" x={155} y={28} textAnchor="middle" fontSize={14} fill="#111827" fontWeight={700}>Kanpur Metro Map</text>
          {legend.map((item, i) => {
            const id = `legend-item-${i}`
            const isActive = highlight === item.label
            return (
              <g
                key={item.label}
                id={id}
                transform={`translate(24, ${70 + i * 34})`}
                tabIndex={0}
                role="button"
                aria-pressed={isActive}
                onClick={() => setHighlight(isActive ? null : item.label)}
                onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setHighlight(isActive ? null : item.label) } }}
              >
                <rect x={0} y={-12} width={24} height={24} fill={item.color} />
                <text x={12} y={5} textAnchor="middle" fontSize={13} fill="#fff" fontWeight={800}>2</text>
                <text x={36} y={-2} fontSize={12} fill="#111827" fontWeight={600}>{item.label}</text>
                <line x1={36} y1={12} x2={265} y2={12} stroke={item.color} strokeWidth={3} strokeLinecap="round" strokeDasharray={item.dashed ? '8 6' : undefined} />
              </g>
            )
          })}
          <circle cx={32} cy={176} r={6} fill="#fff" stroke="#111827" strokeWidth={1.5} />
          <text x={56} y={180} fontSize={12} fill="#111827" fontWeight={500}>Station</text>
        </g>
      </svg>
    </div>
  )
}
