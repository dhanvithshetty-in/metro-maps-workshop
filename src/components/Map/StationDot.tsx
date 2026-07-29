import type { Station } from '../../types'

interface Props {
  station: Station
  color: string
  isSelected?: boolean
  onSelect: (stationId: string) => void
}

export function StationDot({ station, color, isSelected = false, onSelect }: Props) {
  const isUc = station.tags.includes('uc')
  const isBoth = station.line === 'both'

  const r = 12
  const dotColor = isBoth ? '#f97316' : color
  const labelX = station.x + (station.labelDx ?? 0)
  const labelY = station.y + (station.labelDy ?? -r - 10)
  const labelAnchor = station.labelAnchor ?? 'middle'
  const selectStation = () => onSelect(station.id)

  const dotFill = isSelected ? dotColor : '#fff'
  const badgeFill = station.line === 'blue' ? '#eff6ff' : '#fef3c7'
  const badgeStroke = dotColor

  return (
    <g
      className="group cursor-pointer outline-none transition duration-200 hover:scale-105"
      role="button"
      tabIndex={0}
      aria-label={`Open ${station.name} station dashboard`}
      onClick={(event) => {
        event.stopPropagation()
        selectStation()
      }}
      onPointerDown={(event) => {
        event.stopPropagation()
      }}
      onKeyDown={(event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault()
          selectStation()
        }
      }}
    >
      {isSelected && (
        <circle
          cx={station.x}
          cy={station.y}
          r={r + 7}
          fill="none"
          stroke={dotColor}
          strokeWidth={2}
          className="animate-pulse"
        />
      )}

      <circle
        cx={station.x}
        cy={station.y}
        r={r}
        fill={dotFill}
        stroke={dotColor}
        strokeWidth={isSelected ? 4 : 3}
        strokeDasharray={isUc ? '4,3' : undefined}
        className="transition-all duration-200"
      />

      {/* label */}
      <text
        x={labelX}
        y={labelY}
        textAnchor={labelAnchor}
        dominantBaseline="hanging"
        fontSize={14}
        fontWeight={600}
        fill="#111827"
        className="select-none"
      >
        {station.name}
      </text>

      {/* UC badge */}
      {isUc && (
        <rect
          x={station.x - 12}
          y={station.y + r + 6}
          width={24}
          height={14}
          rx={4}
          fill={badgeFill}
          stroke={badgeStroke}
          strokeWidth={1.2}
        />
      )}
      {isUc && (
        <text
          x={station.x}
          y={station.y + r + 16}
          textAnchor="middle"
          fontSize={9}
          fontWeight={700}
          fill={dotColor}
          className="pointer-events-none select-none"
        >
          UC
        </text>
      )}
    </g>
  )
}
