import { lines } from '../../data/lines'
import { stationMap } from '../../data/stations'
import { useStore } from '../../store/useStore'
import { LinePath } from './LinePath'
import { StationDot } from './StationDot'
import { useCallback, useEffect, useRef, useState } from 'react'

const legend = [
  { color: '#f97316', label: 'Orange Line', dashed: false },
  { color: '#3b82f6', label: 'Blue Line (UC)', dashed: true },
]

const CANVAS_WIDTH = 1200
const CANVAS_HEIGHT = 800
const VIEWBOX_X = 95
const VIEWBOX_Y = 25
const VIEWBOX_WIDTH = 1125
const VIEWBOX_HEIGHT = 775
const MIN_ZOOM = 1
const MAX_ZOOM = 2.25
const ZOOM_STEP = 0.25
const DEFAULT_PAN = { x: 0, y: 0 }

const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value))

const clampPan = (pan: { x: number; y: number }, scale: number) => {
  if (scale <= 1) return { x: 0, y: 0 }

  return {
    x: clamp(pan.x, VIEWBOX_X + VIEWBOX_WIDTH - CANVAS_WIDTH * scale, 0),
    y: clamp(pan.y, VIEWBOX_Y + VIEWBOX_HEIGHT - CANVAS_HEIGHT * scale, 0),
  }
}

export function MetroMap() {
  const mapLines = lines
  const selectedStationId = useStore((s) => s.selectedStationId)
  const selectStation = useStore((s) => s.selectStation)
  const mapStationIds = Array.from(new Set(mapLines.flatMap((line) => line.mapStations ?? line.stations)))
  const [highlight, setHighlight] = useState<string | null>(null)
  const [scale, setScale] = useState(1)
  const [pan, setPan] = useState(DEFAULT_PAN)
  const [dragStart, setDragStart] = useState<{ clientX: number; clientY: number; panX: number; panY: number } | null>(null)
  const mapFrameRef = useRef<HTMLDivElement | null>(null)
  const svgRef = useRef<SVGSVGElement | null>(null)

  const pointerToViewBox = useCallback((clientX: number, clientY: number) => {
    const rect = svgRef.current?.getBoundingClientRect()
    if (!rect) return { x: VIEWBOX_X + VIEWBOX_WIDTH / 2, y: VIEWBOX_Y + VIEWBOX_HEIGHT / 2 }

    return {
      x: VIEWBOX_X + ((clientX - rect.left) / rect.width) * VIEWBOX_WIDTH,
      y: VIEWBOX_Y + ((clientY - rect.top) / rect.height) * VIEWBOX_HEIGHT,
    }
  }, [])

  const updateZoom = useCallback((nextScale: number, anchor = { x: VIEWBOX_X + VIEWBOX_WIDTH / 2, y: VIEWBOX_Y + VIEWBOX_HEIGHT / 2 }) => {
    const clampedScale = clamp(Number(nextScale.toFixed(2)), MIN_ZOOM, MAX_ZOOM)

    setPan((currentPan) => {
      const ratio = clampedScale / scale
      return clampPan({
        x: anchor.x - (anchor.x - currentPan.x) * ratio,
        y: anchor.y - (anchor.y - currentPan.y) * ratio,
      }, clampedScale)
    })
    setScale(clampedScale)
  }, [scale])

  const resetView = () => {
    setScale(1)
    setPan(DEFAULT_PAN)
    setDragStart(null)
  }

  useEffect(() => {
    const mapFrame = mapFrameRef.current
    if (!mapFrame) return undefined

    const handleWheel = (event: WheelEvent) => {
      event.preventDefault()
      event.stopPropagation()
      const zoomDirection = event.deltaY > 0 ? -1 : 1
      updateZoom(scale + zoomDirection * ZOOM_STEP, pointerToViewBox(event.clientX, event.clientY))
    }

    mapFrame.addEventListener('wheel', handleWheel, { passive: false })
    return () => mapFrame.removeEventListener('wheel', handleWheel)
  }, [pointerToViewBox, scale, updateZoom])

  return (
    <div
      ref={mapFrameRef}
      className="relative overscroll-contain overflow-hidden rounded-[28px] border border-slate-200/70 bg-white/95 shadow-2xl shadow-slate-200/20"
    >
      <div
        data-map-control="true"
        className="absolute right-5 top-5 z-20 flex items-center overflow-hidden rounded-2xl border border-slate-200 bg-white/95 shadow-xl"
      >
        <button
          type="button"
          onClick={() => updateZoom(scale - ZOOM_STEP)}
          disabled={scale <= MIN_ZOOM}
          className="px-4 py-3 text-sm font-black text-slate-700 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:text-slate-300"
          aria-label="Zoom out metro map"
        >
          -
        </button>
        <button
          type="button"
          onClick={resetView}
          className="border-x border-slate-200 px-4 py-3 text-xs font-black uppercase tracking-[0.16em] text-slate-500 transition hover:bg-slate-100"
          aria-label="Reset metro map zoom"
        >
          {Math.round(scale * 100)}%
        </button>
        <button
          type="button"
          onClick={() => updateZoom(scale + ZOOM_STEP)}
          disabled={scale >= MAX_ZOOM}
          className="px-4 py-3 text-sm font-black text-slate-700 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:text-slate-300"
          aria-label="Zoom in metro map"
        >
          +
        </button>
      </div>
      <svg
        ref={svgRef}
        viewBox={`${VIEWBOX_X} ${VIEWBOX_Y} ${VIEWBOX_WIDTH} ${VIEWBOX_HEIGHT}`}
        preserveAspectRatio="xMidYMid meet"
        className={`h-[calc(100vh-320px)] max-h-[760px] min-h-[560px] w-full ${scale > 1 ? dragStart ? 'cursor-grabbing' : 'cursor-grab' : ''}`}
        onPointerDown={(event) => {
          if (scale <= 1 || event.button !== 0) return
          const target = event.target
          if (target instanceof Element && target.closest('[data-map-control="true"], [role="button"]')) return
          event.currentTarget.setPointerCapture(event.pointerId)
          setDragStart({ clientX: event.clientX, clientY: event.clientY, panX: pan.x, panY: pan.y })
        }}
        onPointerMove={(event) => {
          if (!dragStart || !svgRef.current) return
          const rect = svgRef.current.getBoundingClientRect()
          const dx = ((event.clientX - dragStart.clientX) / rect.width) * VIEWBOX_WIDTH
          const dy = ((event.clientY - dragStart.clientY) / rect.height) * VIEWBOX_HEIGHT
          setPan(clampPan({ x: dragStart.panX + dx, y: dragStart.panY + dy }, scale))
        }}
        onPointerUp={(event) => {
          if (dragStart) event.currentTarget.releasePointerCapture(event.pointerId)
          setDragStart(null)
        }}
        onPointerCancel={() => setDragStart(null)}
        onClick={(event) => {
          const target = event.target
          if (target instanceof Element && target.closest('[data-map-control="true"], [role="button"]')) return

          const anchor = { x: VIEWBOX_X + VIEWBOX_WIDTH / 2, y: VIEWBOX_Y + VIEWBOX_HEIGHT / 2 }
          if (event.shiftKey || event.altKey) {
            updateZoom(scale - ZOOM_STEP, anchor)
            return
          }

          updateZoom(scale + ZOOM_STEP, anchor)
        }}
        onDoubleClick={(event) => {
          const target = event.target
          if (target instanceof Element && target.closest('[role="button"]')) return
          updateZoom(scale + ZOOM_STEP, { x: VIEWBOX_X + VIEWBOX_WIDTH / 2, y: VIEWBOX_Y + VIEWBOX_HEIGHT / 2 })
        }}
        style={{ touchAction: scale > 1 ? 'none' : 'auto' }}
      >
        <rect width={CANVAS_WIDTH} height={CANVAS_HEIGHT} fill="#fff" />

        <g transform={`translate(${pan.x} ${pan.y}) scale(${scale})`}>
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
        </g>

        {/* Legend (accessible) */}
        <g transform="translate(735, 230)" role="group" aria-labelledby="metro-map-legend-title">
          <rect x={0} y={0} width={310} height={220} rx={10} fill="#f3f4f6" stroke="#e5e7eb" strokeWidth={1} />
          <text id="metro-map-legend-title" x={155} y={28} textAnchor="middle" fontSize={14} fill="#111827" fontWeight={700}>Kanpur Metro Map</text>
          {legend.map((item, i) => {
            const id = `legend-item-${i}`
            const isActive = highlight === item.label
            return (
              <g
                key={item.label}
                id={id}
                transform={`translate(24, ${72 + i * 52})`}
                tabIndex={0}
                role="button"
                aria-pressed={isActive}
                onClick={() => setHighlight(isActive ? null : item.label)}
                onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setHighlight(isActive ? null : item.label) } }}
              >
                <rect x={0} y={-15} width={24} height={24} fill={item.color} />
                <text x={12} y={2} textAnchor="middle" fontSize={13} fill="#fff" fontWeight={800}>2</text>
                <text x={36} y={0} fontSize={12} fill="#111827" fontWeight={600}>{item.label}</text>
                <line x1={36} y1={20} x2={265} y2={20} stroke={item.color} strokeWidth={3} strokeLinecap="round" strokeDasharray={item.dashed ? '8 6' : undefined} />
              </g>
            )
          })}
          <circle cx={32} cy={194} r={6} fill="#fff" stroke="#111827" strokeWidth={1.5} />
          <text x={56} y={198} fontSize={12} fill="#111827" fontWeight={500}>Station</text>
        </g>
      </svg>
    </div>
  )
}
