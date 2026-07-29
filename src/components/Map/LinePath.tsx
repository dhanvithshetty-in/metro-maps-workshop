interface Props {
  path: string
  color: string
  dashed?: boolean
  muted?: boolean
}

export function LinePath({ path, color, dashed = false, muted = false }: Props) {
  return (
    <path
      d={path}
      fill="none"
      stroke={color}
      strokeWidth={muted ? 6 : 8}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeDasharray={dashed ? '14 10' : undefined}
      opacity={muted ? 0.55 : 1}
    />
  )
}
