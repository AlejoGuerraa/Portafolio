export default function CanvaIcon({
  size = 24,
  color = '#00C4CC',
}: {
  size?: number
  color?: string
}) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true">
      <circle cx="12" cy="12" r="10" fill={color} />
      <text x="12" y="17" textAnchor="middle" fill="#fff" fontSize="15" fontWeight="700">
        C
      </text>
    </svg>
  )
}
